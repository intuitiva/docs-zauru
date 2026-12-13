#!/usr/bin/env node
/**
 * import_tutorials.mjs — Orquestador del importador RAG del manual de Zauru
 * (alternativa B, PLAN.md). Node extrae el texto, Qwen (Splash) decide las
 * agrupaciones y redacta resúmenes, Node valida y publica en la única tabla
 * `data` de Postgres+pgvector (id, content, metadata, embedding + columnas
 * del contrato §3 del plan).
 *
 * Flujo por documento: front matter → inventario (cobertura validada por
 * intervalos) → plan semántico (caché por plan_hash) → records →
 * subdivisión técnica solo si una unidad no cabe → resúmenes abajo→arriba
 * (caché por summary_hash/source_hash) → vectores (caché por
 * embedding_hash, capacidad verificada antes del envío) → publicación
 * atómica en una transacción por documento.
 *
 * Segunda ejecución sin cambios: cero llamadas de inferencia y cero
 * actualizaciones de filas.
 *
 * Uso:
 *   npm run import                          Migrar si corresponde e importar incrementalmente
 *   npm run import -- --path a.md,b.md      Limitarse a esas rutas
 *   npm run import -- --dry-run             Sin escribir, migrar ni llamar modelos
 *   npm run import -- --force-summaries     Regenerar resúmenes con el plan vigente
 *   npm run import -- --force-embeddings    Recalcular los vectores seleccionados
 *   npm run import -- --audit               Solo lectura: coseno >= 0.98 por fragmento
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

import { loadEnvFile, resolveConfig, clientConfig, parseFrontMatter } from './lib/config.mjs';
import { sha256Stable, stableStringify } from './lib/stable.mjs';
import { resolveAnchors, pageUrl, anchorUrl } from './lib/anchors.mjs';
import { buildInventory, validateCoverage, groupKeyOf, allowedCutLines } from './lib/inventory.mjs';
import { chat as splashChat } from './lib/splash.mjs';
import { planPayload, planHash as planHashOf, requestPlan, proposeSubdivision } from './lib/planner.mjs';
import { summaryHashOf, sectionSummary, documentSummary } from './lib/summarizer.mjs';
import { embeddingInputText, embeddingHashOf, fetchEmbeddingVector, createCapacityGuard } from './lib/embed_client.mjs';
import { ensureSchema, assertSchemaReady } from './lib/schema.mjs';
import { fetchDocumentState, publishDocument, deleteMissingDocuments } from './lib/store.mjs';

const { Client } = pg;

const toolDir = path.dirname(fileURLToPath(import.meta.url));

// Margen de tokens reservado frente al contexto cargado del modelo de
// embeddings (espacio para tokens de plantilla/EOS).
const CAPACITY_MARGIN = 8;
const CAPACITY_VALIDATION_VERSION = 1;

const USAGE = `Uso: node import_tutorials.mjs [opciones]

Opciones:
  --help                Muestra esta ayuda y sale
  --path a.md,b.md      Procesa solo las rutas indicadas (relativas a docs/,
                        separadas por comas); retira fragmentos obsoletos solo
                        de esas rutas, nunca de otros archivos
  --dry-run             No escribe, no migra ni llama modelos. Muestra
                        inventario, caché y trabajo pendiente. Funciona antes
                        de migrar.
  --force-summaries     Regenera los resúmenes usando el plan vigente. Solo
                        recalcula los vectores cuyo texto cambie.
  --force-embeddings    Recalcula los vectores seleccionados sin borrar los
                        vigentes durante el proceso.
  --audit               Solo lectura de la base: recalcula el vector de cada
                        fragmento y compara coseno >= 0.98. Informa ruta y clave.

Sin opciones se procesan todos los archivos .md de docs/.
`;

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) {
    return `${error.message}: ${cause.message}`;
  }
  return error.message;
}

class StageError extends Error {
  constructor(stage, message) {
    super(message);
    this.name = 'StageError';
    this.stage = stage;
  }
}

function normalizeRelPath(value) {
  return value.trim().replace(/\\/g, '/').replace(/^\.\//, '');
}

function parseArgs(argv) {
  const options = {
    paths: null,
    dryRun: false,
    forceSummaries: false,
    forceEmbeddings: false,
    audit: false,
    help: false,
  };
  const rawPaths = [];
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--help') {
      options.help = true;
    } else if (arg === '--path') {
      const value = args[i + 1];
      if (value === undefined || value.startsWith('--')) {
        throw new Error('--path requiere una lista de rutas separada por comas');
      }
      rawPaths.push(...value.split(','));
      i += 1;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--force-summaries') {
      options.forceSummaries = true;
    } else if (arg === '--force-embeddings') {
      options.forceEmbeddings = true;
    } else if (arg === '--audit') {
      options.audit = true;
    } else {
      throw new Error(`Opción desconocida: ${arg}. Usa --help para ver el uso`);
    }
  }
  if (rawPaths.length > 0) {
    options.paths = Array.from(
      new Set(rawPaths.map(normalizeRelPath).filter((item) => item.length > 0)),
    );
    if (options.paths.length === 0) throw new Error('--path requiere al menos una ruta');
  }
  if (options.dryRun && options.audit) throw new Error('--dry-run y --audit son incompatibles');
  return options;
}

function quoteIdent(identifier) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(identifier)) {
    throw new Error(`Identificador SQL inválido: ${identifier}`);
  }
  return `"${identifier}"`;
}

async function collectMarkdown(docsPath) {
  const results = [];

  async function walk(dir) {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
        continue;
      }
      if (entry.isFile() && entry.name.endsWith('.md')) {
        const relPath = path.relative(docsPath, fullPath).split(path.sep).join('/');
        results.push({ fullPath, relPath });
      }
    }
  }

  await walk(docsPath);
  results.sort((a, b) => a.relPath.localeCompare(b.relPath));
  return results;
}

async function selectFiles(options, config) {
  const files = await collectMarkdown(config.docsPath);
  if (files.length === 0) throw new Error(`No se encontraron archivos .md en ${config.docsPath}`);
  if (!options.paths) return files;
  const byPath = new Map(files.map((file) => [file.relPath, file]));
  const missing = options.paths.filter((relPath) => !byPath.has(relPath));
  if (missing.length > 0) throw new Error(`Rutas no encontradas en --path: ${missing.join(', ')}`);
  return options.paths.map((relPath) => byPath.get(relPath));
}

async function ensureDatabase(config) {
  const admin = new Client(clientConfig(config.pg.adminDatabase));
  await admin.connect();
  try {
    const existing = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [
      config.pg.database,
    ]);
    if ((existing.rowCount ?? 0) > 0) return;
    try {
      await admin.query(`CREATE DATABASE ${quoteIdent(config.pg.database)}`);
      console.log(`Base de datos creada: ${config.pg.database}`);
    } catch (error) {
      if (!['42P04', '23505'].includes(error.code)) throw error;
      const concurrent = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [config.pg.database]);
      if (!concurrent.rowCount) throw error;
    }
  } finally {
    await admin.end();
  }
}

// Pool de concurrencia fijo: cada worker toma el siguiente índice libre,
// manteniendo el orden de inicio determinista.
async function runWithConcurrency(items, limit, worker) {
  let next = 0;
  let failure;
  async function run() {
    while (!failure && next < items.length) {
      const index = next;
      next += 1;
      try {
        await worker(items[index], index);
      } catch (error) {
        failure ??= error;
      }
    }
  }
  const workers = [];
  for (let i = 0; i < Math.min(Math.max(1, limit), items.length); i += 1) {
    workers.push(run());
  }
  await Promise.all(workers);
  if (failure) throw failure;
}

// Contadores de llamadas por servicio: la auditoría y el informe final los
// usan para demostrar «cero llamadas» en corridas sin cambios.
function createServices(stats) {
  const splash = {
    chat: async (args) => {
      stats.chat += 1;
      return splashChat(args);
    },
  };
  const embedding = async (args) => {
    stats.embeddings += 1;
    return fetchEmbeddingVector(args);
  };
  return { splash, embedding };
}

// ---------------------------------------------------------------------------
// Construcción de records (INTERFACES.md §2)
// ---------------------------------------------------------------------------

function contextOf(unit) {
  const section = unit.headingPath.length > 0 ? unit.headingPath[0] : null;
  const subsection =
    unit.headingPath.length > 1 ? unit.headingPath.slice(1).join(' > ') : null;
  return { section, subsection };
}

function buildMetadata({ docTitle, module: mod, section, subsection, type, relPath, url }) {
  const metadata = { title: docTitle, type, path: relPath, url };
  if (mod) metadata.module = mod;
  if (section) metadata.section = section;
  if (subsection) metadata.subsection = subsection;
  return metadata;
}

function sourceHashOf({ docTitle, section, subsection, covered }) {
  return sha256Stable({
    title: docTitle,
    section: section ?? null,
    subsection: subsection ?? null,
    covered,
  });
}

function membersOf(group, unitById) {
  return group.sectionIds.map((id) => unitById.get(id));
}

// El plan guardado en BD debe resolver exactamente el inventario actual,
// en orden y sin duplicados; si no, se replanifica.
function planShapeOk(plan, inventory, unitById) {
  if (!plan || typeof plan !== 'object') return false;
  if (typeof plan.documentSummary !== 'boolean') return false;
  if (!Array.isArray(plan.groups) || plan.groups.length === 0) return false;
  const expected = inventory.units.map((unit) => unit.tempId);
  const seen = [];
  for (const group of plan.groups) {
    if (!group || typeof group !== 'object') return false;
    if (typeof group.title !== 'string' || group.title.trim().length === 0) return false;
    if (typeof group.merge !== 'boolean' || typeof group.summary !== 'boolean') return false;
    if (!Array.isArray(group.sectionIds) ||
        (group.sectionIds.length === 0 && !(plan.trivial && expected.length === 0))) return false;
    const members = group.sectionIds.map((id) => unitById.get(id));
    if (members.some((member) => !member)) return false;
    if (!Array.isArray(group.unitKeys) ||
        group.unitKeys.length !== members.length ||
        members.some((member, i) => member.unitKey !== group.unitKeys[i])) return false;
    seen.push(...group.sectionIds);
  }
  if (seen.length !== expected.length) return false;
  return seen.every((id, i) => id === expected[i]);
}

// Un plan es «documento único» si es trivial, si el planificador lo
// normalizó así, o si defensivamente un solo grupo fusionado cubre todo.
function isDocumentPlan(plan, inventory) {
  if (plan.trivial === true) return true;
  if (plan.normalizedToDocument === true) return true;
  if (plan.groups.length !== 1 || plan.groups[0].merge !== true) return false;
  if (plan.documentSummary === true) return false;
  const ids = plan.groups[0].sectionIds;
  return Array.isArray(ids) && ids.length === inventory.units.length;
}

function makeRecord({ chunkType, chunkKey, content, metadata, sourceHash, relPath, embeddingModel }) {
  return {
    sourcePath: relPath,
    chunkKey,
    chunkType,
    chunkIndex: -1,
    content,
    metadata,
    sourceHash,
    plan: null,
    planHash: null,
    summaryHash: null,
    summaryModel: null,
    embeddingHash: null,
    embeddingModel,
    embedding: null,
  };
}

// Reconstruye las partes a partir de los cortes cacheados en el plan
// (cortes DESPUÉS de la línea relativa n, 1-based).
function rebuildParts(markdown, cutPoints) {
  const lines = markdown.split('\n');
  const bounds = [...cutPoints, lines.length].map((n) => n).sort((a, b) => a - b);
  const parts = [];
  let from = 0;
  for (const bound of bounds) {
    if (bound <= from || bound > lines.length) return null;
    parts.push(lines.slice(from, bound).join('\n'));
    from = bound;
  }
  if (from !== lines.length) return null;
  return parts;
}

function partsCoverExactly(parts, markdown) {
  return Array.isArray(parts) && parts.length >= 2 && parts.join('\n') === markdown;
}

function vectorInput(record) {
  return embeddingInputText({ ...record.metadata, content: record.content });
}

function reusableVector(stored, hash, model) {
  return stored?.embeddingHash === hash && stored.embeddingModel === model &&
    stored.embedding?.length === 1024 && stored.embedding.every(Number.isFinite);
}

async function countTokens(guard, text) {
  const count = await guard.count(text);
  if (!Number.isSafeInteger(count) || count < 0) throw new Error('el tokenizador no devolvió un conteo verificable');
  return count;
}

async function checkedCapacityGuard(embedding) {
  const guard = await createCapacityGuard(embedding);
  if (!Number.isSafeInteger(guard.maxTokens) || guard.maxTokens <= CAPACITY_MARGIN) {
    throw new Error(`El servidor ${embedding.server} no declara una capacidad de embeddings verificable`);
  }
  return guard;
}

function sameValue(left, right) {
  return stableStringify(left) === stableStringify(right);
}

// ---------------------------------------------------------------------------
// Pipeline por documento
// ---------------------------------------------------------------------------

async function processDocument({ client, file, config, guard, options, services }) {
  const relPath = file.relPath;
  let doc;
  let inventory;
  try {
    const raw = await fs.promises.readFile(file.fullPath, 'utf8');
    doc = parseFrontMatter(raw, relPath);
    inventory = buildInventory({ title: doc.title, content: doc.content, relPath });
    const coverage = validateCoverage(inventory, doc.content);
    if (!coverage.ok) throw new Error(`cobertura inválida: ${coverage.error}`);
  } catch (error) {
    throw new StageError('extracción', errorMessage(error));
  }
  if (options.dryRun) {
    console.log(`\n${relPath}: ${inventory.units.length} unidades (${inventory.bodyLineCount} líneas, encabezados: ${inventory.allHeadingTexts.length})`);
    if (!client) return { planReused: false };
  }

  const page = pageUrl(relPath, doc);
  const anchorSlugs = resolveAnchors(inventory.allHeadingAnchorTexts, { rendered: true });
  const unitById = new Map(inventory.units.map((u) => [u.tempId, u]));
  const mod = relPath.includes('/') ? relPath.slice(0, relPath.indexOf('/')) : null;
  const planParams = {
    model: config.summary.model,
    temperature: config.summary.temperature,
    effort: config.summary.effort,
  };

  let state;
  try {
    state = await fetchDocumentState(client, relPath);
  } catch (error) {
    throw new StageError('lectura de caché', errorMessage(error));
  }
  const stateRows = state.rows;
  const firstRow = [...stateRows.values()].find((row) => Number(row.chunkIndex) === 0) ?? null;
  const storedPlan = firstRow?.plan ?? null;
  const storedPlanHash = firstRow?.planHash ?? null;
  if (options.dryRun && !config.embedding.model && storedPlan?.technical?.embeddingModel) {
    config = { ...config, embedding: { ...config.embedding, model: storedPlan.technical.embeddingModel } };
  }
  const capacity = options.dryRun ? storedPlan?.technical?.embeddingMaxTokens ?? null : guard?.maxTokens ?? null;
  const technical = {
    embeddingMaxTokens: capacity,
    validationVersion: CAPACITY_VALIDATION_VERSION,
    embeddingModel: config.embedding.model,
    embeddingServer: config.embedding.server,
  };
  const capacityPreviouslyVerified = sameValue(storedPlan?.technical, technical);

  // --- Plan: reutilizar por huella de entradas (PLAN.md §5) ---
  const payload = planPayload(inventory);
  const planHash = planHashOf({ ...planParams, payload, embeddingMaxTokens: capacity });
  // Un cambio de capacidad invalida la subdivisión técnica sin pedirle al
  // planificador que decida de nuevo qué temas deben ir juntos.
  const previousCapacityHash = planHashOf({
    ...planParams, payload, embeddingMaxTokens: storedPlan?.technical?.embeddingMaxTokens ?? null,
  });
  let plan;
  let planReused = false;
  if ((storedPlanHash === planHash || storedPlanHash === previousCapacityHash) &&
      planShapeOk(storedPlan, inventory, unitById)) {
    plan = structuredClone(storedPlan);
    planReused = true;
  } else if (options.dryRun) {
    return { planReused: false };
  } else {
    try {
      ({ plan } = await requestPlan({ splash: services.splash, config, inventory, capacity }));
    } catch (error) {
      throw new StageError('planificación', errorMessage(error));
    }
  }
  plan.technical = technical;

  // --- Records base (orden del documento, resumen antes que originales) ---
  const ordered = [];
  let documentSummaryRequested = false;
  const asDocument = isDocumentPlan(plan, inventory);

  if (asDocument) {
    const content = doc.content;
    ordered.push(
      makeRecord({
        chunkType: 'document',
        chunkKey: 'document',
        content,
        metadata: buildMetadata({ docTitle: doc.title, module: mod, type: 'document', relPath, url: page }),
        sourceHash: sourceHashOf({ docTitle: doc.title, covered: content }),
        relPath,
        embeddingModel: config.embedding.model,
      }),
    );
  } else {
    if (plan.documentSummary) {
      documentSummaryRequested = true;
      ordered.push({
        placeholder: true,
        chunkType: 'document_summary',
        chunkKey: 'document_summary',
        metadata: buildMetadata({ docTitle: doc.title, module: mod, type: 'document_summary', relPath, url: page }),
        sourceHash: null, // se calcula cuando se arman las entradas reales
      });
    }
    for (const group of plan.groups) {
      const members = membersOf(group, unitById);
      if (members.length === 0 || members.some((member) => !member)) {
        throw new StageError('planificación', `el grupo «${group.title}» no resolvió ninguna unidad`);
      }
      const first = members[0];
      const ctx = contextOf(first);
      const firstHeading = members.find((unit) => unit.ownHeadingIndex != null);
      const groupUrl = firstHeading ? anchorUrl(page, anchorSlugs[firstHeading.ownHeadingIndex]) : page;
      const suffix = groupKeyOf(members.map((u) => u.unitKey));
      const covered = members.map((u) => u.markdown).join('\n');
      const groupSourceHash = sourceHashOf({
        docTitle: doc.title,
        section: ctx.section,
        subsection: ctx.subsection,
        covered: members.map((unit) => ({ context: unit.headingPath, content: unit.markdown })),
      });

      if (group.summary) {
        ordered.push({
          placeholder: true,
          chunkType: 'section_summary',
          chunkKey: `section_summary/${suffix}`,
          metadata: buildMetadata({
            docTitle: doc.title,
            module: mod,
            section: ctx.section,
            subsection: ctx.subsection,
            type: 'section_summary',
            relPath,
            url: groupUrl,
          }),
          groupTitle: group.title,
          members,
          sourceHash: groupSourceHash,
          summaryHash: null,
          text: null,
        });
      }

      if (group.merge) {
        ordered.push(
          makeRecord({
            chunkType: 'section',
            chunkKey: `section/${suffix}`,
            content: covered,
            metadata: buildMetadata({
              docTitle: doc.title,
              module: mod,
              section: ctx.section,
              subsection: ctx.subsection,
              type: 'section',
              relPath,
              url: groupUrl,
            }),
            sourceHash: groupSourceHash,
            relPath,
            embeddingModel: config.embedding.model,
          }),
        );
      } else {
        for (const unit of members) {
          const unitCtx = contextOf(unit);
          ordered.push(
            makeRecord({
              chunkType: 'section',
              chunkKey: `section/${unit.unitKey}`,
              content: unit.markdown,
              metadata: buildMetadata({
                docTitle: doc.title,
                module: mod,
                section: unitCtx.section,
                subsection: unitCtx.subsection,
                type: 'section',
                relPath,
                url: unit.ownHeadingIndex != null ? anchorUrl(page, anchorSlugs[unit.ownHeadingIndex]) : page,
              }),
              sourceHash: sourceHashOf({
                docTitle: doc.title,
                section: unitCtx.section,
                subsection: unitCtx.subsection,
                covered: unit.markdown,
              }),
              relPath,
              embeddingModel: config.embedding.model,
            }),
          );
        }
      }
    }
  }

  // --- Subdivisión técnica: solo si una unidad no cabe (PLAN.md §4D) ---
  if (capacity != null) {
    const expanded = [];
    for (const entry of ordered) {
      if (entry.placeholder) {
        expanded.push(entry);
        continue;
      }
      const cached = plan.subdivisions?.[entry.chunkKey];
      let parts = null;
      if (Array.isArray(cached?.cutPoints) &&
          (cached.sourceHash === entry.sourceHash || (options.dryRun && !cached.sourceHash))) {
        const allowed = allowedCutLines(entry.content);
        if (cached.cutPoints.every((cut) => allowed.has(cut))) parts = rebuildParts(entry.content, cached.cutPoints);
      }
      if (!partsCoverExactly(parts, entry.content)) parts = null;
      const text = vectorInput(entry);
      const hash = embeddingHashOf({ text, model: config.embedding.model, server: config.embedding.server });
      const reusable = !options.forceEmbeddings && capacityPreviouslyVerified &&
        reusableVector(stateRows.get(entry.chunkKey), hash, config.embedding.model);
      if (!parts && options.dryRun) {
        expanded.push(entry);
        continue;
      }
      if (!parts || (!capacityPreviouslyVerified && !options.dryRun)) {
        try {
          if (reusable || await guard.count(text) <= capacity - CAPACITY_MARGIN) {
            entry.capacityVerified = true;
            if (plan.subdivisions) delete plan.subdivisions[entry.chunkKey];
            expanded.push(entry);
            continue;
          }
          if (parts) {
            for (const content of parts) {
              if (await guard.count(vectorInput({ ...entry, content })) > capacity - CAPACITY_MARGIN) {
                parts = null;
                break;
              }
            }
          }
        } catch (error) {
          throw new StageError('subdivisión', `${entry.chunkKey}: ${errorMessage(error)}`);
        }
      }
      if (!parts) {
        let proposal;
        try {
          proposal = await proposeSubdivision({
            splash: {
              ...services.splash,
              tokenize: ({ content }) => guard.count(vectorInput({ ...entry, content })),
            },
            config,
            unitMarkdown: entry.content,
            unitKey: entry.chunkKey,
            capacity,
          });
        } catch (error) {
          throw new StageError('subdivisión', errorMessage(error));
        }
        parts = proposal.parts.map((part) => part.markdown);
        plan.subdivisions = plan.subdivisions ?? {};
        plan.subdivisions[entry.chunkKey] = { cutPoints: proposal.cutPoints, sourceHash: entry.sourceHash };
      }
      const partOccurrences = new Map();
      for (let i = 0; i < parts.length; i += 1) {
        const fingerprint = sha256Stable(parts[i]).slice(0, 16);
        const occurrence = (partOccurrences.get(fingerprint) ?? 0) + 1;
        partOccurrences.set(fingerprint, occurrence);
        expanded.push(
          makeRecord({
            chunkType: 'section',
            chunkKey: `section/${entry.chunkKey.replace(/^section\//, '')}#${fingerprint}-${occurrence}`,
            content: parts[i],
            metadata: { ...entry.metadata, type: 'section' },
            sourceHash: sourceHashOf({
              docTitle: doc.title,
              section: entry.metadata.section,
              subsection: entry.metadata.subsection,
              covered: parts[i],
            }),
            relPath,
            embeddingModel: config.embedding.model,
          }),
        );
      }
    }
    ordered.length = 0;
    ordered.push(...expanded);
  }
  if (ordered.filter((entry) => !entry.placeholder).map((entry) => entry.content).join('\n') !== doc.content) {
    throw new StageError('extracción', 'los fragmentos finales no reconstruyen el cuerpo Markdown');
  }

  // --- Resúmenes de abajo hacia arriba (PLAN.md §4C) ---
  const summaryPlaceholders = ordered.filter(
    (entry) => entry.placeholder && entry.chunkType === 'section_summary',
  );
  let summariesReused = 0;
  let summariesNew = 0;
  if (summaryPlaceholders.length > 0) {
    await runWithConcurrency(summaryPlaceholders, config.summary.concurrency, async (entry) => {
      const inputs = entry.members.map((unit) => {
        const context = unit.headingPath.join(' > ');
        return context ? `${context}\n\n${unit.markdown}` : unit.markdown;
      });
      entry.summaryHash = summaryHashOf({
        docTitle: doc.title,
        groupTitle: entry.groupTitle,
        inputs,
        ...planParams,
      });
      const stored = stateRows.get(entry.chunkKey);
      if (
        !options.forceSummaries &&
        stored &&
        stored.summaryHash === entry.summaryHash && stored.content.trim().length > 0
      ) {
        entry.text = stored.content;
        summariesReused += 1;
        return;
      }
      if (options.dryRun) {
        summariesNew += 1;
        return;
      }
      try {
        const { text } = await sectionSummary({
          splash: services.splash,
          config,
          docTitle: doc.title,
          groupTitle: entry.groupTitle,
          inputs,
        });
        entry.text = text;
        summariesNew += 1;
      } catch (error) {
        throw new StageError('resúmenes', errorMessage(error));
      }
    });
  }

  if (documentSummaryRequested) {
    const entries = [];
    for (const group of plan.groups) {
      const members = membersOf(group, unitById);
      const suffix = groupKeyOf(members.map((u) => u.unitKey));
      const labelOf = (unit) => {
        const ctx = contextOf(unit);
        return [ctx.section, ctx.subsection].filter(Boolean).join(' > ') || doc.title;
      };
      if (group.summary) {
        const placeholder = ordered.find(
          (entry) => entry.placeholder && entry.chunkKey === `section_summary/${suffix}`,
        );
        entries.push({ context: labelOf(members[0]), text: placeholder.text });
      } else if (group.merge) {
        entries.push({
          context: labelOf(members[0]),
          text: members.map((u) => u.markdown).join('\n'),
        });
      } else {
        for (const unit of members) {
          entries.push({ context: labelOf(unit), text: unit.markdown });
        }
      }
    }
    const docEntry = ordered.find((entry) => entry.placeholder && entry.chunkType === 'document_summary');
    const entriesKnown = entries.every((entry) => typeof entry.text === 'string');
    docEntry.summaryHash = entriesKnown ? summaryHashOf({
      docTitle: doc.title,
      groupTitle: null,
      inputs: entries,
      ...planParams,
    }) : null;
    docEntry.sourceHash = sha256Stable({
      title: doc.title,
      covered: inventory.units.map((unit) => ({
        key: unit.unitKey, context: unit.headingPath, content: unit.markdown,
      })),
    });
    const stored = stateRows.get('document_summary');
    if (
      !options.forceSummaries &&
      stored &&
      entriesKnown &&
      stored.summaryHash === docEntry.summaryHash && stored.content.trim().length > 0
    ) {
      docEntry.text = stored.content;
      summariesReused += 1;
    } else if (options.dryRun) {
      summariesNew += 1;
    } else {
      try {
        const { text } = await documentSummary({
          splash: services.splash,
          config,
          docTitle: doc.title,
          entries,
        });
        docEntry.text = text;
        summariesNew += 1;
      } catch (error) {
        throw new StageError('resúmenes', errorMessage(error));
      }
    }
  }

  // --- Records finales: placeholders → filas; índice desde cero ---
  const records = [];
  for (const entry of ordered) {
    if (entry.placeholder) {
      const record = makeRecord({
        chunkType: entry.chunkType,
        chunkKey: entry.chunkKey,
        content: entry.text,
        metadata: entry.metadata,
        sourceHash: entry.sourceHash,
        relPath,
        embeddingModel: config.embedding.model,
      });
      record.summaryHash = entry.summaryHash;
      record.summaryModel = config.summary.model;
      records.push(record);
    } else {
      records.push(entry);
    }
  }
  if (!options.dryRun && records.some((record) => typeof record.content !== 'string')) {
    throw new StageError('resúmenes', 'hay resúmenes sin texto');
  }
  records.forEach((record, index) => {
    record.chunkIndex = index;
  });
  const keys = new Set(records.map((record) => record.chunkKey));
  if (keys.size !== records.length) {
    throw new StageError('publicación', 'claves de fragmento duplicadas dentro del documento');
  }
  // El plan vive en la primera fila real (chunk_index = 0).
  records[0].plan = plan;
  records[0].planHash = planHash;

  // --- Vectores: capacidad verificada antes del envío (PLAN.md §4D) ---
  let embeddingsReused = 0;
  let embeddingsNew = 0;
  let embeddingsUnknown = 0;
  await runWithConcurrency(records, config.embedding.concurrency, async (record) => {
    if (typeof record.content !== 'string') {
      embeddingsUnknown += 1;
      return;
    }
    const text = vectorInput(record);
    record.embeddingHash = embeddingHashOf({
      text,
      model: config.embedding.model,
      server: config.embedding.server,
    });
    const stored = stateRows.get(record.chunkKey);
    const reuse = !options.forceEmbeddings && reusableVector(stored, record.embeddingHash, config.embedding.model);
    if (reuse && (options.dryRun || capacityPreviouslyVerified || record.capacityVerified)) {
      record.embedding = stored.embedding;
      embeddingsReused += 1;
      return;
    }
    if (options.dryRun) {
      embeddingsNew += 1;
      return;
    }
    try {
      if (!record.capacityVerified) {
        const tokens = await guard.count(text);
        if (tokens > capacity - CAPACITY_MARGIN) {
          throw new Error(`la unidad no cabe (hasta ${tokens} tokens; límite ${capacity - CAPACITY_MARGIN})`);
        }
      }
      if (reuse) {
        record.embedding = stored.embedding;
        embeddingsReused += 1;
        return;
      }
      record.embedding = await services.embedding({
        url: config.embedding.url,
        server: config.embedding.server,
        model: config.embedding.model,
        text,
      });
      embeddingsNew += 1;
    } catch (error) {
      throw new StageError('embeddings', `${record.chunkKey}: ${errorMessage(error)}`);
    }
  });

  for (const record of records) {
    delete record.capacityVerified;
  }

  if (options.dryRun) {
    let inserted = 0;
    let updated = 0;
    let unchanged = 0;
    const fields = ['chunkType', 'chunkIndex', 'content', 'metadata', 'sourceHash', 'plan', 'planHash',
      'summaryHash', 'summaryModel', 'embeddingHash', 'embeddingModel'];
    for (const record of records) {
      const stored = stateRows.get(record.chunkKey);
      if (!stored) inserted += 1;
      else if (record.embedding && fields.every((field) => sameValue(stored[field], record[field]))) unchanged += 1;
      else updated += 1;
    }
    const deleted = [...stateRows.keys()].filter((key) => !keys.has(key)).length;
    return { planReused, summariesReused, summariesNew, embeddingsReused, embeddingsNew, embeddingsUnknown,
      inserted, updated, unchanged, deleted };
  }

  // --- Publicación atómica ---
  let published;
  try {
    published = await publishDocument(client, records);
  } catch (error) {
    throw new StageError('publicación', errorMessage(error));
  }

  return {
    planReused,
    summariesReused,
    summariesNew,
    embeddingsReused,
    embeddingsNew,
    rows: records.length,
    inserted: published.inserted,
    updated: published.updated,
    deleted: published.deleted,
  };
}

// ---------------------------------------------------------------------------
// Modo --audit (solo lectura; PLAN.md §6)
// ---------------------------------------------------------------------------

const AUDIT_THRESHOLD = 0.98;

async function runAudit(options, config) {
  if (!config.embedding.url) {
    console.error('EMBEDDING_URL vacío: no se puede auditar');
    process.exitCode = 1;
    return;
  }
  console.log(`Auditando consistencia de embeddings en ${config.embedding.url}`);
  console.log(`Modelo: ${config.embedding.model}`);

  const client = new Client(clientConfig(config.pg.database));
  await client.connect();
  try {
    const ready = await assertSchemaReady(client);
    if (!ready.ok) {
      console.error('Esquema anterior: ejecuta npm run import para migrar antes de auditar.');
      process.exitCode = 1;
      return;
    }
    const guard = await checkedCapacityGuard(config.embedding);
    const where = options.paths ? 'WHERE source_path = ANY($1::text[])' : '';
    const params = options.paths ? [options.paths] : [];
    const { rows } = await client.query(
      `SELECT source_path, chunk_key, metadata, content, embedding::text AS vector
         FROM data ${where}
        ORDER BY source_path, chunk_index`,
      params,
    );

    if (rows.length === 0) throw new Error('No hay fragmentos para auditar');
    if (options.paths) {
      const found = new Set(rows.map((row) => row.source_path));
      const missing = options.paths.filter((relPath) => !found.has(relPath));
      if (missing.length > 0) throw new Error(`Rutas sin fragmentos para auditar: ${missing.join(', ')}`);
    }
    const nulos = rows.filter((row) => row.vector == null);
    const conVector = rows.filter((row) => row.vector != null);
    const inconsistentes = [];
    let correctos = 0;
    let fallidos = 0;

    await runWithConcurrency(conVector, config.embedding.concurrency, async (row) => {
      const text = vectorInput(row);
      try {
        const tokens = await countTokens(guard, text);
        if (tokens > guard.maxTokens - CAPACITY_MARGIN) throw new Error('la entrada excede la capacidad verificada');
        const vector = await fetchEmbeddingVector({
          ...config.embedding, model: guard.model || config.embedding.model, text,
        });
        const { rows: [comparison] } = await client.query(
          'SELECT 1 - ($1::vector <=> $2::vector) AS similitud',
          [JSON.stringify(vector), row.vector],
        );
        const similitud = Number(comparison.similitud);
        if (!Number.isFinite(similitud) || similitud < AUDIT_THRESHOLD) {
          inconsistentes.push({ path: row.source_path, key: row.chunk_key, similitud });
        } else {
          correctos += 1;
        }
      } catch (error) {
        fallidos += 1;
        console.error(`Error recalculando ${row.source_path} ${row.chunk_key}: ${errorMessage(error)}`);
      }
    });

    console.log('\nResumen de la auditoría');
    console.log(`Filas con embedding NULL: ${nulos.length}`);
    console.log(`Filas con embedding: ${conVector.length}`);
    console.log(`Discrepancias (coseno < ${AUDIT_THRESHOLD}): ${inconsistentes.length}`);
    console.log(`Correspondencias correctas: ${correctos}`);
    console.log(`Errores de recálculo: ${fallidos}`);

    for (const row of nulos) {
      console.log(`- NULL: ${row.source_path} ${row.chunk_key}`);
    }
    for (const item of inconsistentes) {
      console.log(`- inconsistente: ${item.path} ${item.key} (coseno ${item.similitud.toFixed(6)})`);
    }
    if (nulos.length === 0 && inconsistentes.length === 0 && fallidos === 0) {
      console.log(`\nauditoría OK: ${correctos} embeddings consistentes`);
    } else {
      process.exitCode = 1;
    }
  } finally {
    await client.end();
  }
}

// ---------------------------------------------------------------------------
// Modo --dry-run (sin escribir, migrar ni llamar modelos)
// ---------------------------------------------------------------------------

async function runDryRun(options, config) {
  console.log('Modo --dry-run: no se escribe, no se migra y no se llama a ningún modelo.');

  const selected = await selectFiles(options, config);
  const client = new Client(clientConfig(config.pg.database));
  let schemaReady = false;
  try {
    await client.connect();
    const ready = await assertSchemaReady(client);
    schemaReady = ready.ok;
    if (!schemaReady) console.log(`Esquema anterior; faltan: ${ready.missing.join(', ')}`);
  } catch {
    console.log(`No se pudo conectar a la base ${config.pg.database}: se muestra solo el inventario.`);
  }
  if (schemaReady) console.log('Esquema actual (migrado).');

  let reusablePlans = 0;
  let pendingPlans = 0;
  const totals = { summariesReused: 0, summariesNew: 0, embeddingsReused: 0, embeddingsNew: 0,
    embeddingsUnknown: 0, inserted: 0, updated: 0, unchanged: 0, deleted: 0 };
  try {
    for (const file of selected) {
      try {
        const result = await processDocument({ client: schemaReady ? client : null, file, config, options });
        if (!result.planReused) {
          console.log('  plan pendiente');
          pendingPlans += 1;
          continue;
        }
        reusablePlans += 1;
        for (const key of Object.keys(totals)) totals[key] += result[key];
        console.log(`  plan reutilizable; resúmenes ${result.summariesReused} reutilizables / ${result.summariesNew} pendientes`);
        console.log(`  embeddings ${result.embeddingsReused} reutilizables / ${result.embeddingsNew} pendientes / ${result.embeddingsUnknown} por determinar`);
      } catch (error) {
        console.error(`FALLO ${file.relPath}: ${errorMessage(error)}`);
        process.exitCode = 1;
      }
    }
  } finally {
    await client.end();
  }
  console.log(`\nArchivos: ${selected.length}. Planes: reutilizables ${reusablePlans} / pendientes ${pendingPlans}`);
  if (reusablePlans > 0) {
    console.log('Estimación para planes conocidos, usando la capacidad registrada:');
    console.log(`Resúmenes: reutilizables ${totals.summariesReused} / pendientes ${totals.summariesNew}`);
    console.log(`Embeddings: reutilizables ${totals.embeddingsReused} / pendientes ${totals.embeddingsNew} / por determinar ${totals.embeddingsUnknown}`);
    console.log(`Filas: nuevas ${totals.inserted} / cambios previstos ${totals.updated} / sin cambio ${totals.unchanged} / obsoletas ${totals.deleted}`);
  }
}

// ---------------------------------------------------------------------------
// Modo import (default)
// ---------------------------------------------------------------------------

async function runImport(options, config) {
  const database = config.pg.database;
  const files = await selectFiles(options, config);
  if (!config.embedding.url) throw new Error('EMBEDDING_URL es obligatorio para importar');
  const capacityGuard = await checkedCapacityGuard(config.embedding);
  if (capacityGuard.model && capacityGuard.model !== config.embedding.model) {
    config = { ...config, embedding: { ...config.embedding, model: capacityGuard.model } };
  }
  console.log(`Capacidad verificada del modelo de embeddings: ${capacityGuard.maxTokens} tokens`);
  await ensureDatabase(config);

  const stats = { chat: 0, tokenize: 0, embeddings: 0 };
  const services = createServices(stats);
  const guard = {
    maxTokens: capacityGuard.maxTokens,
    count: (text) => {
      stats.tokenize += 1;
      return countTokens(capacityGuard, text);
    },
  };

  const client = new Client(clientConfig(database));
  await client.connect();
  try {
    // Bloqueo de sesión: serializa importaciones y limpieza sin mantener una
    // transacción de escritura abierta durante la inferencia.
    const { rows: [lock] } = await client.query(
      "SELECT pg_try_advisory_lock(hashtext('zauru_docs_embeddings_import')) AS acquired",
    );
    if (!lock.acquired) throw new Error('Ya hay una importación en curso para esta base');
    const schemaResult = await ensureSchema(client);
    if (schemaResult.created) console.log('Esquema creado');
    if (schemaResult.migrated) {
      console.log('Migración aplicada: filas anteriores convertidas a document/0');
    }

    console.log(`Encontrados ${files.length} archivos .md`);

    const fallos = [];
    const procesados = [];
    for (const file of files) {
      try {
        const resultado = await processDocument({
          client,
          file,
          config,
          guard,
          options,
          services,
        });
        procesados.push(file.relPath);
        const planTxt = resultado.planReused ? 'plan reutilizado' : 'plan nuevo';
        const resumenes =
          resultado.summariesNew + resultado.summariesReused > 0
            ? `resúmenes ${resultado.summariesNew} nuevos / ${resultado.summariesReused} reutilizados`
            : 'sin resúmenes';
        console.log(
          `Importado: ${file.relPath} — ${planTxt}, ${resumenes}, embeddings ${resultado.embeddingsNew} nuevos / ${resultado.embeddingsReused} reutilizados, filas +${resultado.inserted} ~${resultado.updated} -${resultado.deleted} (${resultado.rows})`,
        );
      } catch (error) {
        const stage = error instanceof StageError ? error.stage : 'desconocida';
        fallos.push({ file: file.relPath, stage, cause: errorMessage(error) });
        console.error(`FALLO ${file.relPath} (etapa ${stage}): ${errorMessage(error)}`);
      }
    }

    // Limpieza de archivos desaparecidos: solo al final de una corrida
    // completa exitosa con inventario válido y no vacío.
    if (!options.paths && fallos.length === 0 && procesados.length > 0) {
      const deleted = await deleteMissingDocuments(client, procesados);
      if (deleted > 0) {
        console.log(`Limpieza: ${deleted} filas de archivos desaparecidos`);
      }
    }

    console.log('\nResumen de la corrida');
    console.log(`Documentos procesados: ${procesados.length} (fallidos: ${fallos.length})`);
    console.log(`Llamadas Splash chat: ${stats.chat}`);
    console.log(`Comprobaciones de capacidad: ${stats.tokenize}`);
    console.log(`Llamadas de embeddings: ${stats.embeddings}`);
    const rssPerMiB = process.platform === 'darwin' ? 1024 ** 2 : 1024;
    console.log(`Pico de memoria RSS de Node: ${(process.resourceUsage().maxRSS / rssPerMiB).toFixed(1)} MiB`);

    if (fallos.length > 0) {
      console.error(`\nFallos por archivo (etapa y causa):`);
      for (const fallo of fallos) {
        console.error(`- ${fallo.file} [${fallo.stage}]: ${fallo.cause}`);
      }
      process.exitCode = 1;
    }
  } finally {
    await client.end();
  }
}

// ---------------------------------------------------------------------------
// Programa principal
// ---------------------------------------------------------------------------

async function main() {
  const options = parseArgs(process.argv);
  if (options.help) {
    console.log(USAGE);
    return;
  }
  loadEnvFile(path.join(toolDir, '.env'));
  const config = resolveConfig();

  if (options.audit) {
    await runAudit(options, config);
    return;
  }
  if (options.dryRun) {
    await runDryRun(options, config);
    return;
  }
  await runImport(options, config);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
