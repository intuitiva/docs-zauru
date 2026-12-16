# Lote reportes-ventas-11 (10 documentos)

> Solo lectura en `../baculo`. Menú de reportes de ventas: `app/views/layouts/sales/_reports.html.erb`; menú de reportes de inventarios: `app/views/layouts/inventories/_reports.html.erb`; rutas en `config/routes.rb`. Rótulos literales provienen de Redis (`PLAN.md` §9): se validó la clave y su semántica, no el literal YAML.
> Nota: `git -C ../baculo status --short` ya mostraba `db/structure.sql` modificado antes de este lote; no lo toqué.

## docs/reportes-de-ventas/reporte-ventas-consumo-del-inventario-del-proveedor.md — CORREGIDO

### Verificado sin cambios
- El reporte es de Inventarios, no de Ventas: `inventories/_reports.html.erb:36` (`VendorInventoryConsumption`), `config/routes.rb:619`, figcaption de la captura 2 (`/inventories/reports/vendor_inventory_consumption`).
- Filtros reales: proveedor y meses (1..12) — `app/views/inventories/reports/vendor_inventory_consumption.html.erb:5-20`.
- Cálculos anunciados: consumo promedio mensual y meses de disponibilidad con la existencia actual — vista `:57-58`, controlador `app/controllers/inventories/reports_controller.rb:519-527`.
- Exportación a Excel real — vista `:44`, controlador `:531`.

### Cambio 1 — Módulo equivocado
- Antes: "1. Hacer click en Modulo de Ventas"
- Después: "1. Hacer click en el Módulo de Inventarios"
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/inventories/_reports.html.erb:33-36`, `app/views/inventories/reports/vendor_inventory_consumption.html.erb:1`
- Confianza: alta

### Cambio 2 — Opción de menú equivocada
- Antes: "3. Hacer click en Costo del Inventario Actual"
- Después: "3. Hacer click en Consumo del Inventario del Proveedor"
- Clasificación: INCORRECTO
- Evidencia: "Costo del Inventario Actual" es de Compras (`app/views/layouts/purchases/_reports.html.erb:4`, `CurrentInventoryCost`); la opción del reporte es `VendorInventoryConsumption` (`inventories/_reports.html.erb:36`)
- Confianza: alta

### Cambio 3 — Falta el filtro de meses
- Antes: "Luego de seleccionar al Proveedor, se enlistará…"
- Después: "Luego de seleccionar al Proveedor y el período en meses, se enlistará…"
- Clasificación: INCOMPLETO
- Evidencia: `vendor_inventory_consumption.html.erb:13-20`, controlador `:487`
- Confianza: alta

## docs/reportes-de-ventas/reportes-distribuidora-clientes-mensuales-del-punto-de-venta.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Clientes Mensuales del Punto de Venta" — `sales/_reports.html.erb:87` (`PointOfSaleMonthlyClients`), `config/routes.rb:779`; URL de la captura correcta.
- Columnas reales: cliente, facturas, notas de crédito, facturado y pendiente de pago — `app/views/sales/reports/point_of_sale_monthly_clients.html.erb:69-99`.
- Filtros: fecha inicial, fecha final, punto de venta, vendedor, IVA incluido y notas de crédito — vista `:6-31`.
- Exportación a Excel real — vista `:67`, controlador `app/controllers/sales/reports_controller.rb:866-872`.

### Cambio 1 — No se filtra por mes y año
- Antes: "Después de seleccionar la bodega, el mes y el año…"
- Después: "Después de seleccionar el rango de fechas, el punto de venta y, si lo desea, el vendedor…"
- Clasificación: INCORRECTO
- Evidencia: `point_of_sale_monthly_clients.html.erb:6-31`; controlador `:826-827` (por defecto últimos 7 días)
- Confianza: alta

### Cambio 2 — El reporte no incluye órdenes ni es mensual
- Antes: "detalle de ventas mensuales por punto de venta con desglose de facturas, órdenes y notas de crédito"
- Después: "detalle de ventas por punto de venta y rango de fechas con desglose de facturas y notas de crédito"
- Clasificación: INCORRECTO
- Evidencia: `point_of_sale_monthly_clients.html.erb:69-77`; controlador `:854` (`issued: true`), `:8519-8584` (solo facturas y notas de crédito)
- Confianza: alta

## docs/reportes-de-ventas/reportes-distribuidoras-cierre-por-producto-diario.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Cierre por Producto Diario" — `sales/_reports.html.erb:92` (`DailyItemClose`), `config/routes.rb:783`; figcaption apunta a `/sales/reports/daily_item_close`.
- Filtros: punto de venta y fecha — `daily_item_close.html.erb:3-11`.
- Columnas por ítem (categoría, código, ítem, referencia, peso, cantidad, precio, descuento, total) y totales por cliente, punto de venta y término de pago — vista `:32-51`, `:132-152`.
- Exportación a Excel real — vista `:25`, controlador `:1111-1115`.

### Cambio 1 — El filtro no es "bodega"
- Antes: "seleccionado la fecha y la bodega"
- Después: "seleccionado la fecha y el punto de venta"
- Clasificación: INCORRECTO
- Evidencia: `daily_item_close.html.erb:5-8` (`PointOfSale`, `point_of_sale_id`)
- Confianza: alta

### Cambio 2 — El reporte ya no muestra pagos
- Antes: "los productos del día, los clientes que los compraron y los pagos que entraron" / "Por último, aparecerán los pagos que se realizaron ese mismo día."
- Después: "los productos del día, los clientes que los compraron y los totales por cliente y punto de venta." / "…con los totales por cliente y por punto de venta."
- Clasificación: OBSOLETO
- Evidencia: `app/controllers/sales/reports_controller.rb:1107-1109` (cálculo de pagos comentado); vista sin sección de pagos (`daily_item_close.html.erb:28-155`)
- Confianza: alta

### Pendiente
- Posible duplicado con `docs/reportes-de-ventas/cierre-diario-de-items.md` (misma ruta `daily_item_close`, otro lote). Conservado por las capturas y porque no puedo demostrar que el rótulo "Cierre por Producto Diario" no exista.

## docs/reportes-de-ventas/reportes-ventas-cierre-diario-consolidado.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Cierre Diario Consolidado" — `sales/_reports.html.erb:90` (`ConsolidatedDailyClose`), `config/routes.rb:809`; URL de la captura correcta.
- Filtros: mes, año, punto de venta e "Incluir pagos en borrador" — `consolidated_daily_close.html.erb:3-45`.
- Una fila por fecha con rango de facturas, cantidad, anuladas, montos por término de pago, notas de crédito, ventas, pagos por método y total pagado — vista `:76-128`.
- Exportación a Excel real — vista `:59`, controlador `app/controllers/sales/reports_controller.rb:1016-1018`.

### Cambio 1 — También se elige el año y el punto de venta; no es "tipo de pago"
- Antes: "Después seleccionar el mes, se enlistará las facturas de cada día del mes, con su monto y el tipo de pago."
- Después: "Después seleccionar el mes, el año y el punto de venta, se enlistará las facturas de cada día del mes, con su monto y el término de pago."
- Clasificación: INCORRECTO
- Evidencia: `consolidated_daily_close.html.erb:7-20`, `:94-100` (`PaymentTerm`); controlador `:931`
- Confianza: alta

## docs/reportes-de-ventas/reportes-ventas-cierre-diario.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Cierre Diario" — `sales/_reports.html.erb:88` (`DailyClose`), `config/routes.rb:781`; URL de la captura correcta.
- Cuadros reales: facturas, pagos y facturas anuladas de otro día; órdenes solo con fecha de creación — `daily_close.html.erb:55-116`, `:118-181`, `:183-284`, `:286-323`.
- Filtros: fecha, punto de venta, vendedor y fecha de emisión/creación — vista `:3-29`, controlador `:7723-7779`.
- Sección de API: parámetros `date`, `point_of_sale_id` (ID o `all`), `seller`, `invoice_date` (1 creación / 2 emisión) y estructura JSON — controlador `:7741-7749`, `:7779`, `:7836-7906`; coincide con el ejemplo del documento.
- Exportación a Excel real — vista `:52`, controlador `:922`.

### Cambio 1 — La tabla de facturas no muestra método de pago
- Antes: "El primero es el cuadro de ventas que las facturas, al cliente que se le vendió, el método de pago que utilizo y el total de la venta."
- Después: "El primero es el cuadro de ventas con las facturas, el cliente al que se le vendió, el término de pago que utilizó y el total de la venta."
- Clasificación: INCORRECTO
- Evidencia: `daily_close.html.erb:122-139` (columna `PaymentTerm`; el método de pago solo aparece en la tabla de pagos, `:207`)
- Confianza: alta

### Cambio 2 — Filtrado, no agrupado; las órdenes dependen de la fecha de creación
- Antes: "incluye facturas, órdenes, pagos y facturas anuladas agrupados por vendedor y punto de venta. Permite seleccionar si se usa la fecha de emisión o la fecha de creación."
- Después: "…filtrados por vendedor y punto de venta. Permite seleccionar si se usa la fecha de emisión o la fecha de creación; esta última también incluye las órdenes."
- Clasificación: INCORRECTO
- Evidencia: `daily_close.html.erb:55-116` (sección de órdenes solo si `@invoice_date == 1`), `:118-181`; controlador `:881-893`, `:7779`
- Confianza: alta

## docs/reportes-de-ventas/reportes-ventas-existencias-de-items-de-un-proveedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Inventarios > Reportes > "Existencias de Items de un Proveedor" — `inventories/_reports.html.erb:37` (`VendorStocks`), `config/routes.rb:620`; URL de la captura correcta.
- Filtro: proveedor — `app/views/inventories/reports/vendor_stocks.html.erb:3-19`.
- Columnas: código, EAN13, nombre, disponible, saliente, entrante y punto de reorden — vista `:36-62`.
- Exportación a Excel real — vista `:32`.
- La descripción del documento (existencias de los productos del proveedor) coincide con el listado filtrado por `payee_id` — controlador `app/controllers/inventories/reports_controller.rb:535-546`.

## docs/reportes-de-ventas/reportes-ventas-item-por-proveedor-mensual.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Item por Proveedor Mensual" — `sales/_reports.html.erb:23` (`MonthlyVendorItems`), `config/routes.rb:804`; URL de la captura correcta.
- Columnas: cantidad, precio público, precio promedio sin IVA, costo promedio, margen promedio, totales — `monthly_vendor_items.html.erb:79-95`.
- Exportación a Excel real — vista `:72`.

### Cambio 1 — El rótulo del menú no coincide con el título
- Antes: "3. Seleccionar al lado izquierdo Item del Proveedor Mensual"
- Después: "3. Seleccionar al lado izquierdo Item por Proveedor Mensual"
- Clasificación: INCORRECTO (coherencia con `title`/`sidebar_label` del propio documento y con `MonthlyVendorItems`)
- Evidencia: `app/views/sales/reports/monthly_vendor_items.html.erb:1`; `sales/_reports.html.erb:23`
- Confianza: media (literal exacto en Redis no verificable)

### Cambio 2 — No se filtra por mes y año
- Antes: "Después de seleccionar el mes, año y proveedor…"
- Después: "Después de seleccionar el rango de fechas, el punto de venta y el proveedor…"
- Clasificación: INCORRECTO
- Evidencia: `monthly_vendor_items.html.erb:6-26` (StartIssueDate, EndIssueDate, PointOfSale, Vendor, IncludeCreditNote)
- Confianza: alta

## docs/reportes-de-ventas/subtotales-en-aging-detallado.md — REVISION_HUMANA

### Verificado sin cambios
- Los pasos de navegación (Ventas > Reportes > "Subtotales en Aging Detallado") no se pudieron contrastar: no hay enlace con ese nombre en `sales/_reports.html.erb:54-81` ni una ruta con "aging" en `config/routes.rb`.
- Existe un reporte con subtotales por tramo de antigüedad: `app/views/sales/reports/detailed_clients_unpaid_payments.html.erb:59-79` (filas "Vence en/desde N días" con monto y porcentaje, más total); ese reporte ya está documentado en otro documento del módulo (`pagos-pendientes-detallados-de-clientes.md`).
- El documento no incluye captura ni URL que permita identificar la ruta exacta.

### Pendiente
- "Subtotales por categoría" y el rótulo "Subtotales en Aging Detallado": investigado en `sales/_reports.html.erb`, `config/routes.rb`, controladores y vistas de ventas; los rótulos vienen de Redis y no hay forma de confirmar el literal. Conservar hasta revisión humana.

## docs/reportes-de-ventas/variacion-entre-facturas-y-envios.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Variación entre Facturas y Envíos" — `sales/_reports.html.erb:134` (`VariationBetweenInvoicesAndShipments`), `config/routes.rb:859`.
- Filtros: fecha inicial y fecha final — `variation_between_invoices_and_shipments.html.erb:3-19`.
- Columnas: factura, número, emitida, envío, ítem, código, cantidad esperada, cantidad real y diferencia — vista `:40-53`.
- Marca en rojo los grupos con diferencia entre lo esperado y lo real — vista `:61-88`.
- Exportación a Excel real — vista `:33`.

## docs/reportes-de-ventas/ventas-agrupadas-de-items-por-vendedor.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Agrupadas de Ítems por Vendedor" — `sales/_reports.html.erb:31` (`GroupedItemsSalesBySeller`), `config/routes.rb:848`.
- Filtros: fecha inicial, fecha final, vendedor y grupo de ítems (`ItemSuperCategory`) — `grouped_items_sales_by_seller.html.erb:3-27`.
- Agrupa por grupo y subgrupo (categoría) de ítem, con una fila por línea de factura — vista `:57-88`; controlador `app/controllers/sales/reports_controller.rb:6480-6501`.
- Exportación a Excel real — vista `:30`.

### Cambio 1 — No compara vendedores; filtra uno y agrupa por categoría
- Antes: "Cuando quiere comparar el desempeño de sus vendedores sin perderse en el detalle de cada factura… Reúne las ventas de ítems por vendedor en un solo vistazo."
- Después: "Cuando quiere revisar las ventas de ítems de un vendedor sin perderse en el detalle de cada factura… Reúne las ventas de ítems por grupo y categoría de ítem, y puede filtrarlas por vendedor."
- Clasificación: INCORRECTO
- Evidencia: `grouped_items_sales_by_seller.html.erb:14-21` (selector de un vendedor), `:57-88`; controlador `:6477-6482`
- Confianza: alta

### Cambio 2 — Cierre coherente con la agrupación real
- Antes: "Así puede ver de un vistazo quién está moviendo más producto y quién necesita apoyo."
- Después: "Así puede ver de un vistazo qué productos vendió cada vendedor y en qué categorías se concentran sus ventas."
- Clasificación: INCORRECTO
- Evidencia: misma que el cambio 1; el listado muestra cliente, ítem, cantidad, precio y totales, sin totales consolidados por vendedor (`grouped_items_sales_by_seller.html.erb:75-120`)
- Confianza: alta
