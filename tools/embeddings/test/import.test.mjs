import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { clientConfig, loadEnvFile, resolveConfig } from '../lib/config.mjs';

const toolDir = fileURLToPath(new URL('../', import.meta.url));
loadEnvFile(path.join(toolDir, '.env'));
const config = resolveConfig();
const database = `rag_test_import_${randomBytes(6).toString('hex')}`;
const docsPath = await mkdtemp(path.join(tmpdir(), 'zauru-import-'));
const model = 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0';
const vector = Array.from({ length: 1024 }, (_, i) => Number(i === 0));
const calls = { chat: 0, embeddings: 0 };
let failEmbedding = null;
const server = createServer(async (request, response) => {
  let payload;
  if (request.method === 'POST') {
    let body = '';
    for await (const part of request) body += part;
    payload = JSON.parse(body);
  }
  let result;
  switch (request.url) {
    case '/api/v0/models':
      result = { data: [{ id: model, type: 'embeddings', state: 'loaded', loaded_context_length: 4096 }] };
      break;
    case '/v1/models':
      result = { data: [{ id: model, status: { args: ['--ctx-size', '4096'] } }] };
      break;
    case '/tokenize': {
      const oversized = payload.content.includes('Bloque uno entero.') && payload.content.includes('Bloque dos entero.');
      result = { tokens: Array(oversized ? 4096 : 3).fill(1) };
      break;
    }
    case '/v1/chat/completions': {
      calls.chat += 1;
      const prompt = payload.messages.at(-1).content;
      const ids = [...prompt.matchAll(/^Unidad (S\d+) —/gm)].map((match) => match[1]);
      let content = ids.length > 0 ? JSON.stringify({
        document_summary: prompt.includes('Título del documento: Resumen de prueba'),
        groups: ids.map((id, index) => ({
          title: index === 0 && prompt.includes('cambio de etiqueta') ? 'Etiqueta nueva' : `Tema ${id}`,
          merge: false,
          summary: index === 0,
          section_ids: [id],
        })),
      }) : 'Este resumen describe los requisitos y el propósito del primer procedimiento documentado.';
      if (prompt.includes('Bloque dos entero.')) {
        content = '{"cuts":[3]}';
      }
      result = { choices: [{ finish_reason: 'stop', message: { content } }] };
      break;
    }
    case '/v1/embeddings':
      calls.embeddings += 1;
      if (failEmbedding && payload.input.includes(failEmbedding)) {
        response.statusCode = 500;
        result = { error: 'fallo simulado del último vector' };
      } else {
        result = { data: [{ embedding: vector }], usage: { prompt_tokens: 3 } };
      }
      break;
    default:
      response.statusCode = 404;
      result = {};
  }
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify(result));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

const baseUrl = `http://127.0.0.1:${server.address().port}`;
const env = {
  ...process.env,
  PGDATABASE: database,
  DOCS_PATH: docsPath,
  SUMMARY_URL: `${baseUrl}/v1/chat/completions`,
  SUMMARY_CONCURRENCY: '1',
  EMBEDDING_URL: `${baseUrl}/v1/embeddings`,
  EMBEDDING_SERVER: 'lmstudio',
  EMBEDDING_MODEL: model,
  EMBEDDING_CONCURRENCY: '1',
};
const admin = new pg.Client(clientConfig(config.pg.adminDatabase));
let db;

function runImport(args = [], overrides = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['import_tutorials.mjs', ...args], {
      cwd: toolDir, env: { ...env, ...overrides },
    });
    let output = '';
    child.stdout.on('data', (chunk) => { output += chunk; });
    child.stderr.on('data', (chunk) => { output += chunk; });
    child.on('error', reject);
    child.on('close', (status) => resolve({ status, output }));
  });
}

function writeDoc(first, second, slug = undefined) {
  const frontMatter = ['---', 'title: Guía de prueba', 'sidebar_label: Prueba'];
  if (slug) frontMatter.push(`slug: ${slug}`);
  frontMatter.push('---');
  return writeFile(path.join(docsPath, 'guia.md'),
    `${frontMatter.join('\n')}\n\n## Primer tema\n\n${first}\n\n## Segundo tema\n\n${second}\n`);
}

async function snapshot() {
  return (await db.query('SELECT id, content, metadata, chunk_type, chunk_index, plan, embedding::text, updated_at FROM data ORDER BY id')).rows;
}

try {
  await admin.connect();
  await admin.query(`CREATE DATABASE "${database}"`);
  db = new pg.Client(clientConfig(database));
  await db.connect();
  await writeDoc('Primer procedimiento.', 'Segundo procedimiento.');

  const dryBefore = await runImport(['--dry-run']);
  assert.equal(dryBefore.status, 0, dryBefore.output);
  assert.match(dryBefore.output, /plan pendiente/);
  assert.deepEqual(calls, { chat: 0, embeddings: 0 });
  assert.equal((await db.query("SELECT to_regclass('data') AS data")).rows[0].data, null);

  const first = await runImport();
  assert.equal(first.status, 0, first.output);
  assert.deepEqual(calls, { chat: 2, embeddings: 3 });
  const original = await snapshot();
  assert.equal(original.length, 3);
  assert.equal(original.find((row) => row.chunk_index === 0).chunk_type, 'section_summary');
  assert.equal(original.filter((row) => row.plan).length, 1);

  const second = await runImport();
  assert.equal(second.status, 0, second.output);
  assert.match(second.output, /filas \+0 ~0 -0/);
  assert.match(second.output, /Comprobaciones de capacidad: 0/);
  assert.deepEqual(calls, { chat: 2, embeddings: 3 });
  assert.deepEqual(await snapshot(), original);

  const dryAfter = await runImport(['--dry-run']);
  assert.equal(dryAfter.status, 0, dryAfter.output);
  assert.match(dryAfter.output, /Embeddings: reutilizables 3 \/ pendientes 0/);
  assert.match(dryAfter.output, /cambios previstos 0 \/ sin cambio 3/);

  await writeDoc('Primer procedimiento.', 'Segundo procedimiento.', '/guia-nueva');
  const urlOnly = await runImport();
  assert.equal(urlOnly.status, 0, urlOnly.output);
  assert.deepEqual(calls, { chat: 2, embeddings: 3 });
  const urlRows = await snapshot();
  assert.ok(urlRows.every((row) => row.metadata.url.startsWith('https://docs.zauru.com/guia-nueva')));

  await writeDoc('Primer procedimiento.', 'Segundo procedimiento actualizado.', '/guia-nueva');
  const changed = await runImport(['--path', 'guia.md']);
  assert.equal(changed.status, 0, changed.output);
  assert.deepEqual(calls, { chat: 3, embeddings: 4 });
  const changedRows = await snapshot();
  assert.equal(changedRows[1].updated_at.getTime(), urlRows[1].updated_at.getTime());

  await writeDoc('Primer procedimiento editado.', 'Segundo procedimiento que debe fallar.', '/guia-nueva');
  failEmbedding = 'debe fallar';
  const failed = await runImport();
  assert.equal(failed.status, 1, failed.output);
  assert.match(failed.output, /FALLO guia\.md \(etapa embeddings\)/);
  assert.deepEqual(calls, { chat: 5, embeddings: 6 });
  assert.deepEqual(await snapshot(), changedRows);

  const noService = await runImport([], { EMBEDDING_URL: '' });
  assert.equal(noService.status, 1, noService.output);
  assert.deepEqual(await snapshot(), changedRows);
  const audit = await runImport(['--audit']);
  assert.equal(audit.status, 0, audit.output);
  assert.match(audit.output, /auditoría OK: 3/);
  assert.deepEqual(await snapshot(), changedRows);

  const longBody = '\nBloque uno entero.\n\nBloque dos entero.\n';
  await writeFile(path.join(docsPath, 'extenso.md'), `---\ntitle: Extenso\nsidebar_label: Extenso\n---\n${longBody}`);
  const split = await runImport(['--path', 'extenso.md']);
  assert.equal(split.status, 0, split.output);
  const fragments = (await db.query(`
    SELECT chunk_type, plan, content FROM data WHERE source_path = 'extenso.md' ORDER BY chunk_index
  `)).rows;
  assert.equal(fragments.length, 2);
  assert.ok(fragments.every((row) => row.chunk_type === 'section'));
  assert.deepEqual(fragments[0].plan.subdivisions.document.cutPoints, [3]);
  assert.equal(fragments.map((row) => row.content).join('\n'), longBody);
  const callsAfterSplit = { ...calls };
  const splitAgain = await runImport(['--path', 'extenso.md']);
  assert.equal(splitAgain.status, 0, splitAgain.output);
  assert.match(splitAgain.output, /filas \+0 ~0 -0/);
  assert.match(splitAgain.output, /Comprobaciones de capacidad: 0/);
  assert.deepEqual(calls, callsAfterSplit);
  assert.deepEqual((await snapshot()).filter((row) => row.metadata.path === 'guia.md'), changedRows);

  failEmbedding = null;
  await writeDoc('Primer procedimiento.', 'Segundo procedimiento actualizado.', '/guia-nueva');
  const forcedSummary = await runImport(['--path', 'guia.md', '--force-summaries']);
  assert.equal(forcedSummary.status, 0, forcedSummary.output);
  assert.equal(calls.chat, callsAfterSplit.chat + 1);
  assert.equal(calls.embeddings, callsAfterSplit.embeddings);
  const forcedVectors = await runImport(['--path', 'guia.md', '--force-embeddings']);
  assert.equal(forcedVectors.status, 0, forcedVectors.output);
  assert.equal(calls.chat, callsAfterSplit.chat + 1);
  assert.equal(calls.embeddings, callsAfterSplit.embeddings + 3);

  const summaryPath = path.join(docsPath, 'resumen.md');
  const summaryBody = '---\ntitle: Resumen de prueba\nsidebar_label: Resumen\n---\n\n## Pasos\n\nContenido inicial.\n\n## Alternativas\n\nAlternativas.\n';
  await writeFile(summaryPath, summaryBody);
  const firstSummary = await runImport(['--path', 'resumen.md']);
  assert.equal(firstSummary.status, 0, firstSummary.output);
  const beforeSummaryEdit = { ...calls };
  await writeFile(summaryPath, summaryBody.replace('Contenido inicial.', 'Contenido con cambio de etiqueta.'));
  const unchangedGeneral = await runImport(['--path', 'resumen.md']);
  assert.equal(unchangedGeneral.status, 0, unchangedGeneral.output);
  assert.match(unchangedGeneral.output, /resúmenes 1 nuevos \/ 1 reutilizados/);
  assert.deepEqual(calls, { chat: beforeSummaryEdit.chat + 2, embeddings: beforeSummaryEdit.embeddings + 1 });

  await writeFile(path.join(docsPath, 'nuevo.md'), '---\ntitle: Nuevo\nsidebar_label: Nuevo\n---\n\nNo se debe publicar.\n');
  await writeFile(path.join(docsPath, 'otro.md'), '---\ntitle: Otro\nsidebar_label: Otro\n---\n\nSe procesa aunque falle el anterior.\n');
  failEmbedding = 'No se debe publicar.';
  const partialRun = await runImport();
  assert.equal(partialRun.status, 1, partialRun.output);
  assert.match(partialRun.output, /FALLO nuevo\.md \(etapa embeddings\)/);
  assert.match(partialRun.output, /Importado: otro\.md/);
  const newPaths = (await db.query(
    `SELECT DISTINCT source_path FROM data WHERE source_path IN ('nuevo.md', 'otro.md')`,
  )).rows;
  assert.deepEqual(newPaths, [{ source_path: 'otro.md' }]);
  console.log('✓ Importación: dry-run, caché, cambio selectivo, subdivisión y conservación ante fallo del último vector');
} finally {
  try {
    if (db) {
      await db.end();
      await admin.query(`DROP DATABASE "${database}"`);
    }
  } finally {
    await admin.end();
    await new Promise((resolve) => server.close(resolve));
    await rm(docsPath, { recursive: true, force: true });
  }
}
