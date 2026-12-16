# Lote: reportes-de-puntos-de-venta (1)

## docs/reportes-de-puntos-de-venta/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Título y etiqueta "Reportes de Puntos de Venta" — `app/views/pos/reports/index.html.erb:1`
- Enlaces a grupos existentes (`grupo-ventas`, `grupo-compras`) — archivos presentes en `docs/reportes-de-puntos-de-venta/`
- "cuánto vendió en el mes" (Mis Facturas) — `app/controllers/pos/reports_controller.rb:11-31`
- "qué productos salieron más" (Productos Vendidos en el Día) — `app/views/pos/reports/daily_items_sold.html.erb:58-68`
- "ventas por vendedor y tipo de cliente" — `app/views/pos/reports/monthly_sales_by_seller_and_client_category.html.erb` (existe), `config/routes.rb:1107`

## docs/reportes-de-puntos-de-venta/cierre-diario.md — CORREGIDO

### Verificado sin cambios
- Ruta "P.D.V. > Reportes" — `app/views/layouts/_navigation.erb:166`
- "Cierre Diario" en el menú de reportes — `app/views/layouts/pos/_reports.html.erb:6`
- Fecha por defecto = fecha actual — `app/controllers/pos/reports_controller.rb:51`
- Selector de vendedor con opción "Todos" — `app/views/pos/reports/daily_close.html.erb:12`
- Exportación XLS — `app/views/pos/reports/daily_close.html.erb:22`, `app/views/pos/reports/daily_close.xls.erb`
- Totales facturado/cobrado — `app/views/pos/reports/daily_close.html.erb:90-95,193-197`

### Cambio 1 — La sección de anuladas es de facturas de otro día
- Antes: "**Facturas anuladas**: facturas que fueron anuladas en la fecha seleccionada."
- Después: "**Facturas anuladas de otro día**: facturas emitidas en fechas anteriores que fueron anuladas en la fecha seleccionada."
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/pos/reports_controller.rb:110` (`voided_at` en el rango y `where.not(date: @date)`), `app/views/pos/reports/daily_close.html.erb:203` (`VoidedInvoicesFromAnotherDay (by VoidedDate)`)
- Confianza: alta

### Cambio 2 — Los listados no están agrupados; los totales sí
- Antes: "listado de facturas del día, agrupadas por termino de pago, con totales facturados."
- Después: "listado de facturas del día, con totales facturados por término de pago."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/reports/daily_close.html.erb:88` (orden por `id_number`), `:81-89` (totales por término de pago en el pie)
- Confianza: alta

### Cambio 3 — Mismo ajuste en cobros
- Antes: "listado de pagos recibidos en el día, agrupados por metodo de pago, con totales cobrados (en moneda local y moneda original)."
- Después: "listado de pagos recibidos en el día, con totales cobrados por método de pago (en moneda local y moneda original)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/reports/daily_close.html.erb:100` (orden por `id_number`), `:175-198` (totales por método, moneda original y local)
- Confianza: alta

## docs/reportes-de-puntos-de-venta/cierre-diario-consolidado.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta "P.D.V. > Reportes > Cierre Diario Consolidado" — `app/views/layouts/pos/_reports.html.erb:9`
- Parámetros Mes y Año + Vendedor — `app/views/pos/reports/consolidated_daily_close.html.erb:6-15`
- Cantidad de facturas emitidas y anuladas por día — `app/controllers/pos/reports_controller.rb:422-425`, vista `:61-62,83-84`
- Total facturado por día — `app/controllers/pos/reports_controller.rb:435-436`, vista `:69,91`
- Notas de crédito (cantidad y monto) — `app/controllers/pos/reports_controller.rb:439-442`, vista `:52,67-68,89-90`
- Facturas por término de pago (cantidad y monto) — `app/controllers/pos/reports_controller.rb:445-461`, vista `:63-66,85-88`
- Cobros por método de pago — `app/controllers/pos/reports_controller.rb:464-474`, vista `:54,70-73,92-95`
- Correlatividad solo para no electrónicas — `app/controllers/pos/reports_controller.rb:427-433` (`electronic_tax_document: nil`), vista `:59-60`

### Pendiente (menor, conservado)
- El reporte ofrece exportación XLS (`app/views/pos/reports/consolidated_daily_close.html.erb:24`) que el documento no menciona. No es una afirmación falsa: se conserva sin cambios.

## docs/reportes-de-puntos-de-venta/cierre-diario-resumido.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta "P.D.V. > Reportes > Cierre Diario Resumido" — `app/views/layouts/pos/_reports.html.erb:7`
- Parámetros Fecha y Vendedor — `app/views/pos/reports/summarized_daily_close.html.erb:6-13`
- "lo facturado y lo cobrado" — `app/views/pos/reports/summarized_daily_close.html.erb:32-102`
- Sin detalle de documentos (solo totales) — `app/views/pos/reports/summarized_daily_close.html.erb:36-102` (no hay filas por factura/pago)

### Pendiente (menor, conservado)
- El documento no tiene sección "Información mostrada"; el reporte además lista las facturas anuladas de otro día (`app/views/pos/reports/summarized_daily_close.html.erb:105-131`). No hay afirmación falsa: se conserva y se anota como posible ampliación.

## docs/reportes-de-puntos-de-venta/cierre-diario-de-productos.md — CORREGIDO

### Verificado sin cambios
- Ruta "P.D.V. > Reportes > Cierre Diario de Productos" — `app/views/layouts/pos/_reports.html.erb:8`
- Caption `https://app.zauru.com/pos/reports/daily_item_close` corresponde a la ruta — `config/routes.rb:1108`, `app/views/layouts/pos/_reports.html.erb:8`
- Parámetros Fecha y Vendedor — `app/views/pos/reports/daily_item_close.html.erb:5-10`
- "Facturas del día con sus productos" — `app/views/pos/reports/daily_item_close.html.erb:32-83` (fila por factura + filas por ítem)
- Totales cobrados por método de pago — `app/views/pos/reports/daily_item_close.html.erb:156-169`

### Cambio 1 — Los totales no se desglosan por producto
- Antes: "Totales facturados y cobrados con desglose por producto."
- Después: "Totales facturados por término de pago y cobrados por método de pago."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/reports/daily_item_close.html.erb:86-106` (pie por término de pago), `:156-169` (pie por método de pago)
- Confianza: alta

## docs/reportes-de-puntos-de-venta/grupo-ventas.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 7 enlaces apuntan a documentos existentes en `docs/reportes-de-puntos-de-venta/`
- Mis Facturas: facturas del vendedor actual en un mes — `app/controllers/pos/reports_controller.rb:11-31`
- Cierre Diario: facturado, cobrado y anulado del día — `app/views/pos/reports/daily_close.html.erb:36-240`
- Cierre Diario de Productos: desglose de productos — `app/views/pos/reports/daily_item_close.html.erb:26-84`
- Cierre Diario Resumido: totales sin detalle — `app/views/pos/reports/summarized_daily_close.html.erb:32-102`
- Cierre Diario Consolidado: ventas, anulaciones, créditos y cobros del mes — `app/controllers/pos/reports_controller.rb:421-474`
- Ventas Mensuales por Vendedor y Categoría de Cliente — `app/controllers/pos/reports_controller.rb:120-318`
- Productos Vendidos en el Día: cantidad, precio promedio y total — `app/views/pos/reports/daily_items_sold.html.erb:58-68`

### Pendiente (transversal, fuera de este lote)
- Posible DUPLICADO entre lotes: `docs/reportes-de-ventas/grupo-puntos-de-venta.md` y `docs/reportes-de-ventas/reportes-ventas-cierre-diario*.md` describen los mismos reportes de P.D.V. No se edita: pertenece a otro lote.

## Comprobaciones finales
- `git -C ../baculo status --short` reporta `M db/structure.sql` con fecha 11-dic-2026 19:13 (anterior a esta sesión); no fue modificado por este lote.
- `git diff --check` sin errores en los archivos del lote.
- No se borraron imágenes ni `<figcaption>`.
