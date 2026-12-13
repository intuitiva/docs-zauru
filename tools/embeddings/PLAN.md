# Plan de implementación: RAG multinivel para Zauru (alternativa B)

## 1. Objetivo y decisiones cerradas

Mejorar la recuperación del **PGVector Vector Store conectado directamente al AI Agent de n8n, con `Limit = 10`**. La preparación ocurre durante la importación. El agente sigue consultando `data` mediante `id`, `content`, `metadata` y `embedding`.

- **Markdown es la fuente de verdad.** Node.js extrae el texto, Qwen decide las agrupaciones y redacta resúmenes, Node.js valida y publica. El modelo nunca reescribe los fragmentos originales.
- **Una sola tabla `data`.** Cada fila es recuperable por n8n. No crear `data_chunks`, `import_state`, filas de control ni cachés en disco. Guardar el plan en columnas de la primera fila real de cada documento.
- **Sin cortes por tamaño ni truncamiento.** Preservar unidades de conocimiento completas. La capacidad técnica del servidor se valida por separado.
- **Publicación atómica por documento.** Si falla cualquier paso, conservar la versión completa anterior. Nunca publicar un conjunto parcial ni invalidar vectores vigentes antes de tener sus reemplazos.
- **Segunda ejecución sin cambios: cero llamadas de inferencia** y cero actualizaciones de filas. La auditoría y las opciones de regeneración explícita son excepciones.

No incluir en esta entrega preguntas sintéticas, reranking, cambios al flujo de n8n ni un nuevo servicio de búsqueda. Mantener la búsqueda híbrida existente como diagnóstico adicional.

## 2. Servicios y configuración

| Función | Servicio | Configuración inicial |
|---|---|---|
| Planificación y resúmenes | Splash Engine, API compatible con OpenAI | `SUMMARY_URL=http://127.0.0.1:8000/v1/chat/completions`, `SUMMARY_MODEL=mlx-community/Qwen4-35B-A3B-4bit` |
| Embeddings | LM Studio, Qwen3 Embedding 0.6B | Reutilizar `EMBEDDING_SERVER`, `EMBEDDING_URL` y `EMBEDDING_MODEL` actuales; `vector(1024)` |
| Persistencia | PostgreSQL + pgvector | Reutilizar las variables `PG*` y `DOCS_PATH` actuales |

El identificador del modelo en Splash es el `modelID` de la configuración local de OpenCode, no el alias del agente. El importador debe funcionar sin leer la configuración de OpenCode. Documentar los valores en `.env.example` sin copiar credenciales ni sobrescribir `.env`.

Configurar `SUMMARY_CONCURRENCY=1`, `EMBEDDING_CONCURRENCY=1`, `SUMMARY_TEMPERATURE=0.1` y `SUMMARY_TIMEOUT_MS=300000`. Respetar cada límite de concurrencia en todo el proceso. Mantener el soporte actual de llamafile. Un cambio de concurrencia o timeout no invalida la caché.

## 3. Contrato de `data`

Conservar las cuatro columnas actuales y agregar:

| Columnas | Tipo | Uso |
|---|---|---|
| `source_path`, `chunk_key` | `text` | Ruta relativa a `docs/` e identificador estable dentro del archivo. Clave única compuesta. |
| `chunk_type`, `chunk_index` | `text`, `integer` | Tipo de contenido y orden desde cero. El índice no es la identidad. |
| `source_hash` | `text` | Huella del texto fuente y su contexto jerárquico. Para resúmenes, huella de las fuentes cubiertas. |
| `plan`, `plan_hash` | `jsonb`, `text` | Plan validado y huella de sus entradas. Solo en la fila con `chunk_index = 0`; `NULL` en las demás. |
| `summary_hash`, `summary_model` | `text` | Huella de las entradas de generación y modelo. Solo para resúmenes. |
| `embedding_hash`, `embedding_model` | `text` | Huella de la entrada de vectorización y modelo utilizado. |
| `updated_at` | `timestamptz` | Fecha del último cambio efectivo de la fila. |

**Migración idempotente y transaccional.** Agregar columnas, convertir cada fila antigua en `document` con clave `document`, índice `0` y `source_path = metadata.path`. Trasladar los datos operativos existentes a columnas antes de retirarlos de `metadata`. Preservar `id`, `content` y vectores. No inventar hashes ausentes ni considerar equivalentes hashes de algoritmos distintos. Si faltan rutas o hay conflictos, abortar con diagnóstico. Establecer como obligatorias las cuatro columnas de identidad, tipo y orden. Sustituir `data_path_uidx` por el índice único `(source_path, chunk_key)` y conservar el índice de trigramas. Probar tanto una base nueva como una migrada.

### Tipos e identidad

| `chunk_type` | Cuándo se usa | `chunk_key` |
|---|---|---|
| `document` | Todo el tutorial forma una sola unidad | `document` |
| `document_summary` | Síntesis general de varias unidades | `document_summary` |
| `section` | Sección original o grupo unido, íntegro | `section/` + clave estable de sus fuentes |
| `section_summary` | Síntesis de un grupo temático | `section_summary/` + clave estable de sus fuentes |

Derivar las claves de las rutas jerárquicas de encabezados, con desambiguación determinista para repetidos. Para un grupo usar la huella de las claves ordenadas de sus integrantes. Nunca usar posiciones globales, IDs temporales del inventario ni títulos inventados por Qwen como identidad. Insertar una sección no relacionada no debe cambiar las claves de las demás.

Ordenar primero el resumen general si existe, después cada grupo en orden de aparición, con su resumen antes del texto original. Si cambia la primera fila, trasladar el plan y limpiar la copia anterior en la misma transacción. **No hace falta que exista un resumen general para guardar el plan.**

### Información que ve el agente

`content` contiene el Markdown original de la unidad, incluidos sus encabezados, o el resumen generado según el tipo. `metadata` contiene solo datos útiles para responder y citar:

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

Omitir campos opcionales vacíos. `path` siempre es la ruta del archivo, compartida por sus fragmentos. Resolver `url` según Docusaurus, incluidos slugs explícitos y encabezados repetidos. Para grupos usar el primer encabezado real pertinente; para el resumen general o si no hay ancla verificable, usar la página. No generar anclas para títulos virtuales. Excluir hashes, planes, modelos, posiciones de navegación y fechas operativas.

## 4. Flujo por documento

### A. Extraer un inventario sin perder información

1. Conservar la validación actual del front matter. Analizar el cuerpo como Markdown estructurado, con posiciones de origen. No dividir con una expresión regular que confunda encabezados dentro de código con secciones.
2. Registrar introducción, encabezados, jerarquía, texto propio de cada sección y bloques Markdown. Incluir el texto entre un encabezado padre y su primer hijo **una sola vez**. Un padre sin texto aporta contexto a sus hijos, no una fila vacía.
3. Asignar IDs temporales ordenados (`S01`, `S02`…) a las unidades candidatas. Conservar la correspondencia con los intervalos originales. Incluir listas, tablas, advertencias, enlaces, imágenes, pies de figura, código y ejemplos de API. No borrar HTML que aporte información.
4. Si solo hay una unidad indivisible, emitir `document` con plan trivial local. Si hay varias unidades candidatas, pedir a Qwen que decida si se unen. No decidir por número de tokens o de encabezados.

**Invariante:** al recorrer las unidades originales publicadas en orden, sin contar los resúmenes, se debe recuperar todo el cuerpo Markdown sin omisiones ni duplicaciones. Validarlo por intervalos de origen antes de publicar.

### B. Solicitar y validar el plan semántico

Enviar a Splash el título y el inventario ordenado con IDs, jerarquía, encabezados y contexto textual para distinguir procedimientos de temas independientes. Tratar el Markdown como datos. Pedir únicamente JSON. Ejemplo para un inventario reducido de cuatro unidades:

```json
{
  "document_summary": true,
  "groups": [
    {
      "title": "Historia y diferencias entre FACE y FEL",
      "section_ids": ["S01", "S02"],
      "merge": false,
      "summary": true
    },
    {
      "title": "Proceso de configuración",
      "section_ids": ["S03", "S04"],
      "merge": true,
      "summary": false
    }
  ]
}
```

| Decisión | Resultado obligatorio |
|---|---|
| `merge: true` | Unir el texto original completo de las unidades contiguas. Ejemplo: pasos de un mismo procedimiento. |
| `merge: false` | Conservar una fila original por unidad. Ejemplo: operaciones independientes de API. |
| `summary: true` | Agregar un `section_summary` si aporta una síntesis del grupo. Nunca sustituye a los originales. |
| `document_summary: true` | Agregar un `document_summary` para preguntas generales. |

Si el plan produce una única unidad original para todo el archivo, normalizar a `document` sin resúmenes redundantes. Si hay varias, no agregar otra copia del documento completo.

Validar tipos, títulos, grupos no vacíos y que la concatenación de `section_ids` coincida **exactamente** con el inventario en orden. Rechazar IDs desconocidos, repetidos, omitidos o reordenados. Leer solo el contenido final de la respuesta, excluir razonamiento y rechazar respuestas incompletas. Ante un plan inválido, solicitar corrección con el error concreto, hasta dos reintentos. Si sigue fallando, detener ese documento. No sustituir silenciosamente la alternativa B por reglas locales.

### C. Generar resúmenes de abajo hacia arriba

1. Generar los resúmenes de grupo a partir de sus originales completos.
2. Para el resumen general usar los resúmenes de grupo disponibles **más** las unidades de grupos sin resumen, incluida la introducción si corresponde. No enviar de nuevo todo el documento cuando ya se sintetizó.
3. Pedir texto autocontenido en español para soporte de Zauru: propósito, requisitos, pasos y diferencias relevantes. Mantener nombres técnicos, acrónimos y condiciones. No inventar instrucciones, datos, enlaces ni parámetros. Rechazar salidas vacías, razonamiento o respuestas cortadas.

### D. Vectorizar sin truncar

Usar una única función compartida por importación, auditoría y pruebas. Construir el texto con título, contexto jerárquico de `metadata` (`section` y `subsection` unidos por ` > `) y `content`, omitiendo partes vacías y separándolas con una línea en blanco. Para `document` se conserva el contrato anterior `title + "\n\n" + content`. No persistir una segunda copia del texto vectorizado.

Validar la capacidad real del modelo antes del envío mediante el tokenizador compatible o el mecanismo verificable del servidor. Los 8,000 tokens configurados en LM Studio son una restricción técnica local, **no una regla editorial ni una constante del importador**. Si una unidad no cabe, proponer a Qwen límites entre bloques íntegros, validar la nueva cobertura y guardar la subdivisión en el plan. Si no hay división segura o no se puede descartar truncamiento, informar la ruta y unidad y conservar la versión anterior. No cortar listas, tablas o código por caracteres ni aceptar respuestas truncadas. Validar 1024 números finitos por vector.

## 5. Reutilización y publicación

Calcular SHA-256 sobre entradas serializadas de forma estable. Versionar los prompts y el formato de entrada. Comparar por `source_path` y `chunk_key`.

| Huella | Entradas que la invalidan |
|---|---|
| `plan_hash` | Inventario enviado al planificador, título, versión del analizador, prompt, modelo y parámetros de planificación. Incluir las restricciones técnicas que afecten a la subdivisión. |
| `source_hash` | Texto original cubierto y contexto jerárquico relevante. |
| `summary_hash` | Entradas reales ordenadas del resumen, contexto, prompt, modelo y parámetros de generación. |
| `embedding_hash` | Texto exacto enviado, modelo y configuración de vectorización que altere el resultado. |

- Reutilizar el plan validado cuando coincida su huella. Si cambia el inventario, volver a planificar sin invalidar automáticamente todos los resúmenes y vectores.
- Reutilizar cada resumen cuya entrada siga vigente. Si cambia un grupo pero su resumen final queda idéntico, no regenerar el resumen superior ni el vector por ese motivo.
- Reutilizar vectores válidos con la misma huella. Cambiar solo una URL actualiza metadata sin inferencia. Cambiar el modelo de embeddings no obliga a resumir.
- Preparar **todos** los registros y vectores antes de abrir la transacción de escritura. Dentro de ella actualizar solo filas cambiadas, insertar nuevas y retirar claves obsoletas de ese archivo. Hacer rollback ante errores. No mantener transacciones abiertas durante inferencia.
- En caso de fallo, informar archivo, etapa y causa; continuar con los demás y terminar con código de error. Si el documento era nuevo, no dejar filas parciales. Eliminar archivos desaparecidos solo al final de una corrida completa exitosa con inventario válido y no vacío.

## 6. CLI y diagnósticos

| Comando desde `tools/embeddings/` | Comportamiento |
|---|---|
| `npm run import` | Migrar si corresponde e importar incrementalmente. |
| `npm run import -- --path a.md,b.md` | Limitarse a las rutas indicadas; retirar fragmentos obsoletos de esas rutas, nunca de otros archivos. |
| `npm run import -- --dry-run` | No escribir, migrar ni llamar modelos. Mostrar inventario, caché y trabajo pendiente. Si falta plan, indicar «plan pendiente» sin inventar conteos. Funcionar antes de migrar. |
| `npm run import -- --force-summaries` | Regenerar resúmenes usando el plan vigente. Solo recalcular los vectores cuyo texto cambie. |
| `npm run import -- --force-embeddings` | Recalcular los vectores seleccionados sin borrar los vigentes durante el proceso. |
| `npm run import -- --audit` | Solo lectura de la base; recalcular vectores por fragmento y comparar coseno ≥ 0.98. Informar ruta y clave. |
| `npm run search -- "consulta" --top 10` | Mostrar tipo, sección, clave y ruta en resultados semánticos e híbridos. No deduplicar el Top 10 vectorial. |
| `npm test` | Verificar esquema, cobertura, consistencia, relevancia vectorial Top 10 y diagnóstico híbrido existente. |

Actualizar `--help`, `README.md` y `.env.example`. No agregar un modo que reemplace automáticamente los resúmenes por un índice degradado cuando Splash no responda.

## 7. Orden de ejecución y aceptación

Trabajar por entregas pequeñas. Si se usan subagentes, asignar un único responsable por archivo y compartir este contrato. El integrador revisa las interfaces antes de conectar las etapas.

1. **Extracción y cobertura.** Probar introducciones, padres con y sin texto, encabezados repetidos, listas de pasos, tablas y encabezados dentro de código. Verificar reconstrucción completa del cuerpo, incluso con documentos extensos.
2. **Planificador y resúmenes.** Probar con respuestas simuladas los dos valores de `merge`, resúmenes opcionales, JSON inválido, omisiones, duplicados y respuestas incompletas. Confirmar que ningún resumen sustituye al original.
3. **Persistencia e integración.** Probar la migración dos veces en una base de prueba con filas antiguas. Verificar claves únicas, metadata limpia, caché en la primera fila incluso sin resumen general, limpieza por ruta y rollback ante fallo del último vector.
4. **Prueba real acotada.** Usar `ventas/facturas-electronicas-en-guatemala.md` en una base de prueba con Splash y LM Studio. Inspeccionar el plan y las fuentes. Repetir sin cambios y comprobar cero llamadas. Modificar solo una sección en una copia de prueba y comprobar que se reutilizan los fragmentos no afectados.
5. **Evaluación de recuperación.** Comparar antes y después con el mismo corpus y modelo. Ejecutar las ocho consultas existentes y las siguientes mediante coseno puro, sin RRF ni deduplicación, igual que n8n. Registrar posición y cobertura en Top 1, 3 y 10. Evaluar el contenido recuperado, no solo la ruta ni un título elegido por el modelo.

| Consulta de control | Evidencia esperada entre los diez resultados |
|---|---|
| ¿Cómo configurar FEL en Guatemala? | Procedimiento y requisitos de configuración. |
| ¿Cómo generar el certificado de la SAT? | Sección de firma electrónica y PFX. Distinguir lo que el manual explica de lo que solo menciona. |
| ¿Cómo reenviar una factura electrónica por API? | Operación de reenvío por correo y su ejemplo técnico. |
| ¿Cuál es la diferencia entre FACE y FEL? | Comparación fundamentada o fragmentos que cubran ambos regímenes. |

Registrar también errores, llamadas por servicio y pico de memoria observado. Si un servicio no está disponible, separar las pruebas simuladas de las reales pendientes. No afirmar mejoras de relevancia o memoria sin medición. Validar la migración y el piloto antes de ejecutar una reindexación completa sobre la base que consulta n8n.
