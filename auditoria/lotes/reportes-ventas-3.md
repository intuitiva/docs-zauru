# Lote reportes-ventas-3

> Nota: `git -C ../baculo status --short` reporta `M db/structure.sql`; no proviene de este lote (solo lecturas y búsquedas en `../baculo`).

## docs/reportes-de-ventas/detalle-de-almacenamiento-de-facturas-electronicas.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Detalle de Almacenamiento de Facturas Electrónicas — `app/views/layouts/sales/_reports.html.erb:113-117`
- Ruta `sales/reports/electronic_invoice_details_storage` — `config/routes.rb:792`
- Columnas: factura, cantidad, descripción, precio unitario y valor — `app/views/sales/reports/electronic_invoice_details_storage.html.erb:37-41`
- Exportación a Excel — `.../electronic_invoice_details_storage.html.erb:25-27`, `app/controllers/sales/reports_controller.rb:1240-1242`

### Cambio 1 — Falta el filtro de mes y año
- Antes: los pasos terminaban en "Seleccionar 'Detalle de Almacenamiento de Facturas Electrónicas'."
- Después: se agrega "Seleccionar el mes y el año."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/electronic_invoice_details_storage.html.erb:6-10` (selectores `month` y `year`), `app/controllers/sales/reports_controller.rb:1232-1236`
- Confianza: alta

### Pendiente
- El encabezado de la vista usa `t("ElectronicInvoicesStorage")` (`.../electronic_invoice_details_storage.html.erb:1`), la misma clave que el otro reporte, mientras el menú usa `ElectronicInvoiceDetailsStorage` (`_reports.html.erb:117`). Posible rótulo duplicado en la app; el título del documento coincide con el menú, se conserva.
- La consulta no filtra por comprobante electrónico: solo `invoices.taxable`, `issued` y `voided` (`reports_controller.rb:1238`). No se pudo confirmar si "facturas electrónicas" es una limitación real o solo el nombre del reporte; se conserva.

## docs/reportes-de-ventas/detalle-de-facturas-de-bundle-dinamico.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Bundles > Detalle de Facturas de Bundle Dinámico — `app/views/layouts/sales/_reports.html.erb:45-49`
- Ruta `sales/reports/category_bundle_invoice_details` — `config/routes.rb:843`
- Filtro de fecha inicial y final — `app/views/sales/reports/category_bundle_invoice_details.html.erb:3-21`, `app/controllers/sales/reports_controller.rb:7363-7386`
- Cantidad del bundle padre (`parent_quantity`) y precio prorrateado (`parent_prorated_price`) — `app/controllers/sales/reports_controller.rb:7411-7412`
- Exportación a Excel — `.../category_bundle_invoice_details.html.erb:31`

### Cambio 1 — La tabla tiene una columna más
- Antes: columnas Fecha, Bundle, Item, Cantidad y Precio.
- Después: se agrega "**Número de documento**: número de la factura."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/category_bundle_invoice_details.html.erb:40-47` (encabezados Date, DocumentNumber, Bundle, Item, Quantity, Price); `app/controllers/sales/reports_controller.rb:7402-7406` (`report_document_number`)
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/detalle-de-ventas-con-costos.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Detalle de Ventas con Costos — `app/views/layouts/sales/_reports.html.erb:121-122`
- Ruta `sales/reports/sales_details_with_costs` — `config/routes.rb:834`
- Filtro por fecha de emisión o de creación y rango de fechas — `app/views/sales/reports/sales_details_with_costs.html.erb:6-20`
- Columnas de costo unitario, costo de línea y margen bruto — `.../sales_details_with_costs.html.erb:72-77`, totales `:218-226`
- Exportación a Excel — `.../sales_details_with_costs.html.erb:43-45`

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/detalle-de-ventas-con-pagos.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Detalle de Ventas con Pagos — `app/views/layouts/sales/_reports.html.erb:124`
- Ruta `sales/reports/sales_details_with_payments` — `config/routes.rb:857`
- Filtros de fecha inicial, fecha final, agencia y vendedor — `app/views/sales/reports/sales_details_with_payments.erb:6-21`
- Columnas: fecha, cliente, categoría, código, ítem, proveedor, condición de pago, método de pago, cantidad y total — `.../sales_details_with_payments.erb:63-73`
- Exportación a Excel — `.../sales_details_with_payments.erb:52-54`

### Cambio 1 — El reporte no muestra el estado ni el saldo de la factura
- Antes: "Cuando no sabe si una factura ya fue pagada o cuánto falta por cobrar, este reporte cruza cada venta con sus pagos asociados y le muestra el estado de cada factura."
- Después: "Cuando necesita revisar cómo se cobró cada venta, este reporte lista las ventas del período con el detalle de sus ítems y los métodos de pago asociados a cada factura."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/sales_details_with_payments.erb:63-73` (no hay columna de estado, pagado ni saldo; solo método de pago), `app/controllers/sales/reports_controller.rb:6726`
- Confianza: alta

### Cambio 2 — La frase final prometía saldos
- Antes: "Así resuelve las dudas de los clientes sobre sus saldos sin ir a buscar los pagos uno por uno."
- Después: "Así revisa los pagos asociados a cada venta sin ir a buscarlos uno por uno."
- Clasificación: INCORRECTO
- Evidencia: misma vista `.../sales_details_with_payments.erb:63-73`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/documentos-emitidos-en-contingencia.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Documentos Emitidos en Contingencia — `app/views/layouts/sales/_reports.html.erb:125`
- Ruta `sales/reports/documents_issued_in_contingency` — `config/routes.rb:858`
- Filtros de fecha inicial y final sobre `issued_at` — `app/views/sales/reports/documents_issued_in_contingency.html.erb:6-13`, `app/controllers/sales/reports_controller.rb:6735-6774`
- Estados de contingencia (no emitido, emitido, contingencia innecesaria, error) — `app/controllers/sales/reports_controller.rb:6741-6746`
- Columnas Estado y Certificado el — `.../documents_issued_in_contingency.html.erb:39-48`, `:57-64`

### Pendiente
- El controlador declara `format.xls` (`app/controllers/sales/reports_controller.rb:6780-6783`) pero no existe plantilla `.xls.erb` ni enlace de exportación en la vista. No afecta al documento (no promete exportación); se registra para revisión técnica.

## docs/reportes-de-ventas/documentos-emitidos-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Documentos Emitidos por Cliente — `app/views/layouts/sales/_reports.html.erb:123`
- Ruta `sales/reports/documents_issued_by_client` — `config/routes.rb:838`
- Filtros de fechas, vendedor, cliente y casilla para incluir notas de crédito — `app/views/sales/reports/documents_issued_by_client.html.erb:6-33`
- Columnas: código, tipo de documento, número, cliente, subtotal, descuento, IVA y total — `.../documents_issued_by_client.html.erb:66-74`
- Notas de crédito incluidas por defecto — `app/controllers/sales/reports_controller.rb:5343-5345`, filas `.../documents_issued_by_client.html.erb:92-105`
- Exportación a Excel — `.../documents_issued_by_client.html.erb:56-58`

### Cambio 1 — El reporte está acotado a un rango de fechas
- Antes: "este reporte le lista todos los documentos emitidos para ese cliente"; pasos: solo "Seleccionar el cliente".
- Después: "…le lista los documentos emitidos para ese cliente en el rango de fechas…"; se agrega el paso "Seleccionar el rango de fechas."
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/views/sales/reports/documents_issued_by_client.html.erb:6-13` (fechas), `app/controllers/sales/reports_controller.rb:5305-5306` (rango por defecto de 7 días), `:5341`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/estado-de-cuenta-del-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Pagos > Estado de Cuenta del Cliente — `app/views/layouts/sales/_reports.html.erb:54-78`
- Ruta `sales/reports/client_balance_statement` — `config/routes.rb:831`
- Filtros de cliente, fecha inicial, días, incluir pedidos e incluir cargos no confirmados — `app/views/sales/reports/client_balance_statement.html.erb:6-31`
- Columnas y saldo acumulado (inicial, facturado, pagado, final) — `.../client_balance_statement.html.erb:66-81`, `:85-149`
- Exportación a Excel — `.../client_balance_statement.html.erb:61-63`

### Cambio 1 — No incluye notas de crédito y no abarca "todas" las facturas
- Antes: "su estado de cuenta completo: todas sus facturas, pagos, notas de crédito y saldos".
- Después: "su estado de cuenta del período: sus facturas, pagos y el saldo acumulado"; se agrega el paso "Indicar la fecha inicial y la cantidad de días."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:3656-3684` (solo facturas/pedidos y pagos), `app/views/sales/reports/client_balance_statement.html.erb:91-115` (tipos Payment, ChargeUnconfirmed, Invoice, Order), sin ninguna fila de nota de crédito
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/exportar-respuestas-certificadas.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Documentos > Exportar Respuestas Certificadas — `app/views/layouts/sales/_reports.html.erb:126`
- Ruta `sales/reports/export_certified_responses` — `config/routes.rb:860`
- Filtros de fecha inicial, fecha final y casilla de notas de crédito — `app/views/sales/reports/export_certified_responses.html.erb:6-18`
- La descarga genera un ZIP en el navegador desde la respuesta JSON — `app/assets/javascripts/sales/reports.js.coffee:19-43`
- Parámetros `date`, `end_date` e `include_credit_notes` en la API — `app/controllers/sales/reports_controller.rb:6787-6819`

### Cambio 1 — Faltaba la opción de notas de crédito
- Antes: los pasos terminaban en "Seleccionar el rango de fechas."
- Después: se agrega "La opción para incluir notas de crédito viene marcada por defecto; puede desmarcarla si solo desea las facturas."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/export_certified_responses.html.erb:14-18`; valor por defecto `true` en `app/controllers/sales/reports_controller.rb:6816`
- Confianza: alta

### Pendiente
- El ejemplo de respuesta (arreglo de cadenas JSON) corresponde a El Salvador (`app/controllers/sales/reports_controller.rb:6827-6851`, `:6885`). Para Costa Rica y Guatemala la API devuelve un objeto por documento (`:6852-6882`). Se conserva el ejemplo sin aclarar el país porque el documento no lo especifica; revisión humana.
