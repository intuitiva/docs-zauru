#!/usr/bin/env node
/**
 * eval_recuperacion.mjs — Evaluación de recuperación por evidencia (PLAN.md §7.5).
 *
 * Mide la calidad de la recuperación con COSENO PURO (sin RRF ni deduplicación,
 * igual que el agente de n8n con Limit=10) sobre las 8 consultas existentes más
 * las 4 de control del plan (las de FEL, cuya evidencia se evalúa por el
 * CONTENIDO de los fragmentos recuperados, no sólo por la ruta ni por un título
 * elegido por el modelo).
 *
 * Para cada consulta se reportan:
 *   - posición de la primera fila de la ruta esperada dentro del top N,
 *   - cobertura de la ruta esperada (cuántas filas de esa ruta hay en el top N),
 *   - cobertura de evidencia: cuántos términos de evidencia esperada aparecen en
 *     el contenido de las filas de la ruta esperada dentro del top N.
 *
 * Funciona tanto con el esquema viejo (metadata->>'path') como con el nuevo
 * (source_path/chunk_type), para poder comparar «antes» y «después» con el MISMO
 * corpus y modelo. Sólo lectura de la base: no escribe nada.
 *
 * Uso:
 *   node eval_recuperacion.mjs [--top N]        (N default 10)
 *   PGDATABASE=rag_test_full node eval_recuperacion.mjs > antes.txt
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { fetchEmbeddingVector } from './lib/embed_client.mjs';
import { clientConfig, env, loadEnvFile } from './lib/config.mjs';
import { CASES, FEL_CASES, CUTOFFS, formatCuts, scoreRetrieved } from './lib/retrieval_cases.mjs';

const { Client } = pg;
const toolDir = path.dirname(fileURLToPath(import.meta.url));

loadEnvFile(path.join(toolDir, '.env'));

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) return `${error.message}: ${cause.message}`;
  return error.message;
}

const cases = [...CASES, ...FEL_CASES];

// ---------------------------------------------------------------------------
// Métricas de la corrida
// ---------------------------------------------------------------------------

function crearMetricas() {
  const inicio = process.hrtime.bigint();
  const m = {
    llamadasEmbedding: 0,
    llamadasTokenize: 0,
    llamadasSql: 0,
    errores: 0,
    memoriaPicoBytes: 0,
  };
  const marcarMemoria = () => {
    const rss = process.memoryUsage().rss;
    if (rss > m.memoriaPicoBytes) m.memoriaPicoBytes = rss;
  };
  return { m, marcarMemoria, inicio };
}

function megabytes(bytes) {
  return (bytes / (1024 * 1024)).toFixed(1);
}

// ---------------------------------------------------------------------------
// Programa principal
// ---------------------------------------------------------------------------

async function main() {
  const top = process.argv.includes('--top')
    ? Number(process.argv[process.argv.indexOf('--top') + 1] ?? 10)
    : 10;
  const database = env('PGDATABASE', 'rag');
  const embeddingUrl = env('EMBEDDING_URL', '');
  const embeddingServer = env('EMBEDDING_SERVER', '');
  const embeddingModel = env('EMBEDDING_MODEL', '');

  if (!Number.isInteger(top) || top <= 0) {
    console.error(`--top debe ser un entero positivo (recibido: ${process.argv[process.argv.indexOf('--top') + 1] ?? ''})`);
    process.exit(1);
  }
  if (embeddingUrl.length === 0) {
    console.error('EMBEDDING_URL vacío: la evaluación necesita el servidor de embeddings');
    process.exit(1);
  }

  const { m, marcarMemoria, inicio } = crearMetricas();

  const client = new Client(clientConfig(database));
  await client.connect();
  try {
    // Detección de esquema: viejo (metadata->>'path') o nuevo (source_path).
    const { rows: columnas } = await client.query(
      `SELECT column_name FROM information_schema.columns
        WHERE table_schema = current_schema() AND table_name = 'data'`,
    );
    m.llamadasSql += 1;
    const tiene = new Set(columnas.map((row) => row.column_name));
    const esquemaNuevo = tiene.has('source_path');

    console.log('Evaluación de recuperación — evidencia por contenido de fragmento');
    console.log(`  base: ${database} · esquema: ${esquemaNuevo ? 'nuevo' : 'viejo'}`);
    console.log(`  servidor: ${embeddingServer || '(sin servidor)'} · modelo: ${embeddingModel || '(predeterminado)'} · top: ${top}`);
    console.log('  coseno puro, sin deduplicación (igual que n8n)\n');

    const sql = esquemaNuevo
      ? `SELECT id, source_path AS path, chunk_type, chunk_key,
                metadata->>'title' AS title,
                metadata->>'section' AS section,
                metadata->>'subsection' AS subsection,
                content,
                1 - (embedding <=> $1::vector) AS sim
           FROM data
          WHERE embedding IS NOT NULL
          ORDER BY embedding <=> $1::vector
          LIMIT $2`
      : `SELECT id, metadata->>'path' AS path, NULL AS chunk_type, NULL AS chunk_key,
                metadata->>'title' AS title, NULL AS section, NULL AS subsection,
                content,
                1 - (embedding <=> $1::vector) AS sim
           FROM data
          WHERE embedding IS NOT NULL
          ORDER BY embedding <=> $1::vector
          LIMIT $2`;

    const resumen = [];

    for (const caso of cases) {
      marcarMemoria();
      let vector;
      try {
        m.llamadasEmbedding += 1;
        vector = await fetchEmbeddingVector({
          url: embeddingUrl,
          server: embeddingServer,
          model: embeddingModel,
          text: caso.query,
        });
      } catch (error) {
        m.errores += 1;
        console.log(`Consulta: ${caso.query}`);
        console.log(`  ${'✗'} el servidor de embeddings no respondió (${errorMessage(error)})\n`);
        continue;
      }

      const { rows } = await client.query(sql, [`[${vector.join(',')}]`, Math.max(top, 10)]);
      m.llamadasSql += 1;
      const score = scoreRetrieved(caso, rows.slice(0, 10));

      console.log(`Consulta: ${caso.query}`);
      console.log(`  esperado: ${caso.path}`);
      console.log(`  primera ruta: ${score.position ?? 'fuera del Top 10'} · evidencia completa: ${score.completeAt ?? 'incompleta en Top 10'}`);
      console.log(`  ${formatCuts(score, caso.evidence.length)}`);
      rows.slice(0, top).forEach((row, i) => {
        const donde = esquemaNuevo
          ? `${row.path} · ${row.chunk_type} · ${row.chunk_key} · ${[row.title, row.section, row.subsection].filter(Boolean).join(' > ')}`
          : `${row.path} · ${row.title}`;
        const marca = row.path === caso.path ? '●' : ' ';
        console.log(`    ${marca} ${i + 1}. ${Number(row.sim).toFixed(4)} ${donde}`);
      });
      console.log('');
      resumen.push(score);
    }

    const fin = Number(process.hrtime.bigint() - inicio) / 1e6;
    marcarMemoria();

    console.log('── Resumen ──');
    console.log(`Consultas: ${cases.length}`);
    for (const top of CUTOFFS) {
      const paths = resumen.filter(({ position }) => position !== null && position <= top).length;
      const evidence = resumen.filter(({ completeAt }) => completeAt !== null && completeAt <= top).length;
      console.log(`  Top ${top}: ruta ${paths}/${cases.length} · evidencia completa ${evidence}/${cases.length}`);
    }
    console.log('');
    console.log('── Métricas de la corrida ──');
    console.log(`  llamadas embedding: ${m.llamadasEmbedding} · tokenize: ${m.llamadasTokenize} · sql: ${m.llamadasSql}`);
    console.log(`  errores: ${m.errores} · duración: ${fin.toFixed(0)} ms · memoria pico: ${megabytes(m.memoriaPicoBytes)} MB`);
    if (m.errores > 0) process.exitCode = 1;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
