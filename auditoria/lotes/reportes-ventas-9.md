# Lote reportes-ventas-9 (8 documentos)

> Solo lectura en `../baculo`. Menú común verificado: enlaces del sidebar de reportes de ventas en `app/views/layouts/sales/_reports.html.erb:57-83`; rutas del namespace en `config/routes.rb:764` y `:795-803`, `:816`, `:822`. Rótulos literales en Redis (`PLAN.md` §9): se validó la clave y la semántica, no el literal YAML.
> Nota: `git -C ../baculo status --short` ya mostraba `db/structure.sql` modificado antes de este lote; no lo toqué.

## docs/reportes-de-ventas/pagos-diarios-por-metodo-de-pago.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Diarios por Método de Pago" — `_reports.html.erb:69` (`DailyPaymentsByPaymentMethods`), ruta `config/routes.rb:803`; URL de la captura correcta (`app/views/sales/reports/daily_payments_by_payment_method.html.erb`).
- Columnas: una por método de pago de la empresa + Total, con pie de totales por método — vista `:29-37`, `:52-60`, controlador `:2534-2542`.
- El reporte lista todos los días del mes, con o sin cobros — vista `:41-49`.
- Suma solo pagos no anulados del mes — controlador `:2537-2539`; el documento no afirma otra cosa.
- Sin exportación (solo `format.html`) y el documento no promete ninguna — controlador `:2544-2546`.

### Cambio 1 — No es un "mapa de calor"; es una tabla por día y método
- Antes: "este reporte se lo pinta como un mapa de calor. Muestra los pagos de cada día del mes elegido, separados por método de pago"
- Después: "este reporte se lo muestra día por día. Presenta los pagos de cada día del mes elegido en columnas separadas por método de pago, con el total diario"
- Clasificación: INCORRECTO
- Evidencia: `daily_payments_by_payment_method.html.erb:29-49` (tabla simple, sin estilos de intensidad); `rg -i "heatmap|mapa de calor" ../baculo/app ../baculo/config` sin resultados; `_reports.html.erb:69`
- Confianza: alta

### Cambio 2 — También se elige el año
- Antes: "4. Seleccionar el mes a consultar."
- Después: "4. Seleccionar el mes y el año a consultar."
- Clasificación: INCOMPLETO
- Evidencia: `daily_payments_by_payment_method.html.erb:8-9` (selectores Month y año); controlador `:2529` usa `params[:year]` y `params[:month]`; el rango de años abarca desde la creación de la empresa (`:2526`)
- Confianza: alta

### Cambio 3 — Ajuste de la frase final ("mapa")
- Antes: "Con ese mapa podrá planear…"
- Después: "Con esa vista podrá planear…"
- Clasificación: INCORRECTO (coherencia con el cambio 1)
- Evidencia: misma que el cambio 1
- Confianza: alta

## docs/reportes-de-ventas/pagos-mensuales-por-vendedor.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Mensuales por Vendedor" — `_reports.html.erb:75` (`SellerMonthlyPayments`), ruta `config/routes.rb:816`; URL de la captura correcta.
- Columnas reales: vendedor, fecha, estado, método de pago, número de borrador, número de pago, referencia, recibo, cliente, RNC, factura, correlativo, memo, condición de pago, estado de factura, monto y pagado — vista `:66-90`; columnas extra de pasarela si hay configuración activa (`:77-80`, controlador `:4218`).
- Filtros: fecha inicial, fecha final, vendedor, "Incluir notas de crédito", "Incluir pagos en borrador" — vista `:6-27`, controlador `:4179-4216`.
- Exportación a Excel disponible — vista `:59`, controlador `:4224`.
- Pie de página con el total pagado — vista `:124-129`, controlador `:4217`.

### Cambio 1 — No agrupa por vendedor: es un listado de pagos con el vendedor de la factura
- Antes: "Agrupa los pagos recibidos en el mes por vendedor, para que compare la recaudación de todo el equipo de un solo vistazo."
- Después: "Lista los pagos recibidos en el rango de fechas que usted elija, con el vendedor de cada factura y el detalle de cada cobro, para que revise la recaudación de todo el equipo."
- Clasificación: INCORRECTO
- Evidencia: controlador `:4216` (consulta plana de `PaymentDetail` ordenada por `payments.reference`, sin agrupar ni sumar por vendedor); vista `:93-120` (una fila por pago, repetida la columna vendedor); total global único `:126-127`
- Confianza: alta

### Cambio 2 — Es un rango de fechas, no "el mes"
- Antes: "…los pagos recibidos en el mes…" / "Con ese comparativo…"
- Después: "…en el rango de fechas que usted elija…" / "Con ese detalle…"
- Clasificación: DESACTUALIZADO
- Evidencia: vista `:7-12` (StartDate/EndDate), controlador `:4176-4197` (por defecto últimos 7 días, sin límite mensual)
- Confianza: alta

## docs/reportes-de-ventas/pagos-pendientes-agrupados-por-vendedor-y-cliente.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes Agrupados por Vendedor y Cliente" — `_reports.html.erb:74` (`SellerGroupedPendingPaymentsByClient`), ruta `config/routes.rb:801`; URL de la captura correcta.
- Filtro real: vendedor (incluye vendedores inactivos) con opción "Todos" — vista `:6-13`, controlador `:2437-2438`.
- Exportación a Excel disponible — vista `:22`, controlador `:2462-2464`.
- Por cada cliente muestra límite de crédito, dirección, dirección de entrega, correo y notas, y la tabla de facturas pendientes con total, saldo y pagos sin confirmar — vista `:41-71`, `:77-122`; facturas vencidas resaltadas en rojo (`:97`).

### Cambio 1 — Se agrupa por cliente y se filtra por vendedor, no al revés
- Antes: "Agrupa los pagos pendientes primero por vendedor y luego por cliente, para que cada quien vea de un vistazo qué le falta por cobrar."
- Después: "Filtre por vendedor y obtendrá los pagos pendientes agrupados por cliente, con los datos de contacto de cada uno y el detalle de sus facturas abiertas."
- Clasificación: INCORRECTO
- Evidencia: vista `:25-30` (encabezado con el vendedor filtrado) y `:35-124` (un bloque por cliente, sin secciones por vendedor); controlador `:2440-2448` (los clientes salen del filtro de vendedor, no se agrupan); plantilla `seller_grouped_pending_payments_by_client.xls.erb:34` ("Facturas agrupadas por cliente del vendedor")
- Confianza: alta

## docs/reportes-de-ventas/pagos-pendientes-de-clientes-a-una-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes de Clientes a una Fecha" — `_reports.html.erb:61` (`ClientUnpaidPaymentsInDate`), ruta `config/routes.rb:797`; URL de la captura correcta.
- "Es el aging de pagos pendientes anclado a la fecha que usted elija": los tramos se calculan alrededor de la fecha indicada — controlador `:2144-2170`, `:2181-2197`; vista `:5-8` (campo Date).
- Paso 4 "Seleccionar la fecha de referencia" — vista `:5-8`, controlador `:2144-2153`; una fecha futura se ajusta a hoy (`:2150`), condición no mencionada en el documento.
- Columnas: categoría de cliente, cliente, tramos de antigüedad, total y documentos — vista `:82-93`, `:98-110`.
- Exportación a Excel disponible — vista `:76`.
- Filtros adicionales no enumerados en el documento (segmentos, días por segmento, agencia, vendedor) — vista `:9-24`; el documento no afirma que sean los únicos.

### Pendiente
- El documento no menciona que solo admite fechas hasta hoy (`reports_controller.rb:2150`); se conserva por no ser una afirmación falsa.

## docs/reportes-de-ventas/pagos-pendientes-de-clientes-aging.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes de Clientes (Aging)" — `_reports.html.erb:59` (`ClientUnpaidPayments`), ruta `config/routes.rb:795`; URL de la captura correcta.
- Filtros reales: segmentos (3 a 9), días por segmento (1 a 30), agencia y vendedor — vista `:6-21`; por defecto 7 segmentos de 15 días (`reports_controller.rb:1862-1864`).
- Columnas: categoría de cliente, cliente, un tramo de antigüedad por columna, total y documentos — vista `:79-88`, `:93-102`.
- Exportación a Excel disponible — vista `:73`.
- Total por tramos con porcentaje del total general — vista `:50-65`.

### Cambio 1 — Los rangos no son fijos 0-30/31-60/61-90/>90
- Antes: "Segmenta los saldos pendientes por antigüedad (0-30, 31-60, 61-90 y más de 90 días), y puede filtrarlo por punto de venta y vendedor…"
- Después: "Segmenta los saldos pendientes por antigüedad en tramos configurables (por defecto, rangos de 15 días alrededor de la fecha de hoy), y puede filtrarlo por agencia (punto de venta) y vendedor…"
- Clasificación: INCORRECTO
- Evidencia: controlador `:1862-1864` (por defecto `between_days = 15`, `segments = 7`), `:1881-1886` (tramos generados alrededor de la fecha de hoy, en ambos sentidos); vista `:8-12` (selectores Segments/SegmentDays) y `:81-86` (encabezados por número de días, no por rangos); `:6-21` (filtro rotulado `Agency`)
- Confianza: alta

### Pendiente
- La plantilla de Excel del reporte detallado usa tramos fijos (corriente, 0-31, 31-61, 61-91, 91-121, 121+) — `reports_controller.rb:8261` —, lo que puede explicar el origen de los rangos que tenía el documento. No afecta a este reporte HTML; se anota para revisión humana.

## docs/reportes-de-ventas/pagos-pendientes-de-clientes-incluyendo-ordenes.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes de Clientes Incluyendo Órdenes" — `_reports.html.erb:63` (`ClientUnpaidPaymentsIncludeOrders`), ruta `config/routes.rb:822`; URL de la captura correcta.
- "Suma también las órdenes de venta no facturadas": la consulta no exige `issued`, así que incluye facturas emitidas y pedidos no emitidos — controlador `:4444-4448`; en el resto de reportes de cartera sí se filtra `issued: true` (p. ej. `:2051`).
- Filtros reales: segmentos, días por segmento y agencia — vista `:6-20`; el documento no los enumera.
- Columnas: categoría de cliente, cliente, tramos de antigüedad y total — vista `:60-72`, `:76-84`.
- Exportación a Excel disponible — vista `:57`.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/pagos-pendientes-de-un-cliente.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes de un Cliente" — `_reports.html.erb:67` (`ClientPendingPayments`), ruta `config/routes.rb:802`.
- Paso 4 "Seleccionar el cliente" — vista `:6-13`, controlador `:2470-2473`.
- "Detalle de lo que ese cliente debe": resumen del cliente (categoría, direcciones, correo, total pendiente) y tabla por vendedor con facturas, saldo pendiente y estado — vista `:23-48`, `:111-218`.
- "Seguimiento de sus anticipos": los pedidos no facturados con abonos se listan como filas "Order" con sus pagos aplicados — controlador `:2476`, vista `:136-171`.
- Exportación a Excel y envío por correo a mí o al cliente — vista `:55-57`, `:106-109`.
- Filas vencidas resaltadas — vista `:138`, `:174`.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/pagos-pendientes-detallados-de-clientes.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes Detallados de Clientes" — `_reports.html.erb:60` (`DetailedClientUnpaidPayments`), ruta `config/routes.rb:796`; URL de la captura correcta.
- "Es el mismo aging… pero con una fila por factura": misma lógica de tramos que el aging, con una fila por factura — controlador `:2039-2107`, vista `:107-119`.
- Filtros reales: segmentos, días por segmento, agencia, vendedor y categoría de cliente — vista `:6-29`; el documento no los enumera.
- "Exportarse a Excel con formato de balance": la exportación `.xls` usa la plantilla de hoja de balance (categoría, cliente, factura, cargo, abono, saldo y tramos) — controlador `:2114-2134`, plantilla `app/views/sales/reports/detailed_clients_unpaid_payments_balance_sheet.xls.erb`.
- Solo facturas emitidas, no anuladas, no pagadas y con saldo distinto de cero — controlador `:2051`.

### Pendiente
- El documento dice "información completa del cliente"; en pantalla solo se muestran categoría y nombre/RNC del cliente (`detailed_clients_unpaid_payments.html.erb:92-93`), mientras el Excel añade el desglose por categoría y cliente. No se edita por ser una descripción comercial y no contradecir columnas concretas.
