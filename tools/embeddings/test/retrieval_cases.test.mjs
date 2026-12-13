import assert from 'node:assert/strict';
import { FEL_CASES, scoreRetrieved } from '../lib/retrieval_cases.mjs';

const api = FEL_CASES[2];
const score = scoreRetrieved(api, [
  { path: 'otro.md', content: 'curl -v resend_mail.json' },
  { path: api.path, title: 'curl -v resend_mail.json', content: 'Información histórica.' },
  { path: api.path, content: 'Ejemplo: `curl -v`.' },
  { path: api.path, content: 'Operación: `resend_mail.json`.' },
]);
assert.equal(score.position, 2);
assert.equal(score.completeAt, 4);
assert.deepEqual(score.cuts, [
  { top: 1, fragments: 0, evidence: 0 },
  { top: 3, fragments: 2, evidence: 1 },
  { top: 10, fragments: 3, evidence: 2 },
]);
console.log('✓ La métrica usa contenido de la ruta esperada y mide evidencia por corte');
