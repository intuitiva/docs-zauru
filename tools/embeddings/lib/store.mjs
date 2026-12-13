// lib/store.mjs — Publicación atómica por documento (PLAN.md §5, INTERFACES.md §11).
//
// El cliente pg se inyecta como parámetro: el módulo no abre conexiones ni lee
// variables de entorno. Los vectores llegan ya calculados en los records:
// dentro de la transacción no se llama a ningún servicio. Toda la escritura
// ocurre en UNA transacción (BEGIN ... COMMIT): si algo falla se ejecuta
// ROLLBACK y se lanza el error con detalle, de modo que el estado anterior
// queda intacto y jamás se publica un conjunto parcial.
//
// Reglas de publicación:
// - Cero actualizaciones: un record idéntico al existente en todos los campos
//   publicados no se escribe, aunque se haya recalculado su vector.
// - El plan (plan/plan_hash) vive solo en la fila con chunk_index = 0; la
//   limpieza de copias viejas ocurre en la misma transacción.

// Columnas publicables de data, en el orden del contrato (INTERFACES.md §2/§11).
const STATE_COLUMNS = `id, chunk_key, chunk_type, chunk_index, content, metadata,
  source_hash, plan, plan_hash, summary_hash, summary_model,
  embedding_hash, embedding_model, embedding, updated_at`;

// ---------------------------------------------------------------------------
// Serialización estable (orden de claves no importa)
// ---------------------------------------------------------------------------

// Serializa con claves ordenadas para que el orden de inserción de propiedades
// no altere la comparación. La entrada ya viene normalizada (ver prepareRecord).
function renderCanonical(value) {
  if (value === undefined) return 'null';
  const type = typeof value;
  if (type !== 'object') return JSON.stringify(value); // string, number, boolean
  if (value === null) return 'null';
  if (Array.isArray(value)) return `[${value.map((item) => renderCanonical(item)).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${renderCanonical(value[key])}`).join(',')}}`;
}

// Comparación profunda de metadata/plan: normaliza primero con la semántica de
// JSON (las claves con undefined se omiten, igual que hace JSON.stringify al
// escribir en la tabla) y luego compara con claves en orden canónico.
function deepEqualJson(a, b) {
  return renderCanonical(a) === renderCanonical(b);
}

// ---------------------------------------------------------------------------
// Preparación y validación de records
// ---------------------------------------------------------------------------

function requireString(value, field, context) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`publishDocument: el campo «${field}» del record es obligatorio (${context})`);
  }
  return value;
}

function textOrNull(value, field, context) {
  if (value === null || value === undefined) return null;
  if (typeof value !== 'string') {
    throw new Error(`publishDocument: el campo «${field}» del record debe ser texto o null (${context})`);
  }
  return value;
}

function prepareRecord(raw, index) {
  const context = `posición ${index}`;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(`publishDocument: el record en la posición ${index} no es un objeto`);
  }
  const sourcePath = requireString(raw.sourcePath, 'sourcePath', context);
  const chunkKey = requireString(raw.chunkKey, 'chunkKey', context);
  const chunkType = requireString(raw.chunkType, 'chunkType', context);
  if (!Number.isInteger(raw.chunkIndex) || raw.chunkIndex < 0) {
    throw new Error(`publishDocument: el campo «chunkIndex» del record debe ser un entero ≥ 0 (${context})`);
  }
  if (typeof raw.content !== 'string') {
    throw new Error(`publishDocument: el campo «content» del record es obligatorio (${context})`);
  }
  const content = raw.content;
  if (!raw.metadata || typeof raw.metadata !== 'object' || Array.isArray(raw.metadata)) {
    throw new Error(`publishDocument: el campo «metadata» del record debe ser un objeto (${context})`);
  }
  let metadata;
  try {
    metadata = JSON.parse(JSON.stringify(raw.metadata));
  } catch {
    throw new Error(`publishDocument: el metadata del record no se puede serializar como JSON (${context})`);
  }
  let plan = raw.plan ?? null;
  if (plan !== null) {
    if (typeof plan !== 'object' || Array.isArray(plan)) {
      throw new Error(`publishDocument: el campo «plan» del record debe ser un objeto o null (${context})`);
    }
    try {
      plan = JSON.parse(JSON.stringify(plan));
    } catch {
      throw new Error(`publishDocument: el plan del record no se puede serializar como JSON (${context})`);
    }
  }
  let embedding = raw.embedding ?? null;
  if (embedding !== null) {
    if (!Array.isArray(embedding) || embedding.length === 0 || !embedding.every((value) => Number.isFinite(value))) {
      throw new Error(`publishDocument: el campo «embedding» del record debe ser null o un array de números finitos (${context})`);
    }
    embedding = [...embedding];
  }
  return {
    sourcePath,
    chunkKey,
    chunkType,
    chunkIndex: raw.chunkIndex,
    content,
    metadata,
    sourceHash: textOrNull(raw.sourceHash, 'sourceHash', context),
    plan,
    planHash: textOrNull(raw.planHash, 'planHash', context),
    summaryHash: textOrNull(raw.summaryHash, 'summaryHash', context),
    summaryModel: textOrNull(raw.summaryModel, 'summaryModel', context),
    embeddingHash: textOrNull(raw.embeddingHash, 'embeddingHash', context),
    embeddingModel: textOrNull(raw.embeddingModel, 'embeddingModel', context),
    embedding,
  };
}

// Orden determinista de escritura: chunkIndex ascendente, desempate por chunkKey.
function compareRecords(a, b) {
  if (a.chunkIndex !== b.chunkIndex) return a.chunkIndex - b.chunkIndex;
  if (a.chunkKey < b.chunkKey) return -1;
  if (a.chunkKey > b.chunkKey) return 1;
  return 0;
}

// ---------------------------------------------------------------------------
// Consultas SQL
// ---------------------------------------------------------------------------

const SELECT_STATE_SQL = `
SELECT ${STATE_COLUMNS}
  FROM data
 WHERE source_path = $1
 ORDER BY chunk_index ASC, chunk_key ASC`;

function sameVector(existing, candidate) {
  if (existing == null || candidate == null) return existing == null && candidate == null;
  const vector = parsePgVector(existing);
  return vector?.length === candidate.length &&
    vector.every((value, index) => Math.fround(value) === Math.fround(candidate[index]));
}

function samePublishedFields(existing, rec) {
  return (
    existing.chunk_type === rec.chunkType &&
    existing.chunk_index === rec.chunkIndex &&
    existing.content === rec.content &&
    deepEqualJson(existing.metadata, rec.metadata) &&
    (existing.source_hash ?? null) === rec.sourceHash &&
    (existing.summary_hash ?? null) === rec.summaryHash &&
    (existing.summary_model ?? null) === rec.summaryModel &&
    (existing.embedding_hash ?? null) === rec.embeddingHash &&
    (existing.embedding_model ?? null) === rec.embeddingModel &&
    sameVector(existing.embedding, rec.embedding) &&
    deepEqualJson(existing.plan, rec.plan) &&
    (existing.plan_hash ?? null) === rec.planHash
  );
}

const UPSERT_SQL = `
INSERT INTO data (source_path, chunk_key, chunk_type, chunk_index, content, metadata,
                 source_hash, plan, plan_hash, summary_hash, summary_model,
                 embedding_hash, embedding_model, embedding, updated_at)
VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8::jsonb, $9, $10, $11, $12, $13, $14::vector, now())
ON CONFLICT (source_path, chunk_key) DO UPDATE
   SET chunk_type = EXCLUDED.chunk_type,
       chunk_index = EXCLUDED.chunk_index,
       content = EXCLUDED.content,
       metadata = EXCLUDED.metadata,
       source_hash = EXCLUDED.source_hash,
       plan = EXCLUDED.plan,
       plan_hash = EXCLUDED.plan_hash,
       summary_hash = EXCLUDED.summary_hash,
       summary_model = EXCLUDED.summary_model,
       embedding_hash = EXCLUDED.embedding_hash,
       embedding_model = EXCLUDED.embedding_model,
       embedding = EXCLUDED.embedding,
       updated_at = now()`;

const CLEAN_STALE_PLAN_SQL = `
UPDATE data
   SET plan = NULL, plan_hash = NULL, updated_at = now()
 WHERE source_path = $1 AND chunk_index <> 0 AND (plan IS NOT NULL OR plan_hash IS NOT NULL)`;

// ---------------------------------------------------------------------------
// API pública (INTERFACES.md §11)
// ---------------------------------------------------------------------------

// Estado completo de un documento: fila por chunkKey + recuento de filas con
// plan pegado fuera del chunk_index 0 (deben limpiarse en la próxima publicación).
export async function fetchDocumentState(client, sourcePath) {
  if (typeof sourcePath !== 'string' || sourcePath.length === 0) {
    throw new Error('fetchDocumentState: sourcePath vacío');
  }
  const result = await client.query(SELECT_STATE_SQL, [sourcePath]);
  const rows = new Map();
  let stalePlanRows = 0;
  for (const row of result.rows) {
    rows.set(row.chunk_key, {
      id: row.id,
      chunkKey: row.chunk_key,
      chunkType: row.chunk_type,
      chunkIndex: row.chunk_index,
      content: row.content,
      metadata: row.metadata,
      sourceHash: row.source_hash,
      plan: row.plan,
      planHash: row.plan_hash,
      summaryHash: row.summary_hash,
      summaryModel: row.summary_model,
      embeddingHash: row.embedding_hash,
      embeddingModel: row.embedding_model,
      embedding: parsePgVector(row.embedding),
      updatedAt: row.updated_at,
    });
    if (row.chunk_index !== 0 && (row.plan !== null || row.plan_hash !== null)) stalePlanRows += 1;
  }
  return { rows, stalePlanRows };
}

// pgvector devuelve la columna `vector` como texto '[v1,v2,...]'. Se convierte
// a un array de números finitos (null si el valor no es parseable); así los
// vectores reutilizados tienen la misma forma que los recién calculados.
function parsePgVector(value) {
  if (value == null) return null;
  if (Array.isArray(value)) return value;
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (!text.startsWith('[') || !text.endsWith(']')) return null;
  const parts = text.slice(1, -1).split(',');
  const vector = [];
  for (const part of parts) {
    const num = Number(part.trim());
    if (!Number.isFinite(num)) return null;
    vector.push(num);
  }
  return vector.length > 0 ? vector : null;
}

// Publicación atómica de TODOS los records de un documento. Los vectores ya
// vienen calculados: dentro de la transacción no se llama a ningún servicio.
// Devuelve { inserted, updated, deleted }; cualquier error lanza tras ROLLBACK.
export async function publishDocument(client, records) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error('publishDocument: records debe ser un array no vacío (los records del documento)');
  }
  const prepared = records.map(prepareRecord);
  const sourcePaths = new Set(prepared.map((rec) => rec.sourcePath));
  if (sourcePaths.size !== 1) {
    throw new Error('publishDocument: todos los records deben pertenecer al mismo documento (sourcePath único); usa una publicación por documento');
  }
  const ordered = [...prepared].sort(compareRecords);
  const sourcePath = ordered[0].sourcePath;

  await client.query('BEGIN');
  try {
    // 1. Estado actual del documento, dentro de la transacción.
    const stateResult = await client.query(SELECT_STATE_SQL, [sourcePath]);
    const existing = new Map();
    for (const row of stateResult.rows) existing.set(row.chunk_key, row);

    // 2. DELETE de claves obsoletas (existentes que no están en los records).
    let deleted = 0;
    const obsolete = [...existing.keys()].filter((key) => !ordered.some((rec) => rec.chunkKey === key));
    if (obsolete.length > 0) {
      const deleteResult = await client.query(
        `DELETE FROM data WHERE source_path = $1 AND chunk_key = ANY($2::text[])`,
        [sourcePath, obsolete],
      );
      deleted = deleteResult.rowCount ?? 0;
    }

    // 3. Escritura por record: únicamente filas nuevas o cambios efectivos.
    let inserted = 0;
    let updated = 0;
    for (const rec of ordered) {
      const current = existing.get(rec.chunkKey);
      if (current && samePublishedFields(current, rec)) continue;
      const params = [
        rec.sourcePath,
        rec.chunkKey,
        rec.chunkType,
        rec.chunkIndex,
        rec.content,
        JSON.stringify(rec.metadata),
        rec.sourceHash,
        rec.plan === null ? null : JSON.stringify(rec.plan),
        rec.planHash,
        rec.summaryHash,
        rec.summaryModel,
        rec.embeddingHash,
        rec.embeddingModel,
        rec.embedding === null ? null : `[${rec.embedding.join(',')}]`,
      ];
      await client.query(UPSERT_SQL, params);
      if (current) updated += 1;
      else inserted += 1;
    }

    // 4. Limpieza del plan: tras los upserts, ninguna fila con chunk_index <> 0
    //    puede conservar plan (el plan vive solo en la primera fila real).
    await client.query(CLEAN_STALE_PLAN_SQL, [sourcePath]);

    await client.query('COMMIT');
    return { inserted, updated, deleted };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    try {
      await client.query('ROLLBACK');
    } catch {
      // Si el ROLLBACK también falla (conexión caída), el error original sigue siendo el relevante.
    }
    throw new Error(`publishDocument: ${detail}. Rollback ejecutado: no se publicó nada, el estado anterior queda intacto.`);
  }
}

// Rutas de origen distintas presentes en la tabla, en orden alfabético.
export async function listSourcePaths(client) {
  const result = await client.query('SELECT DISTINCT source_path FROM data ORDER BY source_path');
  return result.rows.map((row) => row.source_path);
}

// Borra las filas de rutas que ya no están en el inventario. El orquestador
// debe garantizar un inventario no vacío antes de llamar (un keepPaths vacío
// borraría toda la tabla, así que se rechaza).
export async function deleteMissingDocuments(client, keepPaths) {
  if (!Array.isArray(keepPaths) || keepPaths.length === 0) {
    throw new Error('deleteMissingDocuments: keepPaths vacío; el orquestador debe garantizar un inventario no vacío');
  }
  const result = await client.query('DELETE FROM data WHERE source_path <> ALL($1::text[])', [keepPaths]);
  return result.rowCount ?? 0;
}
