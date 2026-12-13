# INTERFACES.md — Contrato de implementación del plan (alternativa B)

`PLAN.md` es la especificación de producto. Este archivo fija las interfaces
entre módulos para poder trabajar por archivos separados con un único
responsable por archivo. Ante conflicto, gana `PLAN.md`; ante duda de
interfaz, gana este archivo.

## 0. Reglas globales

- Node 18.12 en esta máquina: **NO** uses `process.loadEnvFile` (habrá parser
  manual, patrón existente en `import_tutorials.mjs`), **NO** uses `node:test`
  (usa `node:assert/strict`). `fetch` y `AbortSignal.timeout` sí funcionan.
- ESM puro (`.mjs`). Única dependencia permitida: `pg` (ya en `node_modules`).
  No agregues dependencias ni toques `package.json`.
- Todo texto orientado a personas (logs, errores, ayuda) en español. El estilo
  del código es el de `import_tutorials.mjs`: funciones pequeñas, mensajes
  concretos, sin frameworks.
- Nadie ejecuta `npm run import` durante el desarrollo. Nadie se conecta a la
  base `rag` (producción, la que consulta n8n). Si tu módulo prueba contra
  Postgres, crea tu propia base: `PGDATABASE=rag_test_<modulo>`.
- Las pruebas unitarias no usan red: respuestas simuladas (stubs inyectados).
- Cada responsable escribe **solo** sus archivos asignados. No modifiques
  `.env`, `package.json`, `README.md`, `PLAN.md` ni los `.mjs` de otros.
- Los módulos de `lib/` reciben su configuración por parámetro (inyección):
  no leen variables de entorno directamente, salvo indicación expresa.
- Verifica sintaxis con `node --check lib/<x>.mjs` y corre tu prueba con
  `node test/<x>.test.mjs` desde `tools/embeddings` antes de terminar.

## 1. Estructura y propiedad de archivos

```
tools/embeddings/
  lib/
    stable.mjs       — hashing estable                    (INTEGRADOR, ya existe)
    anchors.mjs      — URLs y anclas de Docusaurus        (INTEGRADOR, ya existe)
    config.mjs       — env + configuración + front matter (responsable A)
    inventory.mjs    — inventario estructurado de Markdown (responsable B)
    splash.mjs       — cliente Splash (chat + tokenize)    (responsable D)
    planner.mjs      — plan semántico y subdivisiones     (responsable E)
    summarizer.mjs   — resúmenes de grupo y documento      (responsable F)
    embed_client.mjs — embeddings + capacidad             (responsable G)
    schema.mjs       — esquema y migración                (responsable H)
    store.mjs        — publicación atómica por documento  (responsable I)
  import_tutorials.mjs — CLI orquestador                 (INTEGRADOR)
  search_tutorials.mjs — diagnóstico de búsqueda          (responsable K)
  test_rag.mjs         — suite de salud                   (responsable L)
  README.md, .env.example                               (responsable M)
  test/*.test.mjs       — una prueba por módulo (cada dueño la escribe)
  test/run_units.mjs    — runner de pruebas               (INTEGRADOR, ya existe)
```

## 2. Contrato central: el «record» publicado

Cada fila de `data` se prepara como un record y se publica con
`store.publishDocument`. Forma exacta:

```js
{
  sourcePath: 'ventas/facturas-electronicas-en-guatemala.md', // ruta relativa a docs/
  chunkKey: 'section/historia-de-face',
  chunkType: 'document' | 'document_summary' | 'section' | 'section_summary',
  chunkIndex: 0,                    // orden desde cero; 0 es la primera fila real
  content: '<Markdown original o texto del resumen>',
  metadata: {
    title: 'Facturas Electrónicas en Guatemala',   // siempre presente
    module: 'ventas',                              // primer segmento del path, solo si hay '/'
    section: 'API (llamadas desde sistemas externos)',   // headingPath[0] del primer miembro; omitir si no existe
    subsection: 'Reenviar factura electrónica por correo electrónico', // headingPath.slice(1) unido con ' > '; omitir si vacío
    type: 'section',                               // = chunkType
    path: 'ventas/facturas-electronicas-en-guatemala.md', // siempre presente
    url: 'https://docs.zauru.com/ventas/facturas-electronicas-en-guatemala#reenviar-factura-electrónica-por-correo-electrónico',
  },
  sourceHash: '<sha256Stable>',
  plan: null,            // objeto plan; SOLO el record con chunkIndex === 0
  planHash: null,        // SOLO el record con chunkIndex === 0
  summaryHash: null,     // SOLO resúmenes (section_summary, document_summary)
  summaryModel: null,    // SOLO resúmenes
  embeddingHash: '<sha256Stable>',  // todos
  embeddingModel: '<EMBEDDING_MODEL o "">',
  embedding: [/* 1024 números */] | null,
}
```

`metadata` omite los campos opcionales vacíos. **Excluye** hashes, planes,
modelos, posiciones de navegación (`sidebar_label`, `sidebar_position`) y
fechas operativas.

### Claves (`chunk_key`)

| Tipo | `chunkKey` |
| --- | --- |
| `document` | `document` |
| `document_summary` | `document_summary` |
| `section` (una unidad) | `section/${unitKey}` |
| `section` (grupo fusionado) | `section/${groupKeyOf(unitKeys)}` |
| `section` (parte subdividida n) | `section/${unitKey}#part-${n}` (n desde 1) |
| `section_summary` | `section_summary/${groupKeyOf(unitKeys)}` (mismo sufijo que su section) |

`groupKeyOf(unitKeys)`: si hay una sola clave, devuelve esa clave; si hay
varias, devuelve `sha256Stable([...unitKeys].sort()).slice(0, 16)`.
Nunca usa posiciones globales ni títulos inventados: insertar una sección no
relacionada no cambia las claves de las demás.

### Orden (`chunk_index`)

1. `document_summary` primero, si existe (índice 0).
2. Después cada grupo en orden de aparición: su `section_summary` (si tiene)
   **antes** de sus filas originales; las originales en orden de unidades.
3. `document` es la única fila (índice 0).

El plan se guarda en las columnas `plan`/`plan_hash` de la fila con
`chunk_index = 0`; todas las demás filas las llevan en NULL. No hace falta
que exista un resumen general para guardar el plan.

### Definiciones de hash (PLAN.md §5)

Todas con `sha256Stable` de `lib/stable.mjs`:

- `planHash` incluye `ANALYZER_VERSION`, la versión del prompt, el modelo y sus parámetros,
  la capacidad técnica y el inventario enviado.
  donde `payload` es exactamente el inventario serializado enviado al
  planificador (ver §7). `embeddingMaxTokens` es la capacidad real leída del
  servidor de embeddings. La importación requiere que sea verificable.
- `sourceHash` (original) = `sha256Stable({ title, section, subsection, covered })`
  donde `covered` es la concatenación EXACTA de los `markdown` de sus fuentes
  en orden (una unidad: su markdown; un grupo fusionado: los markdowns de sus
  miembros en orden; una parte: su slice del markdown).
- `sourceHash` (`section_summary`) = el `sourceHash` del `section` que cubre
  (cubren las mismas fuentes).
- `sourceHash` (`document_summary`) = `sha256Stable({ title, covered })` donde
  `covered` es la lista ordenada de entradas reales `[...{ key: chunkKey, content }]`
  (resúmenes de grupo disponibles más unidades de grupos sin resumen, en
  orden del documento).
- `summaryHash` = `sha256Stable({ prompt: 'S1', model, temperature, effort, docTitle, groupTitle, inputs })`
  donde `inputs` son las entradas reales ordenadas que alimentaron la
  generación (ver §8).
- `embeddingHash` = `sha256Stable({ text, model, server, dim: 1024 })` donde
  `text` es el texto exacto enviado a vectorizar (ver §9).

Reutilización: coincidencia por `(source_path, chunk_key)` comparando el hash
correspondiente. Un cambio de concurrencia o timeout **no** invalida nada
(no entra en ningún hash). Cambiar solo una URL actualiza metadata sin
inferencia.

## 3. Módulos ya implementados (del integrador)

`lib/stable.mjs` exporta: `stableStringify(value)`, `sha256Stable(value)`.

`lib/anchors.mjs` exporta:

- `slugifyHeading(text)` — slug github-slugger (minúsculas, sin puntuación,
  espacios→'-', acentos conservados, markdown inline del título ignorado).
- `resolveAnchors(headingTexts)` — recibe TODOS los encabezados del documento
  en orden y devuelve el array paralelo de slugs con repetidos desambiguados
  (`-1`, `-2`…; la primera aparición sin sufijo).
- `pageUrl(relPath, frontMatter?)` — `https://docs.zauru.com/<ruta sin .md>`
  (o el `slug` explícito del front matter).
- `anchorUrl(page, slug)` — agrega `#slug` o devuelve la página si el slug
  está vacío.

## 4. `lib/config.mjs` (responsable A)

Exporta:

- `loadEnvFile(envPath)` — parser manual igual al de `import_tutorials.mjs`
  (no sobrescribe variables ya definidas, ignora comentarios, quita comillas).
- `env(name, fallback)`.
- `resolveConfig()` — lee `tools/embeddings/.env` con `loadEnvFile` y devuelve
  un objeto congelado (defaults entre paréntesis, documentados también en
  `.env.example`):
```js
{
  pg: { host, port, user, password, database /* PGDATABASE, 'rag' */, adminDatabase /* 'postgres' */ },
  docsPath,          // DOCS_PATH o <repo>/docs
  summary: {
    url,             // SUMMARY_URL, 'http://127.0.0.1:8000/v1/chat/completions'
    model,           // SUMMARY_MODEL, 'mlx-community/Qwen4-35B-A3B-4bit'
    concurrency,     // SUMMARY_CONCURRENCY, 1
    temperature,     // SUMMARY_TEMPERATURE, 0.1
    timeoutMs,       // SUMMARY_TIMEOUT_MS, 300000
    effort,          // SUMMARY_EFFORT, 'low'
  },
  embedding: {
    server,          // EMBEDDING_SERVER: 'llamafile' | 'lmstudio'
    url,             // EMBEDDING_URL ('' = modo sin vectores)
    model,           // EMBEDDING_MODEL ('' = modelo por defecto del servidor)
    concurrency,     // EMBEDDING_CONCURRENCY, 1
    dim: 1024,
  },
}
```
  `server` inválido o ausente con `url` no vacío debe lanzar error claro.
- `clientConfig(database)` — igual al actual (`PGHOST` vacío usa socket por
  defecto del cliente `pg`).
- `parseFrontMatter(raw, relPath)` — conserva la validación actual:
  `title` y `sidebar_label` obligatorios, `sidebar_position` opcional
  numérico (default 0), front matter entre `---`. Devuelve
  `{ title, sidebarLabel, sidebarPosition, slug, content }` donde `content`
  es el cuerpo SIN el front matter, exacto, sin recortes (solo se quitan los
  saltos de línea iniciales del cuerpo, como hace el código actual). `slug`
  es el campo `slug:` del front matter si existe (string, si no undefined).
  Errores con prefijo `${relPath}: ...`.

## 5. `lib/inventory.mjs` (responsable B)

El analizador estructurado del cuerpo (PLAN.md §4A). Exporta:

- `const ANALYZER_VERSION`
- `buildInventory({ title, content, relPath })` → inventario (forma abajo).
- `validateCoverage(inventory, content)` → `{ ok: true } | { ok: false, error }`
  — la concatenación de los `markdown` de las unidades en orden debe
  reconstruir el cuerpo completo: intervalos disjuntos, sin huecos ni
  solapes, línea a línea.
- `groupKeyOf(unitKeys)` — ver §2.
- `allowedCutLines(markdown)` → `Set<number>` de líneas relativas (1-based)
  después de las cuales un corte mantiene bloques completos del AST; no
  corta dentro de listas, tablas, notas o bloques de código.

Inventario:

```js
{
  version: ANALYZER_VERSION,
  relPath,
  title,
  bodyLineCount,          // líneas del cuerpo (content sin front matter)
  allHeadingTexts: [...], // TODOS los encabezados del cuerpo en orden (incluye padres sin texto)
  allHeadingAnchorTexts: [...], // texto renderizado con posibles IDs explícitos
  units: [
    {
      tempId: 'S01',      // S01, S02… en orden de aparición
      headingPath: [...], // cadena de encabezados ancestros + el propio (intro: [])
      levels: [...],      // niveles de esos encabezados (intro: [])
      unitKey: 'historia-de-face' | 'api-llamadas…/reenviar…' | 'intro',
      ownHeadingIndex,    // índice en allHeadingTexts del encabezado propio (intro: null)
      ownText: '...',     // texto propio (sin los contextHeadings)
      markdown: '...',    // líneas EXACTAS del intervalo (contextHeadings incluidos)
      startLine, endLine, // intervalo absoluto en el cuerpo, 1-based, inclusivo
    },
  ],
  singleUnit: true|false, // units.length <= 1
}
```

Reglas de extracción:

1. El AST identifica encabezados reales y sus posiciones. Solo un encabezado
   de primer nivel abre una unidad; una lista, nota o cita se mantiene entera.
   Los intervalos se guardan como Markdown original, incluido el HTML.
2. `intro`: líneas antes del primer encabezado. Si su texto recortado no es
   vacío, es la unidad `S01` con `headingPath: []` y `unitKey: 'intro'`.
   Si es solo espacios, esas líneas las absorbe la primera unidad (su
   `startLine` sube hasta la línea 1).
3. Cada encabezado tiene «texto propio» = líneas hasta el siguiente
   encabezado (de cualquier nivel). Con texto propio no vacío → unidad con
   `headingPath` = ancestros abiertos + el propio, `unitKey` = slugs de esa
   ruta jerárquica unidos con `/`.
4. Encabezado **padre sin texto propio**: no genera unidad. Su línea y las
   vacías que le siguen se absorben como `contextHeadings` de su primer hijo
   con texto (recursivo: cadenas completas de padres sin texto). El
   `markdown` del hijo empieza en la línea del primer padre sin texto.
5. Encabezado **colgante** (sin texto propio y sin hijos, es decir, el
   siguiente encabezado no es más profundo): unidad propia cuyo `markdown`
   es su línea de encabezado (más los contextHeadings que herede).
6. Las líneas en blanco finales del cuerpo las absorbe la última unidad.
   Los intervalos de las unidades, en orden, particionan `[1, bodyLineCount]`
   exactamente (primera unidad absorbe las líneas en blanco iniciales si no
   hay intro).
7. `unitKey` con desambiguación determinista por encabezado hermano:
   ocurrencia n≥2 del mismo slug → `${slug}~${n}` en ese nivel, sin posiciones
   globales ni IDs temporales.
8. Sin cortes por tamaño: ninguna unidad se divide aquí por longitud; la
   subdivisión técnica ocurre después (§7) y se registra en el plan.

Los `markdown` son slices EXACTOS del cuerpo: sin recortes, sin joins.
Merging por concatenación de intervalos adyacentes reconstruye el original.

## 6. `lib/splash.mjs` (responsable D)

Cliente del servidor Splash (API compatible con OpenAI, modelo con
razonamiento). Exporta:

- `async chat({ url, model, system, user, temperature, effort, timeoutMs })` →
  `{ content, finishReason, usage }`.
  - POST `${url}` con `{ model, messages, temperature, stream: false }` y
    `reasoning_effort: effort` si effort no es null.
  - `content` es EXCLUSIVAMENTE `choices[0].message.content`; jamás
    `reasoning_content`. Vacío o ausente → content ''.
  - `finishReason` = `choices[0].finish_reason` (el llamador rechaza ≠ 'stop').
  - Errores de red/HTTP/JSON lanzan `Error` con mensaje claro en español.
    SIN reintentos internos: el llamador decide.
- `async tokenize({ url, content, timeoutMs })` → `number | null`.
  - POST `${url}` (p. ej. `http://127.0.0.1:8000/tokenize`) con
    `{"content": "..."}` → `resp.tokens.length`.
  - Ante cualquier fallo devuelve `null` (no lanza): el llamador decide si la
    capacidad no es verificable.

`chat` NO gestiona concurrencia: la aplica el orquestador con
`summary.concurrency`.

## 7. `lib/planner.mjs` (responsable E)

Exporta:

- `const PLANNER_PROMPT_VERSION = 'P1'`
- `planPayload(inventory)` → `{ title, units: [{ id, level, headings, context }] }`
  — determinista; `context` = `ownText` con espacios colapsados, recortado a
  240 caracteres. Es EXACTAMENTE lo que se serializa en el prompt del
  planificador y entra en `planHash`.
- `planHash({ payload, model, temperature, effort, embeddingMaxTokens })` → hex.
- `validatePlanResponse(rawContent, inventory)` →
  `{ ok: true, plan } | { ok: false, errors: [...] }` — parsea el JSON final
  (tolera cercas ```json), valida:
  - `document_summary` booleano; `groups` array no vacío; cada grupo con
    `title` string no vacío, `section_ids` array no vacío, `merge` y `summary`
    booleanos;
  - IDs conocidos (S01…), sin repetidos, sin omitidos, SIN REORDENAR: la
    concatenación de los `section_ids` de los grupos en orden es exactamente
    la secuencia del inventario.
- `requestPlan({ splash, config, inventory, capacity })` →
  `{ plan, planHash, attempts }`
  - Calcula `planPayload` y `planHash`.
  - `inventory.singleUnit` → plan trivial LOCAL (sin llamar a Splash):
    `{ documentSummary: false, groups: [{ title, unitKeys, sectionIds, merge: true, summary: false }], trivial: true }`
    normalizado a documento único.
  - Si no: llama `splash.chat` con el prompt (system + user). Respuesta
    inválida → hasta 2 reintentos enviando el error concreto («tu respuesta
    X falló porque Y; responde solo el JSON corregido»). Agotados → lanza
    `Error` con diagnóstico. NUNCA sustituye por reglas locales.
  - Normalización: si el plan produce una única unidad original para todo el
    archivo (un solo grupo con `merge: true` cubriendo todo) → `document` sin
    resúmenes redundantes (`documentSummary: false`). Con varias unidades no
    agrega otra copia del documento completo.
  - Plan interno devuelto (y el que se guarda en BD):
```js
{
  version: ANALYZER_VERSION, promptVersion: PLANNER_PROMPT_VERSION,
  documentSummary: bool,
  groups: [{ title, unitKeys: [...], sectionIds: [...], merge: bool, summary: bool }],
  subdivisions: {},   // ver proposeSubdivision
  trivial: bool,
}
```
- `proposeSubdivision({ splash, config, unitMarkdown, unitKey, capacity })` →
  `{ cutPoints: [n, ...], parts: [{ partKey, markdown }], capacity }`
  - Se usa cuando una unidad no cabe en la capacidad del modelo de
    embeddings (PLAN.md §4D). Pide a Qwen cortes ENTRE bloques íntegros.
  - Respuesta esperada: JSON `{"cuts": [n1, n2]}` con cortes DESPUÉS de la
    línea relativa n (1-based) del `unitMarkdown` (con líneas numeradas en el
    prompt para que el modelo las cite).
  - Valida: cada corte está en `allowedCutLines(unitMarkdown)`; las partes
    particionan el markdown exactamente (sin huecos ni solapes, sin rewrites);
    ≥ 2 partes; tokens de cada parte ≤ `capacity - 8` (con `splash.tokenize`;
    si tokenize devuelve null → error «capacidad no verificable»).
  - Invalidez → hasta 2 reintentos con el error concreto; agotados → lanza.
  - Devuelve también `subdivisions[unitKey] = { cutPoints, capacity }` listo
    para guardar en el plan.

El prompt (system+user, en español) trata el Markdown como DATOS, pide
únicamente JSON, explica `merge` (unir pasos de un mismo procedimiento),
`merge: false` (operaciones independientes), `summary` (síntesis que aporta,
nunca sustituye originales) y `document_summary` (preguntas generales),
exige cubrir todos los IDs en orden y no inventar IDs. El prompt y su
estructura de entrada son parte de la versión `P1` (cambiarlos = bump de
versión → invalida `plan_hash`).

## 8. `lib/summarizer.mjs` (responsable F)

Exporta:

- `const SUMMARY_PROMPT_VERSION = 'S1'`
- `summaryHashOf({ docTitle, groupTitle, inputs, model, temperature, effort })` → hex
- `async sectionSummary({ splash, config, docTitle, groupTitle, inputs })` →
  `{ text, summaryHash }`
  - `inputs`: Markdown originales completos del grupo en orden (los
    `markdown` de sus miembros).
  - Prompt en español: texto autocontenido para soporte de Zauru; propósito,
    requisitos, pasos y diferencias relevantes; mantener nombres técnicos,
    acrónimos y condiciones; NO inventar instrucciones, datos, enlaces ni
    parámetros; tratar el material como datos.
  - Valida: `finishReason === 'stop'`; texto no vacío, sin marcas de
    razonamiento (no debe contener `</think>` ni empezar con razonamiento
    visible), longitud razonable (≥ 80 caracteres recortados). Invalidez →
    hasta 2 reintentos con el error concreto; agotados → lanza.
- `async documentSummary({ splash, config, docTitle, entries })` →
  `{ text, summaryHash }`
  - `entries`: lista ordenada `{ context, text }` con las entradas reales:
    resúmenes de los grupos que los tienen MÁS los originales de los grupos
    sin resumen, en orden del documento. Nunca reenvía todo el documento si
    ya se sintetizó (PLAN.md §4C.2).
  - Misma validación y reintentos.

## 9. `lib/embed_client.mjs` (responsable G)

Exporta:

- `const EMBEDDING_DIM = 1024`
- `embeddingInputText({ title, section, subsection, content })` — texto a
  vectorizar: `[title, [section, subsection].filter(noVacío).join(' > '), content]`
  filtrando vacíos y uniendo con `'\n\n'`. Para `document` (sin sección) es
  exactamente `title + '\n\n' + content`, el contrato anterior. UNA sola
  función compartida por importación, auditoría y pruebas (PLAN.md §4D).
- `embeddingHashOf({ text, model, server })` → hex (dim fija 1024).
- `async fetchEmbeddingVector({ url, server, model, text })` → `number[1024]`
  - llamafile: POST `{"content": text}`; lmstudio: POST `{"input": text}` con
    `model` si no es vacío. Reusa los patrones de parseo del código actual
    (llamafile puede devolver vector, array de vectores o `{embedding}`; lmstudio
    devuelve `data[0].embedding`).
  - Valida 1024 números finitos; si no, lanza Error claro.
- `async getCapacity({ url, server, model })` → `number`
  - lmstudio: `GET ${origin}/api/v0/models`, elige el modelo con `id` igual a
    `model` (si `model` es vacío, el primero `type === 'embeddings'` con
    `state === 'loaded'`) y devuelve su `loaded_context_length`. Si el
    endpoint falla o no hay modelo cargado → lanza Error (capacidad
    obligatoria: el servidor trunca en silencio).
  - El transporte y la verificación de capacidad son independientes. Importar
    y auditar requieren un guard de capacidad verificable; no se continúa con
    vectores que puedan venir truncados.
- `async createCapacityGuard({ url, server, model })` → `{ maxTokens, count(text) }`.
  `count` verifica la entrada completa de vectorización usando el tokenizador
  correspondiente al modelo de embeddings, no el modelo generativo de Splash.

La concurrencia la aplica el orquestador con `embedding.concurrency`.

## 10. `lib/schema.mjs` (responsable H)

Esquema objetivo (`CREATE TABLE` nueva, PLAN.md §3):

```sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS data (
  id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  content text NOT NULL,
  metadata jsonb NOT NULL,
  embedding vector(1024),
  source_path text NOT NULL,
  chunk_key text NOT NULL,
  chunk_type text NOT NULL,
  chunk_index integer NOT NULL,
  source_hash text,
  plan jsonb,
  plan_hash text,
  summary_hash text,
  summary_model text,
  embedding_hash text,
  embedding_model text,
  updated_at timestamptz
);

CREATE UNIQUE INDEX IF NOT EXISTS data_source_key_uidx ON data (source_path, chunk_key);
CREATE INDEX IF NOT EXISTS data_content_trgm_idx ON data USING gin (content gin_trgm_ops);
```

Exporta:

- `async ensureSchema(client)` → `{ created, migrated }` — idempotente y
  transaccional:
  1. Tabla inexistente → la crea con las extensiones; `created: true`.
  2. Tabla existente SIN las columnas nuevas → MIGRA en UNA transacción:
     - `ALTER TABLE data ADD COLUMN IF NOT EXISTS ...` (todas, nulas).
     - `UPDATE data SET chunk_type='document', chunk_key='document', chunk_index=0,
       source_path = metadata->>'path', embedding_hash = metadata->>'embedding_hash',
       embedding_model = metadata->>'embedding_model', updated_at = now()`.
       Si alguna fila tiene `metadata->>'path'` NULL → ROLLBACK y Error con
       los ids ofensores («falta la ruta: filas 5, 9»). No inventar hashes
       ausentes (quedan NULL).
     - Retira del metadata las claves trasladadas:
       `metadata = metadata - 'embedding_hash' - 'embedding_model'`.
     - `ALTER ... SET NOT NULL` de source_path, chunk_key, chunk_type,
       chunk_index.
     - `DROP INDEX IF EXISTS data_path_uidx` (índice antiguo sobre
       `metadata->>'path'`), crea `data_source_key_uidx`, conserva
       `data_content_trgm_idx`.
     - `migrated: true`. Cualquier fallo → ROLLBACK (quedan id, content,
       embedding y versión anterior intactos).
  3. Tabla ya migrada → no-op (verifica índices).
- `async assertSchemaReady(client)` → `{ ok, missing: [] }` — para tests y
  dry-run: columnas nuevas presentes + índice único `(source_path, chunk_key)`.

Prueba con `PGDATABASE=rag_test_schema`: base nueva; base con filas del
esquema viejo (metadata con path/embedding_hash) migrada DOS veces; se
preservan id/content/embedding; metadata queda sin las claves trasladadas;
índice único activo; fila sin `path` aborta con diagnóstico.

## 11. `lib/store.mjs` (responsable I)

Exporta:

- `async fetchDocumentState(client, sourcePath)` →
  `{ rows: Map<chunkKey, fila>, stalePlanRows: number }` — fila completa por
  clave: `id, chunkKey, chunkType, chunkIndex, content, metadata, sourceHash,
  plan, planHash, summaryHash, summaryModel, embeddingHash, embeddingModel,
  embedding, updatedAt`.
- `async publishDocument(client, records)` → `{ inserted, updated, deleted }`
  — `records` = TODOS los records del documento (§2), ya con vectores
  preparados. EN UNA transacción:
  1. Carga el estado actual del `sourcePath`.
  2. `DELETE` de las claves obsoletas (existentes que no están en records).
  3. Por cada record (orden por `chunkIndex`): si es idéntico al existente en
     TODOS los campos publicados (chunkType, chunkIndex, content, metadata
     profunda, sourceHash, summaryHash, summaryModel, embeddingHash,
      embeddingModel, embedding, plan, planHash) → NO se escribe, incluso si
      el vector se recalculó. Si difiere →
      `INSERT ... ON CONFLICT (source_path, chunk_key) DO UPDATE SET
      ..., updated_at = now()`.
  4. Limpieza del plan: si existen filas del path con `chunk_index <> 0` y
     `plan IS NOT NULL` → `UPDATE ... SET plan = NULL, plan_hash = NULL` en
     la misma transacción («trasladar el plan y limpiar la copia anterior»).
  5. Cualquier error → ROLLBACK y lanza (se conserva la versión completa
     anterior; jamás un conjunto parcial).
- `async listSourcePaths(client)` → `string[]` — `SELECT DISTINCT source_path`.
- `async deleteMissingDocuments(client, keepPaths)` → número de filas
  borradas (`source_path NOT IN ...`). Solo lo llama el orquestador al final
  de una corrida completa exitosa con inventario válido y no vacío.

Prueba con `PGDATABASE=rag_test_store`: primera publicación; re-publicación
idéntica → 0 actualizaciones (updated_at intacto); cambiar una fila → 1
update; quitar una clave → deleted; publicación con un record inválido a
mitad → ROLLBACK deja el estado anterior completo; plan solo en chunk_index 0.

## 12. `import_tutorials.mjs` (INTEGRADOR — no tocar)

Orquestador CLI. Flags: `--help`, `--path a.md,b.md`, `--dry-run`,
`--force-summaries`, `--force-embeddings`, `--audit`.

Pipeline por documento: front matter → inventario → validación de cobertura
→ plan (reutilizado por `plan_hash`, trivial si ≤1 unidad, si no Splash con
reintentos) → records → subdivisiones si una unidad no cabe → resúmenes
(abajo→arriba, reutilizados por `summary_hash`/`source_hash`) → embeddings
(reutilizados por `embedding_hash`, validación de capacidad ANTES del envío
con `countTokens` + `getCapacity`) → `publishDocument` atómico.

- `--dry-run`: no escribe, no migra, no llama modelos; muestra inventario,
  caché y trabajo pendiente («plan pendiente» si falta); funciona antes de
  migrar (detecta esquema viejo).
- `--force-summaries`: regenera resúmenes con el plan vigente; solo recalcula
  vectores cuyo texto cambió.
- `--force-embeddings`: recalcula vectores de lo seleccionado sin borrar los
  vigentes durante el proceso.
- `--audit`: solo lectura; recalcula vectores por fragmento con la función
  compartida y compara coseno ≥ 0.98; informa ruta y clave.
- Fallo de un documento → informar archivo, etapa y causa; continuar con los
  demás; exit code 1. Documento nuevo fallido → sin filas parciales.
- Limpieza de archivos desaparecidos solo al final de una corrida completa
  exitosa con inventario válido y no vacío.
- Reporte final: llamadas por servicio (Splash chat, comprobaciones de capacidad,
  embeddings), pico de memoria (RSS), errores.
- Concurrencia: documentos secuenciales por defecto; `summary.concurrency` y
  `embedding.concurrency` limitan las etapas de inferencia.

## 13. `search_tutorials.mjs` (responsable K) y `test_rag.mjs` (responsable L)

`search_tutorials.mjs`:

- Mantener las cuatro secciones (semántica, léxica, trígramos, híbrida RRF).
- Semántica e híbrida muestran columnas TIPO (`chunk_type`), SECCIÓN
  (`metadata->>'section'` con `> ` para subsection), CLAVE (`chunk_key`) y
  RUTA (`source_path`), además de ID/similitud/título. El Top 10 vectorial NO
  se deduplica.
- Detección de esquema viejo (sin `chunk_type`): mensaje claro «esquema
  anterior: ejecuta npm run import para migrar» y exit 1.

`test_rag.mjs` (suite de salud, PLAN.md §6):

1. Esquema: tabla, extensiones, columnas nuevas, índice único
   `(source_path, chunk_key)`.
2. Cobertura: ninguna fila con `embedding` NULL.
3. Consistencia contra el servidor: muestra (las 4 filas más largas + la ruta
   fija `ventas/facturas-electronicas-en-guatemala.md`); recalcula con la
   función compartida `embeddingInputText` + `fetchEmbeddingVector`; coseno
   ≥ 0.98.
4. Relevancia vectorial Top 10 PURA (coseno, sin RRF ni dedup, igual que
   n8n con Limit=10): ocho consultas existentes y cuatro controles FEL.
   Registra posición de la ruta y evidencia del contenido en Top 1, 3 y 10.
5. Diagnóstico híbrido existente (RRF k=60, path esperado en top 3).

Ambos conservan el patrón actual de `.env`, `clientConfig` y estilos.

## 14. `README.md` y `.env.example` (responsable M)

`.env.example`: documentar (sin credenciales) los valores nuevos:
`SUMMARY_URL=http://127.0.0.1:8000/v1/chat/completions`,
`SUMMARY_MODEL=mlx-community/Qwen4-35B-A3B-4bit`,
`SUMMARY_CONCURRENCY=1`, `SUMMARY_TEMPERATURE=0.1`,
`SUMMARY_TIMEOUT_MS=300000`, `SUMMARY_EFFORT=low`,
`EMBEDDING_CONCURRENCY=1`. No sobrescribir `.env`.

`README.md`: describir el flujo nuevo (extracción → plan → resúmenes →
vectores, reutilización por hashes), la tabla del contrato `data` con las
columnas nuevas, los flags del §6 del PLAN tal cual, la tabla de variables
actualizada, el mecanismo para verificar el límite del modelo cargado y el
detalle de `npm run test:units`.

## 15. Patrón de pruebas unitarias

Cada `test/<x>.test.mjs` es standalone (sin `node:test`):

```js
import assert from 'node:assert/strict';
import { loQueSea } from '../lib/<x>.mjs';
let casos = 0;
function check(nombre, fn) { fn(); casos += 1; console.log(`✓ ${nombre}`); }
// ... checks con assert.equal / deepEqual / throws ...
console.log(`OK <x>: ${casos} casos`);
```

Al fallar un assert el proceso muere con exit ≠ 0 (el runner lo detecta).
Sin red ni producción: los clientes se inyectan como stubs
(`splash = { chat: async () => ({...}), tokenize: async () => n }`).
