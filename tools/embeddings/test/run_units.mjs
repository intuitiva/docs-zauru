#!/usr/bin/env node
// Ejecuta todas las pruebas unitarias (test/*.test.mjs) una por una.
// Uso: node test/run_units.mjs [filtro]   (filtro: substring del nombre de archivo)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const filtro = process.argv[2] ?? '';
const archivos = fs
  .readdirSync(dir)
  .filter((name) => name.endsWith('.test.mjs') && (!filtro || name.includes(filtro)))
  .sort();

if (archivos.length === 0) {
  console.log('No hay pruebas que ejecutar.');
  process.exit(0);
}

let fallidas = 0;
for (const name of archivos) {
  console.log(`\n── ${name} ──`);
  const resultado = spawnSync(process.execPath, [path.join(dir, name)], { stdio: 'inherit' });
  if (resultado.status !== 0) {
    fallidas += 1;
    console.error(`FALLA: ${name} (exit ${resultado.status})`);
  } else {
    console.log(`OK: ${name}`);
  }
}

if (fallidas > 0) {
  console.error(`\n${fallidas} de ${archivos.length} archivos de prueba fallaron.`);
  process.exit(1);
}
console.log(`\nTodas las pruebas pasaron (${archivos.length} archivos).`);
