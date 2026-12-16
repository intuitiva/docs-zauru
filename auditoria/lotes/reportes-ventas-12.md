# Lote reportes-ventas-12 (9 documentos)

> Solo lectura en `../baculo`. Menú común: sidebar de reportes de ventas en `app/views/layouts/sales/_reports.html.erb`; rutas del namespace en `config/routes.rb:764-836`. Rótulos literales en Redis (`PLAN.md` §9): se validó clave y semántica, no el literal YAML.
> Nota: `git -C ../baculo status --short` ya mostraba `db/structure.sql` modificado antes de este lote; no lo toqué.

## docs/reportes-de-ventas/ventas-con-costos-resumen.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas con Costos (Resumen)" — `_reports.html.erb:121` (`SalesWithCosts`), ruta `config/routes.rb:833`; URL de la captura correcta.
- "Cifras consolidadas" sin detalle de líneas: una fila por factura/nota de crédito con ventas, IVA, costo y margen bruto, más fila de totales — `sales_with_costs.html.erb:59-206`; el reporte de detalle por línea es otro (`_reports.html.erb:122`).
- Costos y margen calculados por factura a partir del costo promedio de las líneas y su monto de ítems almacenables — `reports_controller.rb:5048-5060`, `sales_with_costs.html.erb:95-148`.
- Exportación a Excel — `sales_with_costs.html.erb:52`, `reports_controller.rb:5069-5071`.
- Filtros (fecha de emisión/creación, rango de fechas y vendedores) no descritos en el documento; el documento no afirma que no existan — `sales_with_costs.html.erb:4-29`.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/ventas-de-items-por-vendedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas de Ítems por Vendedor" — `_reports.html.erb:30` (`ItemsSalesBySeller`), ruta `config/routes.rb:836`; URL de la captura correcta.
- "Ítem por ítem" por vendedor: una fila por ítem y una columna por código de empleado — `items_sales_by_seller.html.erb:50-70`, `reports_controller.rb:5077-5140`.
- Filtros de fecha y agencia — `items_sales_by_seller.html.erb:6-17`; la captura menciona "filtros de fecha" y concuerda.
- Exportación a Excel disponible — `items_sales_by_seller.html.erb:42-44`, `reports_controller.rb:5140`.
- El documento no enumera columnas ni promete otra exportación.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/ventas-mensuales-de-items.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales de Ítems" — `_reports.html.erb:20` (`MonthlyItems`), ruta `config/routes.rb:776`.
- Filtros reales: fecha inicial, fecha final, agencia, vendedor, "Incluir notas de crédito" y tipo de documento (Invoices/SalesOrders) — `monthly_items.html.erb:6-39`.
- Excel y JSON reales — `monthly_items.html.erb:80`; `reports_controller.rb:1715-1716` (xls), `:1773-1783` (json).
- Parámetros de la API (`date`, `end_date`, `agency`, `seller`, `document_type`, `include_credit_notes`) y formatos de fecha — `reports_controller.rb:1397-1412`, `:1419-1426`.
- Estructura JSON documentada (`filters`, `summary`, `rows` con `item_super_category`, `volume`, `average_unit_price`, `average_unit_cost`, `total_cost`, `average_margin_pct`, `contribution_pct`, `is_bundle`, `id`) coincide con `reports_controller.rb:1720-1768`, `:1773-1790`.
- Columnas de pantalla (cantidades, volumen, precio promedio, costo promedio, costo total, margen promedio, ventas) — `monthly_items.html.erb:90-102`.

### Pendiente
- "…y la contribución de cada ítem y paquete" no aparece en la tabla HTML (`monthly_items.html.erb:90-141`); solo el JSON expone `contribution_pct` (`reports_controller.rb:1740`). Se conserva porque el mismo documento describe la API que sí la devuelve; revisar si se quiso hablar solo de la vista.

## docs/reportes-de-ventas/ventas-mensuales-por-punto-de-venta-y-categoria-de-cliente.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Punto de Venta y Categoría de Cliente" — `_reports.html.erb:86` (grupo `PointsOfSale`, `:83`), ruta `config/routes.rb:778`; URL de la captura correcta.
- Mes por `year` y `month` enteros; `include_vat` e `include_credit_notes` con `1`/`0` — `reports_controller.rb:765-777`.
- JSON devuelto: `total_invoiced`, `total_credit_notes`, `total_real_sales_without_payee_category`, `total_real_sales_by_payee_category`, `real_sales`, `real_sales_without_payee_category`, `payee_categories`, `points_of_sale` — `reports_controller.rb:819`.
- Llaves de `real_sales` como `[punto_de_venta_id, categoría_de_cliente_id]` y ventas sin categoría por punto de venta — `reports_controller.rb:8045-8060`, `:803`.
- Solo facturas emitidas no anuladas y notas de crédito no anuladas del mes, restringidas a puntos de venta — `reports_controller.rb:787-802`.

### Pendiente
- El enlace del menú usa la misma clave `MonthlyByClientCategories` que el reporte por vendedor y categoría de cliente (`_reports.html.erb:4` y `:86`), por lo que ambos podrían mostrar el mismo rótulo. No se puede validar el literal (Redis); es un defecto de interfaz, no del documento.

## docs/reportes-de-ventas/ventas-mensuales-por-vendedor-resumen.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Vendedor (Resumen)" — `_reports.html.erb:8` (`SellerMonthlySales`), ruta `config/routes.rb:815`.
- `year`/`month` enteros; `invoice_order` 1=facturas, 2=órdenes, 3=ambos; `creation_date` 1=creación, 2=emisión — `reports_controller.rb:3945-3955`, `:3959-3960`.
- `all` en `sellers` selecciona todos los vendedores; `tags` filtra por etiquetas de factura — `reports_controller.rb:3968-3979`, `:3995-4001`.
- JSON con `total_services`, `total_products`, `total_vat`, `total`, `total_credit_notes`, `invoice_amounts` (servicios, productos, IVA, `vat_display`, total), `invoices` y `credit_notes` — `reports_controller.rb:4049-4061`, `:7946-7976`.
- Con etiquetas seleccionadas no se incluyen notas de crédito (`total_credit_notes` = 0) — `reports_controller.rb:4027-4041`; el documento no afirma lo contrario.

### Cambio 1 — `sellers` no acepta IDs separados por coma
- Antes: "`sellers` acepta IDs separados por coma o `all`"
- Después: "`sellers` acepta IDs de vendedor (repitiendo el parámetro, por ejemplo `sellers=1&sellers=2`) o `all`"
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:3968-3969` — `Array(params[:sellers])` sobre `"1,2"` produce un solo valor que no cumple `/^\d+$/` y se descarta; la vista envía el selector múltiple como parámetros repetidos (`seller_monthly_sales.html.erb:24`)
- Confianza: alta

## docs/reportes-de-ventas/ventas-mensuales-por-vendedor-y-categoria-de-cliente.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Vendedor y Categoría de Cliente" — `_reports.html.erb:4` (`MonthlyByClientCategories`), ruta `config/routes.rb:766`; URL de la captura correcta.
- Rango de fechas (fecha inicial y final) — `monthly_sales_by_seller_and_client_category.html.erb:7-14`.
- Incluir/excluir IVA y notas de crédito — vista `:16-25`; controlador `reports_controller.rb:55-56`.
- Exportación a Excel — vista `:57-64`; controlador `:100-104`.
- La matriz cruza vendedores con categorías de cliente, con columna aparte para clientes sin categoría — `reports_controller.rb:68-91`, vista `:69-120`.

### Pendiente
- Mismo rótulo compartido del menú que el reporte por punto de venta (`_reports.html.erb:4` y `:86`); no verificable el literal (Redis).

## docs/reportes-de-ventas/ventas-mensuales-por-vendedor-y-categoria-de-item.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Vendedor y Categoría de Ítem" — `_reports.html.erb:40` (`MonthlySalesBySellersAndItemCategories`), ruta `config/routes.rb:818`.
- `year`/`month` enteros; `include_vat` e `include_credit_notes` con `1`/`0` — `reports_controller.rb:4228-4238`.
- JSON con `total`, `total_real_sales_without_item_category`, `total_real_sales_by_item_category`, `total_real_sales_by_seller`, `real_sales`, `real_sales_without_item_category`, `item_categories`, `sellers` — `reports_controller.rb:4285-4297`.
- Llaves de `real_sales` como `[vendedor_id, categoría_de_ítem_id]` — `reports_controller.rb:8045-8060`; ventas sin categoría por vendedor — `:4270-4272`.
- Exportación a Excel adicional no mencionada — `reports_controller.rb:4283`; el documento no afirma que sea la única salida.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/ventas-mensuales-por-vendedor-y-termino-de-pago.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Vendedor y Término de Pago" — `_reports.html.erb:5` (`MonthlyByPaymentTerms`), ruta `config/routes.rb:768`.
- Incluir o excluir IVA en los montos — `monthly_sales_by_seller_and_payment_term.html.erb:12-16`; `reports_controller.rb:203-204`.
- También permite mes, año e incluir/excluir notas de crédito, que el documento no menciona — vista `:6-21`; el documento no afirma que sean los únicos filtros.
- La matriz es vendedor × término de pago con total por vendedor y por término — vista `:48-98`.
- Sin exportación (solo `format.html`) y el documento no promete ninguna — `reports_controller.rb:202-260` (sin `format.xls`/`json`).

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/ventas-mensuales-por-vendedor-y-tipo-de-item.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ventas Mensuales por Vendedor y Tipo de Ítem" — `_reports.html.erb:6` (`MonthlySalesBySellersAndItemType`), ruta `config/routes.rb:807`.
- La matriz separa almacenables, no almacenables (servicios) y paquetes por vendedor — `monthly_sales_by_seller_and_item_type.html.erb:42-46`; `reports_controller.rb:3399-3410`.
- Filtros de mes, año e IVA — vista `:6-16`; el documento no los enumera.
- Sin exportación (solo `format.html`) y el documento no promete ninguna.
- Sin captura en el documento, por lo que no hay URL de figura que validar.

### Pendiente
- Ninguno.
