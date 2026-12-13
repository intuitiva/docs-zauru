#!/usr/bin/env node
// search_tutorials.mjs — diagnóstico de calidad del RAG documental.
// Secciones: semántica (coseno), léxica (tsvector spanish), trígramos del título
// (pg_trgm) e híbrida (RRF k=60 sobre las señales disponibles).
// Uso: node search_tutorials.mjs "consulta" [--top N]
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { clientConfig, env, loadEnvFile } from './lib/config.mjs';
import { fetchEmbeddingVector } from './lib/embed_client.mjs';

const { Client } = pg;
const toolDir = path.dirname(fileURLToPath(import.meta.url));
const K = 60; // constante RRF
const POOL = 10; // top de cada lista que entra a la fusión

loadEnvFile(path.join(toolDir, '.env'));

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) return `${error.message}: ${cause.message}`;
  return error.message;
}

function embedQuery(url, text) {
  return fetchEmbeddingVector({
    url, text, server: env('EMBEDDING_SERVER', ''), model: env('EMBEDDING_MODEL', ''),
  });
}

// Esquema nuevo (PLAN.md §3): las cuatro columnas de identidad se muestran en
// las secciones semántica, léxica, trígramos e híbrida junto al título.
const SEMANTICA_SQL = `
SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title, metadata->>'section' AS section, metadata->>'subsection' AS subsection,
       1 - (embedding <=> $1::vector) AS sim
  FROM data
 WHERE embedding IS NOT NULL
 ORDER BY embedding <=> $1::vector
 LIMIT $2`;

const LEXICA_SQL = `
SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title, metadata->>'section' AS section, metadata->>'subsection' AS subsection,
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
SELECT id, source_path AS path, chunk_key, chunk_type,
       metadata->>'title' AS title, metadata->>'section' AS section, metadata->>'subsection' AS subsection,
       similarity(metadata->>'title', $1) AS sim
  FROM data
 WHERE similarity(metadata->>'title', $1) > 0.15
 ORDER BY sim DESC
 LIMIT $2`;

function truncar(texto, max = Infinity) {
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
    Math.max(col.encabezado.length, ...celdas.map((fila) => fila[i].length)),
  );
  const linea = (partes) => partes.map((parte, i) => parte.padEnd(anchos[i])).join('  ');
  console.log(linea(columnas.map((col) => col.encabezado)));
  console.log(anchos.map((ancho) => '─'.repeat(ancho)).join('  '));
  for (const fila of celdas) console.log(linea(fila));
}

// SECCIÓN: «section» y, si hay subsection, « > subsection» (vacío si no hay).
function textoSeccion(fila) {
  return [fila.section, fila.subsection]
    .filter((valor) => typeof valor === 'string' && valor.length > 0)
    .join(' > ');
}

// Columnas de identidad del esquema nuevo (TIPO, SECCIÓN, CLAVE, RUTA) que las
// cuatro señales muestran además de su identificador, puntuación y título.
function columnasIdentidad() {
  return [
    { clave: 'chunk_type', encabezado: 'TIPO', max: 17 },
    { clave: 'seccion', encabezado: 'SECCIÓN' },
    { clave: 'chunk_key', encabezado: 'CLAVE' },
    { clave: 'path', encabezado: 'RUTA' },
  ];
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
      const actual = scores.get(fila.id) ?? { score: 0 };
      actual.score += 1 / (K + rango);
      scores.set(fila.id, actual);
      if (!filas.has(fila.id)) filas.set(fila.id, fila);
    });
  };
  for (const lista of listas) agregar(lista.slice(0, POOL));
  return [...scores.entries()]
    .map(([id, { score }]) => ({ ...filas.get(id), score, seccion: textoSeccion(filas.get(id)) }))
    .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path))
    .map((fila, indice) => ({ ...fila, posicion: indice + 1 }));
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
    // Detección de esquema: sin la columna chunk_type hay que migrar antes de buscar.
    const { rows: columnas } = await client.query(
      "SELECT column_name FROM information_schema.columns WHERE table_name = 'data' AND column_name = 'chunk_type'",
    );
    if (columnas.length === 0) {
      await client.end();
      console.error('Esquema anterior: ejecuta npm run import para migrar.');
      process.exit(1);
    }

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
      ...columnasIdentidad(),
    ], trigrama.rows.slice(0, args.top).map((fila) => ({ ...fila, seccion: textoSeccion(fila), sim: Number(fila.sim).toFixed(4) })));

    if (vector) {
      const semantica = await client.query(SEMANTICA_SQL, [`[${vector.join(',')}]`, args.top]);
      seccion(`Semántica (coseno) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'sim', encabezado: 'SIM', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        ...columnasIdentidad(),
      ], semantica.rows.map((fila) => ({ ...fila, seccion: textoSeccion(fila), sim: Number(fila.sim).toFixed(4) })));

      const lexica = await client.query(LEXICA_SQL, [args.query, args.top]);
      seccion(`Léxica (tsvector spanish) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'rank', encabezado: 'RANGO', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        ...columnasIdentidad(),
      ], lexica.rows.map((fila) => ({ ...fila, seccion: textoSeccion(fila), rank: Number(fila.rank).toFixed(6) })));

      // La fusión usa el top 10 de cada lista, independientemente de --top.
      const semantica10 = await client.query(SEMANTICA_SQL, [`[${vector.join(',')}]`, POOL]);
      const lexica10 = await client.query(LEXICA_SQL, [args.query, POOL]);
      const hibrida = fusionar(semantica10.rows, lexica10.rows, trigrama.rows);
      seccion('Híbrida (RRF, k=60)', [
        { clave: 'posicion', encabezado: 'POS', max: 5 },
        { clave: 'score', encabezado: 'SCORE', max: 10 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        ...columnasIdentidad(),
      ], hibrida.slice(0, args.top).map((fila) => ({ ...fila, seccion: textoSeccion(fila), score: fila.score.toFixed(4) })));
    } else {
      const lexica = await client.query(LEXICA_SQL, [args.query, args.top]);
      seccion(`Léxica (tsvector spanish) — top ${args.top}`, [
        { clave: 'id', encabezado: 'ID', max: 6 },
        { clave: 'rank', encabezado: 'RANGO', max: 8 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        ...columnasIdentidad(),
      ], lexica.rows.map((fila) => ({ ...fila, seccion: textoSeccion(fila), rank: Number(fila.rank).toFixed(6) })));

      // Sin servidor de embeddings solo quedan las señales léxica y trigram.
      const hibrida = fusionar(lexica.rows, trigrama.rows);
      seccion('Híbrida (RRF, k=60; sin señal semántica)', [
        { clave: 'posicion', encabezado: 'POS', max: 5 },
        { clave: 'score', encabezado: 'SCORE', max: 10 },
        { clave: 'title', encabezado: 'TÍTULO', max: 48 },
        ...columnasIdentidad(),
      ], hibrida.slice(0, args.top).map((fila) => ({ ...fila, seccion: textoSeccion(fila), score: fila.score.toFixed(4) })));
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
