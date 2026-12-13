#!/usr/bin/env node
/**
 * test_rag.mjs — Suite de salud del RAG documental.
 *
 * Cinco checks independientes, cada uno con su propio diagnóstico:
 *   1. Conexión y esquema (tabla data, extensiones, columnas nuevas e índice único).
 *   2. Cobertura de embeddings (ninguna fila con embedding NULL).
 *   3. Consistencia contra el servidor de embeddings (muestra de las 4 filas más
 *      largas + la ruta fija): capacidad del contexto y similitud finita, con la
 *      función compartida de embed_client y el guard de capacidad.
 *   4. Relevancia vectorial Top 10 pura (coseno, sin RRF ni deduplicación):
 *      posición/cobertura en top 1/3/10 y evidencia por contenido de fragmento.
 *   5. Diagnóstico híbrido (RRF k=60, semántica + léxica + trígramos).
 *
 * El texto a vectorizar se construye con embeddingInputText de
 * lib/embed_client.mjs (la función compartida por importación, auditoría y
 * pruebas). Todos los checks son de solo lectura: no escriben nada en la base.
 *
 * Uso:
 *   node test_rag.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { CASES as CASOS_RELEVANCIA, FEL_CASES, formatCuts, scoreRetrieved } from './lib/retrieval_cases.mjs';
import {
  embeddingInputText,
  fetchEmbeddingVector,
  createCapacityGuard,
} from './lib/embed_client.mjs';

const { Client } = pg;

const toolDir = path.dirname(fileURLToPath(import.meta.url));

loadEnv(path.join(toolDir, '.env'));

// ---------------------------------------------------------------------------
// Configuración y utilidades (mismo patrón que import_tutorials.mjs)
// ---------------------------------------------------------------------------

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

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) {
    return `${error.message}: ${cause.message}`;
  }
  return error.message;
}

// ---------------------------------------------------------------------------
// Constantes de las pruebas
// ---------------------------------------------------------------------------

const COSINE_THRESHOLD = 0.98; // similitud mínima para dar una fila por buena
const RRF_K = 60; // constante de la fusión recíproca
const POOL = 10; // top de cada lista (semántica, léxica y trígram) que entra a la fusión
const TOP_ESPERADO = 3; // el path esperado debe quedar en el top 3 de la fusión
const TOP_VECTORIAL = 10; // n8n usa Limit=10: el top vectorial es puro, sin RRF ni dedup

// Muestra de control para el check 3: las 4 filas con mayor length(content)
// más esta ruta fija, para detectar regresiones de vectores desactualizados.
const RUTA_FIJA_MUESTRA = 'ventas/facturas-electronicas-en-guatemala.md';

// ---------------------------------------------------------------------------
// Consultas SQL de solo lectura
// ---------------------------------------------------------------------------

const SQL_EXTENSIONES = 'SELECT extname FROM pg_extension';
const SQL_COLUMNAS = `SELECT column_name FROM information_schema.columns
   WHERE table_schema = 'public' AND table_name = 'data'`;
const SQL_INDICES_UNICOS = `SELECT indexname, indexdef FROM pg_indexes
   WHERE schemaname = 'public' AND tablename = 'data'`;
const SQL_CONTEO = 'SELECT count(*)::int AS total, count(*) FILTER (WHERE embedding IS NULL)::int AS sin_embedding FROM data';
const SQL_EJEMPLOS_SIN_EMBEDDING =
  'SELECT source_path, chunk_key FROM data WHERE embedding IS NULL ORDER BY source_path, chunk_key LIMIT 10';

// Columnas de identidad y tipo que todo SELECT de recuperación debe proyectar.
// Se proyecta el objeto metadata completo para que el check 3 reconstruya el
// texto jerárquico con embeddingInputText({ title, section, subsection, content }).
const COLUMNAS_RECUPERACION = `id, source_path, chunk_key, chunk_type, chunk_index, metadata, content`;

// Muestra de consistencia: las 4 filas con mayor length(content) (desempate
// determinista por source_path y chunk_key). La ruta fija se consulta aparte.
const SQL_MUESTRA_LARGA = `SELECT ${COLUMNAS_RECUPERACION}
   FROM data
  ORDER BY length(content) DESC, source_path, chunk_key
   LIMIT 4`;
const SQL_RUTA_FIJA = `SELECT ${COLUMNAS_RECUPERACION}
   FROM data
  WHERE source_path = $1`;

// Comparación de un vector re-pedido contra el vector guardado de la fila.
const SQL_SIMILITUD = 'SELECT 1 - (embedding <=> $1::vector) AS similitud FROM data WHERE id = $2';

// Búsqueda vectorial pura (como n8n con Limit=10): coseno, sin RRF ni dedup.
// Se proyecta content para que la evidencia se evalúe por el contenido de los
// fragmentos, no sólo por la ruta ni por un título elegido por el modelo.
const SQL_VECTORIAL = `SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title,
       content,
       1 - (embedding <=> $1::vector) AS sim
   FROM data
  WHERE embedding IS NOT NULL
  ORDER BY embedding <=> $1::vector
  LIMIT $2`;

// Búsqueda léxica: top POOL por ts_rank_cd sobre title + content.
const SQL_LEXICA = `SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title,
       ts_rank_cd(to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content),
                  plainto_tsquery('spanish', $1), 2) AS rank
   FROM data
  WHERE to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content)
        @@ plainto_tsquery('spanish', $1)
  ORDER BY rank DESC
  LIMIT $2`;

// Búsqueda híbrida semántica: top POOL por coseno.
const SQL_SEMANTICA = `SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title,
       1 - (embedding <=> $1::vector) AS sim
   FROM data
  WHERE embedding IS NOT NULL
  ORDER BY embedding <=> $1::vector
  LIMIT $2`;

// Similitud trigram (pg_trgm) sobre el título. Umbral fijo 0.15 para no
// depender del ajuste pg_trgm.similarity_threshold de la sesión.
const SQL_TRIGRAM = `SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title,
       similarity(metadata->>'title', $1) AS sim
   FROM data
  WHERE similarity(metadata->>'title', $1) > 0.15
  ORDER BY sim DESC
  LIMIT $2`;

// ---------------------------------------------------------------------------
// Helpers de formato
// ---------------------------------------------------------------------------

const OK = '✓';
const FAIL = '✗';

function encabezado(titulo) {
  return `── ${titulo} ${'─'.repeat(Math.max(0, 56 - titulo.length))}`;
}

function fusionar(...listas) {
  const scores = new Map();
  const filas = new Map();
  const agregar = (lista) => {
    lista.forEach((fila, indice) => {
      const rango = indice + 1;
      const actual =
        scores.get(fila.id) ??
        {
          id: fila.id,
          path: fila.path,
          chunkKey: fila.chunk_key,
          chunkType: fila.chunk_type,
          title: fila.title,
          score: 0,
        };
      actual.score += 1 / (RRF_K + rango);
      scores.set(fila.id, actual);
      if (!filas.has(fila.id)) filas.set(fila.id, fila);
    });
  };
  for (const lista of listas) agregar(lista.slice(0, POOL));
  return [...scores.values()]
    .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path))
    .map((fila, indice) => ({
      posicion: indice + 1,
      path: filas.get(fila.id).path,
      chunkKey: filas.get(fila.id).chunk_key,
      chunkType: filas.get(fila.id).chunk_type,
      title: filas.get(fila.id).title,
      score: fila.score,
    }));
}

// ---------------------------------------------------------------------------
// Check 1 — Conexión y esquema
// ---------------------------------------------------------------------------

const COLUMNAS_ESPERADAS = [
  'source_path',
  'chunk_key',
  'chunk_type',
  'chunk_index',
  'source_hash',
  'plan',
  'plan_hash',
  'summary_hash',
  'summary_model',
  'embedding_hash',
  'embedding_model',
  'updated_at',
];

async function check1(client) {
  const lineas = [];
  let pass = true;

  // La tabla data existe.
  const { rows: tablas } = await client.query("SELECT to_regclass('public.data') AS tabla");
  const existeTabla = tablas[0]?.tabla !== null && tablas[0]?.tabla !== undefined;
  lineas.push(`${existeTabla ? OK : FAIL} tabla data: ${existeTabla ? 'existe' : 'NO existe'}`);
  if (!existeTabla) {
    return { pass: false, lineas };
  }

  // Las extensiones pg_trgm y vector están instaladas.
  const { rows: extensiones } = await client.query(SQL_EXTENSIONES);
  const instaladas = new Set(extensiones.map((row) => row.extname));
  for (const ext of ['pg_trgm', 'vector']) {
    const hay = instaladas.has(ext);
    if (!hay) pass = false;
    lineas.push(`${hay ? OK : FAIL} extensión ${ext}: ${hay ? 'instalada' : 'FALTA'}`);
  }

  // Las columnas nuevas del contrato (PLAN.md §3, INTERFACES.md §10).
  const { rows: columnas } = await client.query(SQL_COLUMNAS);
  const presentes = new Set(columnas.map((row) => row.column_name));
  const faltantes = COLUMNAS_ESPERADAS.filter((columna) => !presentes.has(columna));
  if (faltantes.length > 0) pass = false;
  lineas.push(
    faltantes.length === 0
      ? `${OK} columnas nuevas: las ${COLUMNAS_ESPERADAS.length} del contrato presentes`
      : `${FAIL} columnas faltantes: ${faltantes.join(', ')}`,
  );

  // El índice único (source_path, chunk_key).
  const { rows: indices } = await client.query(SQL_INDICES_UNICOS);
  const uidx = indices.find((row) => row.indexname === 'data_source_key_uidx');
  const definicion = uidx?.indexdef ?? '';
  const columnasIndice = /source_path[\s\S]*chunk_key|chunk_key[\s\S]*source_path/.test(definicion);
  const indiceOk = uidx !== undefined && columnasIndice;
  if (!indiceOk) pass = false;
  lineas.push(
    indiceOk
      ? `${OK} índice único data_source_key_uidx: ${definicion}`
      : `${FAIL} índice único data_source_key_uidx: ${uidx === undefined ? 'NO existe' : `definición inesperada: ${definicion}`}`,
  );

  // Total de filas.
  const { rows: conteo } = await client.query(SQL_CONTEO);
  lineas.push(`total de filas en data: ${conteo[0].total}`);

  return { pass, lineas };
}

// ---------------------------------------------------------------------------
// Check 2 — Cobertura de embeddings
// ---------------------------------------------------------------------------

async function check2(client) {
  const { rows: conteo } = await client.query(SQL_CONTEO);
  const { total, sin_embedding } = conteo[0];

  if (sin_embedding === 0) {
    return {
      pass: true,
      lineas: [`${OK} cobertura de embeddings: ${total} de ${total} filas tienen vector`],
    };
  }

  const { rows: ejemplos } = await client.query(SQL_EJEMPLOS_SIN_EMBEDDING);
  const lineas = [
    `${FAIL} cobertura de embeddings: ${sin_embedding} de ${total} filas con embedding NULL`,
    'primeras (source_path, chunk_key) ofendidas:',
    ...ejemplos.map((row) => `  - (${row.source_path}, ${row.chunk_key})`),
  ];
  return { pass: false, lineas };
}

// ---------------------------------------------------------------------------
// Check 3 — Consistencia contra el servidor (función compartida)
// ---------------------------------------------------------------------------

async function check3(client, url, server, model) {
  // Muestra: las 4 filas con mayor length(content) más la ruta fija, sin duplicar.
  const { rows: largas } = await client.query(SQL_MUESTRA_LARGA);
  const { rows: fijas } = await client.query(SQL_RUTA_FIJA, [RUTA_FIJA_MUESTRA]);

  const porId = new Map();
  for (const row of [...largas, ...fijas]) {
    if (!porId.has(row.id)) porId.set(row.id, row);
  }
  const muestra = [...porId.values()];

  if (muestra.length === 0) {
    return { pass: false, lineas: [`${FAIL} la muestra de consistencia está vacía`] };
  }

  // Guard de capacidad: lee los metadatos de modelos del servidor una sola vez y
  // expone count(text) vía POST /tokenize del MISMO servidor que vectoriza.
  const lineas = [];
  let guard;
  try {
    guard = await createCapacityGuard({ url, server, model });
  } catch (error) {
    return {
      pass: false,
      lineas: [`${FAIL} no se pudo leer la capacidad del servidor (${errorMessage(error)})`],
    };
  }
  lineas.push(`  capacidad del servidor: ${guard.maxTokens} tokens (modelo ${guard.model})`);

  let buenas = 0;
  for (const row of muestra) {
    const texto = embeddingInputText({
      title: row.metadata?.title ?? '',
      section: row.metadata?.section ?? '',
      subsection: row.metadata?.subsection ?? '',
      content: row.content,
    });

    // Capacidad: el texto debe caber en el contexto del servidor. Si se trunca,
    // el vector no representa el texto completo y la comparación no es válida.
    let tokens;
    try {
      tokens = await guard.count(texto);
    } catch (error) {
      lineas.push(`  ${FAIL} ${row.source_path}: el servidor no tokenizó (${errorMessage(error)})`);
      continue;
    }
    const cabe = tokens <= guard.maxTokens;

    let vector;
    try {
      vector = await fetchEmbeddingVector({ url, server, model, text: texto });
    } catch (error) {
      lineas.push(`  ${FAIL} ${row.source_path}: el servidor no respondió (${errorMessage(error)})`);
      continue;
    }

    const { rows: sim } = await client.query(SQL_SIMILITUD, [
      `[${vector.join(',')}]`,
      row.id,
    ]);
    const similitud = Number(sim[0].similitud);
    const finita = Number.isFinite(similitud);
    const buena = cabe && finita && similitud >= COSINE_THRESHOLD;
    if (buena) buenas += 1;
    lineas.push(
      `  ${buena ? OK : FAIL} ${row.source_path} (${row.chunk_key}): ${tokens} tokens${cabe ? '' : ` (excede ${guard.maxTokens})`}, ` +
        `coseno ${finita ? similitud.toFixed(6) : 'no finito'} (umbral ${COSINE_THRESHOLD})`,
    );
  }

  const pass = buenas === muestra.length;
  lineas.push(
    `${pass ? OK : FAIL} consistencia: ${buenas} de ${muestra.length} filas por encima del umbral`,
  );
  return { pass, lineas };
}

// ---------------------------------------------------------------------------
// Check 4 — Relevancia vectorial Top 10 pura (coseno, sin RRF ni dedup)
// ---------------------------------------------------------------------------

async function check4(client, url, server, model) {
  const lineas = [];
  const cases = [...CASOS_RELEVANCIA, ...FEL_CASES];
  let buenas = 0;

  for (const caso of cases) {
    let vector;
    try {
      vector = await fetchEmbeddingVector({ url, server, model, text: caso.query });
    } catch (error) {
      lineas.push(`  ${FAIL} "${caso.query}": el servidor no respondió (${errorMessage(error)})`);
      continue;
    }

    const { rows: resultados } = await client.query(SQL_VECTORIAL, [
      `[${vector.join(',')}]`,
      TOP_VECTORIAL,
    ]);

    const score = scoreRetrieved(caso, resultados);
    // Las consultas de FEL requieren todas sus cláusulas técnicas. Las
    // históricas toleran la falta de una frase auxiliar.
    const required = caso.evidence.length - (FEL_CASES.includes(caso) ? 0 : 1);
    const ok = score.cuts.at(-1).evidence >= required;
    if (ok) buenas += 1;
    lineas.push(
      `  ${ok ? OK : FAIL} "${caso.query}": primera ruta ${score.position ?? 'fuera del Top 10'}; ${formatCuts(score, caso.evidence.length)}`,
    );
  }

  const pass = buenas === cases.length;
  lineas.push(
    `${pass ? OK : FAIL} relevancia vectorial: ${buenas} de ${cases.length} consultas con evidencia suficiente en Top ${TOP_VECTORIAL}`,
  );
  return { pass, lineas };
}

// ---------------------------------------------------------------------------
// Check 5 — Diagnóstico híbrido (RRF k=60, semántica + léxica + trígramos)
// ---------------------------------------------------------------------------

async function check5(client, url, server, model) {
  const lineas = [];
  let buenas = 0;

  for (const caso of CASOS_RELEVANCIA) {
    let vector;
    try {
      vector = await fetchEmbeddingVector({ url, server, model, text: caso.query });
    } catch (error) {
      lineas.push(`  ${FAIL} "${caso.query}": el servidor no respondió (${errorMessage(error)})`);
      continue;
    }

    const { rows: semanticos } = await client.query(SQL_SEMANTICA, [
      `[${vector.join(',')}]`,
      POOL,
    ]);
    const { rows: lexicos } = await client.query(SQL_LEXICA, [caso.query, POOL]);
    const { rows: trigramos } = await client.query(SQL_TRIGRAM, [caso.query, POOL]);

    const hibrida = fusionar(semanticos, lexicos, trigramos);
    const indice = hibrida.findIndex((fila) => fila.path === caso.path);
    const top1 = hibrida[0];

    if (indice >= 0 && indice < TOP_ESPERADO) {
      buenas += 1;
      lineas.push(
        `  ${OK} "${caso.query}": ${caso.path} en el puesto ${indice + 1}; top 1: ${top1?.path ?? '(sin resultados)'} [${top1?.chunkType ?? '?'}/${top1?.chunkKey ?? '?'}]`,
      );
    } else {
      const lugar = indice >= 0 ? `puesto ${indice + 1}` : 'fuera del ranking';
      lineas.push(
        `  ${FAIL} "${caso.query}": ${caso.path} ${lugar} (esperado top ${TOP_ESPERADO}); top 1: ${top1?.path ?? '(sin resultados)'}`,
      );
    }
  }

  const pass = buenas === CASOS_RELEVANCIA.length;
  lineas.push(
    `${pass ? OK : FAIL} relevancia híbrida: ${buenas} de ${CASOS_RELEVANCIA.length} consultas con el path esperado en el top ${TOP_ESPERADO}`,
  );
  return { pass, lineas };
}

// ---------------------------------------------------------------------------
// Programa principal
// ---------------------------------------------------------------------------

async function main() {
  const database = env('PGDATABASE', 'rag');
  const embeddingUrl = env('EMBEDDING_URL', '');
  const embeddingServer = env('EMBEDDING_SERVER', '');
  const embeddingModel = env('EMBEDDING_MODEL', '');

  console.log('Suite de salud del RAG documental — evidencia por contenido de fragmento');
  console.log(`  base: ${database} · servidor: ${embeddingServer || '(sin servidor)'} · modelo: ${embeddingModel || '(predeterminado)'}`);
  console.log(`  coseno puro, sin deduplicación (igual que n8n); sólo lectura de la base\n`);

  const client = new Client(clientConfig(database));
  await client.connect();

  const resultados = [];

  async function ejecutar(nombre, fn) {
    console.log(encabezado(nombre));
    try {
      const r = await fn();
      resultados.push({ nombre, ...r });
      for (const l of r.lineas) console.log(l);
    } catch (error) {
      const detalle = errorMessage(error);
      resultados.push({ nombre, pass: false, lineas: [`${FAIL} ${detalle}`] });
      console.log(`${FAIL} ${nombre}: ${detalle}`);
    }
  }

  const checksSinServidor = ['Check 3 — Consistencia contra el servidor', 'Check 4 — Relevancia vectorial Top 10', 'Check 5 — Diagnóstico híbrido'];

  try {
    await ejecutar('Check 1 — Conexión y esquema', () => check1(client));
    await ejecutar('Check 2 — Cobertura de embeddings', () => check2(client));

    if (embeddingUrl.length === 0) {
      const detalle = 'EMBEDDING_URL vacío: no se puede auditar contra el servidor';
      for (const nombre of checksSinServidor) {
        resultados.push({ nombre, pass: false, lineas: [`${FAIL} ${detalle}`] });
        console.log(encabezado(nombre));
        console.log(`${FAIL} ${detalle}`);
      }
    } else {
      await ejecutar('Check 3 — Consistencia contra el servidor', () =>
        check3(client, embeddingUrl, embeddingServer, embeddingModel),
      );
      await ejecutar('Check 4 — Relevancia vectorial Top 10', () =>
        check4(client, embeddingUrl, embeddingServer, embeddingModel),
      );
      await ejecutar('Check 5 — Diagnóstico híbrido', () =>
        check5(client, embeddingUrl, embeddingServer, embeddingModel),
      );
    }
  } finally {
    await client.end();
  }

  // Resumen final
  console.log(encabezado('Resumen'));
  let fallo = false;
  for (const r of resultados) {
    if (!r.pass) fallo = true;
    const primera = r.lineas.find((linea) => linea.trimStart().startsWith(FAIL)) ?? r.lineas[0] ?? '';
    console.log(`${r.pass ? OK : FAIL} ${r.nombre.replace(/^Check \d+ — /, '')}: ${primera.trim().replace(/^[✓✗]\s*/, '')}`);
  }

  if (fallo) {
    console.log('\nResultado: hay checks en FALLA');
    process.exitCode = 1;
  } else {
    console.log('\nResultado: todos los checks en orden');
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
