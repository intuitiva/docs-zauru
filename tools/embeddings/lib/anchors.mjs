// lib/anchors.mjs — URLs de Docusaurus y slugs de encabezados (PLAN.md §3).
//
import { posix } from 'node:path';
import { createSlugger, parseMarkdownHeadingId } from '@docusaurus/utils';
import slugModule from '@docusaurus/plugin-content-docs/lib/slug.js';
import { DefaultNumberPrefixParser } from '@docusaurus/plugin-content-docs/lib/numberPrefix.js';

const SITE_URL = 'https://docs.zauru.com';

// Markdown inline que no aparece en el texto renderizado del encabezado:
// enlaces [texto](url) → texto, énfasis y código.
function headingText(text) {
  return String(text ?? '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '');
}

export function slugifyHeading(text) {
  return resolveAnchors([text])[0];
}

// Recibe TODOS los encabezados del documento en orden de aparición y
// devuelve el array paralelo de slugs finales (con desambiguación de
// repetidos). Se usan las posiciones, no el texto, porque un mismo texto
// repetido tiene anclas distintas en cada aparición.
export function resolveAnchors(headingTexts, { rendered = false } = {}) {
  const slugger = createSlugger();
  const counts = new Map();
  const slugs = headingTexts.map((heading) => {
    const text = String(heading ?? '').trim();
    const explicit = parseMarkdownHeadingId(text, 'mdx-comment').id ?? parseMarkdownHeadingId(text).id;
    const slug = explicit ?? slugger.slug(rendered ? text : headingText(text));
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
    return slug;
  });
  // Dos IDs explícitos iguales (o una colisión con uno automático) no citan
  // de forma inequívoca a un encabezado.
  return slugs.map((slug) => counts.get(slug) === 1 ? slug : '');
}

export function pageUrl(relPath, frontMatter = {}) {
  const sourceDirName = posix.dirname(relPath);
  const fileName = posix.basename(relPath, posix.extname(relPath));
  const slug = slugModule.default({
    baseID: frontMatter.id || DefaultNumberPrefixParser(fileName).filename,
    frontMatterSlug: frontMatter.slug || undefined,
    source: relPath,
    sourceDirName,
  });
  return `${SITE_URL}${slug === '/' ? slug : slug.replace(/\/+$/, '')}`;
}

export function anchorUrl(page, slug) {
  const clean = typeof slug === 'string' ? slug.trim() : '';
  return clean.length > 0 ? `${page}#${clean}` : page;
}
