# Herramienta de embeddings

Importa los Markdown de `docs/` a la tabla `data` de Postgres (base `rag`) para
búsqueda y embeddings. Con un usuario que pueda crear bases, el script crea la
base si no existe, activa las extensiones, crea la tabla y llena las filas.

El Markdown es la fuente de verdad: Node extrae el texto, Qwen (vía Splash)
decide las agrupaciones y redacta los resúmenes, y Node valida y publica. El
modelo nunca reescribe los fragmentos originales. Una sola tabla `data`: cada
fila es recuperable por n8n y nunca se publica un conjunto parcial.

## Qué hace `import_tutorials.mjs`

Por documento, en etapas:

1. **Extracción estructurada con validación de cobertura por intervalos.**
   Separa el front matter (`title` y `sidebar_label` obligatorios;
   `sidebar_position` opcional, default `0`) y analiza el cuerpo como Markdown
   estructurado, sin confundir encabezados dentro de bloques de código con
   secciones. Antes de publicar, valida que los intervalos de las unidades
   reconstruyen el cuerpo completo, sin omisiones ni duplicaciones.
2. **Plan semántico por Qwen (Splash), con reintentos y validación estricta
   del JSON.** Envía el título y el inventario ordenado y pide únicamente JSON:
   grupos con `merge` (unir unidades contiguas, p. ej. pasos de un mismo
   procedimiento) y `summary` (síntesis opcional del grupo), más el resumen
   general opcional (`document_summary`). Un plan inválido se rechaza con el
   error concreto y se reintenta hasta dos veces; si sigue fallando, se detiene
   ese documento. Los resúmenes nunca sustituyen a los originales.
3. **Resúmenes de abajo hacia arriba en español.** Los resúmenes de grupo se
   generan a partir de sus originales completos; el general se genera a partir
   de los resúmenes de grupo disponibles más las unidades de grupos sin
   resumen, sin reenviar todo el documento. Texto autocontenido para soporte de
   Zauru: propósito, requisitos, pasos y diferencias relevantes. Se conservan
   nombres técnicos, acrónimos y condiciones; no se inventan instrucciones,
   datos, enlaces ni parámetros.
4. **Vectorización sin truncar.** El texto a embebir es título + contexto
   jerárquico (`section` y `subsection` unidos por ` > `) + contenido. La
   capacidad del modelo cargado y sus tokens se verifican con el servidor de
   embeddings antes del envío. El servidor debe exponer `/tokenize` y un límite
   verificable del modelo cargado: `/api/v0/models` o `/v1/models` con el
   contexto explícito para `lmstudio`, o `/props` con `n_ctx` para `llamafile`.
   Si la capacidad no se puede verificar, no se publica el documento. Las unidades que no caben
   se subdividen entre bloques íntegros: el corte lo propone Qwen y lo valida
   Node (nunca se cortan listas, tablas o código por caracteres). Si no hay
   división segura, se conserva la versión anterior.
5. **Publicación atómica por documento.** Se preparan todos los registros y
   vectores antes de abrir la transacción de escritura. Dentro de ella solo se
   actualizan filas cambiadas, se insertan las nuevas y se retiran las claves
   obsoletas. Ante un fallo se conserva la versión completa anterior: nunca se
   invalidan vectores vigentes antes de tener sus reemplazos.

### Contrato de `data`

| Columna | Tipo | Notas |
| --- | --- | --- |
| `id` | `integer` | Primary key, identity |
| `content` | `text NOT NULL` | Markdown original de la unidad, o el resumen generado según el tipo. Índice GIN trigram (`gin_trgm_ops`) |
| `metadata` | `jsonb NOT NULL` | Solo datos útiles para responder y citar (ver abajo) |
| `embedding` | `vector(1024)` | Nullable por compatibilidad con filas históricas. Las importaciones requieren un vector válido en cada fila nueva |
| `source_path` | `text NOT NULL` | Ruta relativa a `docs/`. Índice único compuesto con `chunk_key` |
| `chunk_key` | `text NOT NULL` | Identificador estable dentro del archivo. Índice único compuesto con `source_path` |
| `chunk_type` | `text NOT NULL` | `document`, `document_summary`, `section` o `section_summary` |
| `chunk_index` | `integer NOT NULL` | Orden desde cero. El índice no es la identidad |
| `source_hash` | `text` | Huella del texto fuente cubierto y su contexto jerárquico |
| `plan`, `plan_hash` | `jsonb`, `text` | Plan validado y huella de sus entradas. Solo en la fila con `chunk_index = 0`; `NULL` en las demás |
| `summary_hash`, `summary_model` | `text` | Huella de las entradas de generación y modelo. Solo para resúmenes |
| `embedding_hash`, `embedding_model` | `text` | Huella de la entrada de vectorización y modelo utilizado |
| `updated_at` | `timestamptz` | Fecha del último cambio efectivo de la fila |

El `chunk_type` determina la `chunk_key`:

| `chunk_type` | Cuándo se usa | `chunk_key` |
| --- | --- | --- |
| `document` | Todo el tutorial forma una sola unidad | `document` |
| `document_summary` | Síntesis general de varias unidades | `document_summary` |
| `section` | Sección original, grupo unido o parte separada por capacidad en un límite de bloque | `section/` + clave estable de sus fuentes |
| `section_summary` | Síntesis de un grupo temático | `section_summary/` + clave estable de sus fuentes |

El `metadata` que ve el agente contiene solo datos útiles para responder y
citar; se excluyen hashes, planes, modelos, posiciones de navegación y fechas
operativas:

```json
{
  "title": "Facturas Electrónicas en Guatemala",
  "module": "ventas",
  "section": "API (llamadas desde sistemas externos)",
  "subsection": "Reenviar factura electrónica por correo electrónico",
  "type": "section",
  "path": "ventas/facturas-electronicas-en-guatemala.md",
  "url": "https://docs.zauru.com/ventas/facturas-electronicas-en-guatemala#reenviar-factura-electrónica-por-correo-electrónico"
}
```

Se omiten los campos opcionales vacíos.

## Caché y reutilización

Las huellas se comparan por `(source_path, chunk_key)`:

| Huella | Qué la invalida |
| --- | --- |
| `plan_hash` | Inventario enviado al planificador, título, versión del analizador, prompt, modelo y parámetros de planificación (incluidas las restricciones técnicas que afecten a la subdivisión) |
| `source_hash` | Texto original cubierto y contexto jerárquico relevante |
| `summary_hash` | Entradas reales ordenadas del resumen, contexto, prompt, modelo y parámetros de generación |
| `embedding_hash` | Texto exacto enviado, modelo y configuración de vectorización que altere el resultado |

Una segunda corrida sin cambios significa **cero llamadas de inferencia y cero
actualizaciones de filas**. Las excepciones son las opciones de regeneración
explícita (`--force-summaries`, `--force-embeddings`) y el diagnóstico
(`--audit`). Cambiar solo una URL actualiza metadata sin inferencia; cambiar
solo el modelo de embeddings no obliga a resumir.

## Flags

| Flag | Efecto |
| --- | --- |
| `--path a.md,b.md` | Limita a las rutas indicadas; retira los fragmentos obsoletos solo de esas rutas, nunca de otros archivos |
| `--dry-run` | No escribe, no migra ni llama modelos. Muestra inventario, caché y trabajo pendiente. Si falta plan, indica «plan pendiente» sin inventar conteos. Funciona antes de migrar |
| `--force-summaries` | Regenera los resúmenes usando el plan vigente. Solo recalcula los vectores cuyo texto cambie |
| `--force-embeddings` | Recalcula los vectores seleccionados sin borrar los vigentes durante el proceso |
| `--audit` | Solo lectura de la base: recalcula el vector de cada fragmento y compara coseno ≥ 0.98. Informa ruta y clave |
| `--help` | Muestra la ayuda y sale |

## Comandos

```bash
npm ci # en la raíz: analizador y utilidades de Docusaurus
cd tools/embeddings
npm install
npm run import
npm run search -- "consulta" [--top N]
npm test
npm run test:units
```

## Búsqueda: `search_tutorials.mjs`

Diagnóstico de calidad. Cuatro secciones:

1. **Semántica** (coseno sobre `embedding`).
2. **Léxica** (tsvector `spanish` sobre título + cuerpo, `ts_rank_cd`).
3. **Trígramos del título** (pg_trgm, umbral fijo 0.15).
4. **Híbrida** (RRF k=60 fusionando el top 10 de cada señal, sin depender de `--top`).

Los resultados semántico e híbrido muestran TIPO (`chunk_type`), SECCIÓN
(`metadata->>'section'`, con subsection unida por `> `), CLAVE (`chunk_key`) y
RUTA (`source_path`), además de ID, similitud y título. El Top 10 vectorial NO
se deduplica. En esquema viejo (sin `chunk_type`) avisa
«esquema anterior: ejecuta `npm run import` para migrar» y sale con código 1.

Si no hay servidor de embeddings, muestra solo léxica + híbrida, sin señal semántica.

## Suite de salud

- `npm test` (`test_rag.mjs`): cinco checks de solo lectura; exit 1 si algo
  falla:
  1. **Esquema nuevo**: tabla `data`, extensiones `pg_trgm` y `vector`,
     columnas nuevas e índice único `(source_path, chunk_key)`.
  2. **Cobertura**: ninguna fila con `embedding` NULL.
  3. **Consistencia con la función de texto compartida**: muestra (las 4 filas
     más largas + la ruta fija
     `ventas/facturas-electronicas-en-guatemala.md`); recalcula con la función
     compartida; coseno ≥ 0.98.
   4. **Relevancia vectorial Top 10 pura** (coseno, sin RRF ni deduplicación,
      igual que n8n con `Limit = 10`): ocho consultas existentes y cuatro
      controles de FEL que comprueban la evidencia dentro del contenido.
  5. **Híbrido RRF existente** (k=60): el path esperado debe quedar en el
     top 3.
- `npm run test:units` (`test/run_units.mjs`): pruebas de módulo y de integración.
  Las de integración usan PostgreSQL en bases desechables y simulan las
  respuestas de inferencia.

Para comparar recuperación, ejecuta `PGDATABASE=base_de_prueba node eval_recuperacion.mjs`
en cada base. Prepara ambos índices con los mismos documentos y el mismo modelo
de embeddings. La referencia de un documento por fila necesita capacidad para el
tutorial más largo: recortarlo cambiaría la comparación.

## Requisitos

- Node 18+ (el repo fija Node 22 en `.nvmrc`)
- PostgreSQL con las extensiones `pg_trgm` y `vector` (pgvector) disponibles
- Un usuario con permiso para conectarse a `postgres` y crear bases (`CREATEDB`)
- Servidor Splash (API compatible con OpenAI) para planificación y resúmenes
- Servidor de embeddings: llamafile o lmstudio

## Variables

Copia `.env.example` a `.env`. El archivo `.env` no se sube al repositorio.
Si una variable no está definida, se usa el valor de la tabla.

| Variable | Default | Para qué |
| --- | --- | --- |
| `PGHOST` | localhost | Host. En Postgres.app, `/tmp` usa el socket local |
| `PGPORT` | `5432` | Puerto |
| `PGUSER` | `finanzas` | Usuario de Postgres |
| `PGPASSWORD` | vacío | Contraseña. Vacío usa la autenticación local |
| `PGDATABASE` | `rag` | Base que se crea y se llena |
| `PGADMIN_DATABASE` | `postgres` | Base a la que se conecta para el `CREATE DATABASE` |
| `DOCS_PATH` | `<repo>/docs` | Carpeta de Markdown |
| `SUMMARY_URL` | `http://127.0.0.1:8000/v1/chat/completions` | Splash: API compatible con OpenAI para planificación y resúmenes |
| `SUMMARY_MODEL` | `mlx-community/Qwen4-35B-A3B-4bit` | El `modelID` local, no un alias del agente |
| `SUMMARY_CONCURRENCY` | `1` | Peticiones simultáneas hacia Splash |
| `SUMMARY_TEMPERATURE` | `0.1` | Temperatura de generación |
| `SUMMARY_TIMEOUT_MS` | `300000` | Timeout por petición a Splash |
| `SUMMARY_EFFORT` | `low` | Razonamiento corto del planificador/resumidor |
| `EMBEDDING_SERVER` | — | `llamafile` (`{"content"}`) o `lmstudio` (`{"input"}`). Obligatorio si `EMBEDDING_URL` tiene valor |
| `EMBEDDING_URL` | vacío | URL del POST de embeddings; es obligatoria para importar o auditar |
| `EMBEDDING_MODEL` | vacío | Solo `lmstudio`: campo `model` del POST. Vacío usa el modelo por defecto del servidor |
| `EMBEDDING_CONCURRENCY` | `1` | Peticiones simultáneas hacia el servidor de embeddings |

**Nota de capacidad.** La restricción técnica del modelo de embeddings (p. ej.
los 8.000 tokens configurados en LM Studio) se lee del servidor en cada corrida
(`GET /api/v0/models`, campo `loaded_context_length` del modelo cargado) y no
es una constante del importador. llamafile no expone capacidad verificable: el
import solo avisa y continúa.

## Comprobación rápida

```sql
SELECT source_path, chunk_key, chunk_type, chunk_index,
       metadata->>'title' AS title, left(content, 50) AS inicio,
       embedding IS NOT NULL AS tiene_embedding
  FROM data
 LIMIT 3;
```
