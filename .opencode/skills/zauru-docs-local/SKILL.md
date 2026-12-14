---
name: zauru-docs
description: Flujo completo para actualizar el manual de usuario de Zauru (Docusaurus). Usar cuando se pida cambiar, agregar o revisar contenido del manual de Zauru o de docs-zauru, identifica el archivo por URL, valida contra el código del ERP (baculo), planifica antes de editar y aplica el estilo del manual sin AI slop. Crea un branch local solo después de pull de main limpio, commitea ahí, vuelve a main, vuelve a hacer pull y, ya con main al día, hace merge a main, borra el branch y pushea main para el deploy. No abre PR.
---

# Actualización del manual de Zauru

## Repos implicados

- **Manual (Docusaurus 3):** `~/Documentos/zauru/code/docs-zauru` — aquí se edita (`docs/**/*.md`).
  La validación de correctitud es `npm run build` (falla con links rotos o MDX inválido).
- **Código del ERP Zauru (Rails):** `~/Documentos/zauru/code/baculo` — NO se edita; sirve para validar que
  lo documentado coincide con la aplicación real.

## Regla 0: branch desde main limpio (obligatoria antes de escribir)

El checkout es compartido entre sesiones y pestañas; puede quedar un branch viejo activo.
Dos personas pueden estar editando a la vez: no commitear directo en `main`. El branch
se crea **después** del pull, con el árbol limpio, y **antes** del primer cambio que
va a caer en ese branch. No abrir PR. No pushear el branch.

1. En `~/Documentos/zauru/code/docs-zauru`: confirmar `git branch --show-current` es `main`.
   Si no lo es, parar y avisarle al usuario; no cambiar de branch ni seguir.
2. `git status --porcelain`. Si hay archivos modificados sin commit, otra sesión pudo
   dejar trabajo a medias: avisarle al usuario y preguntar qué hacer (stash, esperar o
   descartar). Nunca arrastrar esos cambios al branch nuevo.
3. Solo con árbol limpio y en `main`: `git pull --ff-only`. Si el pull no es fast-forward,
   parar y avisarle al usuario. No seguir.
4. Volver a confirmar: sigue en `main` y `git status --porcelain` sigue vacío.
5. Recién ahí: `git switch -c docs/<tema-corto>`. Si ese nombre ya existe, parar; no
   reutilizar un branch viejo.

Leer, planear y validar contra baculo puede hacerse en `main` (sin escribir archivos).
Inmediatamente antes del primer edit, repetir esta regla: main pudo moverse mientras
se esperaba el OK.

Si el tema llega por otros medios (mencionar el manual sin comando), aplicar este flujo igual.

## Estilo del manual (convenciones reales del repo)

Seguirlas tal cual en todo texto nuevo:

- Instrucciones de pasos numerados con verbo en infinitivo: «Ir a "Contabilidad".»,
  «Seleccionar "Cuentas".», «Click sobre "Nuevo Grupo de Cuentas".»
- Menús, pestañas, botones y nombres de pantalla entre comillas dobles.
- Descripciones de campos/formularios como lista: `- **Campo**: descripción` (minúscula inicial,
  se explica qué hace y cómo afecta).
- Resúmenes de módulo (index): término en negrita + ":" + descripción directa; cada ítem
  linkeado a su página con ruta absoluta (`/contabilidad/cuentas-contables`).
- Tono formal e impersonal; nada de "tú". Usar "puede/puede usted" solo si hace falta segunda persona.
- Ortografía y tildes siempre correctas (hay textos viejos con tildes faltantes; no imitarlos).

## Nombres oficiales de la interfaz en español

Para documentar módulos, submódulos, reportes, menús, pestañas, botones y campos, ubicar
la clave exacta que usa Baculo (`t(...)` o `I18n.t(...)`) en la vista, el controlador o
el helper. Si la clave se arma dinámicamente, resolverla con los datos de la pantalla.

Consultar Redis directamente en `localhost:6379`, sin depender de `REDIS_URL`. Usar
`es-GT` para el manual general, o el locale que se haya pedido. Según
`config/initializers/i18n_backend.rb`, Baculo usa la DB **2** en desarrollo y la DB **1**
en producción, staging y test. Elegir la DB según el entorno que sirve el Redis local.

```bash
redis-cli --json -h localhost -p 6379 -n 2 GET 'es-GT.CaseProfitReport'
```

- El valor de Redis está codificado como JSON. Usar el texto decodificado tal cual,
  con sus mayúsculas y tildes. En el Redis local de desarrollo, el ejemplo devuelve
  «Reporte de Utilidades del Caso».
- Si Redis requiere autenticación, usar `--user <usuario> --askpass` en una terminal
  interactiva o una credencial ya configurada mediante `REDISCLI_AUTH`.
- Si `GET` devuelve `null`, comprobar que la DB y el locale sean los correctos antes
  de buscar la misma clave en `config/locales/`, el respaldo de Baculo. Un error de
  conexión o autenticación no confirma que falte la clave.
- Si el nombre sigue sin verificarse, pedir confirmación antes de documentarlo.
  No traducir ni inferir el nombre a partir de la clave.

## Edición sin AI slop

Cada oración debe sobrevivir a estas reglas; aplicar la edición mínima efectiva conservando
la voz del documento existente (no reescribir secciones completas por gusto):

- Cortar relleno: «Cabe destacar que», «Es importante mencionar que», «En el mundo de»,
  «Sin lugar a dudas», «En el día de hoy». Decir el punto directo.
- Sin contrastes binarios («No es solo X, es Y»), ni montajes de revelación (dos puntos +
  minúscula dramática), ni frases de pseudo-experto («Lo que muchos pasan por alto»).
- Sin inflado de importancia: fuera «juega un papel fundamental», «marca un antes y después»,
  «revoluciona». Dejar el hecho y que el lector juzgue.
- Atribución verificable o cero: prohibido «expertos dicen», «se sabe que», «muchos usuarios
  prefieren». Si falta fuente, preguntar (o validar en baculo).
- Concreción obligatoria: nombre exacto de módulo/botón/campo, consecuencia real («se genera
  el PDF automáticamente»), números y fechas cuando existan. Una oración que podría pegarse
  sin cambio en cualquier otro manual es relleno: borrarla o concretarla.
- Verbos fuertes: «decidió» en vez de «tomó la decisión»; evitar nominalizaciones.
- Sin reciclo de sinónimos: repetir el término exacto de la UI; la variación confunde.
- Cero metadiscurso («como se puede observar», «esto es más importante de lo que parece»),
  preguntas retóricas, finales filosóficos o párrafos-resumen que repiten lo ya dicho.
- Formato al servicio del contenido: sin emojis, sin negritas decorativas a media oración
  (las negritas reservadas a campos y términos según convención arriba), sin encabezados de
  dos líneas, sin listas donde dos frases bastan. Em dashes solo si superan claramente a
  comas o paréntesis; máximo uno por sección.
- No inventar funciones, datos ni ejemplos. Toda afirmación sobre comportamiento sale de
  baculo o de confirmación del usuario.

## Flujo obligatorio, en orden

1. **Identificar el objetivo**
   - Con URL (ej. `https://docs.zauru.com/contabilidad`): mapear `<ruta>` → `docs/<ruta>.md`;
     landing de sección → `docs/<ruta>/index.md`.
   - Sin objetivo claro: **preguntar la URL** antes de leer nada más.

2. **Plan antes de editar (modo plan)**
   - Explicar los cambios concretos: textos a agregar/mover, links propuestos con rutas
     reales verificadas, imágenes si aplica.
   - Esperar OK del usuario. Si pide ajustes, replantear. No escribir archivos sin aprobación.

3. **Validar contra baculo (`~/Documentos/zauru/code/baculo`)**
   - Confirmar en controladores, vistas y rutas que la funcionalidad existe. Verificar los
     nombres de interfaz según «Nombres oficiales de la interfaz en español».
   - Verificar que todos los archivos destino existen en `docs-zauru` y que los links internos
     apuntan a páginas reales.
   - Si algo no cuadra, reportarlo y replantear ANTES de escribir nada.

4. **Ejecutar** (en el branch de la Regla 0; ningún edit ni commit en `main`)
   - Edits aplicando el estilo y las reglas anti-slop (auto-revisar el propio borrador contra
     ellas antes de guardar).
   - Imágenes nuevas: `static/img/<seccion>/<doc>-<N>.<ext>` y referencia `/img/<seccion>/...`.
   - Orden y etiquetas: `sidebar_position` / `sidebar_label` en front matter.
   - `npm run build` hasta pasar limpio.
   - Commit en ese branch, mensaje conciso estilo repo: `docs(<sección>): <qué cambió>`.
     El autor es el usuario de git/GitHub ya conectado; no preguntar nombre ni añadir
     `Realizado por`.

5. **Integrar a `main` y deploy** (solo con el commit ya hecho en el branch)
   - `git switch main`.
   - Ver si `main` se movió: `git fetch origin` y comparar `main` con `origin/main`.
   - `git pull --ff-only`. Si no es fast-forward, parar; no hacer merge ni push.
   - Seguir solo cuando `main` local y `origin/main` apunten al mismo commit
     (`git rev-parse main` = `git rev-parse origin/main`).
   - Recién ahí: `git merge docs/<tema-corto>`.
   - Si hay conflictos: `git merge --abort`, quedarse en `main`, no borrar el branch,
     no pushear, y avisarle al usuario qué archivos chocaron.
   - Si el merge salió limpio: `git branch -d docs/<tema-corto>`.
   - `git push origin main`. No pushear el branch. No hacer `gh pr create`. No pedir URL de PR.
   - Devolver al usuario: hash/mensaje del commit ya en `main` y que el push disparó el deploy.
