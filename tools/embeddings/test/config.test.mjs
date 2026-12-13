// Pruebas de lib/config.mjs (INTERFACES.md §4 y §15: standalone, sin red).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadEnvFile,
  env,
  resolveConfig,
  clientConfig,
  parseFrontMatter,
} from '../lib/config.mjs';

const testDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(testDir, '../../..');

let casos = 0;
function check(nombre, fn) {
  fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

// Carpeta temporal única para los archivos .env de prueba.
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zauru-config-test-'));
let tempCount = 0;
function tempEnvFile(contents) {
  tempCount += 1;
  const envPath = path.join(tempDir, `env-${tempCount}.txt`);
  fs.writeFileSync(envPath, contents);
  return envPath;
}

// Claves que usa config.mjs; se limpian entre pruebas para aislar resultados.
const ENV_KEYS = [
  'PGHOST',
  'PGPORT',
  'PGUSER',
  'PGPASSWORD',
  'PGDATABASE',
  'PGADMIN_DATABASE',
  'DOCS_PATH',
  'SUMMARY_URL',
  'SUMMARY_MODEL',
  'SUMMARY_CONCURRENCY',
  'SUMMARY_TEMPERATURE',
  'SUMMARY_TIMEOUT_MS',
  'SUMMARY_EFFORT',
  'EMBEDDING_SERVER',
  'EMBEDDING_URL',
  'EMBEDDING_MODEL',
  'EMBEDDING_CONCURRENCY',
];

// Ejecuta fn con un entorno limpio (sin las claves controladas) y restaura al final.
function withCleanEnv(fn) {
  const saved = {};
  for (const key of ENV_KEYS) saved[key] = process.env[key];
  for (const key of ENV_KEYS) delete process.env[key];
  try {
    return fn();
  } finally {
    for (const key of ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
}

// ---------------------------------------------------------------------------
// loadEnvFile
// ---------------------------------------------------------------------------

check('loadEnvFile no sobrescribe variables ya definidas', () => {
  process.env.ZURU_TEST_EXISTENTE = 'original';
  const envPath = tempEnvFile('ZURU_TEST_EXISTENTE=nuevo\n');
  try {
    loadEnvFile(envPath);
    assert.equal(process.env.ZURU_TEST_EXISTENTE, 'original');
  } finally {
    delete process.env.ZURU_TEST_EXISTENTE;
  }
});

check('loadEnvFile ignora comentarios y líneas vacías', () => {
  const envPath = tempEnvFile(
    ['# esto es un comentario', '', '   ', 'ZURU_TEST_PLAIN=valor'].join('\n'),
  );
  try {
    loadEnvFile(envPath);
    assert.equal(process.env.ZURU_TEST_PLAIN, 'valor');
  } finally {
    delete process.env.ZURU_TEST_PLAIN;
  }
});

check('loadEnvFile quita comillas dobles y simples', () => {
  const envPath = tempEnvFile(
    ['ZURU_TEST_DQ="entre dobles"', "ZURU_TEST_SQ='entresimples'"].join('\n'),
  );
  try {
    loadEnvFile(envPath);
    assert.equal(process.env.ZURU_TEST_DQ, 'entre dobles');
    assert.equal(process.env.ZURU_TEST_SQ, 'entresimples');
  } finally {
    delete process.env.ZURU_TEST_DQ;
    delete process.env.ZURU_TEST_SQ;
  }
});

check('loadEnvFile sobre un archivo inexistente no lanza', () => {
  assert.doesNotThrow(() => {
    loadEnvFile(path.join(tempDir, 'no-existe.env'));
  });
});

// ---------------------------------------------------------------------------
// env
// ---------------------------------------------------------------------------

check('env devuelve el valor de process.env o el fallback', () => {
  withCleanEnv(() => {
    assert.equal(env('ZURU_TEST_INEXISTENTE', 'fallback'), 'fallback');
    process.env.ZURU_TEST_VAR = 'hola';
    assert.equal(env('ZURU_TEST_VAR', 'fallback'), 'hola');
    process.env.ZURU_TEST_VAR = '';
    assert.equal(env('ZURU_TEST_VAR', 'fallback'), 'fallback');
    delete process.env.ZURU_TEST_VAR;
  });
});

// ---------------------------------------------------------------------------
// resolveConfig
// ---------------------------------------------------------------------------

check(
  'resolveConfig devuelve los defaults cuando no hay .env',
  () => {
    withCleanEnv(() => {
      const config = resolveConfig(path.join(tempDir, 'no-existe.env'));
      assert.equal(config.pg.host, undefined);
      assert.equal(config.pg.port, 5432);
      assert.equal(config.pg.user, 'finanzas');
      assert.equal(config.pg.password, undefined);
      assert.equal(config.pg.database, 'rag');
      assert.equal(config.pg.adminDatabase, 'postgres');
      assert.equal(config.docsPath, path.join(repoRoot, 'docs'));
      assert.equal(config.summary.url, 'http://127.0.0.1:8000/v1/chat/completions');
      assert.equal(config.summary.model, 'mlx-community/Qwen4-35B-A3B-4bit');
      assert.equal(config.summary.concurrency, 1);
      assert.equal(config.summary.temperature, 0.1);
      assert.equal(config.summary.timeoutMs, 300000);
      assert.equal(config.summary.effort, 'low');
      assert.equal(config.embedding.server, '');
      assert.equal(config.embedding.url, '');
      assert.equal(config.embedding.model, '');
      assert.equal(config.embedding.concurrency, 1);
      assert.equal(config.embedding.dim, 1024);
    });
  },
);

check(
  'resolveConfig lee un .env de prueba (PG*, SUMMARY_*, EMBEDDING_*)',
  () => {
    withCleanEnv(() => {
      const envPath = tempEnvFile(
        [
          'PGHOST=db.example.com',
          'PGPORT=6543',
          'PGUSER=usuario',
          'PGPASSWORD=secreto',
          'PGDATABASE=midb',
          'PGADMIN_DATABASE=postgres_admin',
          'DOCS_PATH=/tmp/misdocs',
          'SUMMARY_URL=http://localhost:9999/v1/chat/completions',
          'SUMMARY_MODEL=mimodelo',
          'SUMMARY_CONCURRENCY=3',
          'SUMMARY_TEMPERATURE=0.7',
          'SUMMARY_TIMEOUT_MS=60000',
          'SUMMARY_EFFORT=medium',
          'EMBEDDING_SERVER=lmstudio',
          'EMBEDDING_URL=http://localhost:1234/v1/embeddings',
          'EMBEDDING_MODEL=miembed',
          'EMBEDDING_CONCURRENCY=2',
        ].join('\n'),
      );
      const config = resolveConfig(envPath);
      assert.equal(config.pg.host, 'db.example.com');
      assert.equal(config.pg.port, 6543);
      assert.equal(config.pg.user, 'usuario');
      assert.equal(config.pg.password, 'secreto');
      assert.equal(config.pg.database, 'midb');
      assert.equal(config.pg.adminDatabase, 'postgres_admin');
      assert.equal(config.docsPath, '/tmp/misdocs');
      assert.equal(config.summary.url, 'http://localhost:9999/v1/chat/completions');
      assert.equal(config.summary.model, 'mimodelo');
      assert.equal(config.summary.concurrency, 3);
      assert.equal(config.summary.temperature, 0.7);
      assert.equal(config.summary.timeoutMs, 60000);
      assert.equal(config.summary.effort, 'medium');
      assert.equal(config.embedding.server, 'lmstudio');
      assert.equal(config.embedding.url, 'http://localhost:1234/v1/embeddings');
      assert.equal(config.embedding.model, 'miembed');
      assert.equal(config.embedding.concurrency, 2);
      assert.equal(config.embedding.dim, 1024);
    });
  },
);

check(
  'resolveConfig lanza con EMBEDDING_SERVER inválido y EMBEDDING_URL no vacío',
  () => {
    withCleanEnv(() => {
      const envPath = tempEnvFile(
        ['EMBEDDING_URL=http://localhost:1234/v1/embeddings', 'EMBEDDING_SERVER=ollama'].join(
          '\n',
        ),
      );
      assert.throws(
        () => resolveConfig(envPath),
        (error) => {
          assert.match(error.message, /EMBEDDING_SERVER/);
          return true;
        },
      );
    });
  },
);

check(
  'resolveConfig permite EMBEDDING_SERVER arbitrario si EMBEDDING_URL está vacío (modo sin vectores)',
  () => {
    withCleanEnv(() => {
      const envPath = tempEnvFile('EMBEDDING_SERVER=ollama\n');
      const config = resolveConfig(envPath);
      assert.equal(config.embedding.url, '');
      assert.equal(config.embedding.server, 'ollama');
    });
  },
);

check(
  'resolveConfig rechaza concurrency, temperature y timeoutMs inválidos',
  () => {
    const casosInvalidos = [
      ['SUMMARY_CONCURRENCY', 'abc', /SUMMARY_CONCURRENCY/],
      ['SUMMARY_CONCURRENCY', '0', /SUMMARY_CONCURRENCY/],
      ['SUMMARY_TIMEOUT_MS', 'abc', /SUMMARY_TIMEOUT_MS/],
      ['SUMMARY_TIMEOUT_MS', '-5', /SUMMARY_TIMEOUT_MS/],
      ['SUMMARY_TEMPERATURE', 'abc', /SUMMARY_TEMPERATURE/],
      ['SUMMARY_TEMPERATURE', '-0.1', /SUMMARY_TEMPERATURE/],
      ['EMBEDDING_CONCURRENCY', '2.5', /EMBEDDING_CONCURRENCY/],
      ['EMBEDDING_CONCURRENCY', '0', /EMBEDDING_CONCURRENCY/],
    ];
    for (const [key, value, expected] of casosInvalidos) {
      withCleanEnv(() => {
        const envPath = tempEnvFile(`${key}=${value}\n`);
        assert.throws(() => resolveConfig(envPath), expected, `${key}=${value}`);
      });
    }
  },
);

// ---------------------------------------------------------------------------
// clientConfig
// ---------------------------------------------------------------------------

check('clientConfig construye la configuración del cliente pg', () => {
  withCleanEnv(() => {
    const base = clientConfig('midb');
    assert.equal(base.host, undefined);
    assert.equal(base.port, 5432);
    assert.equal(base.user, 'finanzas');
    assert.equal(base.password, undefined);
    assert.equal(base.database, 'midb');

    process.env.PGHOST = 'db.example.com';
    process.env.PGPORT = '6543';
    process.env.PGUSER = 'otro';
    process.env.PGPASSWORD = 'clave';
    const completo = clientConfig('otradb');
    assert.equal(completo.host, 'db.example.com');
    assert.equal(completo.port, 6543);
    assert.equal(completo.user, 'otro');
    assert.equal(completo.password, 'clave');
    assert.equal(completo.database, 'otradb');
  });
});

// ---------------------------------------------------------------------------
// parseFrontMatter
// ---------------------------------------------------------------------------

const REL_PATH_REAL = 'ventas/facturas-electronicas-en-guatemala.md';

check('parseFrontMatter sobre un documento real del repo', () => {
  const raw = fs.readFileSync(path.join(repoRoot, 'docs', REL_PATH_REAL), 'utf8');
  const doc = parseFrontMatter(raw, REL_PATH_REAL);
  assert.equal(doc.title, 'Facturas Electrónicas en Guatemala');
  assert.equal(doc.sidebarLabel, 'Facturas Electrónicas en Guatemala');
  assert.equal(doc.sidebarPosition, 8);
  assert.equal(doc.slug, undefined);
  assert.ok(doc.content.trimStart().startsWith('¿Va a empezar a emitir factura electrónica'));
});

check('parseFrontMatter sin front matter lanza', () => {
  assert.throws(() => parseFrontMatter('# sin front matter\n\ntexto', 'a.md'), /a\.md: falta el front matter/);
});

check('parseFrontMatter con front matter sin cerrar lanza', () => {
  assert.throws(() => parseFrontMatter('---\ntitle: sin cerrar\n', 'a.md'), /a\.md: el front matter no cierra/);
});

check('parseFrontMatter sin title lanza', () => {
  const raw = '---\nsidebar_label: x\n---\n\ntexto';
  assert.throws(() => parseFrontMatter(raw, 'a.md'), /a\.md: falta title/);
});

check('parseFrontMatter sin sidebar_label lanza', () => {
  const raw = '---\ntitle: x\n---\n\ntexto';
  assert.throws(() => parseFrontMatter(raw, 'a.md'), /a\.md: falta sidebar_label/);
});

check('parseFrontMatter con sidebar_position inválido lanza', () => {
  const raw = '---\ntitle: x\nsidebar_label: y\nsidebar_position: dos\n---\n\ntexto';
  assert.throws(() => parseFrontMatter(raw, 'a.md'), /a\.md: sidebar_position inválido \(dos\)/);
});

check('parseFrontMatter preserva los saltos de línea iniciales del cuerpo', () => {
  const raw = '---\ntitle: x\nsidebar_label: y\n---\n\n\n\ntexto';
  const doc = parseFrontMatter(raw, 'a.md');
  assert.equal(doc.content, '\n\n\ntexto');
});

check('parseFrontMatter sin sidebar_position usa 0', () => {
  const raw = '---\ntitle: x\nsidebar_label: y\n---\n\ntexto';
  const doc = parseFrontMatter(raw, 'a.md');
  assert.equal(doc.sidebarPosition, 0);
});

check('parseFrontMatter con slug explícito y title entre comillas', () => {
  const raw = [
    '---',
    'title: "Título con dobles"',
    "sidebar_label: 'etiqueta'",
    'slug: /ruta-personalizada',
    'id: guia',
    '---',
    '',
    'texto',
  ].join('\n');
  const doc = parseFrontMatter(raw, 'a.md');
  assert.equal(doc.title, 'Título con dobles');
  assert.equal(doc.sidebarLabel, 'etiqueta');
  assert.equal(doc.slug, '/ruta-personalizada');
  assert.equal(doc.id, 'guia');
  assert.equal(doc.content, '\ntexto');
});

check('parseFrontMatter con líneas inválidas lanza', () => {
  const raw = '---\ntitle: x\nesto no tiene dos puntos\n---\n\ntexto';
  assert.throws(() => parseFrontMatter(raw, 'a.md'), /a\.md: línea de front matter inválida/);
});

// Limpieza de la carpeta temporal.
fs.rmSync(tempDir, { recursive: true, force: true });

console.log(`OK config: ${casos} casos`);
