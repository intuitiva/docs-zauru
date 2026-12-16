# Lote: reportes de inventarios (10 documentos)

Código revisado en solo lectura (`../baculo`). Todas las citas corresponden a archivos abiertos.

## docs/reportes-de-inventarios/grupo-existencias.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 3 reportes listados existen en el menú lateral «Existencias» — `app/views/layouts/inventories/_reports.html.erb:33-41`
- Consumo del proveedor: filtros meses/proveedor y cálculos de consumo promedio y meses restantes — `app/controllers/inventories/reports_controller.rb:486-533`
- Existencias de ítems de un proveedor: saldo actual por proveedor en bodegas no virtuales — `app/controllers/inventories/reports_controller.rb:535-555`
- Punto de re orden: existe y se detalla en su propio documento — `app/controllers/inventories/reports_controller.rb:567-587`

### Pendiente
- El menú del grupo incluye «Consumo entre fechas por bodega» (`InventoryConsumptionBetweenDatesInAgency`) sin documento ni viñeta en el grupo — `app/views/layouts/inventories/_reports.html.erb:39`. No se agrega porque el plan prohíbe crear documentación nueva.

## docs/reportes-de-inventarios/grupo-movimientos.md — CORREGIDO

### Verificado sin cambios
- Los 3 documentos enlazados existen; «Productos movidos entre bodegas» y «Últimos movimientos por bodega» coinciden con sus acciones — `config/routes.rb:624-627`
- Descripción del grupo («Traslados… últimos movimientos… costos») corresponde al grupo «Items» del menú — `app/views/layouts/inventories/_reports.html.erb:23-31`

### Cambio 1 — El reporte de costos no muestra costo promedio ni precio sugerido
- Antes: «Muestra el costo promedio, el costo total y el precio sugerido de los envíos por bodega y fecha.»
- Después: «Lista los envíos con su costo y su precio, filtrados por bodega de origen, destino y rango de fechas.»
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/reports/shipments_cost_by_agency_and_date.html.erb:95-103` (columnas referencia, número de reserva, fechas, costo, precio, RIT, beneficiario), `app/controllers/inventories/reports_controller.rb:1354-1381` (costo = suma de costo promedio × cantidad; precio = precio público)
- Confianza: alta

### Pendiente
- «Envíos por Ítem y Bodega» (`shipments_by_item_and_agency`) está en el menú pero no tiene documento ni viñeta — `app/views/layouts/inventories/_reports.html.erb:28`. Requiere decisión humana (no se crea documentación nueva).

## docs/reportes-de-inventarios/grupo-produccion.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 4 reportes listados coinciden con el menú «Producción», en el mismo orden — `app/views/layouts/inventories/_reports.html.erb:1-9`
- Detalle desde/hacia Producción: usan la bodega virtual de Producción y columnas de producto/cantidad/destino u origen — `app/controllers/inventories/reports_controller.rb:589-641`, `app/views/inventories/reports/monthly_shipment_details_from_production.html.erb:46-56`

## docs/reportes-de-inventarios/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 5 grupos enlazados existen: `grupo-produccion`, `grupo-balances-de-bodega`, `grupo-existencias`, `grupo-movimientos`, `grupo-auditoria-del-sistema` (listado del directorio del módulo)
- La categoría enlaza al índice — `docs/reportes-de-inventarios/_category_.json:4-7`

### Pendiente
- Ver pendientes de grupos: reportes del menú sin documento (consumo entre fechas, envíos por ítem y bodega).

## docs/reportes-de-inventarios/movimientos-con-serial-o-lote-diferente.md — REVISION_HUMANA

### Evidencia (no se editó)
- No existe ruta para el reporte, ni acción en el controlador, ni entrada de menú: solo hay una vista huérfana — `app/views/inventories/reports/list_unmatched_movements_with_different_serial_or_lot_number.html.erb:1`
- Rutas del módulo de reportes: todas las acciones, sin `list_unmatched_movements_with_different_serial_or_lot_number` — `config/routes.rb:594-630`
- El menú «Auditoría del sistema» no lo incluye — `app/views/layouts/inventories/_reports.html.erb:43-53`
- Búsqueda en todo el repositorio de `list_unmatched_movements` sin coincidencias en controladores, rutas, JS o tareas

### Pendiente
- El documento describe un reporte inalcanzable desde la interfaz. No se elimina por la regla de conservar ante duda y porque `grupo-auditoria-del-sistema.md` lo enlaza (documento de otro lote). Requiere decisión humana: retirar doc + enlace, o restaurar la funcionalidad.

## docs/reportes-de-inventarios/producciones-mensuales-por-empleado.md — CORREGIDO

### Verificado sin cambios
- Filtros Month, Year y Booker; el cálculo usa envíos entregados, no anulados, hacia la bodega de Producción del empleado — `app/views/inventories/reports/monthly_productions_by_booker.html.erb:3-35`, `app/controllers/inventories/reports_controller.rb:228-239`
- Listado de empleados limitado a activos con control de inventario — `app/controllers/inventories/reports_controller.rb:232`

### Cambio 1 — Las columnas no son producto/cantidad producida
- Antes: «Columnas: producto, cantidad producida, fecha de entrega, referencia del envio.»
- Después: «Columnas: numero de envio, beneficiario, referencia, fecha de entrega, bodega de origen, cantidad de items y nota.»
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/reports/monthly_productions_by_booker.html.erb:52-64` y `68-78` (zid, beneficiario, número de reserva, referencia, fecha de entrega, bodega origen, ítems, memo); `app/models/shipment.rb:405-406` (`items` devuelve la cantidad de líneas, no una cantidad producida)
- Confianza: alta

### Cambio 2 — El filtro de empleado está restringido
- Antes: «Empleado: seleccione el empleado (booker) que realizo las producciones.»
- Después: se agrega «Solo aparecen los empleados activos con control de inventario.»
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/inventories/reports_controller.rb:232`
- Confianza: alta

### Pendiente
- Los encabezados de la tabla están desalineados con los datos (la columna rotulada como número de reserva muestra el beneficiario y la de beneficiario muestra el número de reserva) — `app/views/inventories/reports/monthly_productions_by_booker.html.erb:55-56` vs `71-72`. Es un defecto de la aplicación, no del documento.

## docs/reportes-de-inventarios/producciones-mensuales.md — SIN_CAMBIOS

### Verificado sin cambios
- Filtros mes y año; botón de cambio — `app/views/inventories/reports/monthly_productions.html.erb:3-27`
- Columnas empleado y cantidad de envíos: agrupa por booker los envíos entregados a la bodega de Producción — `app/views/inventories/reports/monthly_productions.html.erb:39-45`, `app/controllers/inventories/reports_controller.rb:241-261`
- URL del figcaption corresponde a la ruta existente — `config/routes.rb:612`, `app/views/inventories/reports/monthly_productions.html.erb:1`

## docs/reportes-de-inventarios/productos-bajo-punto-de-re-orden.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta existen — `config/routes.rb:621`, `app/views/layouts/inventories/_reports.html.erb:38`
- Filtro de bodega con opción Todas — `app/views/inventories/reports/stocks_less_than_reorder_point.html.erb:10`
- Exportación XLS real — `app/views/inventories/reports/stocks_less_than_reorder_point.html.erb:36`, `app/controllers/inventories/reports_controller.rb:583-586`

### Cambio 1 — Columnas reales distintas a las documentadas
- Antes: «Columnas: producto, categoria, disponible, punto de re orden, ultima compra (fecha, proveedor, cantidad, precio).»
- Después: «Columnas: codigo, producto, categoria, proveedor predeterminado, punto de re orden, existencia disponible, costo unitario de la ultima orden de compra recibida y fecha de la ultima orden de compra recibida.»
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/reports/stocks_less_than_reorder_point.html.erb:41-50` (código, producto, categoría, proveedor predeterminado, punto de re orden, existencia, último costo, fecha de última compra); `app/controllers/inventories/reports_controller.rb:1177-1195` (la última compra sale de órdenes recibidas; no hay cantidad)
- Confianza: alta

### Cambio 2 — El cálculo cambia según la bodega elegida
- Antes: «Bodega: bodega especifica o todas.»
- Después: se aclara que con una bodega se usa el punto de re orden de esa bodega y con todas se compara la suma de existencias contra el punto de re orden del producto.
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/inventories/reports_controller.rb:573-581`, `app/views/inventories/reports/stocks_less_than_reorder_point.html.erb:26-29`
- Confianza: alta

## docs/reportes-de-inventarios/productos-movidos-entre-bodegas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta existen; bodegas origen/destino desde bodegas no virtuales — `config/routes.rb:624`, `app/controllers/inventories/reports_controller.rb:643-652`
- El reporte calcula cantidades diarias por producto entre las dos bodegas — `app/controllers/inventories/reports_controller.rb:675-706`

### Cambio 1 — Faltaban dos filtros obligatorios
- Antes: «Seleccionar las bodegas y el tipo de fecha.»
- Después: «Seleccionar la bodega origen, la bodega destino, la fecha de inicio, la cantidad de dias y el tipo de fecha.»
- Clasificación: INCOMPLETO
- Evidencia: `app/views/inventories/reports/items_moved_between_warehouses.html.erb:5-53`, `app/controllers/inventories/reports_controller.rb:655-659`
- Confianza: alta

### Cambio 2 — Filtros: destino «o todas», fecha de inicio y días
- Antes: solo origen, destino y «Tipo de fecha: fecha de entrega (delivered_at) o fecha planificada de entrega (planned_delivery)».
- Después: se agregan «Fecha de inicio» y «Dias» (1 a 31), destino «o todas» y el tipo de fecha se describe como automática/manual.
- Clasificación: INCOMPLETO / DESACTUALIZADO
- Evidencia: `app/views/inventories/reports/items_moved_between_warehouses.html.erb:18` (opción Todas), `23-35`, `44-49` (rótulos Automática/Manual); `app/controllers/inventories/reports_controller.rb:648-659`
- Confianza: alta

### Cambio 3 — Columnas y exportación
- Antes: «Columnas: dia, producto, cantidad movida.»
- Después: «Columnas: categoria, producto, una columna por cada dia del periodo con la cantidad movida, total de cantidad y costo total.» + «Exportacion: disponible en formato XLS.»
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/views/inventories/reports/items_moved_between_warehouses.html.erb:96-104` (producto, una columna por día, total de cantidad, costo total), `82-90` (botón de exportación), `app/controllers/inventories/reports_controller.rb:708-711`
- Confianza: alta

## docs/reportes-de-inventarios/ultimos-movimientos-por-bodega.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta existen; generación en segundo plano con progreso, caché y refresco — `config/routes.rb:627-629`, `app/controllers/inventories/reports_controller.rb:714-759`, `app/views/inventories/reports/last_movements_per_agency.html.erb:46-81`
- API de estado: `status` con pending/processing/completed/failed/expired, `redirect_url` solo al estar listo y `not_found` si el `zid` no existe — `app/controllers/inventories/reports_controller.rb:761-783`, `1159-1175`, `app/models/inventories_report.rb:14-19`
- Exportación XLS real — `app/views/inventories/reports/last_movements_per_agency.html.erb:79-81`, `app/controllers/inventories/reports_controller.rb:753-758`

### Cambio 1 — No es un rango de fechas, es una fecha límite
- Antes: «Seleccionar la bodega y el rango de fechas.» / «Rango de fechas: filtre por fecha de creacion.»
- Después: «Seleccionar la bodega y la fecha limite.» / «Fecha limite: solo se incluyen los productos que no tienen movimientos desde esa fecha.»
- Clasificación: INCORRECTO
- Evidencia: `app/views/inventories/reports/last_movements_per_agency.html.erb:13-19` (un solo campo BeforeDate), `app/controllers/inventories/reports_controller.rb:718`, `app/jobs/inventories_report_job.rb:65-72`
- Confianza: alta

### Cambio 2 — Faltaban las columnas
- Antes: no se listaban columnas.
- Después: se agregan las 9 columnas reales (código, producto, categoría, costo promedio, existencia disponible, fecha del último movimiento, referencia del último envío, días desde el último movimiento y fecha del primer movimiento).
- Clasificación: INCOMPLETO
- Evidencia: `app/views/inventories/reports/last_movements_per_agency.html.erb:87-95`, `100-114`
- Confianza: alta

### Cambio 3 — Vigencia del caché
- Antes: «Una vez generado, el reporte queda disponible en cache.»
- Después: «…en cache durante un dia.»
- Clasificación: INCOMPLETO
- Evidencia: `app/models/inventories_report.rb:9`, `95-96` (expira a 1 día), `50-51` (solo se reutiliza si no expiró)
- Confianza: alta

## Pendientes transversales del lote

- Todos los formularios de reportes de inventarios usan `submit_tag t("Change")` (`app/views/inventories/reports/*.erb`), mientras los documentos dicen «Generar reporte». El literal español vive en Redis y no es verificable aquí; no se editó para no romper la convención del resto del manual. Revisión humana recomendada.
- Botón de refresco rotulado con la clave `ForceRefresh` (`app/views/inventories/reports/last_movements_per_agency.html.erb:76`); el documento solo dice «refrescar». Sin cambio.
- `../baculo/db/structure.sql` ya figuraba modificado al iniciar el lote; este lote no escribió nada en `../baculo`.
