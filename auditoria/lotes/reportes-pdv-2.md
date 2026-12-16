# Lote: reportes-de-puntos-de-venta (2)

## docs/reportes-de-puntos-de-venta/grupo-compras.md — SIN_CAMBIOS

### Verificado sin cambios
- Título "Reportes de Compras del Punto de Venta" y etiqueta "Compras" — `docs/reportes-de-puntos-de-venta/grupo-compras.md:2-3`; menú con encabezado `Purchases` — `app/views/layouts/pos/_reports.html.erb:14-20`
- Enlace a Productos Comprados entre Fechas — `app/views/layouts/pos/_reports.html.erb:17`, archivo destino existe en `docs/reportes-de-puntos-de-venta/`
- "ítems y cuentas … con cantidades y costos" — `app/views/pos/reports/purchased_items_between_dates.html.erb:148-158` (columnas de ítems), `:179-194` (cuentas)

### Pendiente (menor, conservado)
- El menú de Compras del P.D.V. tiene 3 reportes (`app/views/layouts/pos/_reports.html.erb:17-19`) y el grupo solo enlaza 1. No es afirmación falsa; los otros dos no tienen documento. Posible ampliación futura.

## docs/reportes-de-puntos-de-venta/mis-facturas.md — CORREGIDO

### Verificado sin cambios
- Ruta "P.D.V. > Reportes > Mis Facturas" — `app/views/layouts/_navigation.erb:166`, `app/views/layouts/pos/_reports.html.erb:4`
- Caption `https://app.zauru.com/pos/reports/my_invoices` — `config/routes.rb:1104`
- Mes y año con mes actual por defecto — `app/views/pos/reports/my_invoices.html.erb:6-13`, `app/controllers/pos/reports_controller.rb:17`
- Listado y total facturado (fila "Amount") — `app/views/pos/reports/my_invoices.html.erb:27-30,39-68`

### Cambio 1 — El reporte no muestra cantidad de facturas ni de productos
- Antes: "Cantidad de facturas emitidas." / "Cantidad de productos vendidos (items facturados)." y cierre "…cuántas facturas emitió y cuántos productos movió."
- Después: solo "Listado de facturas…, con el total de cada factura." y "Total facturado en el mes."; cierre "…cuánto facturó y qué facturas emitió."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/reports/my_invoices.html.erb:18-31` (tabla resumen solo Mes, Vendedor, Amount), `:39-68` (columnas sin cantidades); el controlador calcula `@invoices_count` y `@invoices_items_count` (`app/controllers/pos/reports_controller.rb:28-29`) pero ninguna vista los imprime (misma copia en `app/views/sales/reports/my_invoices.html.erb:28`)
- Confianza: alta

### Verificado (condición no declarada, se conserva)
- Si el usuario no tiene empleado/vendedor asociado, el reporte queda vacío — `app/controllers/pos/reports_controller.rb:22-30`. La introducción ya condiciona "Si usted es vendedor"; no se añade texto.

## docs/reportes-de-puntos-de-venta/productos-comprados-entre-fechas.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación "P.D.V. > Reportes > Productos Comprados entre Fechas" — `app/views/layouts/pos/_reports.html.erb:17`, `config/routes.rb:1113`
- Parámetros de la API: `used_date` (5 valores), `days` 1-31, `date` YYYY-MM-DD, indicadores 0/1 — `app/controllers/pos/reports_controller.rb:963-977`
- Respuesta JSON con `items`, `items_purchases_quantity/cost/cost_without_vat`, `accounts`, `accounts_purchases_cost/cost_without_vat` — `app/controllers/pos/reports_controller.rb:1142-1150`; forma de cada ítem `cat/name/volume` — `:1037`
- "ítems y cuentas … cantidades, costos y costos sin IVA" — `app/views/pos/reports/purchased_items_between_dates.html.erb:123-139,148-158,179-194`

### Pendiente (menor, conservado)
- Los filtros visibles (fecha inicial + días, fecha a usar, incluir ítems/cuentas/autorizadas no recibidas/no autorizadas) no se describen en el cuerpo del documento; solo en la sección API. No hay afirmación falsa; posible ampliación.

## docs/reportes-de-puntos-de-venta/productos-vendidos-en-el-dia.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación y caption `https://app.zauru.com/pos/reports/daily_items_sold` — `app/views/layouts/pos/_reports.html.erb:10`, `config/routes.rb:1110`
- Fecha, vendedor (con "Todos") e "Incluir notas de crédito" — `app/views/pos/reports/daily_items_sold.html.erb:6-17`; descuento real de notas de crédito — `app/controllers/pos/reports_controller.rb:537-562,604-617`
- Productos y paquetes con cantidad, precio promedio y total — `app/views/pos/reports/daily_items_sold.html.erb:59-94`
- Gran total del día (fila "Sales") — `app/views/pos/reports/daily_items_sold.html.erb:45-46`, `app/controllers/pos/reports_controller.rb:629,645`
- Exportación XLS — `app/views/pos/reports/daily_items_sold.html.erb:51-53`, `app/views/pos/reports/daily_items_sold.xls.erb`

### Verificado (no declarado, se conserva)
- La tabla resumen también muestra punto de venta y vendedor — `app/views/pos/reports/daily_items_sold.html.erb:32-39`. No es afirmación falsa.

## docs/reportes-de-puntos-de-venta/ventas-mensuales-por-vendedor-y-categoria-de-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación, caption y ruta — `app/views/layouts/pos/_reports.html.erb:5`, `config/routes.rb:1107`
- Mes y año; "Incluir IVA" (por defecto según la empresa) e "Incluir notas de crédito" (por defecto activo) — `app/views/pos/reports/monthly_sales_by_seller_and_client_category.html.erb:6-21`, `app/controllers/pos/reports_controller.rb:143-144`
- Matriz vendedores (filas) vs categorías de cliente (columnas) con columna de ventas sin categoría y total general — `app/views/pos/reports/monthly_sales_by_seller_and_client_category.html.erb:48-98`

### Cambio 1 — Los totales son ventas reales, no facturación, y las notas de crédito no se desglosan aparte
- Antes: "Totales facturados por vendedor." / "Totales facturados por categoria de cliente." / "Notas de credito desglosadas por vendedor y categoria de cliente (si se incluyen)." / "Ventas reales (facturas menos notas de credito)."
- Después: "Total por vendedor y total general." / "Total por categoria de cliente." / "Las notas de credito se descuentan en cada cruce y en los totales cuando se activa 'Incluir notas de credito'." (y matriz con columna para ventas sin categoría)
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/reports/monthly_sales_by_seller_and_client_category.html.erb:66-76,86-96` (usa `@real_sales` y `@total_real_sales_*`), `app/controllers/pos/reports_controller.rb:285-315` (ventas reales = facturas − notas de crédito; no hay tabla de notas de crédito)
- Confianza: alta

### Pendiente (menor, conservado)
- El reporte se limita al punto de venta predeterminado, cuyo nombre aparece en el título (`app/controllers/pos/reports_controller.rb:131-133`, `app/views/pos/reports/monthly_sales_by_seller_and_client_category.html.erb:1`). El documento no lo aclara; no se edita por no ser afirmación falsa.

## Comprobaciones finales
- `../baculo` sin modificaciones por este lote (solo `git log` de lectura).
- No se borraron imágenes ni `<figcaption>`; no se tocaron archivos fuera del lote.
