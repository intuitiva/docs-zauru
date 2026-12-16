# Lote reportes-ventas-10 (10 documentos)

> Solo lectura en `../baculo`. Menú de reportes de ventas: `app/views/layouts/sales/_reports.html.erb` (bloque Pagos `:54-81`); rutas del namespace en `config/routes.rb:764` y `:795-862`. Rótulos literales en Redis (`PLAN.md` §9): se validó la clave y su semántica, no el literal YAML.
> Nota: `git -C ../baculo status --short` ya mostraba `db/structure.sql` modificado antes de este lote; no lo toqué.

## docs/reportes-de-ventas/pagos-pendientes-por-categoria-de-cliente.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes por Categoría de Cliente" — `_reports.html.erb:64` (`ClientCategoryPendingPayments`), ruta `config/routes.rb:799`; URL de la captura correcta.
- Filtros de la vista: categoría de cliente y tipo de documento (facturas / órdenes / ambas) — `client_category_pending_payments.html.erb:6-20`.
- Columnas por documento y columnas de pago provisional (`UnconfirmedPayments`) — vista `:81-119`, controlador `:2418`, `:2421`.
- Exportación a Excel — vista `:26`, controlador `:2430`.
- "Pagos provisionales" es el término que usan los demás documentos del módulo (`docs/ventas/cobros-sin-confirmar.md:2,7`): se conserva.

### Cambio 1 — No agrupa por categoría: muestra una categoría a la vez
- Antes: "¿Quiere saber cuánto le deben, agrupado por categoría de cliente? … este reporte se lo dice en segundos"
- Después: "¿Quiere saber cuánto le deben los clientes de una categoría? … este reporte le muestra, para la categoría que elija, el saldo pendiente de cada cliente con el detalle de sus documentos"
- Clasificación: INCORRECTO
- Evidencia: controlador `:2399-2414` (toma `payee_categories.first` por defecto y filtra por una sola categoría); vista `:41-49` (un bloque por cliente dentro de esa categoría); no hay subtotales ni tabla por categoría
- Confianza: alta

### Cambio 2 — Faltaban los filtros del reporte
- Antes: solo tres pasos (Ventas > Reportes > nombre del reporte).
- Después: paso 4 "Seleccionar la categoría de cliente y el tipo de documento (facturas, órdenes o ambas)."
- Clasificación: INCOMPLETO
- Evidencia: vista `:7-16` (selectores `client_category` e `invoice_order`); controlador `:2391-2404`
- Confianza: alta

### Cambio 3 — Ajuste de la frase final
- Antes: "puede decidir a qué categoría de clientes conviene cobrarle primero"
- Después: "puede revisar categoría por categoría, decidir a cuáles conviene cobrarles primero"
- Clasificación: INCORRECTO (coherencia con el cambio 1)
- Evidencia: misma que el cambio 1
- Confianza: alta

## docs/reportes-de-ventas/pagos-pendientes-por-etiqueta-de-cliente-y-vendedor.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes por Etiqueta de Cliente y Vendedor" — `_reports.html.erb:65` (`ClientTagAndSellerPendingPayments`), ruta `config/routes.rb:800`; URL de la captura correcta.
- La vista tiene filtros de vendedor, etiqueta de cliente y tipo de documento — `client_tag_and_seller_pending_payments.html.erb:6-19`.
- Totales por cliente y total general de ventas, pendiente y pagos provisionales — vista `:101-128`, controlador `:5294-5296`.
- Exportación a Excel — vista `:28`, controlador `:5300`.

### Cambio 1 — Filtra por una etiqueta y un vendedor; no totaliza "por cada etiqueta y vendedor"
- Antes: "este reporte le dice en segundos cuánto queda pendiente de cobrar por cada etiqueta y por cada vendedor"
- Después: "…cuánto queda pendiente de cobrar a los clientes de la etiqueta que elija, con la opción de limitarlo a un solo vendedor"
- Clasificación: INCORRECTO
- Evidencia: controlador `:5245` (una sola etiqueta, `@tag`), `:5238-5239` (un solo vendedor o todos); vista `:10-15` (`select_tag` simple, sin `multiple`), `:41-47` (la agrupación visible es por categoría de cliente, no por etiqueta)
- Confianza: alta

### Cambio 2 — Paso de filtros incompleto y en plural
- Antes: "4. Seleccionar las etiquetas a filtrar."
- Después: "4. Seleccionar la etiqueta de cliente y, si lo desea, el vendedor y el tipo de documento."
- Clasificación: INCORRECTO
- Evidencia: vista `:10-19`; controlador `:5227`, `:5238`, `:5245`
- Confianza: alta

## docs/reportes-de-ventas/pagos-pendientes-por-vendedor.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Pendientes por Vendedor" — `_reports.html.erb:73` (`SellerPendingPayments`), ruta `config/routes.rb:819`; URL de la captura correcta.
- Exportación a Excel — vista `:43`, controlador `:4345`.
- Columnas de antigüedad (1-30, 31-60, 61-90, 90+) y totales — vista `:53-71`, `:124-134`.

### Cambio 1 — No agrupa por vendedor: es un listado detallado filtrado por vendedor
- Antes: "Muestra los pagos pendientes agrupados por vendedor, para que cada quien tenga clara su lista del día."
- Después: "Muestra el listado detallado de los documentos pendientes de cobro, filtrado por vendedor y por etiqueta de cliente, con la antigüedad de cada saldo, para que cada quien tenga clara su lista del día."
- Clasificación: INCORRECTO
- Evidencia: controlador `:4312-4315` (filtro por vendedor, `All` por defecto), `:4341` (consulta plana ordenada por fecha, sin agrupar); vista `:50-71` (una fila por documento)
- Confianza: alta

### Cambio 2 — Faltaban los filtros del reporte
- Antes: solo tres pasos.
- Después: paso 4 "Seleccionar el vendedor, el tipo de documento y, si lo desea, las etiquetas de cliente."
- Clasificación: INCOMPLETO
- Evidencia: vista `:6-19` (vendedor, tipo de documento, etiquetas múltiples); controlador `:4301-4328`
- Confianza: alta

### Cambio 3 — La vista no compara la deuda entre vendedores
- Antes: "usted puede ver de un vistazo quién concentra la mayor deuda pendiente"
- Después: "usted puede revisar con detalle la antigüedad de lo pendiente"
- Clasificación: INCORRECTO
- Evidencia: vista `:124-134` (un solo pie de totales para todo el listado, sin total por vendedor); controlador `:4342-4343`
- Confianza: alta

## docs/reportes-de-ventas/pagos-por-cobrador.md — CORREGIDO

### Verificado sin cambios
- Ruta `config/routes.rb:839` (`charger_monthly_payments`), enlace de menú `_reports.html.erb:77` (`ChargerMonthlyPayments`).
- Filtros reales: fecha inicial, fecha final, cobrador, "Incluir notas de crédito", "Incluir pagos en borrador" — `charger_monthly_payments.html.erb:6-27`.
- Exportación a Excel y total del pie — vista `:59`, `:124-129`; controlador `:5402`, `:5397`.
- Columnas: vendedor de la factura, fecha, estado, método de pago, números, cliente, factura, monto y pagado — vista `:66-90`.

### Cambio 1 — No totaliza por cobrador: es un listado de pagos con el cobrador que los registró
- Antes: "Este reporte le muestra los pagos procesados por cada cobrador en el rango de fechas que elija"
- Después: "…le muestra los pagos procesados en el rango de fechas que elija, con el cobrador que los registró, y puede filtrarlo por cobrador para ver su recaudación"
- Clasificación: INCORRECTO
- Evidencia: controlador `:5396-5397` (detalle de `PaymentDetail` filtrado por `payments.charger_id`, con un único total global); vista `:94-129` (sin subtotales por cobrador ni columna de cobrador)
- Confianza: alta

### Cambio 2 — Faltaban filtros y casillas
- Antes: "4. Seleccionar el rango de fechas."
- Después: paso 4 con fecha inicial/final y cobrador; paso 5 con las casillas de notas de crédito y pagos provisionales.
- Clasificación: INCOMPLETO
- Evidencia: vista `:6-27` (`date`, `end_date`, `charger`, `include_credit_notes`, `include_draft_payments`); controlador `:5353-5392`
- Confianza: alta

### Pendiente
- Rótulo exacto del menú: la vista usa la clave `ChargerMonthlyPayments` (`_reports.html.erb:77`); el literal español vive en Redis y no pude leerlo. Conservé el título y el paso 3 del documento.

## docs/reportes-de-ventas/pagos-por-metodo-de-pago-agrupados-por-vendedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos por Método de Pago Agrupados por Vendedor" — `_reports.html.erb:76` (`ReceivedPaymentsPerPaymentMethodGroupedBySeller`), ruta `config/routes.rb:861`; ambas capturas apuntan a la ruta correcta.
- Filtros descritos (fecha inicial, fecha final, pagos confirmados activo por defecto, vendedor, método de pago) — `received_payments_per_payment_method_grupued_by_seller.html.erb:6-26`; controlador `:7548-7563`.
- Tabla por vendedor con columnas método de pago, cantidad de pagos y monto, más subtotal por vendedor — vista `:77-102`.
- Total general en el resumen del reporte — vista `:55-58`, controlador `:7614`.
- Exportación a Excel — vista `:61-72`.

## docs/reportes-de-ventas/pagos-vencidos-de-un-cliente.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Pagos Vencidos de un Cliente" — `_reports.html.erb:68` (`ClientPendingOverduePayments`), ruta `config/routes.rb:835`; URL de la captura correcta.
- Filtro por cliente — `client_pending_overdue_payments.html.erb:6-13`; solo lista clientes y facturas con saldo y vencimiento anterior o igual a hoy (`payment_expected_at <= Date.current`) — controlador `:2508-2515`.
- La vista muestra una fila por factura vencida con totales al pie — `:95-135`. Basta con el filtro de cliente, como describe el documento.
- También ofrece envío por correo a usted o al cliente — vista `:43-93`; el documento no lo menciona, pero no afirma lo contrario (no se añade).

## docs/reportes-de-ventas/paquete-mensual.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Paquete Mensual" — `_reports.html.erb:48` (`MonthlyBundle`), ruta `config/routes.rb:775`; URL de la captura correcta.
- Filas por mes y columnas por vendedor, con total por mes, total por vendedor y total general — `monthly_bundle.html.erb:46-80`.
- Cuenta cantidades de líneas del paquete en facturas emitidas y no anuladas — controlador `:571-580`.

### Cambio 1 — Es un rango de meses y de un solo paquete, no "el mes" de "cada paquete"
- Antes: "este reporte le muestra cuántas unidades de cada paquete se vendieron en el mes"
- Después: "…cuántas unidades de un paquete se vendieron en cada mes del rango que elija"
- Clasificación: INCORRECTO
- Evidencia: vista `:6-19` (desde mes/año y hasta mes/año, un solo `bundle_id`); controlador `:541`, `:544-567`
- Confianza: alta

### Cambio 2 — Se elige un rango de meses
- Antes: "4. Seleccionar el paquete y el mes a consultar."
- Después: "4. Seleccionar el paquete y el rango de meses a consultar."
- Clasificación: INCOMPLETO
- Evidencia: vista `:7-15`; controlador `:544-549`
- Confianza: alta

## docs/reportes-de-ventas/paquetes-vendidos-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Paquetes Vendidos entre Fechas" — `_reports.html.erb:143` (`BundleSalesBetweenDates`), ruta `config/routes.rb:842`.
- Filtros de fecha inicial y fecha final — `bundle_sales_between_dates.html.erb:5-12`; controlador `:5965-5989`.

### Cambio 1 — No lista "todos los paquetes": detalla un paquete por vez
- Antes: "Es el listado detallado de todos los paquetes vendidos en el rango de fechas que usted elija."
- Después: "Es el listado detallado de las líneas vendidas de un paquete en el rango de fechas que usted elija, con cantidad, precio y costo."
- Clasificación: INCORRECTO
- Evidencia: vista `:13-16` (selector único `bundle`), `:48-63` (columnas cantidad, precio, costo, costo unitario, diferencia); controlador `:5993-5997` (una sola línea por `bundle_id`)
- Confianza: alta

### Cambio 2 — Faltaba el selector de paquete
- Antes: "4. Seleccionar el rango de fechas."
- Después: "4. Seleccionar el rango de fechas y el paquete."
- Clasificación: INCOMPLETO
- Evidencia: vista `:13-16`; controlador `:5995-5996`
- Confianza: alta

## docs/reportes-de-ventas/registro-de-clientes-entre-meses.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Registro de Clientes entre Meses" — `_reports.html.erb:70` (`RecordOfClientsBetweenMonths`), ruta `config/routes.rb:810`; URL de la captura correcta.
- La vista muestra cliente, mes/año, cantidad de meses y lo facturado, y luego una tabla de documentos (órdenes, facturas, pagos y cobros provisionales) con saldo acumulado — `record_of_clients_between_months.html.erb:32-49`, `:57-200`.
- Exportación a Excel — vista `:54-56`, controlador `:3603`.
- Existe la versión PDF con envío por correo a usted o al cliente — `record_of_clients_between_months_pdf.html.erb:51-108`, ruta `config/routes.rb:811`.

### Cambio 1 — No compara dos meses ni clasifica clientes nuevos/perdidos
- Antes: "Este reporte compara dos meses y le muestra quiénes son clientes nuevos, quiénes se mantuvieron y quiénes se fueron."
- Después: "Este reporte le muestra los documentos y los pagos de un cliente a partir del mes que elija, a lo largo de la cantidad de meses que indique, con el saldo acumulado después de cada movimiento."
- Clasificación: INCORRECTO
- Evidencia: controlador `:7653-7705` (un cliente, `@date` + `@months`, rango de facturas del cliente); vista `:6-22` (filtros cliente, mes, año, meses); no hay comparación entre dos meses ni cálculo de altas/bajas
- Confianza: alta

### Cambio 2 — Faltaban los filtros de cliente, año y cantidad de meses
- Antes: "4. Seleccionar los dos meses a comparar."
- Después: "4. Seleccionar el cliente, el mes, el año y la cantidad de meses a consultar."
- Clasificación: INCORRECTO
- Evidencia: vista `:6-22`; controlador `:7659-7677`
- Confianza: alta

### Cambio 3 — La exportación disponible es a Excel; el PDF va por la versión PDF del reporte
- Antes: "Incluye opción de exportar a PDF."
- Después: "Incluye opción de exportar a Excel; para enviarlo en PDF por correo existe la versión PDF del reporte."
- Clasificación: INCORRECTO
- Evidencia: vista `:54-56` (`ExportExcel`) y controlador `:3601-3604`; la respuesta del reporte solo admite HTML y XLS (`:3601-3604`); el PDF es otra acción y solo HTML (`:3607-3613`), con envío por correo en `record_of_clients_between_months_pdf.html.erb:51-108`
- Confianza: alta

### Cambio 4 — Ajuste de la frase final
- Antes: "Con esta comparativa puede reaccionar a tiempo: contactar a los clientes que se alejan y dar seguimiento a los que llegaron."
- Después: "Con este historial puede reaccionar a tiempo: detectar saldos que se acumulan y dar seguimiento a los pagos de cada cliente."
- Clasificación: INCORRECTO (coherencia con el cambio 1)
- Evidencia: misma que el cambio 1
- Confianza: alta

## docs/reportes-de-ventas/reporte-de-cheques.md — REVISION_HUMANA

### Verificado
- No encontré reporte, vista ni acción de "cheques" en ventas: `app/views/sales/reports/` no tiene archivo alguno de cheques; `config/routes.rb` no expone ruta de reporte de cheques (`:839`, `:861` son cobrador; `:856` es `check_report`, que solo consulta el estado de procesos asíncronos vía JSON — `sales/reports_controller.rb:3537-3550`).
- El menú de reportes de ventas no tiene ítem de cheques — `_reports.html.erb:54-81`.
- El documento no tiene captura ni figcaption que permitan rastrear la URL; solo describe "cheques pendientes de cobro y su estado".
- No se edita: una búsqueda sin resultados no prueba inexistencia (`PLAN.md` §4) y podría depender de configuración, permisos o de otro módulo.

### Pendiente
- "Reporte de Cheques" — investigado en `app/views/sales/reports`, `app/controllers/sales/reports_controller.rb`, `config/routes.rb` y `layouts/sales/_reports.html.erb`; no se pudo localizar la pantalla. Requiere revisión humana (posible reporte retirado o de otro módulo).
