// lib/config.mjs — configuración, credenciales y front matter del importador RAG.
//
// Centraliza la lectura del tools/embeddings/.env, la construcción del objeto
// de configuración congelado, las credenciales para el cliente `pg` y el
// parseo del front matter de los tutoriales. Solo expone funciones puras:
// quien las use inyecta la configuración (INTERFACES.md §0 y §4).
//
// Node 18.12 no tiene process.loadEnvFile, así que el parser del .env es
// manual y reproduce exactamente el comportamiento del actual de
// import_tutorials.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const toolDir = path.resolve(moduleDir, '..');
const repoRoot = path.resolve(toolDir, '../..');

const DEFAULT_ENV_PATH = path.join(toolDir, '.env');
const DEFAULT_DOCS_PATH = path.join(repoRoot, 'docs');

const EMBEDDING_DIM = 1024;
const VALID_EMBEDDING_SERVERS = new Set(['llamafile', 'lmstudio']);

// Parser manual del .env. No sobrescribe variables ya definidas en el
// entorno, ignora comentarios y líneas vacías, y quita las comillas
// simples/dobles que envuelvan el valor. Solo acepta claves
// /^[A-Z0-9_]+$/.
export function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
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

// Devuelve el valor de una variable de entorno, o el fallback si está
// sin definir o vacío.
export function env(name, fallback) {
  const value = process.env[name];
  if (value === undefined || value.length === 0) return fallback;
  return value;
}

// Convierte y valida un valor numérico de configuración.
function requireNumber(name, raw, { integer, min }) {
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`${name} debe ser un número: "${raw}"`);
  }
  if (integer && !Number.isInteger(value)) {
    throw new Error(`${name} debe ser un entero: "${raw}"`);
  }
  if (value < min) {
    throw new Error(`${name} debe ser >= ${min} (recibido: "${raw}")`);
  }
  return value;
}

function buildSummary() {
  return {
    url: env('SUMMARY_URL', 'http://127.0.0.1:8000/v1/chat/completions'),
    model: env('SUMMARY_MODEL', 'mlx-community/Qwen4-35B-A3B-4bit'),
    concurrency: requireNumber('SUMMARY_CONCURRENCY', env('SUMMARY_CONCURRENCY', '1'), {
      integer: true,
      min: 1,
    }),
    temperature: requireNumber('SUMMARY_TEMPERATURE', env('SUMMARY_TEMPERATURE', '0.1'), {
      min: 0,
    }),
    timeoutMs: requireNumber('SUMMARY_TIMEOUT_MS', env('SUMMARY_TIMEOUT_MS', '300000'), {
      integer: true,
      min: 1,
    }),
    effort: env('SUMMARY_EFFORT', 'low'),
  };
}

function buildEmbedding() {
  const url = env('EMBEDDING_URL', '');
  const server = env('EMBEDDING_SERVER', '').trim().toLowerCase();
  if (url.length > 0 && !VALID_EMBEDDING_SERVERS.has(server)) {
    throw new Error(
      `EMBEDDING_SERVER inválido ("${server}"). Con EMBEDDING_URL definido, usa 'llamafile' o 'lmstudio'`,
    );
  }
  return {
    server,
    url,
    model: env('EMBEDDING_MODEL', ''),
    concurrency: requireNumber('EMBEDDING_CONCURRENCY', env('EMBEDDING_CONCURRENCY', '1'), {
      integer: true,
      min: 1,
    }),
    dim: EMBEDDING_DIM,
  };
}

// Credenciales para el cliente `pg`. Un PGHOST vacío deja que el cliente use
// su socket por defecto.
export function clientConfig(database) {
  const password = process.env.PGPASSWORD;
  return {
    host: process.env.PGHOST || undefined,
    port: Number(env('PGPORT', '5432')),
    user: env('PGUSER', 'finanzas'),
    password: password === undefined || password.length === 0 ? undefined : password,
    database,
  };
}

function buildPg() {
  return {
    ...clientConfig(env('PGDATABASE', 'rag')),
    adminDatabase: env('PGADMIN_DATABASE', 'postgres'),
  };
}

function resolveDocsPath() {
  const raw = process.env.DOCS_PATH;
  if (raw !== undefined && raw.length > 0) return path.resolve(raw);
  return DEFAULT_DOCS_PATH;
}

// Lee el .env y devuelve el objeto de configuración congelado (INTERFACES.md §4).
export function resolveConfig(envPath = DEFAULT_ENV_PATH) {
  loadEnvFile(envPath);
  return Object.freeze({
    pg: Object.freeze(buildPg()),
    docsPath: resolveDocsPath(),
    summary: Object.freeze(buildSummary()),
    embedding: Object.freeze(buildEmbedding()),
  });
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

// Parsea el front matter de un tutorial y devuelve sus metadatos y el cuerpo.
// Conserva la validación actual: title y sidebar_label obligatorios,
// sidebar_position opcional numérico (default 0) y front matter entre '---'.
export function parseFrontMatter(raw, relPath) {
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

  const slug = fields.slug === undefined ? undefined : unquoteYamlString(fields.slug);
  const id = fields.id === undefined ? undefined : unquoteYamlString(fields.id);

  const content = lines.slice(end + 1).join('\n');

  return {
    title,
    sidebarLabel,
    sidebarPosition: positionRaw === undefined ? 0 : Number(positionRaw),
    slug,
    id,
    content,
  };
}
