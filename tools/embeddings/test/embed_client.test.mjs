// test/embed_client.test.mjs — pruebas de lib/embed_client.mjs (INTERFACES.md §9).
// Standalone, sin red: todos los clientes HTTP se inyectan como stubs.
import assert from 'node:assert/strict';
import {
  EMBEDDING_DIM,
  createCapacityGuard,
  embeddingInputText,
  embeddingHashOf,
  fetchEmbeddingVector,
  getCapacity,
} from '../lib/embed_client.mjs';

// ---------------------------------------------------------------------------
// Utilidades de prueba
// ---------------------------------------------------------------------------

function makeVector(length) {
  return Array.from({ length }, (_, i) => (i + 1) / (length + 1));
}

function jsonResponse(payload, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() {
      return payload;
    },
    async text() {
      return typeof payload === 'string' ? payload : JSON.stringify(payload);
    },
  };
}

// fetchImpl inyectable: devuelve la respuesta dada y registra cada llamada.
function mockFetch(payload, status = 200) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init });
    return jsonResponse(payload, status);
  };
  fn.calls = calls;
  return fn;
}

// fetchImpl que simula un fallo de red.
function throwingFetch(message) {
  const fn = async () => {
    throw new Error(message);
  };
  return fn;
}

let casos = 0;
async function check(nombre, fn) {
  await fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

// ---------------------------------------------------------------------------
// embeddingInputText
// ---------------------------------------------------------------------------

await check('document: title + \\n\\n + content exacto', async () => {
  const text = embeddingInputText({ title: 'T', content: 'C' });
  assert.equal(text, 'T\n\nC');
});

await check('con section + subsection: title\\n\\nsection > subsection\\n\\ncontent', async () => {
  const text = embeddingInputText({
    title: 'T',
    section: 'S',
    subsection: 'Sub',
    content: 'C',
  });
  assert.equal(text, 'T\n\nS > Sub\n\nC');
});

await check('section sin subsection', async () => {
  const text = embeddingInputText({ title: 'T', section: 'S', content: 'C' });
  assert.equal(text, 'T\n\nS\n\nC');
});

await check('todo vacío salvo content → content solo', async () => {
  const text = embeddingInputText({ title: '', section: '', subsection: '', content: 'C' });
  assert.equal(text, 'C');
});

await check('sin title: no duplica separadores', async () => {
  const text = embeddingInputText({ title: '', section: 'S', content: 'C' });
  assert.equal(text, 'S\n\nC');
  assert.ok(!text.startsWith('\n'));
});

await check('partes con solo espacios se filtran', async () => {
  const text = embeddingInputText({ title: '  ', section: '   ', subsection: '', content: 'C' });
  assert.equal(text, 'C');
});

// ---------------------------------------------------------------------------
// embeddingHashOf
// ---------------------------------------------------------------------------

await check('embeddingHashOf estable', async () => {
  const a = embeddingHashOf({ text: 'hola', model: 'm', server: 'lmstudio' });
  const b = embeddingHashOf({ text: 'hola', model: 'm', server: 'lmstudio' });
  assert.equal(a, b);
  assert.match(a, /^[a-f0-9]{64}$/);
});

await check('cambiar text cambia el hash', async () => {
  const base = embeddingHashOf({ text: 'a', model: 'm', server: 's' });
  const otro = embeddingHashOf({ text: 'b', model: 'm', server: 's' });
  assert.notEqual(base, otro);
});

await check('cambiar model cambia el hash', async () => {
  const base = embeddingHashOf({ text: 'a', model: 'm1', server: 's' });
  const otro = embeddingHashOf({ text: 'a', model: 'm2', server: 's' });
  assert.notEqual(base, otro);
});

await check('cambiar server cambia el hash', async () => {
  const base = embeddingHashOf({ text: 'a', model: 'm', server: 'llamafile' });
  const otro = embeddingHashOf({ text: 'a', model: 'm', server: 'lmstudio' });
  assert.notEqual(base, otro);
});

// ---------------------------------------------------------------------------
// fetchEmbeddingVector — parseo por servidor
// ---------------------------------------------------------------------------

const URL_LM = 'http://127.0.0.1:1234/v1/embeddings';
const URL_LLAMA = 'http://127.0.0.1:8080/embedding';

await check('llamafile: vector directo', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  const fetchImpl = mockFetch(vector);
  const result = await fetchEmbeddingVector({
    url: URL_LLAMA,
    server: 'llamafile',
    model: '',
    text: 'hola',
    fetchImpl,
  });
  assert.deepEqual(result, vector);
  const body = JSON.parse(fetchImpl.calls[0].init.body);
  assert.deepEqual(body, { content: 'hola' });
});

await check('llamafile: array de vectores (toma el último)', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  const fetchImpl = mockFetch([vector]);
  const result = await fetchEmbeddingVector({
    url: URL_LLAMA,
    server: 'llamafile',
    model: '',
    text: 'hola',
    fetchImpl,
  });
  assert.deepEqual(result, vector);
});

await check('llamafile: {embedding}', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  const fetchImpl = mockFetch({ embedding: vector });
  const result = await fetchEmbeddingVector({
    url: URL_LLAMA,
    server: 'llamafile',
    model: '',
    text: 'hola',
    fetchImpl,
  });
  assert.deepEqual(result, vector);
});

await check('lmstudio: data[0].embedding', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  const fetchImpl = mockFetch({
    object: 'list',
    data: [{ object: 'embedding', index: 0, embedding: vector }],
    usage: { prompt_tokens: 0 },
  });
  const result = await fetchEmbeddingVector({
    url: URL_LM,
    server: 'lmstudio',
    model: 'text-embedding-qwen3-embedding-0.6b',
    text: 'hola',
    fetchImpl,
  });
  assert.deepEqual(result, vector);
  const body = JSON.parse(fetchImpl.calls[0].init.body);
  assert.equal(body.input, 'hola');
  assert.equal(body.model, 'text-embedding-qwen3-embedding-0.6b');
});

await check('lmstudio: model vacío NO incluye \'model\' en el body', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  const fetchImpl = mockFetch({ data: [{ embedding: vector }] });
  await fetchEmbeddingVector({
    url: URL_LM,
    server: 'lmstudio',
    model: '',
    text: 'hola',
    fetchImpl,
  });
  const body = JSON.parse(fetchImpl.calls[0].init.body);
  assert.ok(!('model' in body));
  assert.deepEqual(body, { input: 'hola' });
});

// ---------------------------------------------------------------------------
// fetchEmbeddingVector — validación del vector
// ---------------------------------------------------------------------------

await check('dimensión incorrecta (100) → Error', async () => {
  const vector = makeVector(100);
  const fetchImpl = mockFetch({ data: [{ embedding: vector }] });
  await assert.rejects(
    () =>
      fetchEmbeddingVector({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        text: 'hola',
        fetchImpl,
      }),
    /dimensión 100, se esperaba 1024/,
  );
});

await check('valores no finitos (null en el array) → Error', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  vector[5] = null;
  const fetchImpl = mockFetch({ data: [{ embedding: vector }] });
  await assert.rejects(
    () =>
      fetchEmbeddingVector({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        text: 'hola',
        fetchImpl,
      }),
    /no devolvió un vector de números|no devolvió data\[0\]\.embedding|valores no numéricos/,
  );
});

await check('valores no finitos (NaN en el array) → Error', async () => {
  const vector = makeVector(EMBEDDING_DIM);
  vector[7] = NaN;
  const fetchImpl = mockFetch({ data: [{ embedding: vector }] });
  await assert.rejects(
    () =>
      fetchEmbeddingVector({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        text: 'hola',
        fetchImpl,
      }),
    /valores no numéricos/,
  );
});

await check('servidor inválido → Error', async () => {
  await assert.rejects(
    () =>
      fetchEmbeddingVector({
        url: URL_LM,
        server: 'desconocido',
        model: 'm',
        text: 'hola',
        fetchImpl: mockFetch({}),
      }),
    /servidor de embeddings inválido/,
  );
});

await check('fallo de red → Error en español', async () => {
  await assert.rejects(
    () =>
      fetchEmbeddingVector({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        text: 'hola',
        fetchImpl: throwingFetch('ECONNREFUSED'),
      }),
    /no se pudo conectar con .*ECONNREFUSED/,
  );
});

// ---------------------------------------------------------------------------
// getCapacity
// ---------------------------------------------------------------------------

const MODELS_RESPONSE = {
  data: [
    { id: 'chat-model', type: 'llm', state: 'loaded' },
    {
      id: 'text-embedding-qwen3-embedding-0.6b',
      type: 'embeddings',
      state: 'loaded',
      loaded_context_length: 2048,
      max_context_length: 32768,
    },
    { id: 'otro-embedding', type: 'embeddings', state: 'loaded', loaded_context_length: 4096 },
  ],
};

await check('getCapacity lmstudio: modelo con id exacto → 2048', async () => {
  const fetchImpl = mockFetch(MODELS_RESPONSE);
  const capacity = await getCapacity({
    url: URL_LM,
    server: 'lmstudio',
    model: 'text-embedding-qwen3-embedding-0.6b',
    fetchImpl,
  });
  assert.equal(capacity, 2048);
  assert.equal(fetchImpl.calls[0].url, 'http://127.0.0.1:1234/api/v0/models');
  assert.equal(fetchImpl.calls[0].init.method, 'GET');
});

await check('getCapacity lmstudio: model vacío → primer embeddings loaded', async () => {
  const fetchImpl = mockFetch(MODELS_RESPONSE);
  const capacity = await getCapacity({
    url: URL_LM,
    server: 'lmstudio',
    model: '',
    fetchImpl,
  });
  // El primer entry con type 'embeddings' y state 'loaded' es el de id exacto
  // (índice 1), no el chat (índice 0, type 'llm').
  assert.equal(capacity, 2048);
});

await check('getCapacity lmstudio: sin match → Error', async () => {
  const fetchImpl = mockFetch(MODELS_RESPONSE);
  await assert.rejects(
    () =>
      getCapacity({
        url: URL_LM,
        server: 'lmstudio',
        model: 'no-existe',
        fetchImpl,
      }),
    /el servidor no expone el modelo 'no-existe'/,
  );
});

await check('getCapacity lmstudio: fallo de red → Error', async () => {
  await assert.rejects(
    () =>
      getCapacity({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        fetchImpl: throwingFetch('ECONNREFUSED'),
      }),
    /no se pudo conectar con/,
  );
});

await check('getCapacity lmstudio: loaded_context_length ausente → Error', async () => {
  const fetchImpl = mockFetch({
    data: [{ id: 'm', type: 'embeddings', state: 'loaded' }],
  });
  await assert.rejects(
    () =>
      getCapacity({
        url: URL_LM,
        server: 'lmstudio',
        model: 'm',
        fetchImpl,
      }),
    /capacidad de contexto válida/,
  );
});

await check('getCapacity llamafile → null sin llamar a fetch', async () => {
  const fetchImpl = mockFetch({ data: [] });
  const capacity = await getCapacity({
    url: URL_LLAMA,
    server: 'llamafile',
    model: 'cualquiera',
    fetchImpl,
  });
  assert.equal(capacity, null);
  assert.equal(fetchImpl.calls.length, 0);
});

await check('getCapacity: servidor inválido → Error', async () => {
  await assert.rejects(
    () =>
      getCapacity({
        url: URL_LM,
        server: 'desconocido',
        model: 'm',
        fetchImpl: mockFetch({}),
      }),
    /servidor de embeddings inválido/,
  );
});

// Respuesta estilo llama.cpp / llama.app para /v1/models (sin /api/v0/models).
const LLAMA_MODELS = {
  object: 'list',
  data: [
    {
      id: 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0',
      tags: ['embedding'],
      status: {
        value: 'loaded',
        args: [
          '/ruta/llama',
          'serve',
          '--embeddings',
          '--ctx-size',
          '4096',
          '--model',
          '/ruta/Qwen3-Embedding-0.6B-Q8_0.gguf',
        ],
      },
    },
  ],
};

function routingFetch(routes) {
  const fn = async (url) => {
    for (const { match, payload, status } of routes) {
      if (url.includes(match)) return jsonResponse(payload, status ?? 200);
    }
    return jsonResponse({ error: 'no encontrado' }, 404);
  };
  fn.calls = [];
  return fn;
}

await check('getCapacity llama.app: 404 en API nativa → fallback a /v1/models con --ctx-size', async () => {
  const fetchImpl = routingFetch([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload: LLAMA_MODELS },
  ]);
  const capacity = await getCapacity({
    url: 'http://127.0.0.1:9931/v1/embeddings',
    server: 'lmstudio',
    model: 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0',
    fetchImpl,
  });
  assert.equal(capacity, 4096);
});

await check('getCapacity llama.app: model vacío → primer entry con etiqueta embedding y loaded', async () => {
  const fetchImpl = routingFetch([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload: LLAMA_MODELS },
  ]);
  const capacity = await getCapacity({
    url: 'http://127.0.0.1:9931/v1/embeddings',
    server: 'lmstudio',
    model: '',
    fetchImpl,
  });
  assert.equal(capacity, 4096);
});

await check('getCapacity llama.app: --ctx-size=N en un solo argumento', async () => {
  const payload = { data: [{ id: 'm1', tags: ['embedding'], status: { value: 'loaded', args: ['--ctx-size=8192'] } }] };
  const fetchImpl = routingFetch([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload },
  ]);
  const capacity = await getCapacity({ url: 'http://127.0.0.1:9931/v1/embeddings', server: 'lmstudio', model: 'm1', fetchImpl });
  assert.equal(capacity, 8192);
});

await check('getCapacity llama.app: sin --ctx-size en los argumentos → Error con diagnóstico', async () => {
  const payload = { data: [{ id: 'm1', tags: ['embedding'], status: { value: 'loaded', args: ['serve', '--embeddings'] } }] };
  const fetchImpl = routingFetch([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload },
  ]);
  await assert.rejects(
    () => getCapacity({ url: 'http://127.0.0.1:9931/v1/embeddings', server: 'lmstudio', model: 'm1', fetchImpl }),
    /no declara --ctx-size/,
  );
});

await check('getCapacity llama.app: modelo ausente en /v1/models → Error', async () => {
  const fetchImpl = routingFetch([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload: { data: [] } },
  ]);
  await assert.rejects(
    () => getCapacity({ url: 'http://127.0.0.1:9931/v1/embeddings', server: 'lmstudio', model: 'm1', fetchImpl }),
    /no expone el modelo 'm1' en \/v1\/models/,
  );
});

// ---------------------------------------------------------------------------
// createCapacityGuard
// ---------------------------------------------------------------------------

// fetch inyectable para el guard: enruta por URL y registra cada llamada
// (url, method, body) para poder afirmar sobre el comportamiento perezoso.
function trackingRoutes(routes) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, method: (init && init.method) || 'GET', body: init && init.body });
    for (const { match, payload, status } of routes) {
      if (url.includes(match)) return jsonResponse(payload, status ?? 200);
    }
    return jsonResponse({ error: 'no encontrado' }, 404);
  };
  return Object.assign(fn, { calls });
}

const URL_LM_SERVER = 'http://127.0.0.1:1234/v1/embeddings';
const URL_LLAMA_APP = 'http://127.0.0.1:9931/v1/embeddings';

const GUARD_MODELS = {
  data: [
    { id: 'chat-model', type: 'llm', state: 'loaded' },
    {
      id: 'text-embedding-qwen3-embedding-0.6b',
      type: 'embeddings',
      state: 'loaded',
      loaded_context_length: 2048,
    },
  ],
};

await check('createCapacityGuard lmstudio: id exacto → maxTokens, model y count', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: GUARD_MODELS },
    { match: '/tokenize', payload: { tokens: [94923, 409, 74990, 151643] } },
  ]);
  const guard = await createCapacityGuard({
    url: URL_LM_SERVER,
    server: 'lmstudio',
    model: 'text-embedding-qwen3-embedding-0.6b',
    fetchImpl,
  });
  assert.equal(guard.maxTokens, 2048);
  assert.equal(guard.model, 'text-embedding-qwen3-embedding-0.6b');
  assert.equal(await guard.count('hola'), 4);
  const tokenize = fetchImpl.calls.find((c) => c.url.includes('/tokenize'));
  assert.ok(tokenize, 'el guard debió invocar /tokenize en count()');
  assert.equal(tokenize.method, 'POST');
  const body = JSON.parse(tokenize.body);
  assert.deepEqual(body, {
    model: 'text-embedding-qwen3-embedding-0.6b',
    content: 'hola',
    add_special: true,
  });
});

await check('createCapacityGuard: crear el guard NO llama a /tokenize (perezoso)', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: GUARD_MODELS },
    { match: '/tokenize', payload: { tokens: [1] } },
  ]);
  await createCapacityGuard({ url: URL_LM_SERVER, server: 'lmstudio', model: '', fetchImpl });
  // Solo se leyó la lista de modelos; ningún conteo ni inferencia en la creación.
  assert.equal(fetchImpl.calls.length, 1);
  assert.ok(fetchImpl.calls[0].url.includes('/api/v0/models'));
  assert.ok(!fetchImpl.calls.some((c) => c.url.includes('/tokenize')));
});

await check('createCapacityGuard lmstudio: model vacío → primer embeddings loaded', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: GUARD_MODELS },
    { match: '/tokenize', payload: { tokens: [1] } },
  ]);
  const guard = await createCapacityGuard({ url: URL_LM_SERVER, server: 'lmstudio', model: '', fetchImpl });
  assert.equal(guard.maxTokens, 2048);
  assert.equal(guard.model, 'text-embedding-qwen3-embedding-0.6b');
});

await check('createCapacityGuard lmstudio: sin match → Error', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: GUARD_MODELS },
    { match: '/v1/models', payload: GUARD_MODELS },
  ]);
  await assert.rejects(
    () => createCapacityGuard({ url: URL_LM_SERVER, server: 'lmstudio', model: 'no-existe', fetchImpl }),
    /el servidor no expone el modelo 'no-existe'/,
  );
});

await check('createCapacityGuard lmstudio: fallo de red → Error', async () => {
  await assert.rejects(
    () =>
      createCapacityGuard({
        url: URL_LM_SERVER,
        server: 'lmstudio',
        model: 'm',
        fetchImpl: throwingFetch('ECONNREFUSED'),
      }),
    /no se pudo conectar con/,
  );
});

await check('createCapacityGuard: servidor inválido → Error', async () => {
  await assert.rejects(
    () =>
      createCapacityGuard({
        url: URL_LM_SERVER,
        server: 'desconocido',
        model: 'm',
        fetchImpl: trackingRoutes([]),
      }),
    /servidor de embeddings inválido/,
  );
});

await check('createCapacityGuard: /tokenize sin tokens[] → Error', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: GUARD_MODELS },
    { match: '/tokenize', payload: { error: 'nope' } },
  ]);
  const guard = await createCapacityGuard({
    url: URL_LM_SERVER,
    server: 'lmstudio',
    model: 'text-embedding-qwen3-embedding-0.6b',
    fetchImpl,
  });
  await assert.rejects(() => guard.count('hola'), /no devolvió una lista de tokens/);
});

await check('createCapacityGuard llama.app: 404 en API nativa → fallback a /v1/models con --ctx-size', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/api/v0/models', payload: { error: 'no encontrado' }, status: 404 },
    { match: '/v1/models', payload: LLAMA_MODELS },
    { match: '/tokenize', payload: { tokens: [1, 2] } },
  ]);
  const guard = await createCapacityGuard({
    url: URL_LLAMA_APP,
    server: 'lmstudio',
    model: 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0',
    fetchImpl,
  });
  assert.equal(guard.maxTokens, 4096);
  assert.equal(guard.model, 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0');
  assert.equal(await guard.count('hola'), 2);
  // El conteo usa el id canónico resuelto de los metadatos.
  const tokenize = fetchImpl.calls.find((c) => c.url.includes('/tokenize'));
  assert.equal(JSON.parse(tokenize.body).model, 'Qwen/Qwen3-Embedding-0.6B-GGUF:Q8_0');
});

await check('createCapacityGuard llamafile: rechaza un servidor sin metadatos', async () => {
  const fetchImpl = trackingRoutes([]);
  await assert.rejects(() => createCapacityGuard({
    url: 'http://127.0.0.1:8080/embedding', server: 'llamafile', fetchImpl,
  }), /llamafile no declara una capacidad verificable/);
  assert.equal(fetchImpl.calls.length, 1);
});

await check('createCapacityGuard llamafile: usa el mismo modelo por defecto que /embedding', async () => {
  const fetchImpl = trackingRoutes([
    { match: '/props', payload: { model_alias: 'local-embed', default_generation_settings: { n_ctx: 4096 } } },
    { match: '/tokenize', payload: { tokens: [1, 2] } },
  ]);
  const guard = await createCapacityGuard({
    url: 'http://127.0.0.1:8080/embedding',
    server: 'llamafile',
    model: 'ignorado-por-embedding',
    fetchImpl,
  });
  assert.equal(guard.maxTokens, 4096);
  assert.equal(guard.model, 'local-embed');
  assert.equal(await guard.count('hola'), 2);
  assert.deepEqual(JSON.parse(fetchImpl.calls[1].body), { content: 'hola', add_special: true });
});

console.log(`OK embed_client: ${casos} casos`);
