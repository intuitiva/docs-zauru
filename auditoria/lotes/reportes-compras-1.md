# Lote reportes de compras 1

Código revisado (solo lectura): `app/views/purchases/reports/`, `app/views/layouts/purchases/_reports.html.erb`,
`app/controllers/purchases/reports_controller.rb`, `config/routes.rb`.

## docs/reportes-de-compras/categoria-de-item-de-compra-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- "Ir a Compras > Reportes > Categoria de Item de Compra entre Fechas" — `app/views/layouts/purchases/_reports.html.erb:29`, `app/views/layouts/_navigation.erb:127`, `config/routes.rb:974`.
- "ver de un vistazo toda la actividad de compra de una categoría" — la vista resume cantidad y costo final total: `app/views/purchases/reports/item_category_purchases_between_dates.html.erb:44-49`.

### Cambio 1 — Solo incluye órdenes recibidas
- Antes: "…le presenta todas las órdenes de compra que incluyen productos de la categoría seleccionada entre las fechas que elija."
- Después: "…le presenta las órdenes de compra recibidas que incluyen productos de la categoría seleccionada, en el periodo que elija."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:1718-1719` (filtra `received => true`, `voided => false` y `delivery_date` en el rango).
- Confianza: alta

### Cambio 2 — Filtros reales del reporte
- Antes: "4. Seleccionar la categoria y el rango de fechas."
- Después: "4. Seleccionar la categoría, la fecha de inicio y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/item_category_purchases_between_dates.html.erb:10-26` (campos `date`, `days` 1..31 e `item_category`).
- Confianza: alta

## docs/reportes-de-compras/categorias-de-productos-comprados-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Agrupación por categoría de producto y por grupo de cuenta contable — `app/controllers/purchases/reports_controller.rb:1525-1542`; columnas Categoría, Costo total, Total sin IVA y Porcentaje: `app/views/purchases/reports/purchased_item_categories_between_dates.html.erb:135-138`.
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:25`, `config/routes.rb:996`.

### Cambio 1 — Filtros reales del reporte
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar la fecha de inicio y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/purchased_item_categories_between_dates.html.erb:11-19`.
- Confianza: alta

## docs/reportes-de-compras/categorias-de-productos-comprados-por-agencia-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Cantidades, costo en moneda local y costo sin IVA — `app/controllers/purchases/reports_controller.rb:2793-2796`; encabezados `app/views/purchases/reports/purchased_item_categories_by_agency_between_dates.html.erb:111-119`.
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:26`, `config/routes.rb:997`.

### Cambio 1 — El detalle es por producto, la categoría es un filtro
- Antes: "…este reporte desglosa las compras por agencia y categoría entre dos fechas…"
- Después: "…este reporte desglosa las compras por agencia y producto, con la opción de filtrar por categoría, en el periodo que elija…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:2786` (agrupa por agencia, nombre de ítem, bundle y fecha de recepción); `…/purchased_item_categories_by_agency_between_dates.html.erb:26,34` (categoría con opción "Todos").
- Confianza: alta

### Cambio 2 — Filtros reales del reporte
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar la fecha de inicio, la cantidad de días y, si lo desea, la categoría y las agencias."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/purchased_item_categories_by_agency_between_dates.html.erb:10-34,68`.
- Confianza: alta

## docs/reportes-de-compras/cierre-diario-de-compras.md — CORREGIDO

### Verificado sin cambios
- Órdenes del día, pagos, anuladas y totales por término y método de pago — `app/views/purchases/reports/daily_close.html.erb:102,157-170,175,236-244,256`; `app/controllers/purchases/reports_controller.rb:2668-2686`.
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:9`, `config/routes.rb:995`.

### Cambio 1 — Faltaban los filtros de almacén y comprador
- Antes: "4. Seleccionar la fecha a consultar."
- Después: "4. Seleccionar la fecha a consultar, el almacén y el comprador."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/reports/daily_close.html.erb:10,18,26`.
- Confianza: alta

## docs/reportes-de-compras/costo-de-inventario-a-una-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- "costos promedio registrados hasta esa fecha" — `app/controllers/purchases/reports_controller.rb:200-208` (último `average_cost` con `date <= @date`); columna "costo promedio ponderado": `app/views/purchases/reports/inventory_cost_in_date.html.erb:44`.
- "Seleccionar la fecha a consultar" — `app/views/purchases/reports/inventory_cost_in_date.html.erb:2-14`; ruta `config/routes.rb:1001`; menú `app/views/layouts/purchases/_reports.html.erb:7`.

## docs/reportes-de-compras/costo-de-inventario-actual-metodo-peps.md — SIN_CAMBIOS

### Verificado sin cambios
- Valuación con criterio PEPS en lugar del promedio — `app/controllers/purchases/reports_controller.rb:266-271` (`fifo_cost`).
- "Disponible por agencia y con exportacion SAT" — `app/views/purchases/reports/current_inventory_fifo_cost_by_agency.html.erb:4-24` (selector de agencia y exportaciones CSV/XLS a la acción `_sat`).
- Endpoint y campos del JSON (`code`, `item`, `mu`, `stock`, `unitcost`, `total`) — `config/routes.rb:961`, `app/views/purchases/reports/datatables_inventory_fifo_cost_by_agency.json.jbuilder:1-6`, `app/views/purchases/reports/_show_fifo.json.jbuilder:1-6`.

## docs/reportes-de-compras/costo-de-inventario-actual-por-agencia.md — SIN_CAMBIOS

### Verificado sin cambios
- "costo promedio de cada producto… para una agencia específica" — `app/controllers/purchases/reports_controller.rb:144-166`.
- "CSV (compatible con SAT) o XLS" — `app/views/purchases/reports/current_inventory_cost_by_agency.html.erb:22-23`; formatos en `app/controllers/purchases/reports_controller.rb:326-374`.
- JSON de ejemplo con `phystock` — `app/views/purchases/reports/_show.json.jbuilder:1-12`; ruta `config/routes.rb:960`.

## docs/reportes-de-compras/costo-inventario-actual.md — CORREGIDO

### Verificado sin cambios
- Totales y columnas de stock disponible, stock físico y valor total — `app/views/purchases/reports/current_inventory_cost.html.erb:21-24`; cálculo en `app/controllers/purchases/reports_controller.rb:64-83`.
- "CSV (compatible con SAT) o XLS" — `app/views/purchases/reports/current_inventory_cost.html.erb:4-5`; `app/controllers/purchases/reports_controller.rb:88-113`.
- Ruta del figcaption `purchases/reports/current_inventory_cost` — `config/routes.rb:962`.

### Cambio 1 — El reporte está en Compras, no en Ventas
- Antes: "1. Hacer click en Modulo de Ventas"
- Después: "1. Hacer click en el módulo Compras"
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:115` (módulo Compras), `app/views/layouts/purchases/_reports.html.erb:4` (enlace del reporte), `config/routes.rb:958-962`. No existe el reporte en el menú de ventas (`app/views/layouts/sales/_reports.html.erb`).
- Confianza: alta

### Cambio 2 — Columnas reales del listado
- Antes: "A un lado se enlista el número de existencias, el costo unitario y el costo total."
- Después: "A un lado se enlistan las existencias disponibles, las existencias físicas, el costo promedio del kardex y el costo total."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/current_inventory_cost.html.erb:21-24` (Stock disponible, Stock físico, Último costo promedio del kardex, Total).
- Confianza: alta

## docs/reportes-de-compras/cuentas-de-compras-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Cada línea de cuenta contable con su orden de compra — `app/views/purchases/reports/accounts_purchases_between_dates.html.erb:101-116`.
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:39`, `config/routes.rb:977`.

### Cambio 1 — No es una matriz
- Antes: "…este reporte le muestra en una matriz cada orden de compra con las cuentas contables que afecta."
- Después: "…este reporte le muestra en una tabla cada línea de cuenta contable de las órdenes de compra del periodo."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/accounts_purchases_between_dates.html.erb:101-116` (filas por cuenta: código, cuenta, número de orden, referencia, factura, proveedor, fechas y costos).
- Confianza: alta

### Cambio 2 — Filtros reales del reporte
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar la fecha de inicio y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/accounts_purchases_between_dates.html.erb:10-18`.
- Confianza: alta

### Cambio 3 — Cierre acorde a la tabla
- Antes: "Con esta matriz podrá ver rápidamente…"
- Después: "Con este listado podrá ver rápidamente…"
- Clasificación: INCORRECTO
- Evidencia: la misma tabla de `accounts_purchases_between_dates.html.erb:101-136`.
- Confianza: alta

## docs/reportes-de-compras/estado-de-cuenta-de-proveedor-por-meses.md — CORREGIDO

### Verificado sin cambios
- Saldo corriente (compras + cargos − pagos) y documentos fuera de periodo con pagos dentro — `app/controllers/purchases/reports_controller.rb:1780-1795`.
- Menú y ruta — `app/views/layouts/purchases/_reports.html.erb:50`, `config/routes.rb:975`.

### Cambio 1 — El periodo es de N meses, no de dos
- Antes: "…todas las órdenes de compra y cargos emitidos entre dos meses…"
- Después: "…todas las órdenes de compra y cargos emitidos en el periodo de meses que seleccione…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:1766-1773` (`months` de 1 a 12; `@to = (@date + (@months-1).months).end_of_month`); `app/views/purchases/reports/record_of_suppliers_between_months.html.erb:20`.
- Confianza: alta

### Cambio 2 — Filtros reales del reporte
- Antes: "4. Seleccionar el proveedor y el rango de meses."
- Después: "4. Seleccionar el proveedor, el mes inicial y la cantidad de meses."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/record_of_suppliers_between_months.html.erb:10-29` (mes, año, meses y proveedor).
- Confianza: alta

## Pendientes del lote

- Enlaces de exportación con `controller: "reports"` (sin prefijo `purchases/`) en varias vistas del módulo, p. ej. `app/views/purchases/reports/current_inventory_cost.html.erb:4-5`, `…/current_inventory_cost_by_agency.html.erb:22-23`, `…/purchased_item_categories_between_dates.html.erb:129`, `…/accounts_purchases_between_dates.html.erb:95`. No hay controlador ni rutas de nivel raíz `reports` (`config/routes.rb`), así que el destino real del botón queda sin confirmar. No se modificó ningún documento por esto (los docs solo afirman que existe exportación).
- El título del XLS de categorías por agencia usa la clave `PurchasedItemCategoriesByAgencyBetweenDates` pero el nombre de la hoja usa `PurchasedItemCategoriesBetweenDates` (`app/views/purchases/reports/purchased_item_categories_by_agency_between_dates.xls.erb:26,37`). Defecto de la aplicación, sin efecto en la documentación.
- `docs/reportes-de-compras/costo-inventario-actual.md:13` dice "Costo del Inventario Actual" y el título del doc es "Costo Inventario Actual"; la etiqueta proviene de la clave `CurrentInventoryCost` (Redis), no verificable en el repositorio. Se conservó.
- `git -C ../baculo status --short` muestra `M db/structure.sql` antes e independientemente de este lote; no se escribió ningún archivo de `../baculo` (solo lecturas con `read`, `grep` y `sed`).
