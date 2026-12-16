# Lote: reportes de ventas (2)

Ocho reportes de `docs/reportes-de-ventas/`. Código de referencia:
`app/views/sales/reports`, `app/controllers/sales/reports_controller.rb`,
`app/views/layouts/sales/_reports.html.erb`, `config/routes.rb`.
Los rótulos del menú salen de claves `t('...')` resueltas por Redis; se validó la
clave usada por la vista y su semántica (PLAN §9).

---

## docs/reportes-de-ventas/cierre-diario-resumido.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Cierre Diario Resumido" — `app/views/layouts/sales/_reports.html.erb:89` (`t('SummarizedDailyClose')`).
- Ruta `GET /sales/reports/summarized_daily_close` — `config/routes.rb:849`.
- Totales de facturación y cobro sin detalle de facturas — `app/views/sales/reports/summarized_daily_close.html.erb:106-170`.
- La selección de fecha, punto de venta, vendedor y tipo de fecha existe — `.../summarized_daily_close.html.erb:7-45`.

### Cambio 1 — Faltaban filtros que condicionan el resultado
- Antes: "4. Seleccionar el día a consultar." (único paso de filtro)
- Después: pasos 4 y 5 con día, punto de venta, vendedor y tipo de fecha.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/summarized_daily_close.html.erb:6-45`; el controlador preselecciona un punto de venta y un vendedor (`app/controllers/sales/reports_controller.rb:6581-6582`, `:6614`), por lo que el total no es el de toda la empresa si no se cambian.
- Confianza: alta

### Pendiente
- El encabezado de la página usa `t("DailyClose")` (`summarized_daily_close.html.erb:1`), la misma clave que el reporte "Cierre Diario" (`daily_close.html.erb:1`), mientras el menú usa `t('SummarizedDailyClose')` (`_reports.html.erb:89`). Inconsistencia de la aplicación, no del documento; no se editó.

---

## docs/reportes-de-ventas/cierre-por-hora.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Cierre por Hora" — `_reports.html.erb:91` (`t('HourlyClose')`).
- Ruta `GET /sales/reports/hourly_close` — `config/routes.rb:782`; coincide con el figcaption del documento.
- Filtros punto de venta, fecha de inicio, hora de inicio y cantidad de horas — `app/views/sales/reports/hourly_close.html.erb:7-17`.
- El reporte muestra ventas y pagos del punto de venta en la ventana horaria — `.../hourly_close.html.erb:41-155`; totales por término de pago y por método de pago (`:74-87`, `:137-152`).

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/clientes-con-pagos-vencidos.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Clientes con Pagos Vencidos" — `_reports.html.erb:66` (`t('ClientWithOverduePayments')`).
- Ruta `GET /sales/reports/clients_with_overdue_payments` y variante `.json` — `config/routes.rb:828`.
- Columnas Categoría de cliente, Cliente y Vencido — `app/views/sales/reports/clients_with_overdue_payments.html.erb:14-16`.
- Cálculo: facturas no anuladas, emitidas, no pagadas, con saldo vencido a la fecha — `app/controllers/sales/reports_controller.rb:2380`.
- JSON con `id`, `info`, `cat`, `default_seller`, `due`, `currency` — `app/controllers/sales/reports_controller.rb:2386`; `cat` y `default_seller` se serializan como texto o `null`, igual que el ejemplo.
- La tabla HTML también ofrece "Exportar a Excel" — `.../clients_with_overdue_payments.html.erb:8` (el documento no lo menciona ni lo niega).

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/clientes-mensuales-por-vendedor.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Clientes Mensuales del Vendedor" — `_reports.html.erb:7` (`t('SellerMonthlyClients')`).
- Ruta `GET /sales/reports/seller_monthly_clients` — `config/routes.rb:769`; coincide con el figcaption.
- Filtros mes, año, cantidad de meses, tipo de documento, vendedores (selección múltiple), IVA y notas de crédito — `app/views/sales/reports/seller_monthly_clients.html.erb:6-33`.
- Columnas por cliente: vendedor, cliente, referencia, dirección, TIN, contacto, correo, teléfono, categoría, facturas, notas de crédito, facturado e impago — `.../seller_monthly_clients.html.erb:81-95`.
- Exportación a Excel disponible — `.../seller_monthly_clients.html.erb:76`.

### Cambio 1 — El detalle no es "facturas pagadas" sino montos
- Antes: "con el detalle de las que ya se pagaron y de las que siguen pendientes".
- Después: "con el monto facturado y el saldo pendiente de cada cliente".
- Clasificación: INCORRECTO
- Evidencia: `seller_monthly_clients.html.erb:93-94` (columnas Facturado e Impago) y `:118-119` (solo esos dos montos por fila).
- Confianza: alta

### Cambio 2 — Pasos y capacidades de filtrado
- Antes: "elegir el mes, año y de que vendedor… Aparecerán las facturas y la cantidad de las facturas que se han pagado y cuales no…"; viñeta "Filtrar por rango de fechas".
- Después: se añade la cantidad de meses y el contenido real de la tabla; la viñeta pasa a "Filtrar por mes, año y cantidad de meses" y se agregan tipo de documento y notas de crédito.
- Clasificación: DESACTUALIZADO / INCOMPLETO
- Evidencia: `seller_monthly_clients.html.erb:12-18` (meses 1–36 y tipo de documento), `:24-32` (IVA y notas de crédito); `app/controllers/sales/reports_controller.rb:258-260`, `:267-279`.
- Confianza: alta

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/comisiones-de-vendedores-por-proveedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Comisiones de Vendedores por Proveedor" — `_reports.html.erb:28` (`t('SellerInvoicesByVendor')`).
- Ruta `GET /sales/reports/seller_invoices_by_vendor` — `config/routes.rb:826`; coincide con el figcaption.
- Desglose por proveedor de los ítems vendidos: filtro "Proveedor" y columna "Total proveedor" — `app/views/sales/reports/seller_invoices_by_vendor.html.erb:24-27`, `:98`, `:117`.
- Filtros: mes, año, meses, vendedor, punto de venta, proveedor, tipo de documento y notas de crédito — `.../seller_invoices_by_vendor.html.erb:6-36`.
- Exportación a Excel — `.../seller_invoices_by_vendor.html.erb:45`.
- El reporte no calcula un porcentaje de comisión; entrega el desglose para calcularla, como afirma el documento.

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/contribucion-de-clientes-a-las-ventas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Contribución de Clientes a las Ventas" — `_reports.html.erb:108` (`t('CustomersContributionToSales')`).
- Ruta `GET /sales/reports/customers_contribution_to_sales` — `config/routes.rb:780`; coincide con el figcaption.
- Columnas: categoría, cliente, facturas, notas de crédito, total y contribución (%) — `app/views/sales/reports/customers_contribution_to_sales.html.erb:76-81`.
- Porcentaje = monto del cliente / total, y fila de total al 100% — `.../customers_contribution_to_sales.html.erb:94`, `:101-103`.
- Filtros de fechas, punto de venta, vendedor, IVA y notas de crédito — `.../customers_contribution_to_sales.html.erb:7-30`; exportación a Excel `:71`.

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/contribucion-de-items-a-las-ventas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Ventas > Reportes > Contribución de Ítems a las Ventas" — `_reports.html.erb:109` (`t('ItemsContributionToSales')`).
- Ruta `GET /sales/reports/items_contribution_to_sales` — `config/routes.rb:774`.
- Columnas: categoría, código de ítem, ítem/paquete, cantidad, total de ventas y contribución — `app/views/sales/reports/items_contribution_to_sales.html.erb:79-84`.
- Porcentaje = participación del ítem sobre el total vendido; fila total con 100% — `.../items_contribution_to_sales.html.erb:96`, `:103-105`.
- Filtros de fechas, agencia, vendedor, IVA y notas de crédito — `.../items_contribution_to_sales.html.erb:7-30`; exportación a Excel `:69`.

### Pendiente
- Ninguno.

---

## docs/reportes-de-ventas/costos-de-items-en-facturas-en-una-fecha.md — CORREGIDO

### Verificado sin cambios
- Menú "Ventas > Reportes > Costos de Ítems en Facturas en una Fecha" — `_reports.html.erb:140` (`t('InvoicesItemsCostInDate')`).
- Ruta `GET /sales/reports/invoices_items_cost_in_date` — `config/routes.rb:832`.
- El reporte muestra costos de los ítems de facturas no anuladas del período — `app/controllers/sales/reports_controller.rb:4905`; columnas de costo promedio, fecha del costo y diferencia — `app/views/sales/reports/invoices_items_cost_in_date.html.erb:50-55`.
- No hay exportación: el controlador solo responde HTML (`app/controllers/sales/reports_controller.rb:4907-4909`) y no existe vista `.xls`. El documento no promete ninguna.

### Cambio 1 — El filtro no es un rango libre de fechas
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar el mes, el año y la cantidad de meses."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/sales/reports/invoices_items_cost_in_date.html.erb:6-15` (mes, año y meses de 1 a 6); `app/controllers/sales/reports_controller.rb:4883-4906`.
- Confianza: alta

### Pendiente
- Ninguno.

---

## Notas del lote
- `git diff --check` sin errores en los tres archivos editados.
- `../baculo` no fue modificado por este lote; `git -C ../baculo status --short` reporta `M db/structure.sql`, cambio preexistente ajeno a esta auditoría.
- Figcaptions verificados contra rutas existentes; no se borró ninguna imagen.
