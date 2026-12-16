# Lote ventas-2 (5 documentos de ventas)

## docs/ventas/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 39 enlaces del índice resuelven a archivos existentes (`docs/ventas/*`, `docs/ventas/configuraciones/*`, `docs/reportes-de-ventas/*`).
- "Ventas" con "Órdenes" y "Facturas no Pagadas" — `app/views/sales/index.html.erb:7-8`
- Descripciones de órdenes, facturas, pagadas y provisionales coinciden con lo verificado en los otros 4 documentos de este lote.

### Pendiente
- Las descripciones de configuraciones (21-28) y reportes (29-39) resumen otros documentos; no se re-auditaron en este lote.

## docs/ventas/facturas/index.md — CORREGIDO

### Verificado sin cambios
- Crear factura: Ventas > Facturas no Pagadas > "Nueva Factura" — `app/views/sales/index.html.erb:8`, `app/views/sales/unpaid_invoices/index.html.erb:28`
- Campos a-h ("Sujeto a Impuestos", referencia, fecha, punto de venta + Refrescar, vendedor, cliente, término de pago, ítems/cantidad/precio) — `app/views/sales/unpaid_invoices/_form.html.erb:14-33`, `:143-161`
- Edición superficial y campos editables (número, referencia, fecha, vendedor, memo, etiquetas) — `app/views/sales/unpaid_invoices/shallow_edit.html.erb:5-13`, `app/controllers/sales/unpaid_invoices_controller.rb:840-862`; no se puede editar una factura emitida (`:18`, `:1188-1196`)
- Filtros Alcance (Contado/Crédito/Todas), etiquetas y rango de fechas — `app/views/sales/unpaid_invoices/index.html.erb:3-43`
- "Imprimir Todas" con rango de fechas, progreso y PDF final — `app/views/sales/unpaid_invoices/print_all.html.erb:8-20`, `app/controllers/sales/unpaid_invoices_controller.rb:987-1034`
- "Emitir Factura" y "Emisión Rápida" desde la orden — `app/views/sales/invoices/_show.html.erb:1124-1125`, `app/controllers/sales/unpaid_invoices_controller.rb:916-931`
- Reglas del cambio de números de serie (referencia obligatoria, series únicas, solo de la agencia, aviso si no hay cambios) — `app/models/change_invoice_bundle_serials.rb:47-84`, `app/views/sales/unpaid_invoices/change_serial_numbers.html.erb:6-8`

### Cambio 1 — El listado no muestra vendedor ni notas de crédito como columnas
- Antes: "…cliente, total, saldo pendiente, vendedor, punto de venta, fecha y notas de crédito asociadas."
- Después: columnas reales (número, cliente, término de pago, ítems, total, saldo pendiente, punto de venta, fecha) + acciones disponibles.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/unpaid_invoices/index.html.erb:48-63`, `app/assets/javascripts/sales/unpaid_invoices.js.coffee:61-76`, `app/views/sales/unpaid_invoices/_show.json.jbuilder:11-17`
- Confianza: alta

### Cambio 2 — La impresión individual no tiene un botón "Imprimir" suelto
- Antes: "seleccione una plantilla de impresión… click sobre 'Imprimir'… descargar como PDF desde la opción".
- Después: hay un botón de impresión y uno de PDF por cada plantilla disponible.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/invoices/_show.html.erb:1087-1090`, `app/helpers/application_helper.rb:520-534`
- Confianza: alta

### Cambio 3 — La impresión masiva no pide plantilla
- Antes: paso "Seleccione la plantilla de impresión deseada." (5 pasos).
- Después: 4 pasos (Imprimir Todas → fechas → Generar Impresión).
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/unpaid_invoices/print_all.html.erb:8-20` (solo Desde/Hasta), `app/controllers/sales/unpaid_invoices_controller.rb:988-997` (usa la primera operación de impresión)
- Confianza: alta

## docs/ventas/ordenes-de-venta/index.md — CORREGIDO

### Verificado sin cambios
- Crear orden: Ventas > Órdenes > "Nueva Orden"; campos a-f — `app/views/sales/orders/index.html.erb:4`, `app/views/sales/orders/_form.html.erb:7-33`, `:64-66`, `:85-94`
- Acciones del listado (ver, editar, borrar, emitir factura, regalar, cobrar) — `app/views/sales/orders/_order.json.jbuilder:13-14`, `app/views/sales/orders/index.html.erb:22-37`
- La orden no genera contabilidad y solo reserva stock; la factura sí entrega — `app/models/invoice.rb:412`, `:2976-2979`, `:1494-1536`
- Anticipo sobre la orden — `app/views/sales/invoices/_show.html.erb:1127`, `config/routes.rb:733`
- Editar número y fecha de creación — `config/routes.rb:680-681`, `app/views/sales/orders/edit_creation.html.erb:5-6`, `app/controllers/sales/orders_controller.rb:661-677`
- Exportación a XLS de órdenes abiertas y consulta de anuladas — `app/controllers/sales/orders_controller.rb:254-260`, `app/views/sales/orders/index.html.erb:5-6`, `config/routes.rb:683`

### Cambio 1 — La emisión rápida no está en el listado
- Antes: "g. Emitir factura rápida: genera la factura…" como opción del listado.
- Después: se aclara que aparece en los detalles de la orden, no en el listado.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/orders/_order.json.jbuilder:13-14` (sin acción de emisión rápida), `app/assets/javascripts/sales/orders.js.coffee:51-65`, `app/views/sales/invoices/_show.html.erb:1124`
- Confianza: alta

### Cambio 2 — La exportación consolidada se genera desde el detalle, no desde el listado
- Antes: "…desde la vista de órdenes. Esta exportación agrupa las órdenes por criterios específicos".
- Después: se genera desde los detalles de una orden consolidada e incluye el detalle de las órdenes de la consolidación.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/invoices/_show.html.erb:818-862`, `app/controllers/sales/orders_controller.rb:759-769`, `app/views/sales/orders/export_consolidated.html.erb:36-79`
- Confianza: alta

### Cambio 3 — Regalar emite la factura en el acto
- Antes: "Esto marcará la orden como regalo y se reflejará en la factura resultante."
- Después: "Esto emite la orden como factura con un descuento del 100 %, es decir, con total cero."
- Clasificación: INCORRECTO
- Evidencia: `app/models/invoice.rb:1413-1424` (issued, `extra_discount_percent = 100`), `:1044-1054` (issued ⇒ deja de ser orden), `:424` (total cero se marca pagada)
- Confianza: media-alta

### Pendiente
- Botón del formulario "Editar Creación": el doc dice "Actualizar Orden", pero el envío es Formtastic sin `label` sobre un objeto Invoice (`app/views/sales/orders/edit_creation.html.erb:10`), así que el literal sale de `activerecord.models.invoice` (`config/locales/es-DO.yml:305`, `:401-403`) y no es verificable (textos en Redis). Conservado.

## docs/ventas/facturas-pagadas.md — CORREGIDO

### Verificado sin cambios
- Ventas > Facturas Pagadas y ruta de la captura — `app/views/sales/index.html.erb:11`, `config/routes.rb:738`
- Filtros Alcance (Contado/Crédito/Todas) y rango de fechas — `app/views/sales/paid_invoices/index.html.erb:3-20`, `app/controllers/sales/paid_invoices_controller.rb:339-345`
- Detalle con contabilidad, envíos, pagos, notas de crédito y plantillas — `app/views/sales/invoices/_show.html.erb:447`, `:525`, `:588`, `:632`, `:1087-1090`
- Edición superficial y campos editables — `app/views/sales/paid_invoices/shallow_edit.html.erb:5-13`, `app/controllers/sales/paid_invoices_controller.rb:265-302`
- Anulación directa solo sin pagos y con saldo cero — `app/controllers/sales/paid_invoices_controller.rb:305-318`, `app/views/sales/paid_invoices/_show.json.jbuilder:13`
- API: `paid_invoices/1.json`, `shallow_update`, `no_payments_void` — `config/routes.rb:738-746`

### Cambio 1 — El listado no muestra vendedor ni notas de crédito como columnas
- Antes: "…cliente, total, fecha, vendedor, punto de venta, y notas de crédito asociadas."
- Después: columnas reales + acciones disponibles.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/paid_invoices/index.html.erb:24-37`, `app/assets/javascripts/sales/paid_invoices.js.coffee:52-65`, `app/views/sales/paid_invoices/_show.json.jbuilder:2-13`
- Confianza: alta

### Cambio 2 — No hay botón "Imprimir" ni "Descargar PDF" únicos
- Antes: "seleccione una plantilla… 'Imprimir'… 'Descargar PDF'".
- Después: un botón de impresión y uno de descarga por plantilla.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/invoices/_show.html.erb:1087-1090`, `app/helpers/application_helper.rb:520-534`
- Confianza: alta

### Cambio 3 — La acción se llama "Anular"
- Antes: "…pueden ser anuladas directamente con la opción 'Anular sin Pagos'."
- Después: "…con la opción 'Anular' (icono de papelera)." y se precisa que el total es cero.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/paid_invoices/_show.json.jbuilder:13` (`t("Void")`), `app/views/sales/invoices/_show.html.erb:1083` (`t('Void')`), `app/controllers/sales/paid_invoices_controller.rb:310`
- Confianza: media-alta

### Pendiente
- En facturas pagadas el formulario de edición superficial muestra "Correlativo" (`app/views/sales/paid_invoices/shallow_edit.html.erb:6`) pero el controlador no guarda ese campo (`app/controllers/sales/paid_invoices_controller.rb:269-279`). El documento no lo menciona; no se cambió nada, se registra para revisión humana.

## docs/ventas/facturas-provisionales.md — CORREGIDO

### Verificado sin cambios
- Detalle e impresión de la factura provisional — `config/routes.rb:710-716`, `app/views/sales/provisional_invoices/show.html.erb:170-178`
- Mensaje "ANULADO/VOIDED" en impresión — `app/views/layouts/_print_header.html.erb:3`, `app/controllers/sales/provisional_invoices_controller.rb:120-127`
- PDF con el mismo servicio que las facturas definitivas — `app/controllers/sales/provisional_invoices_controller.rb:129-133`
- Variable de conteo `count` en impresión — `app/views/sales/provisional_invoices/print.html.erb:13`, `:23`
- Renglones como bienes (`BienOServicio = B`) — `app/models/services/provisional_invoice_for_document_external_storage_service.rb:97`
- API: listado con `limit(100)` y `voided: false`; respuestas certificadas — `app/controllers/sales/provisional_invoices_controller.rb:32`, `:139-160`

### Cambio 1 — No hay botón "Imprimir"/"descargar PDF" y la descarga es condicional
- Antes: "Seleccione una plantilla… click en 'Imprimir'… o use la opción para descargar el PDF."
- Después: botón por plantilla y aclaración de que la descarga en PDF aparece cuando hay número de autorización electrónico.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/sales/provisional_invoices/show.html.erb:175-178` (`action_print_link` / `action_download_pdf_link` bajo `@provisional_invoice.electronic_tax_document`), `app/helpers/application_helper.rb:520-534`
- Confianza: alta

### Pendiente
- "facturas provisionales" solo existe para entidades de Guatemala (`app/controllers/sales/provisional_invoices_controller.rb:13`, `app/views/layouts/_navigation.erb:101-103`). El documento no lo indica; no se agregó porque implicaría documentar una condición nueva no pedida en este lote.

### Nota de entorno
- `git -C ../baculo status --short` muestra ` M db/structure.sql` antes de empezar este lote; no se tocó ningún archivo del repositorio Rails.
