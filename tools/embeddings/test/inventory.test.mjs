// Pruebas de lib/inventory.mjs (PLAN.md §4A / §7.1).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildInventory, validateCoverage, groupKeyOf, allowedCutLines, ANALYZER_VERSION } from '../lib/inventory.mjs';

let casos = 0;
function check(nombre, fn) {
  fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

function inventario(body) {
  return buildInventory({ title: 'Doc de prueba', content: body, relPath: 'prueba/doc.md' });
}

check('el inventario registra la versión del analizador', () => {
  assert.equal(inventario('Texto').version, ANALYZER_VERSION);
});

check('intro + secciones normales: intervalos, claves y cobertura', () => {
  const body = 'Intro línea 1.\nIntro línea 2.\n\n## Sección A\nTexto de A.\n\n## Sección B\nTexto de B.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 3);
  assert.equal(inv.units[0].tempId, 'S01');
  assert.equal(inv.units[0].unitKey, 'intro');
  assert.deepEqual(inv.units[0].startLine, 1);
  assert.deepEqual(inv.units[0].endLine, 3);
  assert.equal(inv.units[1].unitKey, 'sección-a');
  assert.deepEqual(inv.units[1].startLine, 4);
  assert.equal(inv.units[1].ownHeadingIndex, 0);
  assert.equal(inv.units[2].unitKey, 'sección-b');
  assert.deepEqual(inv.units[2].startLine, 7);
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('padre CON texto propio y con hijos: dos unidades separadas', () => {
  const body = '## Padre\nTexto propio del padre.\n\n### Hijo\nTexto del hijo.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 2);
  assert.equal(inv.units[0].unitKey, 'padre');
  assert.equal(inv.units[1].unitKey, 'padre/hijo');
  assert.deepEqual(inv.units[1].headingPath, ['Padre', 'Hijo']);
  assert.deepEqual(inv.units[1].levels, [2, 3]);
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('padre SIN texto propio: no genera fila, su línea la absorbe el primer hijo', () => {
  const body = 'Intro.\n\n## Padre sin texto\n### Hijo\nTexto del hijo.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 2);
  assert.equal(inv.units[1].startLine, 3);
  assert.equal(inv.units[1].markdown, '## Padre sin texto\n### Hijo\nTexto del hijo.\n');
  assert.equal(inv.units[1].ownText, 'Texto del hijo.\n');
  assert.deepEqual(inv.units[1].headingPath, ['Padre sin texto', 'Hijo']);
  assert.equal(inv.units[1].unitKey, 'padre-sin-texto/hijo');
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('cadena de dos padres sin texto seguidos de un hijo con texto', () => {
  const body = '## A\n### B\n#### C\nTexto de C.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 1);
  assert.equal(inv.units[0].startLine, 1);
  assert.equal(inv.units[0].markdown, '## A\n### B\n#### C\nTexto de C.\n');
  assert.deepEqual(inv.units[0].headingPath, ['A', 'B', 'C']);
  assert.equal(inv.units[0].ownText, 'Texto de C.\n');
  assert.equal(inv.units[0].unitKey, 'a/b/c');
  assert.equal(inv.singleUnit, true);
});

check('colgante sin hijos: unidad propia con solo su encabezado', () => {
  const body = '## Con texto\nTexto.\n\n## Colgante\n## Otro\nTexto otro.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 3);
  const colgante = inv.units[1];
  assert.equal(colgante.unitKey, 'colgante');
  assert.deepEqual([colgante.startLine, colgante.endLine], [4, 4]);
  assert.equal(colgante.markdown, '## Colgante');
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('encabezados dentro de bloques de código no se parten', () => {
  const body = '## Real\n```bash\n## Falso\ncurl -X POST\n```\n## Después\nTexto.\n';
  const inv = inventario(body);
  assert.deepEqual(inv.allHeadingTexts, ['Real', 'Después']);
  assert.equal(inv.units.length, 2);
  assert.equal(inv.units[0].ownText, '```bash\n## Falso\ncurl -X POST\n```');
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('encabezados repetidos: claves estables al insertar otra sección', () => {
  const body = '## Config\nA\n\n## Otro\nB\n\n## Config\nC\n';
  const inv = inventario(body);
  assert.deepEqual(inv.units.map((u) => u.unitKey), ['config', 'otro', 'config~2']);
  const conExtra = '## Config\nA\n\n## Otro\nB\n\n## Config\nC\n\n## Config-2\nD\n';
  const inv2 = inventario(conExtra);
  assert.deepEqual(inv2.units.slice(0, 3).map((u) => u.unitKey), ['config', 'otro', 'config~2']);
  assert.equal(inv2.units[3].unitKey, 'config-2');
});

check('cerca anidada, Setext y encabezado citado: cobertura y anclas', () => {
  const body = '````md\n```\n## Falso\n````\n\nTítulo largo\n============\n\n> ## Citado\n> Ejemplo.\n\n## Real {#Manual}\nTexto.\n';
  const inv = inventario(body);
  assert.deepEqual(inv.allHeadingAnchorTexts, ['Título largo', 'Citado', 'Real {#Manual}']);
  assert.deepEqual(inv.units.map((unit) => unit.unitKey), ['intro', 'título-largo', 'título-largo/real']);
  assert.equal(inv.units[2].ownHeadingIndex, 2);
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('listas, tablas y HTML quedan íntegros en el texto propio', () => {
  const body = '## Pasos\n\n1. Uno\n2. Dos\n\n| col | col2 |\n| --- | --- |\n| a | b |\n\n<figure>\n<img src="x.png">\n</figure>\n\n## Fin\nTexto final.\n';
  const inv = inventario(body);
  assert.equal(inv.units[0].ownText.includes('1. Uno\n2. Dos'), true);
  assert.equal(inv.units[0].ownText.includes('| col | col2 |\n| --- | --- |\n| a | b |'), true);
  assert.equal(inv.units[0].ownText.includes('<figure>\n<img src="x.png">\n</figure>'), true);
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('validateCoverage falla si se muta el markdown de una unidad', () => {
  const body = '## A\nTexto.\n';
  const inv = inventario(body);
  assert.equal(validateCoverage(inv, body).ok, true);
  inv.units[0].markdown = '## A\nTexto mutado.\n';
  const resultado = validateCoverage(inv, body);
  assert.equal(resultado.ok, false);
  assert.match(resultado.error, /no reproduce el cuerpo/);
});

check('cuerpo sin encabezados: una sola unidad intro', () => {
  const body = 'Solo texto plano.\nSegunda línea.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 1);
  assert.equal(inv.units[0].unitKey, 'intro');
  assert.equal(inv.units[0].ownHeadingIndex, null);
  assert.equal(inv.singleUnit, true);
  assert.equal(validateCoverage(inv, body).ok, true);
});

check('cuerpo vacío o de espacios: sin unidades', () => {
  const inv = inventario('\n\n  \n');
  assert.equal(inv.units.length, 0);
  assert.equal(inv.singleUnit, true);
  assert.equal(validateCoverage(inv, '\n\n  \n').ok, true);
});

check('sin intro: la primera unidad absorbe las líneas en blanco iniciales', () => {
  const body = '\n\n## A\nTexto.\n';
  const inv = inventario(body);
  assert.equal(inv.units.length, 1);
  assert.equal(inv.units[0].startLine, 1);
  assert.equal(inv.units[0].markdown, '\n\n## A\nTexto.\n');
  assert.equal(validateCoverage(inv, body).ok, true);
});

// --- Documento real del repositorio ---
const RAW = fs.readFileSync('../../docs/ventas/facturas-electronicas-en-guatemala.md', 'utf8');

function cuerpo(raw) {
  const lineas = raw.split('\n');
  assert.equal(lineas[0].trim(), '---');
  let fin = -1;
  for (let i = 1; i < lineas.length; i += 1) {
    if (lineas[i].trim() === '---') {
      fin = i;
      break;
    }
  }
  return lineas.slice(fin + 1).join('\n').replace(/^\n+/, '');
}

check('documento real: reconstrucción completa por intervalos', () => {
  const body = cuerpo(RAW);
  const inv = buildInventory({ title: 'Facturas Electrónicas en Guatemala', content: body, relPath: 'ventas/facturas-electronicas-en-guatemala.md' });
  const coverage = validateCoverage(inv, body);
  assert.equal(coverage.ok, true, JSON.stringify(coverage));
  assert.equal(inv.units.length > 5, true);
  assert.equal(inv.units[0].unitKey, 'intro');
  const historia = inv.units.find((u) => u.unitKey === 'historia-de-face');
  assert.ok(historia, 'debe existir la unidad historia-de-face');
  assert.match(historia.markdown, /^## Historia de FACE/);
  assert.equal(inv.allHeadingTexts.length, 13);
});

check('documento real: padre sin texto (API) absorbido por su primer hijo', () => {
  const body = cuerpo(RAW);
  const inv = buildInventory({ title: 'Facturas Electrónicas en Guatemala', content: body, relPath: 'ventas/facturas-electronicas-en-guatemala.md' });
  const api = inv.units.find((u) => u.headingPath[0] === 'API (llamadas desde sistemas externos)');
  assert.ok(api);
  assert.match(api.markdown, /^## API \(llamadas desde sistemas externos\)\n\n### Consultar respuesta certificada/);
  assert.equal(api.unitKey, 'api-llamadas-desde-sistemas-externos/consultar-respuesta-certificada-de-una-factura-electrónica');
  assert.equal(api.ownHeadingIndex, 9); // índice del encabezado propio en allHeadingTexts (8 es el padre API)
});

// --- allowedCutLines ---
check('allowedCutLines: no divide listas, tablas ni código', () => {
  const md = [
    'texto uno',
    '',
    'texto dos',
    '- item 1',
    '- item 2',
    '',
    '| col | col2 |',
    '| --- | --- |',
    '| a | b |',
    '| c | d |',
    '```code',
    'x',
    '```',
    'final',
  ].join('\n');
  const cortes = allowedCutLines(md);
  assert.equal(cortes.has(2), true, 'corte tras línea en blanco');
  assert.equal(cortes.has(4), false, 'no cortar entre ítems de lista');
  assert.equal(cortes.has(6), true, 'corte después de la lista');
  assert.equal(cortes.has(7), false, 'no cortar entre encabezado de tabla y su separador');
  assert.equal(cortes.has(8), false, 'no cortar entre separador y primera fila');
  assert.equal(cortes.has(9), false, 'no cortar entre filas de datos de la tabla');
  assert.equal(cortes.has(10), true, 'corte entre tabla completa y bloque de código');
  assert.equal(cortes.has(11), false, 'no cortar tras la línea de apertura del código');
  assert.equal(cortes.has(12), false, 'no cortar dentro del código');
});

check('allowedCutLines: sin cortes dentro de un bloque HTML', () => {
  const md = '<figure>\n<img src="x.png">\n<figcaption>pie</figcaption>\n</figure>\n\nfinal';
  const cortes = allowedCutLines(md);
  assert.equal(cortes.has(1), false);
  assert.equal(cortes.has(2), false);
  assert.equal(cortes.has(3), false);
  assert.equal(cortes.has(5), true, 'el bloque HTML está cerrado antes del blanco');
  const abierto = '<figure>\n<img src="x.png">\n\nTexto interno.\n\n</figure>\n\nfinal';
  assert.equal(allowedCutLines(abierto).has(3), false);
});

check('allowedCutLines: una nota con varios bloques se mantiene entera', () => {
  const md = 'Antes.\n\n:::note\nPrimer párrafo.\n\nSegundo párrafo.\n:::\n\nDespués.';
  const cuts = allowedCutLines(md);
  assert.equal(cuts.has(2), true);
  assert.equal(cuts.has(5), false);
  assert.equal(cuts.has(8), true);
});

// --- groupKeyOf ---
check('groupKeyOf: una clave se conserva; varias → huella de 16 hex estable', () => {
  assert.equal(groupKeyOf(['historia-de-face']), 'historia-de-face');
  const g1 = groupKeyOf(['a', 'b']);
  const g2 = groupKeyOf(['b', 'a']);
  assert.notEqual(g1, g2, 'el orden de las fuentes es parte de la huella');
  assert.match(g1, /^[0-9a-f]{16}$/);
  assert.notEqual(g1, groupKeyOf(['a', 'c']));
  assert.throws(() => groupKeyOf([]));
});

console.log(`OK inventory: ${casos} casos`);
