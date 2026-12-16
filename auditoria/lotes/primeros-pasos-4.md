# Lote primeros-pasos-4

## docs/primeros-pasos/formularios.md — CORREGIDO

### Verificado sin cambios
- "Configuraciones > Formularios" y botón de alta — `app/views/settings/forms/index.html.erb:1-4`, `app/helpers/application_helper.rb:248-250`.
- Campos del formulario (activo, variables de impresión editables, tipo de documento, nombre, descripción, campos) — `app/views/settings/forms/_form.html.erb:9-89`.
- Tipos de campo ("texto, número, correo, país, tablas fijas") — `app/models/settings/form_field.rb:3-27`.
- Botón "Crear Formulario" — `app/views/settings/forms/_form.html.erb:88`, `config/locales/es-DO.yml:401`, `config/locales/es-DO.yml:363`.
- Versionado al editar y número de versión en el listado — `app/models/settings/form.rb:261-264`, `app/controllers/settings/forms_controller.rb:43-50`, `app/views/settings/forms/index.html.erb:28`.
- Duplicar (nuevo ZID) y "Vista Previa" — `app/views/settings/forms/index.html.erb:32-36`, `app/models/settings/form.rb:135`, `app/controllers/settings/forms_controller.rb:155-167`, `:170-173`.
- "Hacer versión actual" restaura creando versión nueva — `app/views/settings/forms/versions.html.erb:44`, `app/controllers/settings/forms_controller.rb:138-151`.
- Rutas y respuestas de la sección API (204 al eliminar) — `config/routes.rb:302-318`, `app/controllers/settings/forms_controller.rb:117-121`, `app/controllers/settings/form_submissions_controller.rb:300-307`.

### Cambio 1 — Cómo se llega al historial de versiones
- Antes: "3. En el listado, seleccionar 'Versiones' en el formulario deseado."
- Después: "3. En el listado, haga clic en el número de versión del formulario deseado (o abra el formulario y presione 'Versiones'). El enlace aparece cuando el formulario tiene más de una versión."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/settings/forms/index.html.erb:28` (celda de versión enlazada cuando version > 1), `app/views/settings/forms/show.html.erb:118` (botón "Versiones" solo si version > 1).
- Confianza: alta

### Cambio 2 — No existe la acción "Ver" de una versión
- Antes: "- **Ver una versión específica:** Haga click en 'Ver' para ver el detalle de esa versión."
- Después: (viñeta eliminada)
- Clasificación: OBSOLETO
- Evidencia: `app/views/settings/forms/versions.html.erb:32-48` (la tabla solo ofrece "Hacer versión actual", sin enlace "Ver" ni enlace por fila).
- Confianza: alta

### Pendiente
- Ejemplos de respuesta de "Duplicar formulario" y "Restaurar versión" muestran `{"errors": []}`; el controlador responde el JSON del formulario creado (`render :show`, `status: :created`) — `app/controllers/settings/forms_controller.rb:146`, `:162`, `app/views/settings/forms/show.json.jbuilder:1`; mismos casos en envíos (`app/controllers/settings/form_submissions_controller.rb:360`, `:429`). No se corrigió por requerir un payload de ejemplo no verificable.
- "Comparar cambios entre versiones" (línea 71) no tiene pantalla de comparación; se conserva porque la tabla de versiones muestra nombre, descripción y número de campos de cada una.

## docs/primeros-pasos/importaciones-de-datos.md — CORREGIDO

### Verificado sin cambios
- Lista de tipos de documento (los 14, incluidos "Crear Incidentes", "Crear Paquetes con Precios" y "Actualizar Paquetes" ya añadidos) — `app/models/data_import.rb:3-18`.
- Navegación "Configuraciones > Importaciones de Datos" y alta — `app/views/settings/data_imports/index.html.erb:1-5`, `config/routes.rb:229`.
- Campos del alta: tipo de documento, archivo, memo y objeto padre oculto — `app/views/settings/data_imports/_form.html.erb:1-43`.
- Opciones de mapeo = campos del tipo de documento — `app/controllers/settings/data_imports_controller.rb:279-281`.
- Editar celdas, eliminar filas y eliminar columnas — `app/views/settings/data_imports/edit_data.html.erb:57`, `:71`, `app/assets/javascripts/settings/data_imports.js:456-482`, `app/controllers/settings/data_imports_controller.rb:362-414`.
- Endpoints de la sección API y códigos 204 al eliminar — `config/routes.rb:229-239`, `app/controllers/settings/data_imports_controller.rb:222-228`.

### Cambio 1 — Formatos de archivo admitidos
- Antes: "desde archivos CSV o XLS" / "Adjunte el archivo Excel (CSV o XLS)"
- Después: "desde archivos Excel (XLSX) o CSV" / "Adjunte el archivo Excel (XLSX) o CSV"
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/data_imports/_form.html.erb:24` (`accept: '.xlsx,.csv'` y pista de formatos admitidos).
- Confianza: alta

### Cambio 2 — El objeto padre no se elige en esta pantalla
- Antes: "Si el tipo de documento lo requiere ..., deberá seleccionar el objeto padre al que se asociarán los datos importados."
- Después: "Si el tipo de documento lo requiere ..., inicie la importación desde el documento correspondiente (el envío o la orden de compra) usando su enlace de importación; el objeto padre al que se asociarán los datos aparecerá indicado en esta pantalla."
- Clasificación: CONDICIONAL
- Evidencia: `app/views/settings/data_imports/_form.html.erb:42` (solo campo oculto), `app/views/inventories/shipments/_show.html.erb:433`, `app/views/purchases/shared/_purchase_order.html.erb:1589`, `app/controllers/settings/data_imports_controller.rb:73-82`.
- Confianza: alta

### Cambio 3 — Rótulo del botón de creación
- Antes: "e. Presione 'Crear Data import' para iniciar el proceso."
- Después: "e. Presione 'Crear importación de datos' para iniciar el proceso."
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/data_imports/_form.html.erb:87`, `config/locales/es-DO.yml:367`, `config/locales/es-DO.yml:401`.
- Confianza: alta

### Cambio 4 — Preparación en segundo plano y ubicación del mapeo
- Antes: "Zauru procesará el archivo y le mostrará una tabla con las primeras filas de datos y un panel para mapear las columnas"; "seleccione en el panel derecho el campo..."
- Después: se describe el aviso de preparación y el mapeo en el encabezado de cada columna.
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/settings/data_imports/edit_data.html.erb:2-11`, `:52-58`, `app/controllers/settings/data_imports_controller.rb:241-244`.
- Confianza: alta

### Cambio 5 — El mapeo se guarda automáticamente
- Antes: "Una vez mapeadas las columnas, presione 'Actualizar Data import' para guardar la configuración de mapeo."
- Después: "El mapeo de cada columna se guarda automáticamente al seleccionarlo; no hay que presionar ningún botón para guardarlo."
- Clasificación: OBSOLETO
- Evidencia: `app/assets/javascripts/settings/data_imports.js:425-447` (PATCH a `update_data` al cambiar el select); en la vista solo hay botones "Validar" e "Importar" — `app/views/settings/data_imports/edit_data.html.erb:129-132`.
- Confianza: alta

### Cambio 6 — Validar e importar son acciones por lote
- Antes: "**Validar filas individualmente** ...", "**Importar filas individualmente** ...", "Valide las filas una por una", "Importe las filas validadas una por una o en lote".
- Después: "Presione 'Validar' para validar todas las filas pendientes" y "Presione 'Importar' para importar las filas validadas".
- Clasificación: INCORRECTO
- Evidencia: `app/assets/javascripts/settings/data_imports.js:493-540` (recorre todas las filas), `:544-595`, `app/views/settings/data_imports/edit_data.html.erb:131-132`.
- Confianza: alta

### Cambio 7 — Respuestas JSON de los endpoints de filas/mapeo
- Antes: `{"status": "ok"}` en actualizar mapeo, validar fila, eliminar fila, importar fila y eliminar columna.
- Después: `{"updated": true}`, `{"valid": true, "update": false}`, `{"deleted": true}`, `{"imported": true, "updated": false, "object": {}}`, `{"deleted": true}`.
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/data_imports_controller.rb:346`, `:356`, `:397`, `:410`, `:466`.
- Confianza: alta

### Pendiente
- El JSON de ejemplo de `datatables` incluye `translation_missing: es-GT.Download` en `record_actions`; es una captura real de respuesta, no se alteró.
- La pantalla de alta ofrece un enlace "Descargar plantilla" por tipo de documento que el documento no menciona — `app/views/settings/data_imports/_form.html.erb:10-14`; no se documenta por no crear contenido nuevo.
