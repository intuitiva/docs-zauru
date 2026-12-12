#!/usr/bin/env node
/**
 * import_tutorials.mjs — Crea la base rag (si no existe), la tabla data,
 * carga los Markdown de docs/ en las columnas content y metadata (path,
 * title, sidebar_label, sidebar_position, embedding_hash y embedding_model)
 * y pide los embeddings que faltan a EMBEDDING_URL. EMBEDDING_SERVER elige
 * el formato: llamafile ({"content"}) o lmstudio ({"input"}).
 *
 * Uso:
 *   node import_tutorials.mjs
 *   bun import_tutorials.mjs
 *   DOCS_PATH=/ruta/a/docs node import_tutorials.mjs
 *
 * Opciones:
 *   --help                Muestra esta ayuda y sale
 *   --path a.md,b.md       Procesa solo las rutas relativas a docs/ (separadas
 *                         por comas); omite el DELETE de limpieza
 *   --force-embeddings     Regenera los embeddings de las filas seleccionadas
 *                         en esta misma corrida
 *   --audit               Solo comprueba consistencia (no escribe nada)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import pg from 'pg';

const { Client } = pg;

const toolDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(toolDir, '../..');

loadEnv(path.join(toolDir, '.env'));

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  if (typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envPath);
    return;
  }
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    if (/^[A-Z0-9_]+$/.test(key) && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function env(name, fallback) {
  const value = process.env[name];
  if (value === undefined || value.length === 0) return fallback;
  return value;
}

const USAGE = `Uso: node import_tutorials.mjs [opciones]

Opciones:
  --help                Muestra esta ayuda y sale
  --path a.md,b.md       Procesa solo las rutas relativas a docs/ (separadas
                        por comas); omite el DELETE de limpieza
  --force-embeddings     Regenera los embeddings de las filas seleccionadas
                        en esta misma corrida
  --audit               Solo comprueba consistencia (no escribe nada)

Sin opciones se procesan todos los archivos .md de docs/.
`;

function normalizeRelPath(value) {
  return value.trim().replace(/\\/g, '/').replace(/^\.\//, '');
}

function parseArgs(argv) {
  const options = { paths: null, forceEmbeddings: false, audit: false, help: false };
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
    } else if (arg === '--force-embeddings') {
      options.forceEmbeddings = true;
    } else if (arg === '--audit') {
      options.audit = true;
    } else {
      throw new Error(`Opción desconocida: ${arg}. Usa --help para ver el uso`);
    }
  }
  if (rawPaths.length > 0) {
    options.paths = Array.from(new Set(rawPaths.map(normalizeRelPath).filter((item) => item.length > 0)));
  }
  return options;
}

function quoteIdent(identifier) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(identifier)) {
    throw new Error(`Identificador SQL inválido: ${identifier}`);
  }
  return `"${identifier}"`;
}

function unquoteYamlString(value) {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

function parseDocument(raw, relPath) {
  const lines = raw.split('\n');
  if (lines[0]?.trim() !== '---') {
    throw new Error(`${relPath}: falta el front matter`);
  }

  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i]?.trim() === '---') {
      end = i;
      break;
    }
  }
  if (end === -1) {
    throw new Error(`${relPath}: el front matter no cierra`);
  }

  const fields = {};
  for (const line of lines.slice(1, end)) {
    const trimmed = line.trim();
    if (trimmed.length === 0 || trimmed.startsWith('#')) continue;
    const colon = line.indexOf(':');
    if (colon === -1) {
      throw new Error(`${relPath}: línea de front matter inválida: ${line}`);
    }
    const key = line.slice(0, colon).trim();
    fields[key] = line.slice(colon + 1).trim();
  }

  const title = fields.title === undefined ? '' : unquoteYamlString(fields.title);
  const sidebarLabel =
    fields.sidebar_label === undefined ? '' : unquoteYamlString(fields.sidebar_label);
  const positionRaw = fields.sidebar_position;
  if (title.length === 0) throw new Error(`${relPath}: falta title`);
  if (sidebarLabel.length === 0) throw new Error(`${relPath}: falta sidebar_label`);
  if (positionRaw !== undefined && !/^-?\d+(\.\d+)?$/.test(positionRaw)) {
    throw new Error(`${relPath}: sidebar_position inválido (${positionRaw})`);
  }

  const content = lines
    .slice(end + 1)
    .join('\n')
    .replace(/^\n+/, '');

  return {
    content,
    metadata: {
      path: relPath,
      title,
      sidebar_label: sidebarLabel,
      // JSONB no distingue enteros de decimales; se conserva el número tal
      // cual porque hay tutoriales con posiciones 0.5, 0.75, 2.5, etc.
      sidebar_position: positionRaw === undefined ? 0 : Number(positionRaw),
    },
  };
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

function clientConfig(database) {
  const password = process.env.PGPASSWORD;
  return {
    host: process.env.PGHOST || undefined,
    port: Number(env('PGPORT', '5432')),
    user: env('PGUSER', 'finanzas'),
    password: password === undefined || password.length === 0 ? undefined : password,
    database,
  };
}

async function ensureDatabase(database) {
  const admin = new Client(clientConfig(env('PGADMIN_DATABASE', 'postgres')));
  await admin.connect();
  try {
    const existing = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [database]);
    if ((existing.rowCount ?? 0) > 0) {
      console.log(`Base de datos existente: ${database}`);
      return;
    }
    await admin.query(`CREATE DATABASE ${quoteIdent(database)}`);
    console.log(`Base de datos creada: ${database}`);
  } finally {
    await admin.end();
  }
}

const SCHEMA_SQL = `
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS data (
  id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  content text NOT NULL,
  metadata jsonb NOT NULL,
  embedding vector(1024)
);

CREATE UNIQUE INDEX IF NOT EXISTS data_path_uidx ON data ((metadata->>'path'));
CREATE INDEX IF NOT EXISTS data_content_trgm_idx ON data USING gin (content gin_trgm_ops);
`;

const EXPECTED_COLUMNS = ['id', 'content', 'metadata', 'embedding'];

async function assertCompatibleSchema(client) {
  const existing = await client.query(
    `SELECT column_name
       FROM information_schema.columns
      WHERE table_schema = current_schema() AND table_name = 'data'`,
  );
  if (existing.rows.length === 0) return;

  const columns = new Set(existing.rows.map((row) => row.column_name));
  const missing = EXPECTED_COLUMNS.filter((column) => !columns.has(column));
  if (missing.length === 0) return;

  throw new Error(
    `La tabla data existe con un esquema anterior (faltan: ${missing.join(', ')}). ` +
      'Bórrala con DROP TABLE data; y vuelve a ejecutar el script.',
  );
}

const EMBEDDING_DIM = 1024;
const EMBEDDING_CONCURRENCY = 4;

// El texto para el embedding es exactamente title + "\n\n" + content.
function embeddingText(title, content) {
  return `${title}\n\n${content}`;
}

function embeddingHash(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) {
    return `${error.message}: ${cause.message}`;
  }
  return error.message;
}

function isNumberVector(value) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === 'number')
  );
}

function embeddingVector(value, server) {
  let vector = value;
  if (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((row) => isNumberVector(row))
  ) {
    vector = value[value.length - 1];
  }
  if (!isNumberVector(vector)) {
    throw new Error(`${server} no devolvió un vector de números`);
  }
  return vector;
}

function embeddingFromLlamafile(payload) {
  if (isNumberVector(payload) || (Array.isArray(payload) && payload.every((row) => isNumberVector(row)))) {
    return embeddingVector(payload, 'llamafile');
  }

  const row = Array.isArray(payload) ? payload[0] : payload;
  if (!row || typeof row !== 'object' || Array.isArray(row) || !('embedding' in row)) {
    throw new Error('llamafile no devolvió un campo embedding');
  }
  return embeddingVector(row.embedding, 'llamafile');
}

function embeddingFromLmstudio(payload) {
  const data =
    payload && typeof payload === 'object' && !Array.isArray(payload) ? payload.data : undefined;
  const embedding = Array.isArray(data) ? data[0]?.embedding : undefined;
  if (!isNumberVector(embedding)) {
    throw new Error('LM Studio no devolvió data[0].embedding');
  }
  return embedding;
}

async function postEmbedding(url, body) {
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120_000),
    });
  } catch (error) {
    throw new Error(`no se pudo conectar con ${url} (${errorMessage(error)})`);
  }

  if (!response.ok) {
    const text = await response.text();
    const detail = text.trim().slice(0, 300);
    throw new Error(`HTTP ${response.status}${detail.length > 0 ? `: ${detail}` : ''}`);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new Error(`la respuesta no es JSON (${errorMessage(error)})`);
  }
}

async function fetchLlamafileEmbedding(url, content) {
  const payload = await postEmbedding(url, { content });
  return checkedEmbedding(embeddingFromLlamafile(payload));
}

async function fetchLmstudioEmbedding(url, content) {
  const body = { input: content };
  const model = env('EMBEDDING_MODEL', '');
  if (model.length > 0) body.model = model;
  const payload = await postEmbedding(url, body);
  return checkedEmbedding(embeddingFromLmstudio(payload));
}

function checkedEmbedding(vector) {
  if (vector.length !== EMBEDDING_DIM) {
    throw new Error(`dimensión ${vector.length}, se esperaba ${EMBEDDING_DIM}`);
  }
  if (!vector.every((value) => Number.isFinite(value))) {
    throw new Error('el vector contiene valores no numéricos');
  }
  return vector;
}

function embeddingClient() {
  const server = env('EMBEDDING_SERVER', '').trim().toLowerCase();
  switch (server) {
    case 'llamafile':
      return { name: 'llamafile', fetchEmbedding: fetchLlamafileEmbedding };
    case 'lmstudio':
      return { name: 'lmstudio', fetchEmbedding: fetchLmstudioEmbedding };
    default:
      throw new Error(
        `EMBEDDING_SERVER inválido (${server.length === 0 ? 'ausente' : server}). Usa llamafile o lmstudio`,
      );
  }
}

// Procesa filas con un pool de concurrencia fijo, manteniendo el orden de
// salida determinista por finalización (cada worker toma el siguiente índice).
async function runWithConcurrency(items, limit, worker) {
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next;
      next += 1;
      await worker(items[index], index);
    }
  }
  const workers = [];
  for (let i = 0; i < Math.min(limit, items.length); i += 1) {
    workers.push(run());
  }
  await Promise.all(workers);
}

async function fillEmbeddings(client, url, fetchEmbedding, paths) {
  const where = paths
    ? "WHERE embedding IS NULL AND metadata->>'path' = ANY($1::text[])"
    : 'WHERE embedding IS NULL';
  const params = paths ? [paths] : [];
  const pending = await client.query(
    `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title, content
       FROM data
       ${where}
       ORDER BY metadata->>'path'`,
    params,
  );
  const rows = pending.rows;
  if (rows.length === 0) {
    console.log('Embeddings al día: no hay filas con embedding NULL');
    return;
  }

  console.log(`Calculando embeddings: ${rows.length} filas en ${url}`);
  let filled = 0;
  const failed = [];
  await runWithConcurrency(rows, EMBEDDING_CONCURRENCY, async (row) => {
    if (row.content.trim().length === 0) {
      console.log(`Sin texto, se omite: ${row.path}`);
      return;
    }

    let vector;
    try {
      vector = await fetchEmbedding(url, embeddingText(row.title, row.content));
    } catch (error) {
      const reason = errorMessage(error);
      failed.push({ path: row.path, reason });
      console.error(`Embedding vacío (error), se continúa: ${row.path} — ${reason}`);
      return;
    }

    await client.query('UPDATE data SET embedding = $1::vector WHERE id = $2', [
      `[${vector.join(',')}]`,
      row.id,
    ]);
    filled += 1;
    console.log(`Embedding ${filled}/${rows.length}: ${row.path}`);
  });
  console.log(`Embeddings listos: ${filled}`);
  if (failed.length === 0) return;

  console.error(`Embeddings vacíos por error (${failed.length}). Quedaron en NULL:`);
  for (const item of failed) {
    console.error(`- ${item.path}: ${item.reason}`);
  }
  process.exitCode = 1;
}

const UPSERT_SQL = `
INSERT INTO data (content, metadata)
VALUES ($1, $2::jsonb)
ON CONFLICT ((metadata->>'path')) DO UPDATE
SET content = EXCLUDED.content,
    metadata = EXCLUDED.metadata,
    embedding = CASE
      WHEN data.metadata->>'embedding_hash' IS DISTINCT FROM EXCLUDED.metadata->>'embedding_hash'
        OR data.metadata->>'embedding_model' IS DISTINCT FROM EXCLUDED.metadata->>'embedding_model'
      THEN NULL
      ELSE data.embedding
    END
`;

const AUDIT_THRESHOLD = 0.98;

async function runAudit(options) {
  const database = env('PGDATABASE', 'rag');
  const embeddingUrl = env('EMBEDDING_URL', '');
  if (embeddingUrl.length === 0) {
    console.log('EMBEDDING_URL vacío: no se puede auditar');
    process.exitCode = 1;
    return;
  }

  const embeddings = embeddingClient();
  console.log(`Auditando consistencia de embeddings en ${embeddingUrl}`);
  console.log(`Modelo: ${env('EMBEDDING_MODEL', '')}`);

  const client = new Client(clientConfig(database));
  await client.connect();
  try {
    const where = options.paths ? "WHERE metadata->>'path' = ANY($1::text[])" : '';
    const params = options.paths ? [options.paths] : [];
    const result = await client.query(
      `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title, content,
              embedding IS NULL AS sin_embedding
         FROM data
         ${where}
         ORDER BY metadata->>'path'`,
      params,
    );
    const rows = result.rows;
    const nullRows = rows.filter((row) => row.sin_embedding);
    const withEmbedding = rows.filter((row) => !row.sin_embedding);

    const similarities = new Map();
    await runWithConcurrency(withEmbedding, EMBEDDING_CONCURRENCY, async (row) => {
      let vector;
      try {
        vector = await embeddings.fetchEmbedding(embeddingUrl, embeddingText(row.title, row.content));
      } catch (error) {
        console.error(`Error al recalcular el embedding de ${row.path}: ${errorMessage(error)}`);
        similarities.set(row.id, null);
        return;
      }
      const comparison = await client.query(
        'SELECT 1 - (embedding <=> $1::vector) AS similitud FROM data WHERE id = $2',
        [`[${vector.join(',')}]`, row.id],
      );
      similarities.set(row.id, comparison.rows[0].similitud);
    });

    const inconsistent = [];
    let confirmed = 0;
    let failed = 0;
    for (const row of withEmbedding) {
      const similarity = similarities.get(row.id);
      if (similarity === undefined || similarity === null) {
        failed += 1;
      } else if (similarity < AUDIT_THRESHOLD) {
        inconsistent.push({ path: row.path, id: row.id, similarity });
      } else {
        confirmed += 1;
      }
    }

    console.log('\nResumen de la auditoría');
    console.log(`Filas con embedding NULL: ${nullRows.length}`);
    console.log(`Filas con embedding: ${withEmbedding.length}`);
    console.log(`Discrepancias (coseno < ${AUDIT_THRESHOLD}): ${inconsistent.length}`);
    console.log(`Correspondencias correctas: ${confirmed}`);
    console.log(`Errores de recálculo: ${failed}`);

    if (nullRows.length > 0) {
      console.log('\nFilas con embedding NULL:');
      for (const row of nullRows) {
        console.log(`- ${row.path} (id: ${row.id})`);
      }
    }

    if (inconsistent.length > 0) {
      console.log('\nInconsistentes (coseno < 0.98):');
      for (const item of inconsistent) {
        console.log(`- ${item.path} (id: ${item.id}, similitud: ${item.similarity.toFixed(6)})`);
      }
    }

    if (nullRows.length > 0 || inconsistent.length > 0 || failed > 0) {
      process.exitCode = 1;
    }
    if (nullRows.length === 0 && inconsistent.length === 0 && failed === 0) {
      console.log(`\nauditoría OK: ${confirmed} embeddings consistentes`);
    }
  } finally {
    await client.end();
  }
}

async function main() {
  const options = parseArgs(process.argv);
  if (options.help) {
    console.log(USAGE);
    return;
  }

  if (options.audit) {
    await runAudit(options);
    return;
  }

  const database = env('PGDATABASE', 'rag');
  const docsPath =
    process.env.DOCS_PATH !== undefined && process.env.DOCS_PATH.length > 0
      ? path.resolve(process.env.DOCS_PATH)
      : path.join(repoRoot, 'docs');

  if (!fs.existsSync(docsPath)) {
    throw new Error(`No existe la carpeta de documentación: ${docsPath}`);
  }

  await ensureDatabase(database);

  const client = new Client(clientConfig(database));
  await client.connect();
  try {
    await assertCompatibleSchema(client);
    await client.query(SCHEMA_SQL);

    let files = await collectMarkdown(docsPath);
    if (options.paths) {
      const wanted = new Set(options.paths);
      files = files.filter((file) => wanted.has(file.relPath));
      if (files.length === 0) {
        throw new Error(`Ningún archivo coincide con --path: ${options.paths.join(', ')}`);
      }
    }
    if (files.length === 0) {
      throw new Error(`No se encontraron archivos .md en ${docsPath}`);
    }
    console.log(`Encontrados ${files.length} archivos .md`);

    await client.query('BEGIN');
    try {
      const paths = [];
      for (const file of files) {
        const raw = await fs.promises.readFile(file.fullPath, 'utf8');
        const doc = parseDocument(raw, file.relPath);
        doc.metadata.embedding_model = env('EMBEDDING_MODEL', '');
        doc.metadata.embedding_hash = embeddingHash(
          embeddingText(doc.metadata.title, doc.content),
        );
        await client.query(UPSERT_SQL, [doc.content, JSON.stringify(doc.metadata)]);
        paths.push(doc.metadata.path);
        console.log(`Insertado: ${file.relPath}`);
      }

      // El DELETE de limpieza solo tiene sentido en corridas completas: con
      // --path se borrarían las filas que no están en la lista de esta corrida.
      if (!options.paths) {
        await client.query(
          "DELETE FROM data WHERE NOT (metadata->>'path' = ANY($1::text[]))",
          [paths],
        );
      }
      await client.query('COMMIT');
      console.log(`Listo: ${paths.length} tutoriales en ${database}.data`);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    }

    if (options.forceEmbeddings) {
      const where = options.paths
        ? "WHERE metadata->>'path' = ANY($1::text[])"
        : '';
      const params = options.paths ? [options.paths] : [];
      const forced = await client.query(`UPDATE data SET embedding = NULL ${where}`, params);
      console.log(`Forzado: ${forced.rowCount} filas con embedding NULL`);
    }

    const embeddingUrl = env('EMBEDDING_URL', '');
    if (embeddingUrl.length === 0) {
      console.log('EMBEDDING_URL vacío: los embeddings quedan en NULL');
    } else {
      const embeddings = embeddingClient();
      console.log(`Servidor de embeddings: ${embeddings.name}`);
      await fillEmbeddings(client, embeddingUrl, embeddings.fetchEmbedding, options.paths);
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
