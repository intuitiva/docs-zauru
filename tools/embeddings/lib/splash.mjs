// lib/splash.mjs — Cliente del servidor Splash (API compatible con OpenAI,
// modelo con razonamiento separado). Expone únicamente chat y tokenize.
//
// Reglas del contrato (INTERFACES.md §6):
//   - chat NO gestiona concurrencia ni reintenta: lo decide el orquestador.
//   - content es EXCLUSIVAMENTE choices[0].message.content; jamás reasoning_content.
//   - tokenize devuelve null ante cualquier fallo (el llamador decide si la
//     capacidad no es verificable).
//
// El parámetro opcional fetchImpl (solo para pruebas) sustituye el fetch global.
// Por defecto se usa globalThis.fetch.

const DEFAULT_TIMEOUT_MS = 300_000;

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message.length > 0) {
    return `${error.message}: ${cause.message}`;
  }
  return error.message;
}

// Hace un POST JSON y devuelve la respuesta parseada. Lanza Error con mensaje
// claro en español ante fallo de red, HTTP o JSON. Sin reintentos internos.
async function postJson({ url, body, timeoutMs, fetchImpl }) {
  const impl = fetchImpl ?? globalThis.fetch;
  let response;
  try {
    response = await impl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs ?? DEFAULT_TIMEOUT_MS),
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

/**
 * Pide una completación de chat al servidor Splash.
 *
 * @param {object} opciones
 * @param {string} opciones.url          URL del endpoint de chat/completions.
 * @param {string} opciones.model       Identificador del modelo.
 * @param {string} [opciones.system]    Mensaje de sistema (opcional).
 * @param {string} opciones.user       Mensaje del usuario.
 * @param {number} opciones.temperature Temperatura de muestreo.
 * @param {string|null} opciones.effort Esfuerzo de razonamiento (null = no enviarlo).
 * @param {number} [opciones.timeoutMs]   Tiempo máximo en ms (default 300000).
 * @param {Function} [opciones.fetchImpl] Implementación de fetch (solo para pruebas).
 * @returns {Promise<{content: string, finishReason: string, usage: object|null}>}
 */
export async function chat({
  url,
  model,
  system,
  user,
  temperature,
  effort,
  timeoutMs,
  fetchImpl,
} = {}) {
  const messages = [];
  if (system) messages.push({ role: 'system', content: system });
  messages.push({ role: 'user', content: user });

  const body = { model, messages, temperature, stream: false };
  if (effort != null) body.reasoning_effort = effort;

  const resp = await postJson({ url, body, timeoutMs, fetchImpl });

  const choices = Array.isArray(resp?.choices) ? resp.choices : [];
  if (choices.length === 0) {
    throw new Error('la respuesta de Splash no trajo choices');
  }
  const choice = choices[0];
  const message = choice?.message ?? {};
  const content = typeof message.content === 'string' ? message.content : '';
  const finishReason =
    typeof choice.finish_reason === 'string' ? choice.finish_reason : '';
  const usage = resp.usage ?? null;

  return { content, finishReason, usage };
}

/**
 * Pide al servidor el número de tokens de un texto. Devuelve null ante
 * cualquier fallo (red, HTTP, JSON o tokens que no sea un array): el llamador
 * decide si la capacidad no es verificable.
 *
 * @param {object} opciones
 * @param {string} opciones.url            URL del endpoint de tokenización.
 * @param {string} opciones.content       Texto a tokenizar.
 * @param {number} [opciones.timeoutMs]    Tiempo máximo en ms (default 300000).
 * @param {Function} [opciones.fetchImpl] Implementación de fetch (solo para pruebas).
 * @returns {Promise<number|null>} Número de tokens, o null si algo falla.
 */
export async function tokenize({ url, content, timeoutMs, fetchImpl } = {}) {
  try {
    const resp = await postJson({ url, body: { content }, timeoutMs, fetchImpl });
    if (!resp || !Array.isArray(resp.tokens)) return null;
    return resp.tokens.length;
  } catch {
    return null;
  }
}
