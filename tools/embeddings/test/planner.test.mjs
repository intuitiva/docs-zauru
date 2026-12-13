// Pruebas de lib/planner.mjs (INTERFACES.md §7 y §15: sin red).
// Se inyecta un splash simulado (chat + tokenize) controlado por cada prueba.
import assert from 'node:assert/strict';
import { ANALYZER_VERSION, allowedCutLines } from '../lib/inventory.mjs';
import {
  PLANNER_PROMPT_VERSION,
  planPayload,
  planHash,
  validatePlanResponse,
  requestPlan,
  proposeSubdivision,
} from '../lib/planner.mjs';

let casos = 0;
async function check(nombre, fn) {
  await fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

const config = {
  summary: {
    url: 'http://127.0.0.1:8000/v1/chat/completions',
    tokenizeUrl: 'http://127.0.0.1:8000/tokenize',
    model: 'modelo-prueba',
    concurrency: 1,
    temperature: 0.1,
    timeoutMs: 300000,
    effort: 'low',
  },
};

// Stub de splash: chat devuelve las respuestas simuladas en orden; tokenize
// cuenta caracteres (1 token por carácter) salvo que se inyecte otro contador.
function stubSplash({ respuestas, tokenizador }) {
  const llamadas = [];
  return {
    llamadas,
    chat: async (args) => {
      llamadas.push(args);
      const respuesta = respuestas[llamadas.length - 1];
      if (!respuesta) {
        throw new Error(`stub: no hay respuesta simulada para la llamada ${llamadas.length}`);
      }
      return {
        content: respuesta.content ?? '',
        finishReason: respuesta.finishReason ?? 'stop',
      };
    },
    tokenize: async ({ content }) => (tokenizador ? tokenizador(content) : content.length),
  };
}

function inventario(units, { title = 'Documento de pruebas', singleUnit = false } = {}) {
  return {
    version: ANALYZER_VERSION,
    relPath: 'pruebas/documento.md',
    title,
    bodyLineCount: units.reduce((acc, u) => acc + u.markdown.split('\n').length, 0),
    allHeadingTexts: units.flatMap((u) => u.headingPath),
    units: units.map((u, i) => ({
      tempId: u.tempId ?? `S${String(i + 1).padStart(2, '0')}`,
      headingPath: u.headingPath,
      levels: u.levels,
      unitKey: u.unitKey,
      ownHeadingIndex: u.ownHeadingIndex ?? null,
      ownText: u.ownText,
      markdown: u.markdown,
      startLine: u.startLine ?? 1,
      endLine: u.endLine ?? 2,
    })),
    singleUnit,
  };
}

function respuestaPlan(groups, { document_summary = false } = {}) {
  return JSON.stringify({ document_summary, groups });
}

// ---------------------------------------------------------------- versionado

await check('PLANNER_PROMPT_VERSION es P1 y se exporta', async () => {
  assert.equal(PLANNER_PROMPT_VERSION, 'P1');
});

// ---------------------------------------------------------------- planPayload

await check('planPayload es determinista y colapsa el contexto a 240 chars', async () => {
  const units = [
    {
      tempId: 'S01',
      headingPath: ['Guía de pruebas'],
      levels: [2],
      unitKey: 'guia-de-pruebas',
      ownHeadingIndex: 0,
      ownText: '  Texto   con   espacios\nsalto   de línea  ',
      markdown: '## Guía de pruebas\n',
    },
    {
      tempId: 'S02',
      headingPath: [],
      levels: [],
      unitKey: 'intro',
      ownHeadingIndex: null,
      ownText: 'x'.repeat(300),
      markdown: 'intro',
    },
  ];
  const inv = inventario(units, { title: 'Mi documento' });
  const payload = planPayload(inv);
  assert.deepEqual(payload, {
    title: 'Mi documento',
    units: [
      { id: 'S01', level: 2, headings: ['Guía de pruebas'], context: 'Texto con espacios salto de línea' },
      { id: 'S02', level: 0, headings: [], context: 'x'.repeat(240) },
    ],
  });
  // Determinismo: dos llamadas con el mismo inventario producen el mismo payload.
  assert.deepEqual(planPayload(inv), payload);
  // El nivel es el último de levels; la introducción (levels: []) queda en 0.
  assert.equal(payload.units[0].level, 2);
  assert.equal(payload.units[1].level, 0);
  // El contexto nunca excede 240 caracteres.
  assert.ok(payload.units[1].context.length <= 240);
});

// ---------------------------------------------------------------- singleUnit

await check('singleUnit produce plan trivial local sin llamar a splash (attempts 0)', async () => {
  const inv = inventario([
    {
      tempId: 'S01',
      headingPath: ['Portada'],
      levels: [1],
      unitKey: 'portada',
      ownHeadingIndex: 0,
      ownText: 'Único contenido del documento.',
      markdown: '# Portada\n\nÚnico contenido del documento.\n',
    },
  ], { title: 'Mi documento', singleUnit: true });
  const splash = stubSplash({ respuestas: [] }); // cualquier llamada a chat rompería el test
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(splash.llamadas.length, 0);
  assert.equal(resultado.attempts, 0);
  assert.equal(resultado.plan.version, ANALYZER_VERSION);
  assert.equal(resultado.plan.promptVersion, 'P1');
  assert.equal(resultado.plan.documentSummary, false);
  assert.equal(resultado.plan.trivial, true);
  assert.equal(resultado.plan.normalizedToDocument, true);
  assert.deepEqual(resultado.plan.subdivisions, {});
  assert.equal(resultado.plan.groups.length, 1);
  assert.deepEqual(resultado.plan.groups[0], {
    title: 'Mi documento',
    unitKeys: ['portada'],
    sectionIds: ['S01'],
    merge: true,
    summary: false,
  });
  assert.ok(typeof resultado.planHash === 'string' && resultado.planHash.length === 64);
});

// ---------------------------------------------------------------- validatePlanResponse

await check('validatePlanResponse acepta un plan válido y devuelve la forma del modelo', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const crudo = respuestaPlan([
    { title: 'Grupo uno', section_ids: ['S01', 'S02'], merge: false, summary: true },
  ], { document_summary: true });
  const { ok, plan } = validatePlanResponse(crudo, inv);
  assert.equal(ok, true);
  assert.deepEqual(plan, {
    document_summary: true,
    groups: [
      { title: 'Grupo uno', section_ids: ['S01', 'S02'], merge: false, summary: true },
    ],
  });
});

await check('validatePlanResponse rechaza JSON inválido, IDs desconocidos, repetidos, omitidos, reordenados, grupos vacíos, títulos vacíos y merge faltante', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
    { tempId: 'S03', headingPath: ['C'], levels: [2], unitKey: 'c', ownText: 'c', markdown: '## C\n' },
    { tempId: 'S04', headingPath: ['D'], levels: [2], unitKey: 'd', ownText: 'd', markdown: '## D\n' },
  ]);
  const casosInvalidos = [
    ['JSON inválido', 'no es un JSON', 'no se encontró un objeto JSON válido'],
    ['ID desconocido', respuestaPlan([{ title: 'G', section_ids: ['S99'], merge: true, summary: false }]), 'desconocido'],
    ['ID repetido', respuestaPlan([
      { title: 'G1', section_ids: ['S01'], merge: true, summary: false },
      { title: 'G2', section_ids: ['S01'], merge: true, summary: false },
    ]), 'repetido'],
    ['omisión de IDs', respuestaPlan([{ title: 'G', section_ids: ['S01', 'S02'], merge: true, summary: false }]), 'cubrir todos los IDs'],
    ['reordenamiento de IDs', respuestaPlan([
      { title: 'G', section_ids: ['S02', 'S01', 'S03', 'S04'], merge: true, summary: false },
    ]), 'no coincide con el inventario'],
    ['grupo vacío (array)', respuestaPlan([]), 'array no vacío'],
    ['título vacío', respuestaPlan([{ title: '   ', section_ids: ['S01', 'S02', 'S03', 'S04'], merge: true, summary: false }]), 'título'],
    ['merge faltante', respuestaPlan([{ title: 'G', section_ids: ['S01', 'S02', 'S03', 'S04'], summary: false }]), 'merge'],
    ['summary faltante', respuestaPlan([{ title: 'G', section_ids: ['S01', 'S02', 'S03', 'S04'], merge: true }]), 'summary'],
    ['document_summary no booleano', '{"document_summary": "sí", "groups": [{"title": "G", "section_ids": ["S01"], "merge": true, "summary": false}]}', 'document_summary'],
  ];
  for (const [nombre, crudo, errorEsperado] of casosInvalidos) {
    const { ok, errors } = validatePlanResponse(crudo, inv);
    assert.equal(ok, false, `${nombre}: se esperaba un plan inválido`);
    assert.ok(
      errors.some((error) => error.includes(errorEsperado)),
      `${nombre}: el error concreto debe mencionar «${errorEsperado}» (obtenido: ${errors.join('; ')})`,
    );
  }
});

await check('validatePlanResponse tolera cercas ```json y texto antes/después de la cerca', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
  ]);
  const crudo = [
    'Claro, aquí tiene el plan:',
    '',
    '```json',
    respuestaPlan([{ title: 'Grupo único', section_ids: ['S01'], merge: true, summary: false }]),
    '```',
    '¿Le gustaría algún cambio?',
  ].join('\n');
  const { ok, plan } = validatePlanResponse(crudo, inv);
  assert.equal(ok, true);
  assert.equal(plan.groups[0].title, 'Grupo único');
});

await check('validatePlanResponse rechaza marcas de razonamiento visible', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
  ]);
  const crudo = `<think>primero pienso</think>${respuestaPlan([{ title: 'G', section_ids: ['S01'], merge: true, summary: false }])}`;
  const { ok, errors } = validatePlanResponse(crudo, inv);
  assert.equal(ok, false);
  assert.ok(errors.some((error) => error.includes('razonamiento')));
});

// ---------------------------------------------------------------- requestPlan

await check('requestPlan con plan válido de dos grupos mapea unitKeys y devuelve el plan interno', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['FACE'], levels: [2], unitKey: 'face', ownText: 'face', markdown: '## FACE\n' },
    { tempId: 'S02', headingPath: ['FEL'], levels: [2], unitKey: 'fel', ownText: 'fel', markdown: '## FEL\n' },
    { tempId: 'S03', headingPath: ['Configuración'], levels: [2], unitKey: 'config', ownText: 'config', markdown: '## Configuración\n' },
    { tempId: 'S04', headingPath: ['Uso'], levels: [2], unitKey: 'uso', ownText: 'uso', markdown: '## Uso\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      {
        content: respuestaPlan([
          { title: 'Historia y diferencias entre FACE y FEL', section_ids: ['S01', 'S02'], merge: false, summary: true },
          { title: 'Proceso de configuración', section_ids: ['S03', 'S04'], merge: true, summary: false },
        ], { document_summary: true }),
      },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(splash.llamadas.length, 1);
  assert.equal(resultado.attempts, 1);
  assert.equal(resultado.plan.version, ANALYZER_VERSION);
  assert.equal(resultado.plan.promptVersion, 'P1');
  assert.equal(resultado.plan.documentSummary, true);
  assert.equal(resultado.plan.trivial, false);
  assert.equal(resultado.plan.normalizedToDocument, false);
  assert.deepEqual(resultado.plan.subdivisions, {});
  assert.deepEqual(resultado.plan.groups, [
    {
      title: 'Historia y diferencias entre FACE y FEL',
      unitKeys: ['face', 'fel'],
      sectionIds: ['S01', 'S02'],
      merge: false,
      summary: true,
    },
    {
      title: 'Proceso de configuración',
      unitKeys: ['config', 'uso'],
      sectionIds: ['S03', 'S04'],
      merge: true,
      summary: false,
    },
  ]);
  assert.ok(typeof resultado.planHash === 'string' && resultado.planHash.length === 64);
  // El prompt enviado contiene el título y el inventario serializado.
  const { system, user } = splash.llamadas[0];
  assert.ok(system.includes('agrupador semántico'));
  assert.ok(user.includes('Documento de pruebas'));
  assert.ok(user.includes('S01') && user.includes('FACE'));
  assert.ok(user.includes('Contexto:'));
});

// ---------------------------------------------------------------- reintentos

await check('respuesta inválida se reintenta con el error concreto y el segundo intento vale', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      { content: 'esto no es un JSON válido' },
      {
        content: respuestaPlan([
          { title: 'Grupo único', section_ids: ['S01', 'S02'], merge: true, summary: false },
        ]),
      },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(splash.llamadas.length, 2);
  assert.equal(resultado.attempts, 2);
  // El segundo intento incluye el error concreto del primero.
  const mensaje = splash.llamadas[1].user;
  assert.ok(mensaje.includes('Tu respuesta anterior es inválida'), 'el reintento debe citar el error concreto');
  assert.ok(mensaje.includes('no se encontró un objeto JSON válido'), 'el reintento debe incluir el error de parseo');
  assert.ok(mensaje.includes('Responde únicamente el JSON corregido con el mismo formato'));
  assert.equal(resultado.plan.groups[0].title, 'Grupo único');
});

await check('un ID desconocido se reporta en el reintento y el plan válido termina el proceso', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      { content: respuestaPlan([{ title: 'Grupo', section_ids: ['S01', 'S99'], merge: true, summary: false }]) },
      { content: respuestaPlan([{ title: 'Grupo', section_ids: ['S01', 'S02'], merge: true, summary: false }]) },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(splash.llamadas.length, 2);
  assert.ok(splash.llamadas[1].user.includes('desconocido'));
  assert.equal(resultado.attempts, 2);
});

await check('agotados los 2 reintentos (3 llamadas) se lanza un Error con diagnóstico', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      { content: 'no es JSON' },
      { content: respuestaPlan([{ title: 'G', section_ids: ['S99'], merge: true, summary: false }]) },
      { content: respuestaPlan([{ title: 'G', section_ids: ['S01'], merge: true, summary: false }]) },
    ],
  });
  await assert.rejects(
    () => requestPlan({ splash, config, inventory: inv, capacity: 8000 }),
    (error) => {
      assert.ok(error instanceof Error);
      assert.ok(error.message.includes('3 intentos'), 'el diagnóstico debe indicar los intentos agotados');
      assert.ok(error.message.includes('Últimos errores'));
      return true;
    },
  );
  assert.equal(splash.llamadas.length, 3);
});

await check('respuesta cortada (finishReason length) se trata de invalidez y se reintenta', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      { content: '{"document_summary": false, "groups": [{"title": "Parcial', finishReason: 'length' },
      { content: respuestaPlan([{ title: 'Grupo', section_ids: ['S01', 'S02'], merge: true, summary: false }]) },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(splash.llamadas.length, 2);
  assert.equal(resultado.attempts, 2);
  assert.ok(splash.llamadas[1].user.includes('respuesta cortada'), 'el reintento debe señalar la respuesta cortada');
  assert.ok(splash.llamadas[1].user.includes("finishReason: 'length'"));
});

await check('respuesta cortada de forma persistente agota los intentos y lanza', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      { content: '', finishReason: 'length' },
      { content: '', finishReason: 'length' },
      { content: '', finishReason: 'length' },
    ],
  });
  await assert.rejects(
    () => requestPlan({ splash, config, inventory: inv, capacity: 8000 }),
    (error) => error.message.includes('3 intentos'),
  );
  assert.equal(splash.llamadas.length, 3);
});

// ---------------------------------------------------------------- normalización

await check('un único grupo con merge:true que cubre todo el inventario se normaliza a document', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
    { tempId: 'S03', headingPath: ['C'], levels: [2], unitKey: 'c', ownText: 'c', markdown: '## C\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      {
        content: respuestaPlan([
          { title: 'Documento completo', section_ids: ['S01', 'S02', 'S03'], merge: true, summary: true },
        ], { document_summary: true }),
      },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(resultado.plan.documentSummary, false, 'la normalización a documento no admite resúmenes redundantes');
  assert.equal(resultado.plan.trivial, false);
  assert.equal(resultado.plan.normalizedToDocument, true);
  assert.equal(resultado.plan.groups.length, 1);
  assert.deepEqual(resultado.plan.groups[0], {
    title: 'Documento completo',
    unitKeys: ['a', 'b', 'c'],
    sectionIds: ['S01', 'S02', 'S03'],
    merge: true,
    summary: false,
  });
});

await check('un grupo con merge:false que cubre todo el inventario NO se normaliza a document', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
    { tempId: 'S02', headingPath: ['B'], levels: [2], unitKey: 'b', ownText: 'b', markdown: '## B\n' },
  ]);
  const splash = stubSplash({
    respuestas: [
      {
        content: respuestaPlan([
          { title: 'Temas independientes', section_ids: ['S01', 'S02'], merge: false, summary: false },
        ], { document_summary: false }),
      },
    ],
  });
  const resultado = await requestPlan({ splash, config, inventory: inv, capacity: 8000 });
  assert.equal(resultado.plan.normalizedToDocument, false);
  assert.equal(resultado.plan.trivial, false);
  assert.equal(resultado.plan.groups[0].merge, false);
  assert.deepEqual(resultado.plan.groups[0].unitKeys, ['a', 'b']);
});

// ---------------------------------------------------------------- planHash

await check('planHash es estable: mismo payload y mismos parámetros dan el mismo hash', async () => {
  const inv = inventario([
    { tempId: 'S01', headingPath: ['A'], levels: [2], unitKey: 'a', ownText: 'a', markdown: '## A\n' },
  ]);
  const payload = planPayload(inv);
  const args = { payload, model: 'modelo-prueba', temperature: 0.1, effort: 'low', embeddingMaxTokens: 8000 };
  const hash1 = planHash(args);
  const hash2 = planHash(args);
  assert.equal(hash1, hash2);
  assert.ok(/^[0-9a-f]{64}$/.test(hash1));
  // Cambiar la capacidad técnica (embeddingMaxTokens) invalida el hash.
  const hashOtraCapacidad = planHash({ ...args, embeddingMaxTokens: 4000 });
  assert.notEqual(hash1, hashOtraCapacidad);
  // Cambiar el título del payload invalida el hash.
  const payloadOtroTitulo = { ...payload, title: 'Otro título' };
  const hashOtroTitulo = planHash({ ...args, payload: payloadOtroTitulo });
  assert.notEqual(hash1, hashOtroTitulo);
  // null (llamafile, capacidad no verificable) también es un valor estable.
  const hashSinCapacidad = planHash({ ...args, embeddingMaxTokens: null });
  assert.notEqual(hash1, hashSinCapacidad);
});

// ---------------------------------------------------------------- proposeSubdivision

const MARKDOWN_UNIDAD = [
  'Intro corto.',       // 1
  '',                  // 2
  '```js',             // 3
  'const x = 1;',       // 4
  'const y = 2;',       // 5
  'const z = 3;',       // 6
  '```',               // 7
  '',                  // 8
  'Texto final.',       // 9
].join('\n');

await check('proposeSubdivision con cortes correctos particiona el markdown exactamente', async () => {
  const splash = stubSplash({
    respuestas: [{ content: '{"cuts": [2, 8]}' }],
  });
  const resultado = await proposeSubdivision({
    splash,
    config,
    unitMarkdown: MARKDOWN_UNIDAD,
    unitKey: 'unidad',
    capacity: 60,
    allowedCutLines,
  });
  assert.deepEqual(resultado.cutPoints, [2, 8]);
  assert.equal(resultado.capacity, 60);
  assert.deepEqual(resultado.parts.map((parte) => parte.partKey), [
    'unidad#part-1',
    'unidad#part-2',
    'unidad#part-3',
  ]);
  // Las partes unidas reconstruyen el markdown original EXACTAMENTE.
  assert.equal(resultado.parts.map((parte) => parte.markdown).join('\n'), MARKDOWN_UNIDAD);
  assert.deepEqual(
    resultado.parts.map((parte) => parte.markdown),
    ['Intro corto.\n', '```js\nconst x = 1;\nconst y = 2;\nconst z = 3;\n```\n', 'Texto final.'],
  );
  // El prompt numera las líneas y pide el formato {"cuts": [...]}.
  const { system, user } = splash.llamadas[0];
  assert.ok(system.includes('subdivisión'));
  assert.ok(user.includes('1|Intro corto.'));
  assert.ok(user.includes('9|Texto final.'));
  assert.ok(user.includes('{"cuts": [n1, n2]}'));
  assert.ok(user.includes('60') && user.includes('52'), 'el prompt debe indicar la capacidad y el margen');
});

await check('un corte en mitad de código se rechaza y se reintenta', async () => {
  const splash = stubSplash({
    respuestas: [
      { content: '{"cuts": [4]}' }, // dentro del bloque de código: inválido
      { content: '{"cuts": [2, 8]}' },
    ],
  });
  const resultado = await proposeSubdivision({
    splash,
    config,
    unitMarkdown: MARKDOWN_UNIDAD,
    unitKey: 'unidad',
    capacity: 60,
    allowedCutLines,
  });
  assert.equal(splash.llamadas.length, 2);
  assert.ok(splash.llamadas[1].user.includes('no mantienen bloques íntegros'));
  assert.ok(splash.llamadas[1].user.includes('línea 4'));
  assert.deepEqual(resultado.cutPoints, [2, 8]);
});

await check('una parte que sigue excediendo la capacidad se rechaza (tokenize la reporta)', async () => {
  // capacity 30 → límite 22 tokens por parte; la parte de las líneas 3-9
  // (62 caracteres ≈ 62 tokens con el tokenizador del stub) no cabe.
  const propuestaInvalida = '{"cuts": [2]}';
  const splash = stubSplash({
    respuestas: [
      { content: propuestaInvalida },
      { content: propuestaInvalida },
      { content: propuestaInvalida },
    ],
  });
  await assert.rejects(
    () => proposeSubdivision({
      splash,
      config,
      unitMarkdown: MARKDOWN_UNIDAD,
      unitKey: 'unidad',
      capacity: 30,
      allowedCutLines,
    }),
    (error) => {
      assert.ok(error instanceof Error);
      assert.ok(error.message.includes('excede el límite de 22'), 'el diagnóstico debe citar el límite');
      assert.ok(error.message.includes('3 intentos'));
      return true;
    },
  );
  assert.equal(splash.llamadas.length, 3);
});

await check('tokenize null se trata como capacidad no verificable y lanza sin reintentar', async () => {
  const splash = stubSplash({
    respuestas: [{ content: '{"cuts": [2, 8]}' }],
    tokenizador: () => null,
  });
  await assert.rejects(
    () => proposeSubdivision({
      splash,
      config,
      unitMarkdown: MARKDOWN_UNIDAD,
      unitKey: 'unidad',
      capacity: 60,
      allowedCutLines,
    }),
    (error) => {
      assert.ok(error instanceof Error);
      assert.ok(error.message.includes('capacidad no verificable'));
      return true;
    },
  );
  assert.equal(splash.llamadas.length, 1);
});

await check('proposeSubdivision exige capacidad entera positiva y markdown no vacío', async () => {
  const splash = stubSplash({ respuestas: [] });
  await assert.rejects(
    () => proposeSubdivision({
      splash, config, unitMarkdown: MARKDOWN_UNIDAD, unitKey: 'unidad', capacity: 0,
      allowedCutLines,
    }),
    (error) => error.message.includes('capacity'),
  );
  await assert.rejects(
    () => proposeSubdivision({
      splash, config, unitMarkdown: '   ', unitKey: 'unidad', capacity: 60,
      allowedCutLines,
    }),
    (error) => error.message.includes('vacío'),
  );
});

console.log(`OK planner: ${casos} casos`);
