# Lote webapps-2

## docs/webapps/tablas-dinamicas-webapp-tables.md — CORREGIDO

### Verificado sin cambios
- Los 8 tipos de columna (`Numero/int`, `Texto/string`, `Condición/boolean`, `Fecha/date`, `Decimal/decimal`, `JSON/json`, `JSON (jsonb)`, `JSON (URLs de archivos)`) — `app/controllers/apps/webapp_tables_controller.rb:218-229`
- Formato de celdas: miles, ícono booleano con `true/t/1/yes/y/si`, fecha ISO y `dd/mm/yyyy`, decimal sin ceros finales, JSON formateado, URLs como imagen o botón — `app/helpers/webapp_rows_helper.rb:12-84,123-125,196-210`
- Configuración de columnas: "Cargar en show del documento relacionado", "Título en show" (con respaldo al nombre) y "Ocultar en show" — `app/views/apps/webapp_tables/_form.html.erb:21-24,43-44,58`, `app/models/webapp_table.rb:197-214`
- Renombrar conserva datos, columna nueva queda vacía y columna eliminada borra sus datos — `app/models/webapp_table.rb:305-327,390-420`
- Eliminar tabla devuelve `204` — `app/controllers/apps/webapp_tables_controller.rb:129-135`
- Tabla remota `webapp_table_<nombre>_<id>` y tipos `int→INTEGER`, `boolean→BOOLEAN`, `json/jsonb/jsonb_urls→JSONB`, resto `TEXT` — `app/models/apps/app_sync.rb:171-196`, `app/models/apps/app_sync_table.rb:453-468`

### Cambio 1 — El botón para terminar la tabla no es "Crear WebApp Table"
- Antes: "podemos ahora dar en la opción (Crear WebApp Table)"
- Después: "podemos guardar la tabla."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/apps/webapp_tables/_form.html.erb:87-93` (el envío es `t("Save")`)
- Confianza: alta

### Cambio 2 — El tipo jsonb no se guarda distinto
- Antes: "Igual que JSON; se almacena como tipo `jsonb` en la base de datos."
- Después: "Igual que JSON."
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:4587-4595` (todos los datos de fila viven en `data jsonb`), `app/models/apps/app_sync_table.rb:463-464`
- Confianza: media

### Cambio 3 — El listado y el detalle de filas solo devuelven `id` y `data`
- Antes: ejemplos con `webapp_table_id`, `creator_id`, `updater_id`, `created_at`, `updated_at` y `data` como cadena escapada
- Después: ejemplos con `id`, `data` como objeto JSON
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:40-42` (lista) y `:53` (detalle); `data` es jsonb en `db/schema.rb:4589`
- Confianza: alta

### Cambio 4 — La paginación devuelve un objeto, no un arreglo
- Antes: arreglo de filas para `?page=1&per_page=25`
- Después: objeto `{ "data": [...], "pagination": { page, per_page, total_count, total_pages } }`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:25-38`
- Confianza: alta

### Cambio 5 — Crear/editar fila devuelve la fila completa y `data` como objeto
- Antes: ejemplos con datos de otra tabla y `data` escapado
- Después: ejemplos con `nombre`/`estado` y `data` como objeto
- Clasificación: DESACTUALIZADO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:84-94,229-235`; `db/schema.rb:4589`
- Confianza: alta

### Cambio 6 — Eliminar fila responde `200` con cuerpo, no `204`
- Antes: "retorna un codigo HTTP `204 No Content` (sin cuerpo)."
- Después: `200 OK` con `{"id": 15171, "deleted": true}`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:253-256`
- Confianza: alta

### Cambio 7 — Nueva fila (prellenado) devuelve tabla y fila
- Antes: una fila con `id: 15171`
- Después: objeto con `webapp_table` y `webapp_row` (fila vacía)
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:61-64`
- Confianza: alta

### Cambio 8 — Asociar/desasociar devuelve el detalle de las asociaciones
- Antes: `{"status": "ok"}` en las tres respuestas
- Después: `{webapp_row_id, associations, newly_created}` y `{webapp_row_id, removed_count, associations}`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_rows_controller.rb:177-186,204-213`
- Confianza: alta

### Cambio 9 — Editar webapp table devuelve un objeto con `webapp_table` y `types`
- Antes: objeto plano con los campos de la tabla
- Después: "Devuelve un objeto con la tabla (`webapp_table`) y la lista de tipos disponibles (`types`)…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_tables_controller.rb:44-53`
- Confianza: alta

### Cambio 10 — IDs numéricos y columnas jsonb en los ejemplos de tabla
- Antes: `"id": "153"`, `"structure": "{...}"`, `"hidden_in_show_columns": "[]"`
- Después: `"id": 153`, `"structure": {...}`, `"hidden_in_show_columns": []`
- Clasificación: INCORRECTO
- Evidencia: `db/structure.sql` (`webapp_tables.structure`/`hidden_in_show_columns` son `jsonb`), `app/models/webapp_table.rb` (sin `serialize`)
- Confianza: alta

### Pendiente
- Rótulos de menú y botones ("New WebApp Table", "AppSyncIdsToSync") son claves I18n servidas desde Redis (`app/views/layouts/_navigation.erb:243-247`, `app/helpers/application_helper.rb:248-249`); no se puede validar el literal.
- "acepta estructuras de números y texto" (línea 7) subdescribe los 8 tipos, pero no es falso; se conserva.
- `git -C ../baculo status` muestra `db/structure.sql` modificado (mtime 11-dic-2026, anterior a esta auditoría); no se tocó.

## docs/webapps/variables-webapp.md — CORREGIDO

### Verificado sin cambios
- Listado, alta, edición y detalle usan el mismo formulario y muestran Nombre, Clase (Kind), Valor y Descripción — `app/views/apps/webapp_vars/index.html.erb:10-15`, `app/views/apps/webapp_vars/new.html.erb:1-3`, `app/views/apps/webapp_vars/edit.html.erb:1-3`, `app/views/apps/webapp_vars/show.html.erb:10-25`
- Nombre y clase son obligatorios a nivel de modelo (`validates_presence_of :name, :kind`) — `app/models/variable.rb:9`
- El API usa el envoltorio `variable` — `app/controllers/apps/webapp_vars_controller.rb:95-97`
- El nombre se guarda con prefijo `webapps_` y se devuelve sin él — `app/controllers/apps/webapp_vars_controller.rb:56,61,92,103`
- `PUT` y `DELETE` no devuelven cuerpo (`respond_with` + responders 3.x) — `app/controllers/apps/webapp_vars_controller.rb:68-83`, `Gemfile:62`
- Ruta `GET /apps/webapp_vars.json` — `config/routes.rb:1243`

### Cambio 1 — Valor no es campo obligatorio
- Antes: "los únicos campos oblicagorios son nombre, clase y valor."
- Después: "los únicos campos obligatorios son nombre y clase."
- Clasificación: INCORRECTO
- Evidencia: `app/models/variable.rb:9` (sin validador de `value`), `app/helpers/application_helper.rb:338-347` (el marcador de obligatorio depende de validadores de presencia), `db/schema.rb:4561` (`value` admite cadena vacía)
- Confianza: alta

### Cambio 2 — `GET /edit.json` devuelve la variable, no `{}`
- Antes: "Esto devolverá un JSON similar a este: `{}`"
- Después: objeto con los campos de la variable
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/webapp_vars_controller.rb:14,49-50` (acción vacía + `respond_with`)
- Confianza: alta

### Pendiente
- El literal "clase" corresponde a la clave `Kind` (`app/views/apps/webapp_vars/_form.html.erb:14`), traducida desde Redis; no se puede confirmar el literal exacto.

## docs/webapps/sincronizacion-de-aplicaciones.md — CORREGIDO

### Verificado sin cambios
- Menú WebApps > AppSyncs y formulario con "AppName", "Active?" y columna "Options" para elegir WebApp Tables — `app/views/layouts/_navigation.erb:243`, `app/views/apps/app_syncs/_form.html.erb:1-2,13,21-51`
- El refresco completo se encola en segundo plano — `app/controllers/apps/app_syncs_controller.rb:123-139`
- La cola se llena por disparadores en INSERT/UPDATE/DELETE — `db/migrate/20251103152715_add_trigger_for_appocus_related_tables.rb:84-105`, `db/migrate/20260414174000_add_webapp_rows_trigger_for_app_sync_options.rb:1-50`
- Sincronización inmediata de pendientes y job programado — `app/controllers/apps/app_sync_ids_to_syncs_controller.rb:52-79`, `lib/tasks/scheduler.rake:4585-4597`
- `full_refresh` acepta GET/POST y `refresh_status` es GET — `config/routes.rb:1242-1249`
- Columnas de `payees` en `get_columns` — `db/structure.sql:45858-45912`, `app/controllers/apps/app_syncs_controller.rb:111-121`

### Cambio 1 — `tables` usa nombres de tabla, no IDs
- Antes: `"tables": "1,2,3"`
- Después: `"tables": "payees"` + nota de que son nombres
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_syncs_controller.rb:279-283`, `app/views/apps/app_syncs/_form.html.erb:13,33`
- Confianza: alta

### Cambio 2 — Crear/actualizar devuelven el AppSync, no `{}`
- Antes: "Esto devolverá un JSON similar a este: `{}`"
- Después: objeto con `id`, `zid`, `app_name`, `tables`, `app_sync_tables`, `database_url`, etc.; actualización con la misma estructura
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_syncs_controller.rb:67-68,90-91`, `app/models/apps/app_sync.rb:131-146`
- Confianza: alta

### Cambio 3 — Eliminar AppSync responde `200` con cuerpo
- Antes: `204 No Content`
- Después: `200 OK` con `{"id": 1, "deleted": true}`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_syncs_controller.rb:105-108`
- Confianza: alta

### Cambio 4 — Columnas nuevas en el ejemplo de `payees`
- Antes: terminaba en `country_id`
- Después: agrega `government_entity` y `gateway_customer_ids`
- Clasificación: DESACTUALIZADO
- Evidencia: `db/structure.sql:45909-45911`
- Confianza: alta

### Cambio 5 — Listado de IDs pendientes devuelve un objeto
- Antes: `[]`
- Después: `{ "app_sync_ids_to_syncs": [], "sync_in_progress": false, "full_refresh_in_progress": false }`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_sync_ids_to_syncs_controller.rb:20-29`
- Confianza: alta

### Cambio 6 — Detalle de un ID pendiente incluye sus errores
- Antes: `{}`
- Después: objeto con `table_name`, `row_id`, `action`, `syncing` y `app_sync_ids_to_sync_errors`
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/apps/app_sync_ids_to_syncs_controller.rb:33-49`, `db/schema.rb:337-346`
- Confianza: alta

### Cambio 7 — Eliminar un ID pendiente responde `200` con cuerpo
- Antes: `204 No Content`
- Después: `200 OK` con `{"id": 1, "deleted": true}`
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_sync_ids_to_syncs_controller.rb:87-93`
- Confianza: alta

### Cambio 8 — `sync_now` responde JSON `202`, no redirección
- Antes: "no devuelve JSON; ... redirección (HTTP 302)"
- Después: `202 Accepted` con `{started, message}`; sólo el formato HTML redirige
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/apps/app_sync_ids_to_syncs_controller.rb:52-79,102-106`
- Confianza: alta

### Pendiente
- Los literales "Sincronización de Aplicaciones" y "Nueva Sincronización" corresponden a `t('AppSyncs')` y `t('NewAppSync')` (Redis); no se puede validar el texto exacto.
- El ejemplo de `get_columns` usa claves con tipos de ActiveRecord (`datetime`, `jsonb`); se verificó contra `structure.sql`, pero no se ejecutó la acción.
