const FEL = 'ventas/facturas-electronicas-en-guatemala.md';

// Las frases son señales observables del contenido, no del título ni de la
// metadata. Los controles FEL requieren cláusulas técnicas concretas.
export const CASES = [
  ['Factura Electrónica Guatemala', FEL, ['factura electrónica', 'guatemala', 'sat', 'gface', 'certificado']],
  ['cómo crear una orden de compra', 'compras/ordenes-de-compra/crear-ordenes-de-compra.md', ['orden de compra', 'compras', 'proveedor', 'importación']],
  ['conciliación bancaria', 'contabilidad/conciliacion-bancaria.md', ['conciliación', 'banco', 'estado de cuenta', 'partidas']],
  ['cambiar mi contraseña', 'configuraciones-de-mi-usuario/cambiar-mi-contrasena.md', ['contraseña', 'perfil', 'editar perfil']],
  ['registrar nota de crédito de compras', 'compras/registrar-notas-de-credito-en-compras.md', ['nota de crédito', 'devolución', 'partida contable', 'redimir']],
  ['requisiciones de compra', 'compras/requisiciones-de-compra.md', ['requisiciones', 'compra', 'aprobar']],
  ['centro de costos', 'contabilidad/centro-de-costos.md', [
    /\bcentros? de costos?\b/,
    /agrup\w+.{0,80}centros? de costos?|asign\w+.{0,65}(?:centros? de costos?|transaccion)/,
    /\bcategorias?\b/,
  ]],
  ['facturar un caso de soporte', 'casos-de-soporte/casos-facturar-un-caso.md', ['facturar', 'caso', 'soporte', 'factura']],
].map(([query, path, evidence]) => ({ query, path, evidence }));

export const FEL_CASES = [
  ['¿Cómo configurar FEL en Guatemala?', [
    /acreditar.{0,35}gface/,
    /credenciales.{0,35}(?:gface|zauru)/,
  ]],
  ['¿Cómo generar el certificado de la SAT?', [
    /generar.{0,45}certificado/,
    /\bpfx\b/,
  ]],
  ['¿Cómo reenviar una factura electrónica por API?', [
    /\bcurl\s+-v\b/,
    /resend_mail\.json\b/,
  ]],
  ['¿Cuál es la diferencia entre FACE y FEL?', [
    /\bgfaces?\b.{0,130}intermediarios|obligatori\w+.{0,110}\bgfaces?\b/,
    /\bgfaces?\b.{0,55}opcionales/,
  ]],
].map(([query, evidence]) => ({ query, path: FEL, evidence }));

export const CUTOFFS = [1, 3, 10];

function normalize(text) {
  return String(text ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[*`]|(?<!\w)_{1,3}|_{1,3}(?!\w)/g, '').replace(/\s+/g, ' ');
}

export function scoreRetrieved(testCase, rows) {
  const documents = rows.map((row) => row.path === testCase.path ? normalize(row.content) : null);
  const position = documents.findIndex((content) => content !== null) + 1 || null;
  const hits = testCase.evidence.map((criterion) => {
    const index = documents.findIndex((content) => content !== null && (
      typeof criterion === 'string' ? content.includes(normalize(criterion)) : criterion.test(content)
    ));
    return index + 1 || null;
  });
  return {
    position,
    completeAt: hits.every(Boolean) ? Math.max(...hits) : null,
    cuts: CUTOFFS.map((top) => ({
      top,
      fragments: documents.slice(0, top).filter((content) => content !== null).length,
      evidence: hits.filter((rank) => rank !== null && rank <= top).length,
    })),
  };
}

export function formatCuts(score, evidenceLength) {
  return score.cuts.map(({ top, fragments, evidence }) =>
    `Top ${top}: ${evidence}/${evidenceLength} evidencias (${fragments} fragmentos de la ruta)`).join(' · ');
}
