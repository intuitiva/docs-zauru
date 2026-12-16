# Lote: reportes de ventas (8 documentos)

Fecha: 2026-12-12. Código revisado en solo lectura (`../baculo`).
Nota: `../baculo` ya tenía `db/structure.sql` modificado (mtime 2026-12-11 19:13, `git diff --stat` 789+/13-). No lo generé yo; todas mis consultas fueron de lectura.

## docs/reportes-de-ventas/items-vendidos-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Ítems Vendidos entre Fechas" — `app/views/layouts/sales/_reports.html.erb:25` (`SelledItemsBetweenDates`)
- Ruta `sales/reports/selled_items_between_dates` — `config/routes.rb:840`
- Filtros de fecha inicial y final — `app/views/sales/reports/selled_items_between_dates.html.erb:6-13`

### Cambio 1 — Costos y márgenes no son por ítem en pantalla
- Antes: "Incluye cantidades, precios, costos y márgenes por ítem…"
- Después: "Incluye cantidades, precios y ventas por ítem, y muestra el total vendido, el costo total y el margen bruto del período…"
- Clasificación: INCORRECTO (parcial)
- Evidencia: `app/views/sales/reports/selled_items_between_dates.html.erb:81-97` (totales de ventas, costos y margen del período), `:110-123` (columnas por ítem: código, ítem, cantidades, precios y total de venta)
- Confianza: alta

### Pendiente
- El XLS agrega costo unitario y margen solo cuando se activa "Mostrar categorías de cliente" y encabezados y filas tienen distinto número de celdas (`app/views/sales/reports/selled_items_between_dates.xls.erb:92-126`). Posible defecto de la aplicación, no del documento; revisión humana.

## docs/reportes-de-ventas/metodos-de-pago-por-cobrador-en-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Métodos de Pago por Cobrador en Fecha" — `app/views/layouts/sales/_reports.html.erb:79` (`PaymentMethodByChargerInDate`)
- Ruta `sales/reports/payment_methods_by_charger_in_date` — `config/routes.rb:837`
- Filtro de rango de fechas (inicial y final) — `app/views/sales/reports/payment_methods_by_charger_in_date.html.erb:6-13`
- Desglose por cobrador y método de pago con totales — `app/views/sales/reports/payment_methods_by_charger_in_date.html.erb:60-94`
- Cálculo por cobrador/vendedor/método en el rango — `app/controllers/sales/reports_controller.rb:5198-5199`
- La URL del figcaption coincide con la ruta — `config/routes.rb:837`

## docs/reportes-de-ventas/mis-clientes.md — REVISION_HUMANA

### Verificado
- La acción existe pero está vacía: `app/controllers/sales/reports_controller.rb:388-389`.
- No hay ruta `my_clients`: `config/routes.rb:764-862` (solo `my_invoices` en `:820`).
- No hay vista `app/views/sales/reports/my_clients.html.erb` (listado del directorio).
- No hay entrada de menú "Mis Clientes" en `app/views/layouts/sales/_reports.html.erb:1-145`.
- Historial de solo lectura: la ruta se eliminó en el commit `d16448766` (2014) y la vista se borró en `66cc4735f` (2015).

### Pendiente
- El documento describe un reporte retirado. No lo elimino porque otros documentos ajenos a este lote lo enlazan: `docs/ventas/index.md:67` y `docs/reportes-de-ventas/grupo-clientes.md:11`; borrarlo dejaría enlaces rotos y no puedo editar esos archivos. Decisión de eliminación/consolidación para el orquestador.

## docs/reportes-de-ventas/mis-facturas-vendedor-actual.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Mis Facturas" — `app/views/layouts/sales/_reports.html.erb:9` (`MyInvoices`)
- Ruta `sales/reports/my_invoices` — `config/routes.rb:820`
- Por defecto muestra el mes actual — `app/controllers/sales/reports_controller.rb:393-400`
- Tabla con número, fecha, cliente, referencia, memo, total y saldo — `app/views/sales/reports/my_invoices.html.erb:39-50`

### Cambio 1 — No muestra cantidad de facturas ni de ítems
- Antes: "…sus propias facturas: totales, cantidad de facturas y cantidad de ítems."
- Después: "…sus propias facturas y el monto total facturado."
- Clasificación: INCORRECTO
- Evidencia: la vista solo imprime el monto total (`app/views/sales/reports/my_invoices.html.erb:27-31`); los contadores calculados en `app/controllers/sales/reports_controller.rb:408-409` no se usan en la vista ni en `app/assets/javascripts/sales/reports.js.coffee:284-299`.
- Confianza: alta

## docs/reportes-de-ventas/montos-de-facturas-en-aging-detallado.md — REVISION_HUMANA

### Verificado
- No existe entrada de menú con ese nombre: `app/views/layouts/sales/_reports.html.erb:1-145`.
- El contenido descrito (montos por antigüedad de facturas pendientes) corresponde a `detailed_clients_unpaid_payments`: `app/views/sales/reports/detailed_clients_unpaid_payments.html.erb:96-121` y `app/controllers/sales/reports_controller.rb:2041-2133`.
- Ese mismo reporte ya está documentado como "Pagos Pendientes Detallados de Clientes" (`docs/reportes-de-ventas/pagos-pendientes-detallados-de-clientes.md:2,15,20`).
- Ruta existente: `config/routes.rb:796`.

### Pendiente
- Posible documento duplicado con nombre de menú inexistente. No lo elimino porque `docs/reportes-de-ventas/grupo-pagos-y-cuentas-por-cobrar.md:27` lo enlaza y no está en mi lote; el orquestador debe decidir la consolidación.

## docs/reportes-de-ventas/numeros-de-factura-duplicados.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Números de Factura Duplicados" — `app/views/layouts/sales/_reports.html.erb:141` (`DuplicatedInvoiceNumbers`)
- Ruta `sales/reports/duplicated_invoice_numbers` — `config/routes.rb:841`
- URL del figcaption correcta — `config/routes.rb:841`
- Columnas: fecha, agencia, factura original, diferencia, misma autorización, factura duplicada y total — `app/views/sales/reports/duplicated_invoice_numbers.html.erb:40-46`
- Exportación a Excel — `app/views/sales/reports/duplicated_invoice_numbers.html.erb:28-29`

### Cambio 1 — Falta el filtro de fecha de inicio
- Antes: solo pasos 1-3.
- Después: se agrega "4. Seleccionar la fecha de inicio desde la que desea revisar los duplicados."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/duplicated_invoice_numbers.html.erb:3-15`; el rango va de la fecha elegida a hoy (`:17-26`, `app/controllers/sales/reports_controller.rb:5937-5949`)
- Confianza: alta

## docs/reportes-de-ventas/ordenes-diarias-por-punto-de-venta.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Órdenes Diarias por Punto de Venta" — `app/views/layouts/sales/_reports.html.erb:93` (`DailyOrders`)
- Ruta `sales/reports/daily_orders_by_agency` — `config/routes.rb:813`
- Columnas de la tabla — `app/views/sales/reports/daily_orders_by_agency.html.erb:34-44`
- URL del figcaption correcta — `config/routes.rb:813`

### Cambio 1 — El reporte es de un solo punto de venta, no comparativo
- Antes: "…cómo le fue a cada tienda… agrupadas por punto de venta, para comparar… todas sus sucursales…"
- Después: "…cómo le fue a un punto de venta… para revisar el movimiento de esa sucursal…"
- Clasificación: INCORRECTO
- Evidencia: el controlador filtra por una sola agencia (`app/controllers/sales/reports_controller.rb:3891-3909`, `agency_id: @point_of_sale.id`); el selector es obligatorio y no hay agrupación (`app/views/sales/reports/daily_orders_by_agency.html.erb:6-9`)
- Confianza: alta

### Cambio 2 — Falta el paso de seleccionar punto de venta
- Antes: paso 4 "Seleccionar la fecha a consultar."
- Después: paso 4 "Seleccionar el punto de venta." y paso 5 la fecha.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/daily_orders_by_agency.html.erb:6-13`
- Confianza: alta

### Cambio 3 — Cierre ajustado al alcance real
- Antes: "…si alguna sucursal se movió menos de lo esperado…"
- Después: "…si el punto de venta se movió menos de lo esperado…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:3909`
- Confianza: alta

## docs/reportes-de-ventas/ordenes-mensuales-por-punto-de-venta.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Órdenes Mensuales por Punto de Venta" — `app/views/layouts/sales/_reports.html.erb:94` (`MonthlyOrders`)
- Ruta `sales/reports/monthly_orders_by_agency` — `config/routes.rb:814`
- Columnas de la tabla — `app/views/sales/reports/monthly_orders_by_agency.html.erb:36-46`
- URL del figcaption correcta — `config/routes.rb:814`

### Cambio 1 — El reporte es de un solo punto de venta, no comparativo
- Antes: "…la fotografía por tienda. Agrupa las órdenes… por punto de venta, para comparar el desempeño de cada sucursal."
- Después: "…la fotografía de un punto de venta… para revisar el desempeño de esa sucursal."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:3917-3934` (filtro `agency_id: @point_of_sale.id`); selector obligatorio sin agrupación en `app/views/sales/reports/monthly_orders_by_agency.html.erb:6-15`
- Confianza: alta

### Cambio 2 — Falta el paso de seleccionar punto de venta
- Antes: paso 4 "Seleccionar el mes y año."
- Después: paso 4 "Seleccionar el punto de venta." y paso 5 el mes y año.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/monthly_orders_by_agency.html.erb:6-15`
- Confianza: alta

### Cambio 3 — Cierre ajustado al alcance real
- Antes: "…ver qué puntos de venta crecen, cuáles se estancan…"
- Después: "…evaluar el desempeño del punto de venta…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:3934`
- Confianza: alta
