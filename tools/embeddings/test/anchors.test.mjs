// Pruebas de lib/anchors.mjs (PLAN.md §3: URLs y anclas de Docusaurus).
import assert from 'node:assert/strict';
import { slugifyHeading, resolveAnchors, pageUrl, anchorUrl } from '../lib/anchors.mjs';

let casos = 0;
function check(nombre, fn) {
  fn();
  casos += 1;
  console.log(`✓ ${nombre}`);
}

check('slug básico con paréntesis (ejemplo del PLAN)', () => {
  assert.equal(
    slugifyHeading('API (llamadas desde sistemas externos)'),
    'api-llamadas-desde-sistemas-externos',
  );
});

check('slug conserva acentos (ejemplo del PLAN)', () => {
  assert.equal(
    slugifyHeading('Reenviar factura electrónica por correo electrónico'),
    'reenviar-factura-electrónica-por-correo-electrónico',
  );
});

check('slug con dos puntos y signos de apertura', () => {
  assert.equal(
    slugifyHeading('Paso 1: ¿Cómo generar el certificado?'),
    'paso-1-cómo-generar-el-certificado',
  );
});

check('slug quita el markdown inline del encabezado', () => {
  assert.equal(slugifyHeading('Configurar **FEL** con `curl`'), 'configurar-fel-con-curl');
});

check('slug conserva guiones y números', () => {
  assert.equal(slugifyHeading('FACE y FEL 2019-2024'), 'face-y-fel-2019-2024');
});

check('repetidos: primera sin sufijo, segunda -1, tercera -2', () => {
  const slugs = resolveAnchors(['Configuración', 'Historia', 'Configuración', 'Configuración']);
  assert.deepEqual(slugs, ['configuración', 'historia', 'configuración-1', 'configuración-2']);
});

check('textos distintos con el mismo slug base colisionan y desambiguan', () => {
  const slugs = resolveAnchors(['API (x)', 'API x']);
  assert.deepEqual(slugs, ['api-x', 'api-x-1']);
});

check('pageUrl con ruta normal', () => {
  assert.equal(
    pageUrl('ventas/facturas-electronicas-en-guatemala.md'),
    'https://docs.zauru.com/ventas/facturas-electronicas-en-guatemala',
  );
});

check('pageUrl con slug explícito del front matter', () => {
  assert.equal(pageUrl('ventas/x.md', { slug: '/guias/x-custom' }), 'https://docs.zauru.com/guias/x-custom');
});

check('slug relativo, id y portada de categoría siguen las rutas de Docusaurus', () => {
  assert.equal(pageUrl('ventas/x.md', { slug: 'guia' }), 'https://docs.zauru.com/ventas/guia');
  assert.equal(pageUrl('ventas/x.md', { id: 'guia' }), 'https://docs.zauru.com/ventas/guia');
  assert.equal(pageUrl('ventas/index.md'), 'https://docs.zauru.com/ventas');
});

check('los sufijos automáticos evitan IDs ya usados; un ID explícito conserva su caso', () => {
  assert.deepEqual(resolveAnchors(['Paso', 'Paso-1', 'Paso', 'Guía {#Referencia}']),
    ['paso', 'paso-1', 'paso-2', 'Referencia']);
});

check('pageUrl de un archivo en la raíz de docs/', () => {
  assert.equal(pageUrl('introduccion.md'), 'https://docs.zauru.com/introduccion');
});

check('anchorUrl agrega el ancla; sin slug devuelve la página', () => {
  assert.equal(anchorUrl('https://docs.zauru.com/p', 'sección-uno'), 'https://docs.zauru.com/p#sección-uno');
  assert.equal(anchorUrl('https://docs.zauru.com/p', ''), 'https://docs.zauru.com/p');
});

console.log(`OK anchors: ${casos} casos`);
