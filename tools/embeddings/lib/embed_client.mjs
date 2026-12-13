// lib/embed_client.mjs — cliente de embeddings (INTERFACES.md §9, PLAN.md §4D).
//
// Texto de vectorización compartido (embeddingInputText + embeddingHashOf),
// lectura de la capacidad real del servidor (getCapacity) y guard de capacidad
// preflight (createCapacityGuard): LM Studio y otros servidores truncan EN
// SILENCIO los inputs que exceden su contexto, así que la capacidad se lee en
// cada corrida y nunca se hardcodea. El conteo de tokens lo hace el MISMO
// servidor que vectoriza (POST /tokenize), no el tokenizador de Splash: los
// tokenizadores del modelo de chat y del de embeddings pueden no ser equivalentes.
//
// Sin reintentos internos ni concurrencia: el orquestador las aplica.
//
// fetchImpl (parámetro opcional, solo para pruebas): cliente HTTP inyectable
// con la misma forma que globalThis.fetch; por defecto es globalThis.fetch.

import { sha256Stable } from './stable.mjs';

export const EMBEDDING_DIM = 1024;

const REQUEST_TIMEOUT_MS = 120_000;

// ---------------------------------------------------------------------------
// Utilidades internas
// ---------------------------------------------------------------------------

function isNonEmpty(value) {
  return value !== null && value !== undefined && String(value).trim() !== '';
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

// Patron de parseo del importador actual: llamafile puede devolver el vector
// directamente, un array de vectores (tomar el último) o { embedding: [...] }.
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

function checkedEmbedding(vector) {
  if (vector.length !== EMBEDDING_DIM) {
    throw new Error(`dimensión ${vector.length}, se esperaba ${EMBEDDING_DIM}`);
  }
  if (!vector.every((value) => Number.isFinite(value))) {
    throw new Error('el vector contiene valores no numéricos');
  }
  return vector;
}

function normalizeModel(value) {
  return typeof value === 'string' ? value : '';
}

async function requestJson(url, init, fetchImpl) {
  const doFetch = fetchImpl ?? globalThis.fetch;
  let response;
  try {
    response = await doFetch(url, init);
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

// ---------------------------------------------------------------------------
// API pública (INTERFACES.md §9)
// ---------------------------------------------------------------------------

/**
 * Texto a vectorizar. Partes = [title, sección>subsección, content], filtrando
 * vacías y uniéndolas con línea en blanco. Para `document` (sin sección) queda
 * exactamente `title + '\n\n' + content`, el contrato anterior.
 */
export function embeddingInputText({ title, section, subsection, content }) {
  const hierarchy = [section, subsection].filter(isNonEmpty).join(' > ');
  return [title, hierarchy, content].filter(isNonEmpty).join('\n\n');
}

/** Huella de la entrada de vectorización (PLAN.md §5): texto, modelo, servidor y dim. */
export function embeddingHashOf({ text, model, server }) {
  return sha256Stable({
    text: text ?? '',
    model: model ?? '',
    server: server ?? '',
    dim: EMBEDDING_DIM,
  });
}

/**
 * Pide el vector de embeddings al servidor. `server` elige el formato:
 * llamafile ({content}) o lmstudio ({input} + model si no está vacío).
 * Valida 1024 números finitos. Sin reintentos ni concurrencia internas.
 */
export async function fetchEmbeddingVector({ url, server, model, text, fetchImpl }) {
  const name = typeof server === 'string' ? server.trim().toLowerCase() : '';

  if (name !== 'llamafile' && name !== 'lmstudio') {
    throw new Error(
      `servidor de embeddings inválido (${name.length === 0 ? 'ausente' : name}). Usa llamafile o lmstudio`,
    );
  }
  if (typeof url !== 'string' || url.trim().length === 0) {
    throw new Error('falta la URL del servidor de embeddings (url vacía)');
  }

  const body = name === 'llamafile' ? { content: text } : lmstudioBody(model, text);
  const payload = await requestJson(
    url,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    },
    fetchImpl,
  );

  const vector = name === 'llamafile' ? embeddingFromLlamafile(payload) : embeddingFromLmstudio(payload);
  return checkedEmbedding(vector);
}

function lmstudioBody(model, text) {
  const normalized = normalizeModel(model);
  const body = { input: text };
  if (normalized.length > 0) body.model = normalized;
  return body;
}

// URL del endpoint de tokenización del servidor (tokenizador real del modelo de
// embeddings cargado). El conteo lo hace el MISMO servidor que vectoriza.
function tokenizeUrl(baseUrl) {
  let origin;
  try {
    origin = new URL(baseUrl).origin;
  } catch {
    throw new Error(`la URL del servidor de embeddings no es válida: ${baseUrl}`);
  }
  return `${origin}/tokenize`;
}

// Lee los metadatos de modelos del servidor y resuelve la capacidad (tokens de
// contexto) y el id canónico del modelo de embeddings en uso. Devuelve
// {capacity, model}. Primero la API nativa de LM Studio (loaded_context_length);
// si falla, la lista OpenAI-compatible (/v1/models) con --ctx-size en status.args.
async function readCapacityAndModel({ url, model, fetchImpl }) {
  const requestOptions = {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  };

  // 1) API nativa de LM Studio: loaded_context_length.
  try {
    const payload = await requestJson(modelsListUrl(url), requestOptions, fetchImpl);
    const data = payload && typeof payload === 'object' ? payload.data : undefined;
    if (!Array.isArray(data)) {
      throw new Error('la respuesta del servidor de modelos no trajo la lista (falta data[])');
    }
    const entry = selectModelEntry(data, model);
    if (!entry) {
      throw new Error(
        normalizeModel(model).length > 0
          ? `el servidor no expone el modelo '${normalizeModel(model)}'`
          : 'el servidor no tiene ningún modelo de embeddings cargado',
      );
    }
    const capacity = entry.loaded_context_length;
    if (typeof capacity !== 'number' || !Number.isFinite(capacity) || capacity <= 0) {
      throw new Error(
        `el modelo '${entry.id}' no declara una capacidad de contexto válida (loaded_context_length: ${String(capacity)})`,
      );
    }
    return { capacity, model: entry.id };
  } catch (lmstudioError) {
    // 2) Servidores compatibles OpenAI basados en llama.cpp (llama.app,
    //    llama-server): no tienen /api/v0/models, pero /v1/models declara los
    //    argumentos de la instancia y con ellos --ctx-size, y el servidor
    //    RECHAZA con HTTP 400 los inputs que exceden el contexto (no trunca
    //    en silencio), así que la capacidad sigue siendo verificable.
    const payload = await requestJson(openAiModelsUrl(url), requestOptions, fetchImpl);
    const data = payload && typeof payload === 'object' ? payload.data : undefined;
    if (!Array.isArray(data)) {
      throw new Error(
        `no se pudo leer la capacidad: la API nativa falló (${errorMessage(lmstudioError)}) y ` +
          'la lista /v1/models tampoco trajo data[]',
      );
    }
    const entry = selectOpenAiModelEntry(data, model);
    if (!entry) {
      throw new Error(
        `no se pudo leer la capacidad: la API nativa falló (${errorMessage(lmstudioError)}) y ` +
          `el servidor no expone el modelo '${normalizeModel(model)}' en /v1/models`,
      );
    }
    const capacity = parseCtxSize(entry.status?.args);
    if (capacity === null) {
      throw new Error(
        `no se pudo leer la capacidad: el modelo '${entry.id}' no declara --ctx-size en sus argumentos ` +
          `(detalle API nativa: ${errorMessage(lmstudioError)})`,
      );
    }
    return { capacity, model: entry.id };
  }
}

/**
 * Capacidad real del servidor de embeddings (tokens de contexto cargados).
 * lmstudio lee GET ${origin}/api/v0/models y devuelve loaded_context_length del
 * modelo indicado (o del primer modelo de embeddings cargado si model está
 * vacío). llamafile no tiene mecanismo verificable: devuelve null.
 */
export async function getCapacity({ url, server, model, fetchImpl }) {
  const name = typeof server === 'string' ? server.trim().toLowerCase() : '';

  if (name === 'llamafile') return null;
  if (name !== 'lmstudio') {
    throw new Error(
      `servidor de embeddings inválido (${name.length === 0 ? 'ausente' : name}). Usa llamafile o lmstudio`,
    );
  }
  if (typeof url !== 'string' || url.trim().length === 0) {
    throw new Error('falta la URL del servidor de embeddings (url vacía)');
  }

  const { capacity } = await readCapacityAndModel({ url, model, fetchImpl });
  return capacity;
}

/**
 * Guard de capacidad preflight (create/resolve). Lee los metadatos de modelos
 * del servidor una sola vez (GET /models) y expone:
 *   - maxTokens: capacidad real de contexto (tokens) del modelo de embeddings.
 *   - model: id canónico del modelo de embeddings en uso, para que el importador
 *     registre el embedding_model real cuando la config va vacía y la selección
 *     es por defecto.
 *   - count(text): conteo de tokens vía POST /tokenize del MISMO servidor (el
 *     tokenizador real del modelo de embeddings, no el de Splash, que puede no
 *     ser equivalente). El endpoint solo se consulta de forma perezosa en el
 *     primer count(); crear el guard nunca dispara un conteo ni una inferencia.
 *
 * En llamafile, el transporte histórico de /embedding usa el modelo por
 * defecto. /props y /tokenize deben describir ese mismo modelo.
 */
export async function createCapacityGuard({ url, server, model, fetchImpl } = {}) {
  const name = typeof server === 'string' ? server.trim().toLowerCase() : '';

  if (name !== 'lmstudio' && name !== 'llamafile') {
    throw new Error(
      `servidor de embeddings inválido (${name.length === 0 ? 'ausente' : name}). Usa llamafile o lmstudio`,
    );
  }
  if (typeof url !== 'string' || url.trim().length === 0) {
    throw new Error('falta la URL del servidor de embeddings (url vacía)');
  }

  const endpoint = tokenizeUrl(url);
  const { capacity, model: canonicalModel } = name === 'llamafile'
    ? await readLlamafileCapacity(url, fetchImpl)
    : await readCapacityAndModel({ url, model, fetchImpl });

  return {
    maxTokens: capacity,
    model: canonicalModel,
    count: async (text) => {
      const body = { content: text, add_special: true };
      if (name === 'lmstudio') body.model = canonicalModel;
      const payload = await requestJson(
        endpoint,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        },
        fetchImpl,
      );
      const tokens = payload && typeof payload === 'object' ? payload.tokens : undefined;
      if (!Array.isArray(tokens)) {
        throw new Error('el servidor no devolvió una lista de tokens (falta tokens[])');
      }
      return tokens.length;
    },
  };
}

async function readLlamafileCapacity(url, fetchImpl) {
  try {
    const props = await requestJson(new URL('/props', url).href, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }, fetchImpl);
    const capacity = props?.default_generation_settings?.n_ctx;
    const model = normalizeModel(props?.model_alias);
    if (!Number.isSafeInteger(capacity) || capacity <= 0 || !model) {
      throw new Error('/props debe declarar n_ctx y model_alias del modelo por defecto');
    }
    return { capacity, model };
  } catch (error) {
    throw new Error(`llamafile no declara una capacidad verificable: ${errorMessage(error)}`);
  }
}

function openAiModelsUrl(baseUrl) {
  let origin;
  try {
    origin = new URL(baseUrl).origin;
  } catch {
    throw new Error(`la URL del servidor de embeddings no es válida: ${baseUrl}`);
  }
  return `${origin}/v1/models`;
}

// Entrada de /v1/models de llama.cpp: sin campo type, se reconoce por id o
// por etiqueta de embeddings con estado loaded.
function selectOpenAiModelEntry(list, model) {
  const normalized = normalizeModel(model);
  if (normalized.length > 0) {
    return list.find((entry) => entry !== null && typeof entry === 'object' && entry.id === normalized) ?? null;
  }
  return (
    list.find(
      (entry) =>
        entry !== null &&
        typeof entry === 'object' &&
        Array.isArray(entry.tags) &&
        entry.tags.includes('embedding') &&
        entry.status?.value === 'loaded',
    ) ?? null
  );
}

// Extrae el contexto de los argumentos de la instancia:
// ['...', '--ctx-size', '4096'] o ['--ctx-size=4096'] (también la forma corta -c).
function parseCtxSize(args) {
  if (!Array.isArray(args)) return null;
  for (let i = 0; i < args.length; i += 1) {
    const arg = String(args[i]);
    if (arg === '--ctx-size' || arg === '-c') {
      const value = Number(args[i + 1]);
      if (Number.isFinite(value) && value > 0) return value;
    }
    const match = arg.match(/^(?:--ctx-size|-c)=(\d+)$/);
    if (match) {
      const value = Number(match[1]);
      if (value > 0) return value;
    }
  }
  return null;
}

function modelsListUrl(baseUrl) {
  let origin;
  try {
    origin = new URL(baseUrl).origin;
  } catch {
    throw new Error(`la URL del servidor de embeddings no es válida: ${baseUrl}`);
  }
  return `${origin}/api/v0/models`;
}

function selectModelEntry(list, model) {
  const normalized = normalizeModel(model);
  if (normalized.length > 0) {
    return list.find((entry) => entry !== null && typeof entry === 'object' && entry.id === normalized) ?? null;
  }
  return (
    list.find(
      (entry) =>
        entry !== null &&
        typeof entry === 'object' &&
        entry.type === 'embeddings' &&
        entry.state === 'loaded',
    ) ?? null
  );
}
