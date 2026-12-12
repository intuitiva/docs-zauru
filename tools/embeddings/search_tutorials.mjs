#!/usr/bin/env node
// search_tutorials.mjs — diagnóstico de calidad del RAG documental.
// Secciones: semántica (coseno), léxica (tsvector spanish), trígramos del título
// (pg_trgm) e híbrida (RRF k=60 sobre las señales disponibles).
// Uso: node search_tutorials.mjs "consulta" [--top N]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Client } = pg;
const toolDir = path.dirname(fileURLToPath(import.meta.url));
const DIM = 1024;
const K = 60; // constante RRF
const POOL = 10; // top de cada lista que entra a la fusión

loadEnv(path.join(toolDir, '.env'));

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  if (typeof process.loadEnvFile === 'function') { process.loadEnvFile(envPath); return; }
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (value.length >= 2 && ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))) value = value.slice(1, -1);
    if (/^[A-Z0-9_]+$/.test(key) && process.env[key] === undefined) process.env[key] = value;
  }
}

function env(name, fallback) {
  const value = process.env[name];
  return value === undefined || value.length === 0 ? fallback : value;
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
  if (cause instanceof Error && cause.message.length > 0) return `${error.message}: ${cause.message}`;
  return error.message;
}

function isNumberVector(value) {
  return Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'number');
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
    throw new Error(`HTTP ${response.status}${text.trim() ? `: ${text.trim().slice(0, 300)}` : ''}`);
  }
  try {
    return await response.json();
  } catch (error) {
    throw new Error(`la respuesta no es JSON (${errorMessage(error)})`);
  }
}

// Devuelve el vector del query (plano, sin prefijos) o null si el servidor no responde.
async function embedQuery(url, content) {
  const server = env('EMBEDDING_SERVER', '').trim().toLowerCase();
  let vector;
  if (server === 'llamafile') {
    const payload = await postEmbedding(url, { content });
    const row = Array.isArray(payload) ? payload[0] : payload;
    vector = row && typeof row === 'object' ? row.embedding : undefined;
  } else if (server === 'lmstudio') {
    const body = { input: content };
    const model = env('EMBEDDING_MODEL', '');
    if (model.length > 0) body.model = model;
    const payload = await postEmbedding(url, body);
    vector = Array.isArray(payload?.data) ? payload.data[0]?.embedding : undefined;
  } else {
    throw new Error(`EMBEDDING_SERVER inválido (${server || 'ausente'}). Usa llamafile o lmstudio`);
  }
  if (!isNumberVector(vector)) throw new Error(`${server} no devolvió un vector de números`);
  if (vector.length !== DIM) throw new Error(`dimensión ${vector.length}, se esperaba ${DIM}`);
  return vector;
}

const SEMANTICA_SQL = `
SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       1 - (embedding <=> $1::vector) AS sim
  FROM data
 WHERE embedding IS NOT NULL
 ORDER BY embedding <=> $1::vector
 LIMIT $2`;

const LEXICA_SQL = `
SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       ts_rank_cd(to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content),
                  plainto_tsquery('spanish', $1), 2) AS rank
  FROM data
 WHERE to_tsvector('spanish', coalesce(metadata->>'title','') || ' ' || content)
       @@ plainto_tsquery('spanish', $1)
 ORDER BY rank DESC
 LIMIT $2`;

// Similitud trigram (pg_trgm) sobre el título. Umbral fijo 0.15 para no
// depender del ajuste pg_trgm.similarity_threshold de la sesión.
const TRIGRAM_SQL = `
SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       similarity(metadata->>'title', $1) AS sim
  FROM data
 WHERE similarity(metadata->>'title', $1) > 0.15
 ORDER BY sim DESC
 LIMIT $2`;

function truncar(texto, max) {
  const valor = String(texto ?? '');
  return valor.length <= max ? valor : `${valor.slice(0, max - 1)}…`;
}

// Imprime una sección con columnas alineadas.
function seccion(titulo, columnas, filas) {
  console.log(`\n=== ${titulo} ===`);
  if (filas.length === 0) {
    console.log('(sin resultados)');
    return;
  }
  const celdas = filas.map((fila) => columnas.map((col) => truncar(String(fila[col.clave] ?? ''), col.max)));
  const anchos = columnas.map((col, i) =>
    Math.min(col.max, Math.max(col.encabezado.length, ...celdas.map((fila) => fila[i].length))),
  );
  const linea = (partes) => partes.map((parte, i) => parte.padEnd(anchos[i])).join('  ');
  console.log(linea(columnas.map((col) => col.encabezado)));
  console.log(anchos.map((ancho) => '─'.repeat(ancho)).join('  '));
  for (const fila of celdas) console.log(linea(fila));
}

function parseArgs(argv) {
  let top = 5;
  const posicionales = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--top') {
      const value = argv[i + 1];
      if (value === undefined || !/^\d+$/.test(value) || Number(value) === 0) throw new Error('--top requiere un número entero mayor que cero');
      i += 1;
      top = Number(value);
    } else if (arg.startsWith('--top=')) {
      const value = arg.slice('--top='.length);
      if (!/^\d+$/.test(value) || Number(value) === 0) throw new Error('--top requiere un número entero mayor que cero');
      top = Number(value);
    } else if (arg.startsWith('-') && arg.length > 1) {
      throw new Error(`Opción no reconocida: ${arg}`);
    } else {
      posicionales.push(arg);
    }
  }
  if (posicionales.length === 0) throw new Error('Falta la consulta de búsqueda');
  return { query: posicionales[0], top };
}

function fusionar(...listas) {
  const scores = new Map();
  const filas = new Map();
  const agregar = (lista) => {
    lista.forEach((fila, indice) => {
      const rango = indice + 1;
      const actual = scores.get(fila.id) ?? { id: fila.id, path: fila.path, title: fila.title, score: 0 };
      actual.score += 1 / (K + rango);
      scores.set(fila.id, actual);
      if (!filas.has(fila.id)) filas.set(fila.id, fila);
    });
  };
  for (const lista of listas) agregar(lista.slice(0, POOL));
  return [...scores.values()]
    .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path))
    .map((fila, indice) => ({ posicion: indice + 1, ...fila, path: filas.get(fila.id).path, title: filas.get(fila.id).title }));
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(errorMessage(error));
    console.error('Uso: node search_tutorials.mjs "consulta" [--top N]');
    process.exit(1);
  }

  const database = env('PGDATABASE', 'rag');
  const client = new Client(clientConfig(database));
  await client.connect();
  try {
    const { rows: filasNull } = await client.query("SELECT count(*)::int AS n FROM data WHERE embedding IS NULL");
    if (filasNull[0].n > 0) console.error(`AVISO: hay ${filasNull[0].n} filas con embedding NULL (se excluirán de la búsqueda semántica).`);

    const embeddingUrl = env('EMBEDDING_URL', '');
    let vector = null;
    if (embeddingUrl.length > 0) {
      try {
        vector = await embedQuery(embeddingUrl, args.query);
      } catch (error) {
        console.error(`AVISO: no se pudo obtener el embedding de la consulta (${errorMessage(error)}).`);
      }
    } else {
      console.error('AVISO: EMBEDDING_URL vacío; no hay servidor de embeddings.');
    }

    const trigrama = await client.query(TRIGRAM_SQL, [args.query, POOL]);
    seccion(`Trígramos (título) — top ${args.top}`, [
      { clave: 'id', encabezado: 'ID', max: 6 },
      { clave: 'sim', encabezado: 'SIM', max: 8 },
      { clave: 'title', encabezado: 'TÍTULO', max: 48 },
      { clave: 'path', encabezado: 'PATH', max: 60 },
    ], trigrama.rows.slice(0, args.top).map((fila) => ({ ...fila, sim: Number(fila.sim).toFixed(4) })));

    if (vector) {
      const semantica = await client.query(SEMANTICA_SQL, [`[${vector.join(',')}]`, args.top]);
      seccion(`Semántica (coseno) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'sim', encabezado: 'SIM', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        { clave: 'path', encabezado: 'PATH', max: 60 },
      ], semantica.rows.map((fila) => ({ ...fila, sim: Number(fila.sim).toFixed(4) })));

      const lexica = await client.query(LEXICA_SQL, [args.query, args.top]);
      seccion(`Léxica (tsvector spanish) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'rank', encabezado: 'RANGO', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        { clave: 'path', encabezado: 'PATH', max: 60 },
      ], lexica.rows.map((fila) => ({ ...fila, rank: Number(fila.rank).toFixed(6) })));

      // La fusión usa el top 10 de cada lista, independientemente de --top.
      const semantica10 = await client.query(SEMANTICA_SQL, [`[${vector.join(',')}]`, POOL]);
      const lexica10 = await client.query(LEXICA_SQL, [args.query, POOL]);
      const hibrida = fusionar(semantica10.rows, lexica10.rows, trigrama.rows);
      seccion('Híbrida (RRF, k=60)', [
        { clave: 'posicion', encabezado: 'POS', max: 5 },
        { clave: 'score', encabezado: 'SCORE', max: 10 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        { clave: 'path', encabezado: 'PATH', max: 60 },
      ], hibrida.slice(0, args.top).map((fila) => ({ ...fila, score: fila.score.toFixed(4) })));
    } else {
      const lexica = await client.query(LEXICA_SQL, [args.query, args.top]);
      seccion(`Léxica (tsvector spanish) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'rank', encabezado: 'RANGO', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        { clave: 'path', encabezado: 'PATH', max: 60 },
      ], lexica.rows.map((fila) => ({ ...fila, rank: Number(fila.rank).toFixed(6) })));

      // Sin servidor de embeddings solo quedan las señales léxica y trigram.
      const hibrida = fusionar(lexica.rows, trigrama.rows);
      seccion('Híbrida (RRF, k=60; sin señal semántica)', [
        { clave: 'posicion', encabezado: 'POS', max: 5 },
        { clave: 'score', encabezado: 'SCORE', max: 10 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        { clave: 'path', encabezado: 'PATH', max: 60 },
      ], hibrida.slice(0, args.top).map((fila) => ({ ...fila, score: fila.score.toFixed(4) })));
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
