# Lote reportes-de-compras-3

Menú común verificado: `app/views/layouts/_navigation.erb:127` y `app/views/purchases/index.html.erb:13` (Compras > Reportes). No se modificó `../baculo`; `git -C ../baculo status --short` reporta ` M db/structure.sql` con fecha 11-dic 19:13, anterior a este lote y no tocado aquí.

## docs/reportes-de-compras/movimientos-de-costo-de-inventario.md — CORREGIDO

### Verificado sin cambios
- Menú "Compras > Reportes > Movimientos de Costo de Inventario" — `app/views/layouts/purchases/_reports.html.erb:8` (clave `InventoryCostMovements`), ruta `config/routes.rb:994`.
- Columnas y cálculos por producto (saldo inicial, entradas, salidas, saldo final, costos y variación) — `app/views/purchases/reports/inventory_cost_movements.html.erb:58-69`, `:75-90`.
- Exportación a Excel — `app/views/purchases/reports/inventory_cost_movements.html.erb:52`.

### Cambio 1 — El reporte no es por agencia
- Antes: "el saldo con el que empezó la agencia".
- Después: "el saldo inicial de cada producto".
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/inventory_cost_movements.html.erb:58-64` (filas por artículo, sin columna de agencia), `:75`.
- Confianza: alta

### Cambio 2 — El cuarto filtro no es la agencia, es el tipo de existencias
- Antes: "Seleccionar el rango de fechas y la agencia."
- Después: "Seleccionar el rango de fechas y el tipo de existencias (disponibles o físicas)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/inventory_cost_movements.html.erb:5-28` (fecha inicial, fecha final, `StockType` con `AvailableStock`/`PhysicalStock`; no hay selector de agencia), `app/controllers/purchases/reports_controller.rb:2507`.
- Confianza: alta

### Cambio 3 — El historial es de productos, no de una agencia
- Antes: "revisar el historial de movimientos de una agencia".
- Después: "revisar el historial de movimientos de sus productos".
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/inventory_cost_movements.html.erb:75-90`.
- Confianza: alta

### Pendiente
- Saldos: entradas/salidas se agregan para todos los almacenes (`@warehouses_id`, `app/controllers/purchases/reports_controller.rb:2512,2516-2518`), pero el saldo de artículos sin movimientos usa solo el primer almacén (`@warehouse`, `:2513,2544`). No se documenta el alcance para no fijar un comportamiento que el código no define de forma consistente.

## docs/reportes-de-compras/ordenes-de-compra-con-documentos-electronicos-por-mes.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:16` (clave `MonthlyPurchaseOrdersWithExternalStorageEntries`), `config/routes.rb:987`.
- Filtro de mes y año — `app/views/purchases/reports/monthly_purchase_orders_with_external_storage_entries.html.erb:5-13`.
- Filtro de datos: órdenes recibidas, no anuladas, con `electronic_tax_document` y emisión dentro del mes — `app/controllers/purchases/reports_controller.rb:2262,2273`.
- Exportación a Excel — `app/views/purchases/reports/monthly_purchase_orders_with_external_storage_entries.html.erb:30`.

### Cambio 1 — El reporte se filtra por fecha de emisión, no por recepción
- Antes: "todas las órdenes recibidas en el mes".
- Después: "todas las órdenes del mes".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2262,2273` (`issue_date` entre inicio y fin de mes).
- Confianza: alta

### Cambio 2 — La lista solo incluye órdenes que ya tienen documento
- Antes: "podrá detectar de inmediato las órdenes que aún no tienen documento electrónico y darles seguimiento…".
- Después: "podrá confirmar, mes a mes, qué órdenes ya cuentan con su documento electrónico."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2273` (`electronic_tax_document is not null`).
- Confianza: alta

### Pendiente
- El rótulo exacto del menú se genera en Redis con la clave `MonthlyPurchaseOrdersWithExternalStorageEntries`; no verificable desde el repositorio. El documento asume que coincide con su título.

## docs/reportes-de-compras/ordenes-de-compra-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:27` (clave `PurchaseOrdersBetweenDates`), `config/routes.rb:998`; URL del figcaption válida.
- Filtros por agencia y categoría de producto — `app/views/purchases/reports/purchase_orders_between_dates.erb:21-36`.
- Columnas: ID, agencia, ítem, recibido el, cantidad, unidad de medida — `:106-114`.
- La tabla es una fila por orden — `app/controllers/purchases/reports_controller.rb:2877-2878`.

### Cambio 1 — Solo muestra órdenes recibidas
- Antes: "todas las órdenes de compra emitidas en un periodo".
- Después: "todas las órdenes de compra recibidas en un periodo".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2878` (`received: true`).
- Confianza: alta

### Cambio 2 — La tabla no muestra el estado de la orden
- Antes: "…y cada ítem incluye su información de recepción y agencia para que sepa en qué estado quedó la compra."
- Después: "…y cada ítem incluye su información de recepción y agencia."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchase_orders_between_dates.erb:106-114` (no hay columna de estado).
- Confianza: alta

### Cambio 3 — El filtro es fecha inicial + días + fecha a utilizar
- Antes: "Seleccionar el rango de fechas."
- Después: "Seleccionar la fecha inicial, la cantidad de días y la fecha a utilizar."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchase_orders_between_dates.erb:5-20` (fecha y `Days`), `:37-70` (selector de fecha a utilizar).
- Confianza: alta

### Cambio 4 — No hay órdenes pendientes en este reporte
- Antes: "verificar qué órdenes ya fueron recibidas y cuáles siguen pendientes."
- Después: "verificar qué órdenes del periodo fueron recibidas."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2878`.
- Confianza: alta

### Pendiente
- La cabecera dice "Recibido el" (`ReceivedAt`) pero la celda imprime la fecha de entrega: `app/views/purchases/reports/purchase_orders_between_dates.erb:111` frente a `:123`. Es una inconsistencia de la vista; el documento no la detalla.

## docs/reportes-de-compras/ordenes-de-compra-por-comprador-por-mes.md — REVISION_HUMANA

### Verificado
- Existe la ruta `config/routes.rb:970` (`monthly_purchase_orders_by_purchaser`).
- No existe la acción en `app/controllers/purchases/reports_controller.rb` (búsqueda `def monthly_purchase_orders_by_purchaser` sin resultados).
- No existe vista `app/views/purchases/reports/monthly_purchase_orders_by_purchaser*` (`ls` del directorio).
- No está en el menú de reportes: `app/views/layouts/purchases/_reports.html.erb:19-33`.
- `git log -S` solo registra la ruta (commit c1951032f); no hay vista ni controlador en el historial.

### Pendiente
- El documento describe un reporte que hoy no se puede ejecutar (ruta sin acción ni vista) y no aparece en el menú. No se borra porque sigue enlazado desde `docs/reportes-de-compras/grupo-compras.md` y porque no se puede descartar una restauración. Requiere decisión humana: restaurar el reporte o retirar documento y enlaces.

## docs/reportes-de-compras/ordenes-de-compra-recibidas-por-mes.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:32` (clave `MonthlyReceivedPurchaseOrders`), `config/routes.rb:990`.
- Filtro de mes y año — `app/views/purchases/reports/monthly_received_purchase_orders.html.erb:5-16`.
- Filtro por `received_at` dentro del mes — `app/controllers/purchases/reports_controller.rb:2397`.
- Columnas: ID, número, referencia, emisión, origen, proveedor, término de pago, ítems, recibido el, envíos — `app/views/purchases/reports/monthly_received_purchase_orders.html.erb:37-46`.

### Cambio 1 — La tabla no muestra moneda ni agencia
- Antes: "con su proveedor, término de pago, moneda, agencia y envíos asociados."
- Después: "con su proveedor, término de pago, cantidad de ítems y envíos asociados."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/monthly_received_purchase_orders.html.erb:37-46` (no hay columnas de moneda ni de agencia; sí `Items` y `Shipments`).
- Confianza: alta

### Cambio 2 — El reporte solo lista lo recibido
- Antes: "podrá confirmar qué recibió y qué falta".
- Después: "podrá confirmar qué se recibió en el mes".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2397` (`received: true`).
- Confianza: alta

## docs/reportes-de-compras/ordenes-de-compra-sin-costo-computado.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:72`, `config/routes.rb:992`.
- Lista órdenes recibidas, no anuladas, con al menos un detalle inventariable sin costo computado — `app/controllers/purchases/reports_controller.rb:2425`.
- Columnas: orden, emisión, entrega, ítems, proveedor, cambio, total — `app/views/purchases/reports/purchase_orders_without_computed_cost.html.erb:16-22`.
- No hay formulario de filtros en la vista — `:1-8`.
- No hay cambios: la afirmación "órdenes recibidas cuyos productos todavía no tienen un costo computado" coincide con `:2425`.

## docs/reportes-de-compras/ordenes-de-compra-sin-recibir.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:31` (clave `UnreceivedPurchaseOrders`), `config/routes.rb:988`.
- Endpoint del datatable y ruta POST — `app/views/purchases/reports/unreceived_purchase_orders.html.erb:3`, `config/routes.rb:989`.
- Claves JSON del ejemplo (`z`, `i`, `ref`, `dte`, `o`, `ven`, `ct`, `itms`, `r`) — `app/views/purchases/reports/_show_unreceived_purchase_orders.json.jbuilder:2-10`, envoltura `draw/recordsTotal/recordsFiltered/data` en `datatables_unreceived_purchase_orders.json.jbuilder:1-5`.
- URL del figcaption válida.

### Cambio 1 — La lista no se limita a órdenes autorizadas
- Antes: "todas las órdenes autorizadas que aún no han sido recibidas".
- Después: "todas las órdenes que aún no han sido recibidas".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2379` (solo `voided: false, received: false`), `app/views/purchases/reports/_show_unreceived_purchase_orders.json.jbuilder:10` (muestra acción "Autorizar" cuando la orden no está autorizada).
- Confianza: alta

### Cambio 2 — El cierre tampoco debe presuponer autorización
- Antes: "asegurarse de que todo lo autorizado termine recibido y registrado."
- Después: "asegurarse de que todo lo pendiente termine recibido y registrado."
- Clasificación: CONDICIONAL
- Evidencia: misma consulta `app/controllers/purchases/reports_controller.rb:2379`; incluye no autorizadas.
- Confianza: alta

## docs/reportes-de-compras/pagos-por-comprador-por-mes.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:57` (clave `PurchaserMonthlyDischarges`), `config/routes.rb:983`.
- Filtros de fecha inicial, fecha final y comprador — `app/views/purchases/reports/purchaser_monthly_discharges.html.erb:5-28`.
- Columnas: comprador, fecha, método de pago, número de pago, proveedor, RTN, compra, estado, monto de compra, monto pagado — `:60-73`.
- Exportación a Excel — `:53`, `app/controllers/purchases/reports_controller.rb:2249`.

### Cambio 1 — Es un listado de pagos, no una agrupación
- Antes: "Este reporte agrupa los pagos realizados por comprador y por método de pago".
- Después: "Este reporte lista los pagos realizados en el periodo con el comprador y el método de pago".
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchaser_monthly_discharges.html.erb:77-100` (una fila por detalle de pago), `app/controllers/purchases/reports_controller.rb:2241`.
- Confianza: alta

### Cambio 2 — Falta el filtro de comprador
- Antes: "Seleccionar el periodo a consultar."
- Después: "Seleccionar el periodo a consultar y, si lo desea, el comprador."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/purchaser_monthly_discharges.html.erb:21-28`.
- Confianza: alta

### Cambio 3 — Cierre acorde al listado
- Antes: "Con esta agrupación podrá revisar…".
- Después: "Con este detalle podrá revisar…".
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchaser_monthly_discharges.html.erb:60-73`.
- Confianza: alta

## docs/reportes-de-compras/productos-comprados-a-proveedores-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:24` (clave `PurchasedItemsFromVendorsBetweenDates`), `config/routes.rb:972`.
- Filas por proveedor y producto — `app/views/purchases/reports/purchased_items_from_vendors_between_dates.html.erb:122-132`.
- Columnas: proveedor, categoría, ítem, recibido, costo unitario promedio, costo total, total sin IVA — `:125-131`.
- Exportación a Excel — `:119`.

### Cambio 1 — Faltaba el costo unitario promedio
- Antes: "con la cantidad comprada y el costo con y sin IVA."
- Después: "con la cantidad comprada, el costo unitario promedio y el costo total con y sin IVA."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/purchased_items_from_vendors_between_dates.html.erb:125-131`.
- Confianza: alta

### Cambio 2 — El filtro es fecha inicial + días
- Antes: "Seleccionar el rango de fechas."
- Después: "Seleccionar la fecha inicial y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchased_items_from_vendors_between_dates.html.erb:7-19`.
- Confianza: alta

## docs/reportes-de-compras/productos-comprados-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:23` (clave `PurchasedItemsBetweenDates`), `config/routes.rb:971`.
- Filtro por agencia — `app/views/purchases/reports/purchased_items_between_dates.html.erb:21-32`, `app/controllers/purchases/reports_controller.rb:1284-1294`.
- Columnas: categoría, ítem, cuenta de inventario, recibido, volumen, costo unitario promedio, costo total, total sin IVA — `app/views/purchases/reports/purchased_items_between_dates.html.erb:141-148`.
- Parámetros de la API (`date`, `days`, `used_date`, `include_*`, `agencies[]`) — `app/controllers/purchases/reports_controller.rb:1233-1258,1284`; claves JSON del ejemplo — `:1427-1435`.
- Exportación a Excel — `app/views/purchases/reports/purchased_items_between_dates.html.erb:135`.

### Cambio 1 — El filtro es fecha inicial + días
- Antes: "Seleccionar el rango de fechas."
- Después: "Seleccionar la fecha inicial y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchased_items_between_dates.html.erb:7-19`.
- Confianza: alta
