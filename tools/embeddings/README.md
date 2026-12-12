# Herramienta de embeddings

Importa los Markdown de `docs/` a la tabla `data` de Postgres (base `rag`) para
búsqueda y embeddings. Con un usuario que pueda crear bases, el script crea la
base si no existe, activa las extensiones, crea la tabla y llena las filas.

## Qué hace `import_tutorials.mjs`

1. Se conecta a la base de mantenimiento (`postgres` por defecto) y crea `rag`
   si no existe.
2. En `rag` activa las extensiones `pg_trgm` y `vector`.
3. Crea la tabla `data` si no existe.
4. Recorre `docs/**/*.md`, separa el frontmatter (`title`, `sidebar_label`,
   `sidebar_position`) del cuerpo y hace upsert por `path`. `title` y
   `sidebar_label` son obligatorios; si falta `sidebar_position` se usa `0`.
5. Borra las filas cuyo archivo ya no está en `docs/` (solo en corridas
   completas; con `--path` NO se ejecuta la limpieza).
6. Pide un embedding por cada fila con `embedding` NULL y lo guarda. Si el
   servidor no responde, el import del Markdown no se revierte.

### Esquema y contrato del embedding

| Columna | Tipo | Notas |
| --- | --- | --- |
| `id` | `integer` | Primary key, identity |
| `content` | `text NOT NULL` | Cuerpo del Markdown, sin front matter. Índice GIN trigram (`gin_trgm_ops`) |
| `metadata` | `jsonb NOT NULL` | `path` (índice único), `title`, `sidebar_label`, `sidebar_position`, `embedding_model`, `embedding_hash` |
| `embedding` | `vector(1024)` | Nullable. Lo llena el script con `EMBEDDING_URL` |

El texto que se embebe es exactamente `title\n\ncontent` (título + línea en
blanco + cuerpo). `embedding_hash` es el sha256 de ese texto y `embedding_model`
el valor de `EMBEDDING_MODEL`.

## Import self-healing

Si cambia el contenido, el título o el modelo de embeddings, el hash difiere y
el vector se recalcula solo en el siguiente import (el upsert deja la fila en NULL).

### Flags

| Flag | Efecto |
| --- | --- |
| `--force-embeddings` | Deja en NULL los embeddings de las filas seleccionadas para forzar recálculo |
| `--path a.md,b.md` | Limita a esas rutas; en corridas con `--path` NO se ejecuta la limpieza de filas huérfanas |
| `--audit` | Solo lectura: recalcula el embedding de cada fila y compara coseno contra el guardado; exit 1 si hay inconsistentes (coseno < 0.98) o filas NULL. Exige `EMBEDDING_URL` |
| `--help` | Muestra la ayuda y sale |

## Comandos

```bash
cd tools/embeddings
npm install
npm run import
npm run search -- "consulta" [--top N]
npm test
```

## Búsqueda: `search_tutorials.mjs`

Diagnóstico de calidad. Cuatro secciones:

1. **Semántica** (coseno sobre `embedding`).
2. **Léxica** (tsvector `spanish` sobre título + cuerpo, `ts_rank_cd`).
3. **Trígramos del título** (pg_trgm, umbral fijo 0.15).
4. **Híbrida** (RRF k=60 fusionando el top 10 de cada señal, sin depender de `--top`).

Si no hay servidor de embeddings, muestra solo léxica + híbrida, sin señal semántica.

## Suite de salud: `test_rag.mjs`

Cuatro checks de solo lectura; exit 1 si algo falla:

1. **Conexión/esquema/extensiones**: la tabla `data` existe; `pg_trgm` y `vector` instaladas.
2. **Cobertura de embeddings**: ninguna fila con `embedding` NULL.
3. **Consistencia contra el servidor**: muestra de las 4 filas más largas de `content` más `ventas/facturas-electronicas-en-guatemala.md`; coseno ≥ 0.98.
4. **Relevancia híbrida**: 8 consultas de control; el path esperado debe quedar en el top 3.

## Requisitos

- Node 18+ (el repo fija Node 22 en `.nvmrc`)
- PostgreSQL con las extensiones `pg_trgm` y `vector` (pgvector) disponibles
- Un usuario con permiso para conectarse a `postgres` y crear bases (`CREATEDB`)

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
| `EMBEDDING_SERVER` | — | `llamafile` (`{"content"}`) o `lmstudio` (`{"input"}`). Obligatorio si `EMBEDDING_URL` tiene valor |
| `EMBEDDING_URL` | vacío | URL del POST de embeddings. Vacío deja `embedding` en `NULL`; `--audit` y los checks 3 y 4 lo exigen |
| `EMBEDDING_MODEL` | vacío | Solo `lmstudio`: campo `model` del POST. Vacío usa el modelo por defecto del servidor |

## Comprobación rápida

```sql
SELECT id, metadata->>'path' AS path, metadata->>'title' AS title,
       left(content, 50) AS inicio, embedding IS NOT NULL AS tiene_embedding
  FROM data
 LIMIT 3;
```
