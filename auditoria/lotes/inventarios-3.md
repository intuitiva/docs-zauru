# Lote inventarios-3 (7 documentos)

## docs/inventarios/inventarios-configuracion.md — CORREGIDO

### Verificado sin cambios
- "Inventarios > Configuración" — `app/views/layouts/_navigation.erb:77`, `config/routes.rb:508`
- Opciones y claves `allow_item_type_modification`, `hide_inactive_items`, `recommend_needs_transport_...`, `inventory_audit_entries_enabled` y las 4 cuentas — `app/controllers/inventories/inventories_settings_controller.rb:10-18`, `app/views/inventories/inventories_settings/new.html.erb:7-8,13,18,24,31,40,47`
- "Necesita Transporte" se marca desde la solicitud de traslado — `app/controllers/inventories/bookings_controller.rb:320-321`
- Referencia/fecha/monto del asiento y omisión cuando el costo es cero — `app/models/inventory_audit.rb:56-61,98-104`
- Ocultar inactivos en existencias y búsquedas — `app/controllers/inventories/stocks_controller.rb:90-110,126-127`
- Tipos de producto 1/2/3 — `app/models/item.rb:6`

### Cambio 1 — El tipo de producto solo se bloquea con movimientos
- Antes: "Desactivado: El tipo de producto no se puede modificar una vez creado el ítem."
- Después: bloqueo solo cuando el ítem tiene movimientos en envíos activos.
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/items/_form.html.erb:173-189`, `app/controllers/settings/items_controller.rb:148-149`
- Confianza: alta

### Cambio 2 — Debe/acredita de las cuentas de entrada y salida
- Antes: "origen (from)… se debita"; "destino (to)… se acredita".
- Después: la cuenta `from` se acredita y la `to` se debita (ambas direcciones).
- Clasificación: INCORRECTO
- Evidencia: `app/models/inventory_audit.rb:98-111` (account = `from`, split = `to`), `app/models/entry.rb:762-766`, `app/models/split.rb:58-61`
- Confianza: alta

### Cambio 3 — Cuenta de gasto del producto
- Antes: solo se mencionaba la cuenta de inventario del producto.
- Después: se añade que la cuenta de gasto del producto sustituye la cuenta configurada (`from` en entradas, `to` en salidas).
- Clasificación: INCOMPLETO
- Evidencia: `app/models/inventory_audit.rb:63-69`
- Confianza: alta

### Cambio 4 — Ejemplo de asiento invertido
- Antes: "Se debita de la cuenta origen… Se acredita a la cuenta de inventario".
- Después: "Se acredita en la cuenta origen… Se debita en la cuenta de inventario".
- Clasificación: INCORRECTO
- Evidencia: `app/models/inventory_audit.rb:98-111`, `app/models/entry.rb:762-766`
- Confianza: alta

### Cambio 5 — La API de lectura devuelve un booleano
- Antes: "devolverá un JSON similar a este: {}".
- Después: `false` (o `true` si está activada).
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/inventories/inventories_settings_controller.rb:27-30`
- Confianza: alta

### Cambio 6 — La API de guardado no devuelve cuerpo
- Antes: "devolverá un JSON similar a este: {}".
- Después: "retorna un código HTTP 204 No Content (sin cuerpo)".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/inventories/inventories_settings_controller.rb:165-168`
- Confianza: alta

## docs/inventarios/inventarios-existencia.md — SIN_CAMBIOS

### Verificado sin cambios
- "Existencias > Importar" y plantillas CSV/XLS/ODS — `app/views/inventories/stocks/index.html.erb:12`, `app/views/inventories/stock_imports/new.html.erb:8-13,49-51`
- Columnas `quantity`, `item_zid`, `item_code`, `lot_id` — `app/views/inventories/stock_imports/new.html.erb:20-26`
- Obligatorios: `quantity` + uno de `item_zid`/`item_code` — `app/views/inventories/stock_imports/new.html.erb:28-34`
- Bodega + archivo + botón "Importar existencias" — `app/views/inventories/stock_imports/new.html.erb:67-79,85`, `config/locales/es-DO.yml:181,321`
- Endpoint `POST /inventories/stocks/stock_imports.json` — `config/routes.rb:634`, `app/controllers/inventories/stock_imports_controller.rb:17-35`

## docs/inventarios/inventarios-lotes.md — CORREGIDO

### Verificado sin cambios
- Tabs "Por bodega"/"Todas las bodegas" y filtros Todas/Activas/Expiradas — `app/views/inventories/lots/index.html.erb:4-5,26-28`, `app/controllers/inventories/lots_controller.rb:23-27,57-68`
- Columnas disponible/entrante/saliente/físico — `app/views/inventories/lots/index.html.erb:36-44`
- Detalle del lote con existencias y envíos — `app/views/inventories/lots/show.html.erb:48-120,144-164`
- Clic en cantidad → LotStock con saldos por movimiento — `app/views/inventories/lots/_lot.html.erb:14`, `app/views/inventories/lot_stocks/show.html.erb:62-103`, `app/views/inventories/lot_stocks/_show.json.jbuilder:11-13`
- Vaciar existencias asíncrono — `app/controllers/inventories/lots_controller.rb:304-312`
- Borrado bloqueado con movimientos — `app/models/lot.rb:10,24-26`

### Cambio 1 — El botón de exportación se llama "Exportar a Excel"
- Antes: `Seleccionar "Exportar lotes"`.
- Después: `Seleccionar "Exportar a Excel"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/lots/index.html.erb:11`, `app/helpers/application_helper.rb:280-281`
- Confianza: media-alta

### Cambio 2 — La acción de vaciar se rotula "Vaciar"
- Antes: `opción "Vaciar existencias de lote"`.
- Después: `opción "Vaciar"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/lots/index.html.erb:10`
- Confianza: media

## docs/inventarios/inventarios-numeros-de-serie.md — CORREGIDO

### Verificado sin cambios
- Listado por bodega con ubicación actual/futura — `app/views/inventories/serials/index.html.erb:3-6,24-33`, `app/controllers/inventories/serials_controller.rb:48-49`
- "Nuevo múltiple" crea 10 filas — `app/controllers/inventories/serials_controller.rb:162-165`, `app/views/inventories/serials/new_multiple.html.erb:5-29`
- Autocompletado por `term` — `config/routes.rb:521`, `app/controllers/inventories/serials_controller.rb:120-124`
- Exportación XLS con producto y número de serie — `app/views/inventories/serials/serials_export.xls.erb:37-45`
- Borrado bloqueado con movimientos — `app/models/serial.rb:12,153-154`
- Botón "Crear número de serie" (helpers.submit.create + `activerecord.models.serial`) — `app/views/inventories/serials/_form.html.erb:50`, `config/locales/es-DO.yml:178,292`

### Cambio 1 — Exportación se rotula "Exportar a Excel"
- Antes: `Seleccionar "Exportar números de serie"`.
- Después: `Seleccionar "Exportar a Excel"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/serials/index.html.erb:11`, `app/helpers/application_helper.rb:280-281`
- Confianza: media-alta

### Cambio 2 — Edición: el identificador no es editable y el ítem es condicional
- Antes: "Podrá modificar el número de serie (el identificador) y el producto asociado."
- Después: nombre y descripción; el ítem solo sin movimientos.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/serials/_form.html.erb:9,18,26-29`, `app/controllers/inventories/serials_controller.rb:188`
- Confianza: alta

### Cambio 3 — Botón del alta múltiple en singular
- Antes: `Presione "Crear números de serie"`.
- Después: `Presione "Crear número de serie"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/serials/new_multiple.html.erb:33`, `config/locales/es-DO.yml:178,292`
- Confianza: alta

### Cambio 4 — El nombre del producto abre movimientos, no los números de serie
- Antes: un solo clic mostraba todos los números de serie del producto.
- Después: el clic abre movimientos del ítem en la bodega; desde ahí, otro clic sobre el producto.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/serials/_show.json.jbuilder:4`, `app/views/inventories/serials/item_movements_in_agency.html.erb:21`, `app/controllers/inventories/serials_controller.rb:307-309`
- Confianza: alta

### Cambio 5 — Paso de acceso a movimientos del ítem
- Antes: "Navegue a la opción de movimientos del ítem en la agencia."
- Después: "Haga clic sobre el nombre del producto en la lista de números de serie."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/inventories/serials/_show.json.jbuilder:4`
- Confianza: alta

## docs/inventarios/inventarios-paquetes.md — CORREGIDO

### Verificado sin cambios
- Alta estática con código, EAN13, nombre y componentes (`+`, `+2`, `+5`) — `app/views/inventories/bundles/_form.html.erb:14-29,146-178,297`
- Configuración adicional (EAN13, unidad de medida, ecommerce, 5 imágenes) — `app/views/inventories/bundles/_form.html.erb:70-75,117-123,239-267`
- "Editar imágenes" abre `edit_images` — `app/views/inventories/bundles/show.html.erb:213`, `config/routes.rb:512`
- Exportación XLS con componentes y cantidades — `app/views/inventories/bundles/export.xls.erb:26-37,39-57`
- Existencias de paquetes en otra pantalla — `app/views/inventories/stocks/index.html.erb:5-7`, `config/routes.rb:543`
- Borrado restringido por documentos asociados — `app/models/bundle.rb:294-296`

### Cambio 1 — No existe la casilla "Paquete por categoría"
- Antes: "Active la opción de 'Paquete por categoría' (category_bundle)" y elegir categoría.
- Después: se agrega una fila en la sección de detalles por categoría (`+ 1`, `+ 2`, `+ 5`), se elige categoría y cantidad.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/_form.html.erb:180-219`, `app/controllers/inventories/bundles_controller.rb:199-201,264-265`
- Confianza: alta

### Cambio 2 — Los ítems con stock se eligen en la venta, no en el detalle del paquete
- Antes: "Seleccionar el paquete dinámico" y el sistema mostraba los ítems con existencias.
- Después: el paquete se agrega a una factura o venta de punto de venta y ahí se ofrecen los ítems con existencias.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/show.html.erb:152-172`, `app/assets/javascripts/pos/invoices.js.coffee:1060`, `app/assets/javascripts/sales/unpaid_invoices.js.coffee:515`, `app/models/bundle.rb:318-349`
- Confianza: alta

### Cambio 3 — Botón para guardar imágenes
- Antes: `Presione "Actualizar imágenes"`.
- Después: `Presione "Actualizar paquete"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/edit_images.html.erb:110`, `config/locales/es-DO.yml:179,291`
- Confianza: alta

### Cambio 4 — Exportación se rotula "Exportar a Excel"
- Antes: `Seleccionar "Exportar"`.
- Después: `Seleccionar "Exportar a Excel"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/index.html.erb:5`, `app/helpers/application_helper.rb:280-281`
- Confianza: media-alta

### Cambio 5 — La importación usa el formulario de importación de datos
- Antes: `"Importar paquetes"` y botón final `"Importar"`.
- Después: `"Importar"`, revisar el tipo de documento de paquetes con precios, archivo y memo, y `"Crear importación de datos"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/index.html.erb:6`, `app/models/data_import.rb:16`, `app/views/settings/data_imports/_form.html.erb:3-40,87`, `config/locales/es-DO.yml:181,367`
- Confianza: alta

### Cambio 6 — El filtro de etiquetas es un panel "Etiquetas"
- Antes: `Seleccionar "Nube de etiquetas"`.
- Después: `Expandir el panel "Etiquetas"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/bundles/index.html.erb:10`, `app/views/shared/_tag_cloud_lazy_shell.html.erb:2-18`
- Confianza: media

## docs/inventarios/inventarios-punto-de-re-orden.md — SIN_CAMBIOS

### Verificado sin cambios
- "Existencias > Todas las bodegas" y fila en rojo por punto global — `app/views/inventories/stocks/index.html.erb:11`, `app/views/inventories/stocks/_all_warehouse_row.json.jbuilder:18`
- Clic en cantidad → existencia → editar reorden y cantidad económica — `app/views/inventories/stocks/show.html.erb:120-123`, `app/views/inventories/stocks/_form.html.erb:84-101`
- Botón "Actualizar existencia" (`activerecord.models.stock`) — `app/views/inventories/stocks/_form.html.erb:109`, `config/locales/es-DO.yml:179,293`
- Fila en rojo en la vista por bodega — `app/views/inventories/stocks/_show.json.jbuilder:10`
- Reporte bajo punto de re orden con columnas y exportación — `app/controllers/inventories/reports_controller.rb:566-580`, `app/views/inventories/reports/stocks_less_than_reorder_point.html.erb:21-50`
- Punto de re orden del ítem y por bodega, API `reorder_point`/`economic_order_quantity` — `app/views/inventories/stocks/_form.html.erb:52-58,86-99`, `app/controllers/inventories/stocks_controller.rb:65-86,420-431`

## docs/inventarios/inventarios-solicitudes-de-traslado.md — CORREGIDO

### Verificado sin cambios
- Bodega origen: activas, no virtuales, almacén — `app/controllers/inventories/open_transfer_requests_controller.rb:231-232`
- Solicitante: empleados activos "Controlador de Inventario" — `app/controllers/inventories/open_transfer_requests_controller.rb:234`, `app/views/inventories/open_transfer_requests/_form.html.erb:19-21`
- Estados abierta/en proceso/cerrada y edición/anulación — `app/models/inventories/transfer_request.rb:29-55`
- Filtros Nuevas/En proceso/Todas — `app/views/inventories/open_transfer_requests/index.html.erb:7-12`
- Requisición única con cantidades pendientes y paso a "En proceso" — `app/models/inventories/transfer_request.rb:82-114`, `app/controllers/inventories/open_transfer_requests_controller.rb:159-205`
- Paquetes desglosados en la solicitud — `app/controllers/inventories/open_transfer_requests_controller.rb:270-300`, `app/views/inventories/open_transfer_requests/_form.html.erb:111`

### Cambio 1 — No existen los botones "+2" y "+5"
- Antes: botones "+2" y "+5" para agregar filas.
- Después: solo "+" agrega una fila (y "Vista previa"/"Refrescar").
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/open_transfer_requests/_form.html.erb:127-134`, `app/assets/javascripts/inventories/open_transfer_requests.js:70`
- Confianza: alta

### Cambio 2 — La bodega destino se preselecciona con la primera bodega
- Antes: "la primera bodega disponible o la bodega asignada al empleado".
- Después: "la primera bodega disponible".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/inventories/open_transfer_requests_controller.rb:233`
- Confianza: alta

### Cambio 3 — El envío se crea con "Autorizar"
- Antes: "En la sección de envíos, seleccione 'Nuevo envío'."
- Después: "En los detalles de la solicitud, seleccione 'Autorizar'."
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/open_transfer_requests/show.html.erb:173-179`, `app/controllers/inventories/bookings_controller.rb:307-323`
- Confianza: alta

### Cambio 4 — La tabla muestra disponible, no "cantidad restante"
- Antes: "Cantidad restante: Lo que falta por reservar."
- Después: "Cantidad disponible" con indicador verde cuando cubre lo solicitado.
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/open_transfer_requests/show.html.erb:98-134`
- Confianza: alta

### Cambio 5 — Los botones de autorización requieren stock disponible
- Antes: se describían como siempre presentes en una solicitud abierta.
- Después: se aclara que aparecen cuando al menos un producto tiene existencias en la bodega origen.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/inventories/open_transfer_requests/show.html.erb:177-178`, `app/models/inventories/transfer_request.rb:116-124`
- Confianza: alta

### Pendiente
- Rótulo exacto de "Crear requisición de compra": la vista usa `t('CreatePurchaseRequisitionWithMissingStock')` (`show.html.erb:179`); no se pudo confirmar el literal en Redis, se conservó el texto del documento.
- "Vaciar"/"Exportar a Excel"/"Etiquetas": se dedujeron de las claves (`Empty`, `ExportExcel`, `Tags`); los literales viven en Redis y no se pudieron leer.

## Nota de estado
- `../baculo` no fue modificado por este lote; `git -C ../baculo status --short` muestra `M db/structure.sql` previo a la auditoría (no se tocó).
