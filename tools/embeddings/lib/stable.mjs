// lib/stable.mjs — Hashing estable y utilidades compartidas (PLAN.md §5).
//
// sha256Stable serializa su entrada de forma canónica: las claves de los
// objetos se ordenan, los arrays conservan su orden y undefined se trata
// como null. Así el hash no depende del orden de inserción de propiedades.
import { createHash } from 'node:crypto';

export function stableStringify(value) {
  if (value === null || value === undefined) return 'null';
  const type = typeof value;
  if (type === 'string') return JSON.stringify(value);
  if (type === 'number') {
    if (!Number.isFinite(value)) {
      throw new Error('stableStringify: número no finito no soportado');
    }
    return JSON.stringify(value);
  }
  if (type === 'boolean') return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(',')}]`;
  }
  if (type === 'object') {
    const keys = Object.keys(value).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
  }
  throw new Error(`stableStringify: tipo no soportado (${type})`);
}

export function sha256Stable(value) {
  return createHash('sha256').update(stableStringify(value), 'utf8').digest('hex');
}
