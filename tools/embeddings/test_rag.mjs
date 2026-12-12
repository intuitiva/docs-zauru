#!/usr/bin/env node
/**
 * test_rag.mjs — Suite de salud del RAG documental.
 *
 * Cuatro checks independientes, cada uno con su propio diagnóstico:
 *   1. Conexión y esquema (tabla data, extensiones pg_trgm y vector).
 *   2. Cobertura de embeddings (ninguna fila con embedding NULL).
 *   3. Consistencia contra el servidor de embeddings (muestra de 5 filas).
 *   4. Relevancia híbrida (RRF k=60) sobre 8 consultas de control.
 *
 * El texto que se embebe es exactamente title + "\n\n" + content, el mismo
 * contrato que usa import_tutorials.mjs. Todos los checks son de solo lectura:
 * no escriben nada en la base.
 *
 * Uso:
 *   node test_rag.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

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

// El texto para el embedding es exactamente title + "\n\n" + content.
function embeddingText(title, content) {
  return `${title}\n\n${content}`;
}

// ---------------------------------------------------------------------------
// Cliente de embeddings (llamafile / lmstudio), igual que el import
// ---------------------------------------------------------------------------

const EMBEDDING_DIM = 1024;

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
  if (
    isNumberVector(payload) ||
    (Array.isArray(payload) && payload.every((row) => isNumberVector(row)))
  ) {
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

// ---------------------------------------------------------------------------
// Constantes de las pruebas
// ---------------------------------------------------------------------------

const COSINE_THRESHOLD = 0.98; // similitud mínima para dar una fila por buena
const RRF_K = 60; // constante de la fusión recíproca
const POOL = 10; // top de cada lista (semántica, léxica y trigram) que entra a la fusión
const TOP_ESPERADO = 3; // el path esperado debe quedar en el top 3 de la fusión

// Muestra de control para el check 3: las 4 filas con mayor length(content)
// más esta ruta fija, para detectar regresiones de vectores desactualizados.
const RUTA_FIJA_MUESTRA = 'ventas/facturas-electronicas-en-guatemala.md';

// Suite de consultas para el check 4: consulta -> path esperado en el top 3.
const CASOS_RELEVANCIA = [
  { query: 'Factura Electrónica Guatemala', path: 'ventas/facturas-electronicas-en-guatemala.md' },
  { query: 'cómo crear una orden de compra', path: 'compras/ordenes-de-compra/crear-ordenes-de-compra.md' },
  { query: 'conciliación bancaria', path: 'contabilidad/conciliacion-bancaria.md' },
  { query: 'cambiar mi contraseña', path: 'configuraciones-de-mi-usuario/cambiar-mi-contrasena.md' },
  { query: 'registrar nota de crédito de compras', path: 'compras/registrar-notas-de-credito-en-compras.md' },
  { query: 'requisiciones de compra', path: 'compras/requisiciones-de-compra.md' },
  { query: 'centro de costos', path: 'contabilidad/centro-de-costos.md' },
  { query: 'facturar un caso de soporte', path: 'casos-de-soporte/casos-facturar-un-caso.md' },
];

// ---------------------------------------------------------------------------
// Consultas SQL de solo lectura
// ---------------------------------------------------------------------------

const SQL_EXTENSIONES = 'SELECT extname FROM pg_extension';
const SQL_CONTEO = 'SELECT count(*)::int AS total, count(*) FILTER (WHERE embedding IS NULL)::int AS sin_embedding FROM data';
const SQL_PATHS_SIN_EMBEDDING =
  "SELECT metadata->>'path' AS path FROM data WHERE embedding IS NULL ORDER BY metadata->>'path' LIMIT 10";

// Muestra de consistencia: las 4 filas con mayor length(content) (desempate
// determinista por path). La ruta fija se consulta aparte.
const SQL_MUESTRA_LARGA = `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title, content
   FROM data
   ORDER BY length(content) DESC, metadata->>'path'
   LIMIT 4`;
const SQL_RUTA_FIJA = `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title, content
   FROM data
   WHERE metadata->>'path' = $1`;

// Comparación de un vector re-pedido contra el vector guardado de la fila.
const SQL_SIMILITUD = 'SELECT 1 - (embedding <=> $1::vector) AS similitud FROM data WHERE id = $2';

// Búsqueda semántica: top POOL por coseno.
const SQL_SEMANTICA = `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       1 - (embedding <=> $1::vector) AS sim
  FROM data
 WHERE embedding IS NOT NULL
 ORDER BY embedding <=> $1::vector
 LIMIT $2`;

// Similitud trigram (pg_trgm) sobre el título. Umbral fijo 0.15 para no
// depender del ajuste pg_trgm.similarity_threshold de la sesión.
const SQL_TRIGRAM = `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       similarity(metadata->>'title', $1) AS sim
  FROM data
 WHERE similarity(metadata->>'title', $1) > 0.15
 ORDER BY sim DESC
 LIMIT $2`;

// Búsqueda léxica: top POOL por ts_rank_cd sobre title + content.
const SQL_LEXICA = `SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       ts_rank_cd(to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content),
                  plainto_tsquery('spanish', $1), 2) AS rank
  FROM data
 WHERE to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content)
       @@ plainto_tsquery('spanish', $1)
 ORDER BY rank DESC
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
        scores.get(fila.id) ?? { id: fila.id, path: fila.path, title: fila.title, score: 0 };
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
      title: filas.get(fila.id).title,
      score: fila.score,
    }));
}

// ---------------------------------------------------------------------------
// Check 1 — Conexión y esquema
// ---------------------------------------------------------------------------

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

  const { rows: paths } = await client.query(SQL_PATHS_SIN_EMBEDDING);
  const lineas = [
    `${FAIL} cobertura de embeddings: ${sin_embedding} de ${total} filas con embedding NULL`,
    'primeras paths ofendidos:',
    ...paths.map((row) => `  - ${row.path}`),
  ];
  return { pass: false, lineas };
}

// ---------------------------------------------------------------------------
// Check 3 — Consistencia contra el servidor (muestra de 5)
// ---------------------------------------------------------------------------

async function check3(client, url, fetchEmbedding) {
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

  const lineas = [];
  let buenas = 0;
  for (const row of muestra) {
    const texto = embeddingText(row.title, row.content);
    let vector;
    try {
      vector = await fetchEmbedding(url, texto);
    } catch (error) {
      lineas.push(`  ${FAIL} ${row.path}: el servidor no respondió (${errorMessage(error)})`);
      continue;
    }

    const { rows: sim } = await client.query(SQL_SIMILITUD, [
      `[${vector.join(',')}]`,
      row.id,
    ]);
    const similitud = Number(sim[0].similitud);
    const buena = similitud >= COSINE_THRESHOLD;
    if (buena) buenas += 1;
    lineas.push(
      `  ${buena ? OK : FAIL} ${row.path}: coseno ${similitud.toFixed(6)} (umbral ${COSINE_THRESHOLD})`,
    );
  }

  const pass = buenas === muestra.length;
  lineas.push(
    `${pass ? OK : FAIL} consistencia: ${buenas} de ${muestra.length} filas por encima del umbral`,
  );
  return { pass, lineas };
}

// ---------------------------------------------------------------------------
// Check 4 — Relevancia híbrida
// ---------------------------------------------------------------------------

async function check4(client, url, fetchEmbedding) {
  const lineas = [];
  let buenas = 0;

  for (const caso of CASOS_RELEVANCIA) {
    let vector;
    try {
      vector = await fetchEmbedding(url, caso.query);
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
        `  ${OK} "${caso.query}": ${caso.path} en el puesto ${indice + 1}; top 1: ${top1?.title ?? '(sin resultados)'}`,
      );
    } else {
      const lugar = indice >= 0 ? `puesto ${indice + 1}` : 'fuera del ranking';
      lineas.push(
        `  ${FAIL} "${caso.query}": ${caso.path} ${lugar} (esperado top ${TOP_ESPERADO}); top 1: ${top1?.title ?? '(sin resultados)'}`,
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

  console.log('Suite de salud del RAG documental');
  console.log(`Base de datos: ${database}`);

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

  try {
    await ejecutar('Check 1 — Conexión y esquema', () => check1(client));
    await ejecutar('Check 2 — Cobertura de embeddings', () => check2(client));

    if (embeddingUrl.length === 0) {
      const detalle = 'EMBEDDING_URL vacío: no se puede auditar contra el servidor';
      resultados.push({ nombre: 'Check 3 — Consistencia contra el servidor', pass: false, lineas: [`${FAIL} ${detalle}`] });
      resultados.push({ nombre: 'Check 4 — Relevancia híbrida', pass: false, lineas: [`${FAIL} ${detalle}`] });
      console.log(encabezado('Check 3 — Consistencia contra el servidor'));
      console.log(`${FAIL} ${detalle}`);
      console.log(encabezado('Check 4 — Relevancia híbrida'));
      console.log(`${FAIL} ${detalle}`);
    } else {
      const embeddings = embeddingClient();
      await ejecutar('Check 3 — Consistencia contra el servidor', () =>
        check3(client, embeddingUrl, embeddings.fetchEmbedding),
      );
      await ejecutar('Check 4 — Relevancia híbrida', () =>
        check4(client, embeddingUrl, embeddings.fetchEmbedding),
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
    const primera = r.lineas.find((linea) => linea.startsWith(FAIL)) ?? r.lineas[0] ?? '';
    console.log(`${r.pass ? OK : FAIL} ${r.nombre.replace(/^Check \d+ — /, '')}: ${primera.replace(/^[✓✗] /, '')}`);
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
