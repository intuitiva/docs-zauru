// Pruebas de lib/splash.mjs (INTERFACES.md §6 y §15: cliente Splash, sin red).
// Se inyecta un fetch simulado (parámetro fetchImpl) para no tocar la red ni
// llamar al servidor real. Cada prueba usa su propio stub.
import assert from 'node:assert/strict';
import { chat, tokenize } from '../lib/splash.mjs';

const URL_CHAT = 'http://127.0.0.1:8000/v1/chat/completions';
const URL_TOKENIZE = 'http://127.0.0.1:8000/tokenize';

let casos = 0;
let ultimaPeticion = null;

async function check(nombre, fn) {
  await fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

// Construye un fetchImpl simulado. `respuesta` es { status, texto } o un Error
// que se lanza al intentar la petición (fallo de red / timeout).
function fetchStub(respuesta) {
  return async (url, options) => {
    ultimaPeticion = { url, options };
    if (respuesta instanceof Error) throw respuesta;
    const { status, texto } = respuesta;
    return {
      ok: status >= 200 && status < 300,
      status,
      async text() {
        return texto;
      },
      async json() {
        return JSON.parse(texto);
      },
    };
  };
}

function cuerpoEnviado() {
  return JSON.parse(ultimaPeticion.options.body);
}

// ---------------------------------------------------------------- chat

await check('chat exitoso extrae content, ignora reasoning_content y devuelve finishReason/usage', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [
        {
          message: {
            role: 'assistant',
            content: 'texto final',
            reasoning_content: 'razonamiento interno',
          },
          finish_reason: 'stop',
        },
      ],
      usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
    }),
  });
  const resultado = await chat({
    url: URL_CHAT,
    model: 'modelo-prueba',
    user: 'hola',
    temperature: 0.1,
    effort: 'low',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado.content, 'texto final');
  assert.equal(resultado.finishReason, 'stop');
  assert.deepEqual(resultado.usage, {
    prompt_tokens: 10,
    completion_tokens: 5,
    total_tokens: 15,
  });
  // El contenido final NUNCA incluye el razonamiento.
  assert.ok(!resultado.content.includes('razonamiento'));
});

await check('chat con content null devuelve ""', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: null }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  const resultado = await chat({
    url: URL_CHAT,
    model: 'm',
    user: 'u',
    temperature: 0.1,
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado.content, '');
  assert.equal(resultado.finishReason, 'stop');
  assert.equal(resultado.usage, null);
});

await check('chat HTTP 500 lanza Error con "HTTP 500"', async () => {
  const impl = fetchStub({ status: 500, texto: 'error interno del servidor' });
  await assert.rejects(
    () =>
      chat({
        url: URL_CHAT,
        model: 'm',
        user: 'u',
        temperature: 0.1,
        timeoutMs: 1000,
        fetchImpl: impl,
      }),
    /HTTP 500/,
  );
});

await check('chat con fallo de red lanza Error "no se pudo conectar"', async () => {
  const impl = fetchStub(new Error('ECONNREFUSED'));
  await assert.rejects(
    () =>
      chat({
        url: URL_CHAT,
        model: 'm',
        user: 'u',
        temperature: 0.1,
        timeoutMs: 1000,
        fetchImpl: impl,
      }),
    /no se pudo conectar/,
  );
});

await check('chat sin system envía solo el mensaje user (y stream:false, model, temperature)', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: 'ok' }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  await chat({
    url: URL_CHAT,
    model: 'm',
    user: 'hola',
    temperature: 0.1,
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  const cuerpo = cuerpoEnviado();
  assert.equal(cuerpo.messages.length, 1);
  assert.equal(cuerpo.messages[0].role, 'user');
  assert.equal(cuerpo.messages[0].content, 'hola');
  assert.equal(cuerpo.stream, false);
  assert.equal(cuerpo.model, 'm');
  assert.equal(cuerpo.temperature, 0.1);
});

await check('chat con system incluye el mensaje system primero', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: 'ok' }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  await chat({
    url: URL_CHAT,
    model: 'm',
    system: 'Eres un asistente',
    user: 'u',
    temperature: 0.1,
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  const cuerpo = cuerpoEnviado();
  assert.equal(cuerpo.messages.length, 2);
  assert.equal(cuerpo.messages[0].role, 'system');
  assert.equal(cuerpo.messages[0].content, 'Eres un asistente');
  assert.equal(cuerpo.messages[1].role, 'user');
});

await check('chat con effort null NO incluye reasoning_effort', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: 'ok' }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  await chat({
    url: URL_CHAT,
    model: 'm',
    user: 'u',
    temperature: 0.1,
    effort: null,
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  const cuerpo = cuerpoEnviado();
  assert.ok(!('reasoning_effort' in cuerpo));
});

await check('chat con effort "low" SÍ incluye reasoning_effort', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: 'ok' }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  await chat({
    url: URL_CHAT,
    model: 'm',
    user: 'u',
    temperature: 0.1,
    effort: 'low',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  const cuerpo = cuerpoEnviado();
  assert.equal(cuerpo.reasoning_effort, 'low');
});

await check('chat pasa una señal de timeout (AbortSignal) al fetch', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({
      choices: [{ message: { role: 'assistant', content: '' }, finish_reason: 'stop' }],
      usage: null,
    }),
  });
  await chat({
    url: URL_CHAT,
    model: 'm',
    user: 'u',
    temperature: 0.1,
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.ok(ultimaPeticion.options.signal instanceof AbortSignal);
});

await check('chat con error de timeout (stub que rechaza) lanza Error', async () => {
  const errorTimeout = new Error('The operation was aborted due to timeout');
  errorTimeout.name = 'TimeoutError';
  const impl = fetchStub(errorTimeout);
  await assert.rejects(
    () =>
      chat({
        url: URL_CHAT,
        model: 'm',
        user: 'u',
        temperature: 0.1,
        timeoutMs: 1,
        fetchImpl: impl,
      }),
    /no se pudo conectar/,
  );
});

await check('chat con choices vacío lanza Error claro', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({ choices: [], usage: null }),
  });
  await assert.rejects(
    () =>
      chat({
        url: URL_CHAT,
        model: 'm',
        user: 'u',
        temperature: 0.1,
        timeoutMs: 1000,
        fetchImpl: impl,
      }),
    /choices/,
  );
});

// ---------------------------------------------------------------- tokenize

await check('tokenize exitoso devuelve el número de tokens', async () => {
  const impl = fetchStub({
    status: 200,
    texto: JSON.stringify({ tokens: [71, 7674, 123, 456] }),
  });
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola mundo',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, 4);
});

await check('tokenize envía {"content": ...} al endpoint', async () => {
  const impl = fetchStub({ status: 200, texto: JSON.stringify({ tokens: [1] }) });
  await tokenize({ url: URL_TOKENIZE, content: 'hola', timeoutMs: 1000, fetchImpl: impl });
  const cuerpo = cuerpoEnviado();
  assert.deepEqual(cuerpo, { content: 'hola' });
});

await check('tokenize con 404 devuelve null', async () => {
  const impl = fetchStub({ status: 404, texto: 'not found' });
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, null);
});

await check('tokenize con JSON inválido devuelve null', async () => {
  const impl = fetchStub({ status: 200, texto: '{no-es-json' });
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, null);
});

await check('tokenize con fallo de red devuelve null', async () => {
  const impl = fetchStub(new Error('ECONNREFUSED'));
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, null);
});

await check('tokenize con tokens que no es un array devuelve null', async () => {
  const impl = fetchStub({ status: 200, texto: JSON.stringify({ tokens: 'no-array' }) });
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, null);
});

await check('tokenize sin campo tokens devuelve null', async () => {
  const impl = fetchStub({ status: 200, texto: JSON.stringify({ result: 'x' }) });
  const resultado = await tokenize({
    url: URL_TOKENIZE,
    content: 'hola',
    timeoutMs: 1000,
    fetchImpl: impl,
  });
  assert.equal(resultado, null);
});

console.log(`OK splash: ${casos} casos`);
