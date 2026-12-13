// lib/inventory.mjs — Analizador estructurado del cuerpo Markdown (PLAN.md §4A).
//
// Invariante: las unidades candidatas particionan el cuerpo línea a línea, sin
// huecos ni solapes, y su concatenación en orden reproduce el cuerpo completo
// (se valida por intervalos de origen antes de publicar). Sin cortes por
// tamaño: la subdivisión técnica ocurre después (§4D) y se registra en el plan.
//
// Reglas (INTERFACES.md §5):
//   - Los encabezados de primer nivel del AST abren unidades. Los encabezados
//     anidados aportan anclas sin romper su lista, cita o contenedor.
//   - intro: líneas antes del primer encabezado (si tienen texto).
//   - Padre sin texto propio: no genera unidad; su línea se absorbe como
//     contexto del primer hijo con texto (recursivo, cadenas completas).
//   - Colgante (sin texto propio y sin hijos): unidad propia.
//   - La primera unidad absorbe las líneas en blanco iniciales si no hay
//     intro; la última las finales.
//   - unitKey: slugs de la ruta jerárquica unidos con '/'; repetidos con
//     sufijo ~2, ~3… por encabezado hermano; intro => 'intro'.
import { fromMarkdown } from 'mdast-util-from-markdown';
import { toString } from 'mdast-util-to-string';
import { gfm } from 'micromark-extension-gfm';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { directive } from 'micromark-extension-directive';
import { directiveFromMarkdown } from 'mdast-util-directive';
import { createSlugger, parseMarkdownHeadingId } from '@docusaurus/utils';
import { parseFragment } from 'parse5';
import { sha256Stable } from './stable.mjs';

export const ANALYZER_VERSION = 'A2';
const VOID_HTML = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));

function isBlank(line) {
  return line.trim().length === 0;
}

function parseMarkdown(content) {
  return fromMarkdown(content, {
    extensions: [gfm(), directive()],
    mdastExtensions: [gfmFromMarkdown(), directiveFromMarkdown()],
  });
}

function scanHeadings(root) {
  const headings = [];
  const allHeadingTexts = [];
  const allHeadingAnchorTexts = [];
  function visit(node, parent) {
    if (node.type === 'heading') {
      const anchorText = toString(node.children.filter((child) => child.type !== 'html'));
      const comment = parseMarkdownHeadingId(anchorText, 'mdx-comment');
      const { text } = comment.id ? comment : parseMarkdownHeadingId(anchorText);
      if (parent === root) {
        headings.push({
          anchorIndex: allHeadingTexts.length,
          line: node.position.start.line,
          endLine: node.position.end.line,
          level: node.depth,
          text,
        });
      }
      allHeadingTexts.push(text);
      allHeadingAnchorTexts.push(anchorText);
    }
    for (const child of node.children ?? []) visit(child, node);
  }
  visit(root);
  return { headings, allHeadingTexts, allHeadingAnchorTexts };
}

export function buildInventory({ title, content, relPath }) {
  const lines = String(content ?? '').split('\n');
  const { headings, allHeadingTexts, allHeadingAnchorTexts } = scanHeadings(parseMarkdown(lines.join('\n')));

  // Metadatos por encabezado: extensión de texto propio, si está vacío y si
  // tiene hijos (el siguiente encabezado es más profundo).
  const meta = headings.map((heading, i) => {
    const nextLine = i + 1 < headings.length ? headings[i + 1].line : lines.length + 1;
    const ownEnd = Math.min(nextLine - 1, lines.length);
    const ownTextBlank = lines
      .slice(heading.endLine, ownEnd)
      .every((line) => isBlank(line));
    return {
      ...heading,
      ownEnd,
      textless: ownTextBlank,
      hasChildren: i + 1 < headings.length && headings[i + 1].level > heading.level,
    };
  });

  // Ancestros abiertos de cada encabezado (para headingPath, no para el
  // intervalo: los padres con texto propio son unidades aparte).
  const ancestors = [];
  const stack = [];
  for (let i = 0; i < headings.length; i += 1) {
    while (stack.length > 0 && meta[stack[stack.length - 1]].level >= meta[i].level) {
      stack.pop();
    }
    ancestors.push(stack.slice());
    stack.push(i);
  }

  // Cadena de padres sin texto que una unidad absorbe: los encabezados
  // inmediatamente anteriores, vacíos y cada vez menos profundos.
  function chainOf(i) {
    const chain = [];
    let childLevel = meta[i].level;
    for (let k = i - 1; k >= 0; k -= 1) {
      if (!meta[k].textless || meta[k].level >= childLevel) break;
      chain.unshift(k);
      childLevel = meta[k].level;
    }
    return chain;
  }

  // Unidades: encabezados con texto propio, más los colgantes. Los padres
  // sin texto con hijos no generan fila: su línea la absorbe el primer hijo.
  const unitHeadings = [];
  for (let i = 0; i < headings.length; i += 1) {
    if (meta[i].textless && meta[i].hasChildren) continue;
    const chain = chainOf(i);
    const start = chain.length > 0 ? meta[chain[0]].line : meta[i].line;
    unitHeadings.push({ i, chain, start });
  }

  const introExists =
    headings.length === 0
      ? lines.some((line) => !isBlank(line))
      : lines.slice(0, headings[0].line - 1).some((line) => !isBlank(line));

  // Orden de inicio de unidades: intro primero (si existe), luego cada
  // encabezado unidad por línea de inicio (incluida la cadena absorbida).
  const starts = [];
  if (introExists) starts.push({ kind: 'intro', start: 1 });
  for (const unitHeading of unitHeadings) {
    starts.push({ kind: 'heading', ...unitHeading });
  }
  // Sin intro, la primera unidad absorbe las líneas en blanco iniciales.
  if (!introExists && starts.length > 0) starts[0].start = 1;

  const units = [];
  for (let j = 0; j < starts.length; j += 1) {
    const end = j + 1 < starts.length ? starts[j + 1].start - 1 : lines.length;
    if (starts[j].kind === 'intro') {
      units.push({ kind: 'intro', startLine: 1, endLine: end });
    } else {
      units.push({
        kind: 'heading',
        startLine: starts[j].start,
        endLine: end,
        headingIdx: starts[j].i,
      });
    }
  }

  // Claves estables por ruta jerárquica, con desambiguación de repetidos.
  const pathCounts = new Map();
  const headingKeys = meta.map((heading, i) => {
    const parentIndex = ancestors[i].at(-1);
    const slug = createSlugger().slug(heading.text) || 'encabezado';
    const base = parentIndex === undefined && slug === 'intro' ? 'intro~encabezado' : slug;
    const sibling = `${parentIndex ?? ''}/${base}`;
    const occurrence = (pathCounts.get(sibling) ?? 0) + 1;
    pathCounts.set(sibling, occurrence);
    return occurrence === 1 ? base : `${base}~${occurrence}`;
  });
  const built = units.map((unit, order) => {
    let key;
    let headingPath;
    let levels;
    let ownHeadingIndex;
    if (unit.kind === 'intro') {
      key = 'intro';
      headingPath = [];
      levels = [];
      ownHeadingIndex = null;
    } else {
      const i = unit.headingIdx;
      const idxPath = [...ancestors[i], i];
      headingPath = idxPath.map((k) => meta[k].text);
      levels = idxPath.map((k) => meta[k].level);
      key = idxPath.map((k) => headingKeys[k]).join('/');
      ownHeadingIndex = meta[i].anchorIndex;
    }

    const markdown = lines.slice(unit.startLine - 1, unit.endLine).join('\n');
    let ownText;
    if (unit.kind === 'intro') {
      ownText = markdown;
    } else {
      const heading = meta[unit.headingIdx];
      ownText = lines.slice(heading.endLine, unit.endLine).join('\n');
    }

    return {
      tempId: `S${String(order + 1).padStart(2, '0')}`,
      headingPath,
      levels,
      unitKey: key,
      ownHeadingIndex,
      ownText,
      markdown,
      startLine: unit.startLine,
      endLine: unit.endLine,
    };
  });

  return {
    version: ANALYZER_VERSION,
    relPath,
    title,
    bodyLineCount: lines.length,
    allHeadingTexts,
    allHeadingAnchorTexts,
    units: built,
    singleUnit: built.length <= 1,
  };
}

// La concatenación de los markdown de las unidades, en orden, debe reproducir
// el cuerpo completo: intervalos consecutivos que particionan [1, bodyLineCount].
export function validateCoverage(inventory, content) {
  const lines = String(content ?? '').split('\n');

  if (inventory.units.length === 0) {
    return lines.every((line) => isBlank(line))
      ? { ok: true }
      : { ok: false, error: 'no hay unidades pero el cuerpo no está vacío' };
  }

  let expected = 1;
  for (const unit of inventory.units) {
    if (unit.startLine !== expected) {
      return {
        ok: false,
        error: `la unidad ${unit.tempId} empieza en la línea ${unit.startLine}, se esperaba ${expected}`,
      };
    }
    if (unit.endLine < unit.startLine || unit.endLine > lines.length) {
      return {
        ok: false,
        error: `la unidad ${unit.tempId} tiene el intervalo inválido [${unit.startLine}, ${unit.endLine}]`,
      };
    }
    expected = unit.endLine + 1;
  }
  if (expected !== lines.length + 1) {
    return {
      ok: false,
      error: `la última unidad termina antes del final del cuerpo (se esperaba ${lines.length} líneas)`,
    };
  }

  const reconstruido = inventory.units.map((unit) => unit.markdown).join('\n');
  if (reconstruido !== content) {
    return { ok: false, error: 'la concatenación de las unidades no reproduce el cuerpo exactamente' };
  }
  return { ok: true };
}

// Sufijo de clave de un grupo: una fuente → su clave; varias → huella de las
// claves ordenadas (PLAN.md §3: nunca posiciones globales ni títulos).
export function groupKeyOf(unitKeys) {
  if (!Array.isArray(unitKeys) || unitKeys.length === 0) {
    throw new Error('groupKeyOf: se requiere un array no vacío de claves');
  }
  if (unitKeys.length === 1) return unitKeys[0];
  return sha256Stable(unitKeys).slice(0, 16);
}

// Líneas relativas (1-based) tras las cuales se pueden separar bloques de
// primer nivel. Un encabezado se queda junto a lo que le sigue.
export function allowedCutLines(markdown) {
  const { children } = parseMarkdown(String(markdown ?? ''));
  const cuts = new Set();
  for (let i = 0; i < children.length - 1; i += 1) {
    const block = children[i];
    if (block.type === 'html') {
      // CommonMark puede terminar su nodo HTML ante un blanco aunque siga
      // abierto el contenedor. No separamos lo que sigue si no se comprueba
      // que el bloque terminó con su etiqueta de cierre.
      const tree = parseFragment(block.value, { sourceCodeLocationInfo: true });
      if (tree.childNodes.some((node) => node.tagName && !VOID_HTML.has(node.tagName) &&
          !node.sourceCodeLocation?.endTag)) break;
    }
    if (block.type === 'heading') continue;
    for (let line = block.position.end.line; line < children[i + 1].position.start.line; line += 1) {
      cuts.add(line);
    }
  }
  return cuts;
}
