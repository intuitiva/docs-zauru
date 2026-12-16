# Lote reportes de compras 2

Código revisado (solo lectura): `app/views/purchases/reports/`,
`app/views/layouts/purchases/_reports.html.erb`, `app/views/layouts/_navigation.erb`,
`app/controllers/purchases/reports_controller.rb`, `config/routes.rb`.

## docs/reportes-de-compras/grupo-auditoria-del-sistema.md — SIN_CAMBIOS

### Verificado sin cambios
- Grupo del menú "Auditoría del sistema" — `app/views/layouts/purchases/_reports.html.erb:61-75`.
- "Órdenes recibidas sin costo computado" — `app/controllers/purchases/reports_controller.rb:2425` (recibidas, no anuladas, ítems almacenables sin `computed_cost`).
- "Lista las órdenes recibidas cuyos productos aún no tienen costo computado" — `app/views/purchases/reports/purchase_orders_without_computed_cost.html.erb:3-8,13-23`; ruta `config/routes.rb:992`.

### Pendiente
- El grupo del menú tiene 12 reportes de auditoría y el documento enlaza solo uno; varios no tienen documento en `docs/`. No se añadieron enlaces para no crear documentación nueva.

## docs/reportes-de-compras/grupo-compras.md — CORREGIDO

### Verificado sin cambios
- "Órdenes de Compra con Documentos Electrónicos por Mes … documento tributario electrónico asociado" — `app/views/purchases/reports/monthly_purchase_orders_with_external_storage_entries.html.erb:39-54`, `app/controllers/purchases/reports_controller.rb:2262,2273` (`electronic_tax_document is not null`).
- Menú "Descargas" y "Entradas" — `app/views/layouts/purchases/_reports.html.erb:16,57`; rutas `config/routes.rb:983,987`.

### Cambio 1 — Pagos por comprador no se agrupan, se listan
- Antes: "Agrupa los pagos del período por comprador y método de pago."
- Después: "Lista los pagos del período con el comprador y el método de pago."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchaser_monthly_discharges.html.erb:60-73` (una fila por detalle de pago: comprador, fecha, método, número, proveedor, montos).
- Confianza: alta

### Pendiente
- "Órdenes de Compra por Comprador por Mes": solo existe la ruta `config/routes.rb:970`; no hay acción en el controlador, ni vista, ni enlace en el menú de reportes, y ninguna otra coincidencia de `monthly_purchase_orders_by_purchaser` en `app/` o `config/`. Se conservó la viñeta y se registra para revisión humana (posible defecto de la aplicación; el documento del reporte pertenece a otro lote).

## docs/reportes-de-compras/grupo-costos.md — CORREGIDO

### Verificado sin cambios
- "Costo de Inventario Actual por Agencia … costo promedio de cada producto para una agencia específica" — `app/views/purchases/reports/current_inventory_cost_by_agency.html.erb:7-11`; JSON con costo por producto (`datatables_inventory_cost_by_agency.json.jbuilder`).
- "Método PEPS" — `app/views/purchases/reports/current_inventory_fifo_cost_by_agency.html.erb:28-38` (stock, costo unitario, total por agencia).
- "Movimientos de Costo de Inventario … saldo inicial, entradas y salidas, saldo final" — `app/views/purchases/reports/inventory_cost_movements.html.erb:55-70`.

### Cambio 1 — Columnas reales del costo actual
- Antes: "Muestra el costo unitario de cada producto del inventario."
- Después: "Muestra el costo promedio y el valor total de cada producto del inventario."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/current_inventory_cost.html.erb:21-24` (existencias disponibles, físicas, último costo promedio del kardex, total).
- Confianza: alta

### Cambio 2 — El cierre diario también totaliza por método de pago
- Antes: "…con totales por término de pago."
- Después: "…con totales por término y método de pago."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/daily_close.html.erb:163-167` (totales por término de pago) y `:237-243` (totales por método de pago).
- Confianza: alta

## docs/reportes-de-compras/grupo-cuentas.md — CORREGIDO

### Verificado sin cambios
- "Compras agrupadas por cuenta contable" y menú "Cuentas" — `app/views/layouts/purchases/_reports.html.erb:36-41`; ruta `config/routes.rb:977`.

### Cambio 1 — No es una matriz
- Antes: "Presenta una matriz de órdenes de compra por cuenta contable."
- Después: "Presenta una tabla con cada línea de cuenta contable de las órdenes de compra del periodo."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/accounts_purchases_between_dates.html.erb:98-140` (una fila por cuenta de cada orden: código, cuenta, número de orden, referencia, factura, proveedor, fechas y costos).
- Confianza: alta

## docs/reportes-de-compras/grupo-proveedores.md — CORREGIDO

### Verificado sin cambios
- "Saldos Pendientes Detallado … cada orden de compra y cargo pendiente" — `app/views/purchases/reports/detailed_vendors_unpaid_payments.html.erb:92-129` (tipo OC/Cargo, documento, fecha esperada, importes por segmento y total).
- "Saldos Pendientes a una Fecha" — `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:7-43` (fecha, segmentos, días por segmento, agencia y comprador).
- Menú "Proveedores" y rutas — `app/views/layouts/purchases/_reports.html.erb:43-51`, `config/routes.rb:968-969,1007-1008`.

### Cambio 1 — La antigüedad se configura por segmentos
- Antes: "Separa las cuentas por pagar por antigüedad: corriente, 1 a 30 días, 31 a 60 y más."
- Después: "Separa las cuentas por pagar por antigüedad, en los segmentos y con los días por segmento que usted elija."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/vendors_unpaid_payments.html.erb:7-19` (segmentos 3..9 y días por segmento 1..30); `app/controllers/purchases/reports_controller.rb:427-428` (valores por omisión 15 días y 7 segmentos).
- Confianza: alta

### Cambio 2 — El estado de cuenta abarca N meses
- Antes: "…de un proveedor entre dos meses, con sus pagos."
- Después: "…de un proveedor en el periodo de meses que seleccione, con sus pagos."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/record_of_suppliers_between_months.html.erb:7-21` (mes, año y meses 1..12); `app/controllers/purchases/reports_controller.rb:1772-1773`.
- Confianza: alta

## docs/reportes-de-compras/grupo-items.md — CORREGIDO

### Verificado sin cambios
- "Productos Comprados a Proveedores entre Fechas" — `app/views/purchases/reports/purchased_items_from_vendors_between_dates.html.erb:125-133` (proveedor, categoría, ítem, cantidad, costo promedio y total).
- "Productos Comprados entre Fechas" — `app/views/purchases/reports/purchased_items_between_dates.html.erb:141-148`.
- "Categorías de Productos Comprados entre Fechas" — `app/views/purchases/reports/purchased_item_categories_between_dates.html.erb:135-139`.
- "Órdenes de Compra entre Fechas" y "Recibidas por Mes" — `app/views/purchases/reports/purchase_orders_between_dates.erb:105-129` (una fila por orden), `…/monthly_received_purchase_orders.html.erb:33-47`, `app/controllers/purchases/reports_controller.rb:2397`.

### Cambio 1 — El detalle por agencia es por producto
- Antes: "Desglosa las compras por agencia y categoría entre dos fechas."
- Después: "Desglosa las compras por agencia y producto, con la opción de filtrar por categoría, entre dos fechas."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchased_item_categories_by_agency_between_dates.html.erb:111-119` (columnas agencia, ítem, paquete, fecha de recepción); `app/controllers/purchases/reports_controller.rb:2786` (agrupa por agencia, nombre de ítem, paquete y fecha).
- Confianza: alta

### Cambio 2 — Una fila por línea de orden
- Antes: "Lista las órdenes de compra que incluyen un producto específico entre dos fechas."
- Después: "Lista las líneas de las órdenes de compra que incluyen un producto específico entre dos fechas."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/item_purchases_between_dates.html.erb:146-166` (itera detalles `purchase_order_details`, una fila por línea).
- Confianza: alta

### Cambio 3 — Ítems de Compras entre Fechas no es matriz
- Antes: "Presenta una matriz de órdenes de compra por producto, con cantidades y costos."
- Después: "Lista cada producto de las órdenes de compra recibidas en el período, con cantidades y costos."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/items_purchases_between_dates.html.erb:52-74` (columnas código, ítem, orden, referencia, factura, proveedor, fechas, cantidades y costos); `app/controllers/purchases/reports_controller.rb:1839` (solo `received: true`).
- Confianza: alta

### Cambio 4 — El filtro de no recibidas no exige autorización
- Antes: "Lista las órdenes autorizadas que aún no se han recibido."
- Después: "Lista las órdenes de compra que aún no se han recibido."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2379` (`voided => false, received => false`, sin condición de `authorized`); `app/views/purchases/reports/datatables_unreceived_purchase_orders.json.jbuilder:1-6`.
- Confianza: alta

### Cambio 5 — El kardex también cubre paquetes
- Antes: "Muestra todas las entradas y salidas de un producto entre dos meses, con costos."
- Después: "Muestra todas las entradas y salidas de un producto o paquete entre dos meses, con costos."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/product_kardex_between_dates.html.erb:23-30,53-54` (selector de ítem con grupos y paquetes; encabezado Ítem o Paquete).
- Confianza: alta

### Cambio 6 — El reporte de categoría solo incluye órdenes recibidas
- Antes: "Lista las órdenes de compra que incluyen productos de una categoría entre dos fechas."
- Después: "Lista las órdenes de compra recibidas que incluyen productos de una categoría entre dos fechas."
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/purchases/reports_controller.rb:1718-1719` (`received => true`, `voided => false`, fecha de entrega en el rango).
- Confianza: alta

## docs/reportes-de-compras/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Grupos y descripciones corresponden a los documentos del módulo y a los encabezados del menú — `app/views/layouts/purchases/_reports.html.erb:1,19,36,43,61`.
- Enlaces relativos correctos (los seis archivos `grupo-*.md` existen en `docs/reportes-de-compras/`).

### Pendiente
- El índice no menciona los grupos "Entradas" y "Descargas" del menú (quedan cubiertos parcialmente por `grupo-compras`). No se añadieron enlaces para no crear documentación nueva.

## docs/reportes-de-compras/item-de-compra-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:28`, `config/routes.rb:973`.
- "cantidades, costos unitarios originales y costos finales calculados" — `app/views/purchases/reports/item_purchases_between_dates.html.erb:138-142`.
- Figcaption `purchases/reports/item_purchases_between_dates` — ruta vigente `config/routes.rb:973`.

### Cambio 1 — Filtros reales del reporte
- Antes: "4. Seleccionar el item y el rango de fechas."
- Después: "4. Seleccionar el producto, la fecha de inicio y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/item_purchases_between_dates.html.erb:5-28` (fecha de inicio, días 1..31 e ítem).
- Confianza: alta

## docs/reportes-de-compras/items-de-compras-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:30`, `config/routes.rb:976`.
- Figcaption `purchases/reports/items_purchases_between_dates` — ruta vigente `config/routes.rb:976`.

### Cambio 1 — No es una matriz
- Antes: "…una matriz en la que cada fila es una orden de compra y cada columna un producto…"
- Después: "…una tabla en la que cada fila es un producto de una orden de compra recibida…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/items_purchases_between_dates.html.erb:52-74`; `app/controllers/purchases/reports_controller.rb:1861-1865` (agrupa por orden e ítem, suma cantidad entregada).
- Confianza: alta

### Cambio 2 — Filtros reales del reporte
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar la fecha de inicio y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/items_purchases_between_dates.html.erb:5-20`.
- Confianza: alta

## docs/reportes-de-compras/kardex-de-producto-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:22`, `config/routes.rb:1002`.
- "entradas y salidas … costos unitarios, costos promedio y saldos acumulados" — `app/views/purchases/reports/product_kardex_between_dates.html.erb:65-73` (día, documento, saldo inicial, entradas, salidas, saldo final, costo de compra, costo promedio unitario, costo total).
- "entre dos meses" — `app/controllers/purchases/reports_controller.rb:2955-2956,2978-2979` (rango por mes/año).

### Cambio 1 — Los filtros son meses, no fechas
- Antes: "4. Seleccionar el producto y el rango de fechas."
- Después: "4. Seleccionar el producto o paquete, el mes inicial y el mes final."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/product_kardex_between_dates.html.erb:7-29` (mes y año desde/hasta, ítem o paquete).
- Confianza: alta

## Pendientes del lote

- Enlaces de exportación con `controller: "reports"` (sin prefijo `purchases/`) en las vistas tocadas, p. ej. `item_purchases_between_dates.html.erb:119`, `items_purchases_between_dates.html.erb:49`, `accounts_purchases_between_dates.html.erb:95`. No hay controlador de nivel raíz `reports` en `config/routes.rb`, así que el destino real queda sin confirmar; los documentos solo afirman que existe exportación, no se modificaron por esto.
- `git -C ../baculo status --short` muestra `M db/structure.sql` antes e independientemente de este lote; no se escribió ningún archivo de `../baculo`.
