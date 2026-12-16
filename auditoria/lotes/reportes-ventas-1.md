# Lote reportes-ventas-1 (8 documentos)

> Solo lecturas en `../baculo`. Navegación común verificada: pestaña Ventas `app/views/layouts/_navigation.erb:94` y enlace Reportes `app/views/layouts/_navigation.erb:109`; rutas del namespace en `config/routes.rb:757-860`.
> Rótulos literales no verificables (traducciones en Redis, ver `PLAN.md` §9): se validó la clave usada en la vista y la semántica, no el literal.

## docs/reportes-de-ventas/almacenamiento-consolidado-de-facturas-electronicas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Almacenamiento Consolidado de Facturas Electrónicas" — `app/views/layouts/sales/_reports.html.erb:118` (`ElectronicInvoicesConsolidatedStorage`), ruta `config/routes.rb:790`; URL de la captura correcta `app/views/sales/reports/electronic_invoices_consolidated_storage.html.erb:26`.
- Contenido: detalle de facturas + notas de crédito (incluidas notas de descuento) — controlador `app/controllers/sales/reports_controller.rb:1254-1257`, vista `:75-195`.
- "Impuestos adicionales": columnas extra 1 y 2 solo si la empresa las tiene configuradas — `app/controllers/sales/reports_controller.rb:1262-1266`, vista `:64-69`, `:105-110`.
- Filtro real: mes y año (`Month`/`Change`), no rango de fechas; el documento no afirma otra cosa — vista `:6-13`, controlador `:1249`.
- Exportación: Excel (`.xls`) disponible — vista `:26`, controlador `:1272-1275`.

### Pendiente
- "con sus notas de crédito e impuestos adicionales": los impuestos adicionales solo aparecen si existen las variables de cuenta correspondientes (`reports_controller.rb:1262-1266`); se conserva por no ser una afirmación falsa, solo condicionada.

## docs/reportes-de-ventas/almacenamiento-de-facturas-electronicas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Almacenamiento de Facturas Electrónicas" — `app/views/layouts/sales/_reports.html.erb:116` (`ElectronicInvoicesStorage`), ruta `config/routes.rb:791`; URL de la captura `app/views/sales/reports/electronic_invoices_storage.html.erb:26`.
- "Facturas electrónicas y notas de crédito": la tabla lista facturas y luego notas de crédito — controlador `app/controllers/sales/reports_controller.rb:1204-1205`, vista `:69-175`.
- "Cálculos de IVA": columnas de IVA, descuento, exento y total, con pie de totales — vista `:116-120`, `:178-186`.
- Filtro real: mes y año (`Month`/`Change`) — vista `:6-13`, controlador `:1199`.
- Exportación: Excel (`.xls`) — vista `:26`, controlador `:1222-1225`.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/almacenamiento-de-pagos-electronicos.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Almacenamiento de Pagos Electrónicos" — `app/views/layouts/sales/_reports.html.erb:119` (`ElectronicPaymentsStorage`), ruta `config/routes.rb:806`; URL de la captura `app/views/sales/reports/electronic_payments_storage.html.erb:26`.
- Contenido: pagos confirmados (no borrador) del mes — controlador `app/controllers/sales/reports_controller.rb:3389`, columnas en vista `:36-54`.
- Filtro real: mes y año — vista `:6-13`, controlador `:3384`.
- Exportación: Excel (`.xls`) — vista `:26`, controlador `:3394-3397`.

### Pendiente
- El documento coloca la captura antes de los pasos 1-3 (vista del archivo); es orden de maquetación, no un dato falso. Se conserva.
- El mes se filtra por fecha de confirmación del pago (`confirmed_at`), no por la fecha del pago (`reports_controller.rb:3389`); el documento no especifica cuál, así que se conserva y se anota.

## docs/reportes-de-ventas/asientos-contables-de-ventas-diarias-consolidados.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Asientos Contables de Ventas Diarias Consolidados" — `app/views/layouts/sales/_reports.html.erb:120` (`ConsolidatedDailySalesEntries`), ruta `config/routes.rb:812`.
- Paso 4 "Seleccionar la fecha": el formulario solo tiene selector de fecha — `app/views/sales/reports/consolidated_daily_sales_entries.html.erb:3-9`, controlador `app/controllers/sales/reports_controller.rb:3722-3733`.
- "Asientos contables generados por las ventas de la fecha": toma los asientos de facturas emitidas no anuladas de esa fecha y agrupa por tipo/cuenta con Debe y Haber — controlador `:3734-3752`, vista `:22-61`.
- Sin exportación (solo HTML) y el documento no promete ninguna — controlador `:3775-3777`.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/balance-detallado-de-cuentas-por-cobrar.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Balance Detallado de Cuentas por Cobrar" — `app/views/layouts/sales/_reports.html.erb:60` (`DetailedClientUnpaidPayments`), ruta `config/routes.rb:796`.
- "Todas las facturas pendientes": facturas emitidas, no anuladas, no pagadas y con saldo distinto de cero — controlador `app/controllers/sales/reports_controller.rb:2051`.
- "Montos, fechas de vencimiento y antigüedad": columnas Total, `PaymentExpectedAt` y segmentos de antigüedad configurables — vista `app/views/sales/reports/detailed_clients_unpaid_payments.html.erb:89-118`, controlador `:2039-2107`.
- "Exportar a Excel con formato de balance": la exportación `.xls` usa la plantilla de hoja de balance (filas con antigüedad y fecha de corte) — controlador `:2118-2133`, plantilla `app/views/sales/reports/detailed_clients_unpaid_payments_balance_sheet.xls.erb`.
- Filtros reales: segmentos, días por segmento, agencia, vendedor y categoría de cliente — vista `:6-29`; el documento no los enumera.

### Pendiente
- Facturas sin fecha esperada de pago (`payment_expected_at` vacío) no caen en ningún segmento (`reports_controller.rb:2062`, `:2080-2103`). El documento dice "todas las facturas pendientes"; se conserva por ser un caso límite y no una afirmación demostrablemente falsa.

## docs/reportes-de-ventas/bundles-de-categoria-vendidos-por-item.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Bundles de Categoría Vendidos por Item" — `app/views/layouts/sales/_reports.html.erb:50` (`SoldCategoryBundlesBySelectedItem`), ruta `config/routes.rb:844`; URL de las capturas `app/views/sales/reports/sold_category_bundles_by_selected_item.html.erb:31`.
- "Solo el rango de fechas": el formulario tiene únicamente fecha inicial y final — vista `:3-21`, controlador `app/controllers/sales/reports_controller.rb:7439-7460`.
- Columnas Fecha, Número de documento (factura u orden), Bundle, Cantidad y Precio prorrateado del bundle padre — vista `:40-48`, `:56-60`; cálculo del prorrateo `:7463-7468`.
- Total por ítem con cantidad y monto — vista `:64-70`; agrupación por ítem `:37`, controlador `:7505`.
- Exportación a Excel (`.xls`) — vista `:31`, controlador `:7509-7512`.

### Pendiente
- "Tiene el mismo aspecto que el reporte de ventas de un vendedor": comparación de maquetación no verificable con certeza; se conserva.

## docs/reportes-de-ventas/categoria-de-item-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Categoría de Ítem por Cliente" — `app/views/layouts/sales/_reports.html.erb:41` (`ItemCategoryByClient`), ruta `config/routes.rb:821`.
- Columnas ID, número de factura, referencia, fecha, punto de venta, cliente, término de pago, pagada el, categoría, precio y total — `app/views/sales/reports/item_category_by_client.html.erb:77-89`.
- Exportación a Excel (`.xls`) — vista `:68`.

### Cambio 1 — Faltaba indicar los filtros del reporte
- Antes: solo pasos 1-3 (Ventas > Reportes > nombre del reporte).
- Después: se agrega "4. Seleccionar el período, la categoría de ítem y, si lo desea, el cliente."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/item_category_by_client.html.erb:6-31` (mes/año desde-hasta, categoría de ítem sin opción en blanco, cliente opcional); `app/controllers/sales/reports_controller.rb:4358-4392`
- Confianza: alta

### Pendiente
- "Le muestra el análisis de las categorías de ítems que cada cliente ha comprado": el reporte trabaja sobre **una** categoría a la vez (la primera por defecto, `reports_controller.rb:4390`) y lista las facturas de esa categoría por cliente; no agrega todas las categorías por cliente. Se conserva la frase y se documentaron los filtros para evitar la lectura equivocada.

## docs/reportes-de-ventas/cierre-diario-de-items.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Cierre Diario de Ítems" — `app/views/layouts/sales/_reports.html.erb:92` (`DailyItemClose`), ruta `config/routes.rb:783`; URL de la captura `app/views/sales/reports/daily_item_close.html.erb:25`.
- "Detalle de las facturas" a nivel de ítem — vista `:32-121`, controlador `app/controllers/sales/reports_controller.rb:1094-1097`.
- "Totales por término de pago" y "pesos" (TotalWeight) — vista `:132-152`, controlador `:1099-1105`.
- Exportación a Excel (`.xls`) — vista `:25`, controlador `:1113-1116`.

### Cambio 1 — El paso 4 omitía el filtro de punto de venta
- Antes: "4. Seleccionar el día a consultar."
- Después: "4. Seleccionar el día a consultar y, si lo desea, el punto de venta."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/daily_item_close.html.erb:5-10` (selector PointOfSale, opción "All" por defecto); `app/controllers/sales/reports_controller.rb:1083-1092`
- Confianza: alta

### Pendiente
- "El conteo de clientes": el conteo se usa solo para el `rowspan` de agrupación por agencia (`daily_item_close.html.erb:77`); no hay columna con el número, pero el reporte agrupa por cliente y muestra su total (`:63-68`). Se conserva por no poder demostrar falsedad.
- Filtro de punto de venta con varias agencias: por defecto toma todas (`reports_controller.rb:1086-1092`); no se documenta por separado.

## Cierre del lote
- `git diff --check` sin errores.
- `../baculo` sin modificaciones atribuibles a este lote.
