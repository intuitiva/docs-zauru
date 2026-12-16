# Lote ventas-4 (5 documentos)

## docs/ventas/facturas-electronicas-en-contingencia-en-guatemala.md — CORREGIDO

### Verificado sin cambios
- Menú "ventas -> reportes -> Documentos emitidos en contingencia" — `app/views/layouts/sales/_reports.html.erb:125`, ruta `config/routes.rb:858`, reporte `app/views/sales/reports/documents_issued_in_contingency.html.erb:1`.
- Reporte "entre fechas" — `app/controllers/sales/reports_controller.rb:6735-6771` (filtra `issued_at` entre `date` y `end_date`).
- Columna de número de factura vacío mientras no se certifica — `reports_controller.rb:6771`, vista línea 61.
- El operador no hace nada distinto: el reintento es automático — `app/models/invoice.rb:1746-1748` (`issue_contingency`, hasta 100 intentos), `lib/tasks/scheduler.rake:2219-2251`.
- Correo con horas de inicio/fin y facturas por agencia — `lib/tasks/scheduler.rake:2254-2261`.

### Cambio 1 — Destinatarios del correo de contingencia
- Antes: "se le enviará un correo a todos los usuarios suscritos en Zauru".
- Después: "se envía un correo a la dirección configurada para el reporte de contingencia (o, si no se configuró ninguna, a los empleados activos que tengan correo electrónico)".
- Clasificación: INCORRECTO
- Evidencia: `lib/tasks/scheduler.rake:2262-2266` (variable `contingency_report_email`; si no existe, hasta 10 empleados activos con correo).
- Confianza: alta

### Pendiente
- "Zauru intentará enviar la factura al certificador cada 5 minutos" (líneas 31 y 46) — el único indicio en el repo es el `desc` de la tarea: "run every 10 min to check contingency invoices" (`lib/tasks/scheduler.rake:2218`). La periodicidad real vive fuera del repositorio (no hay `config/schedule.rb`, Procfile solo declara web/worker), así que no se edita.
- Los 3 cambios de la representación gráfica ("DOCUMENTO EN CONTINGENCIA", número de acceso en lugar de número de autorización, ocultar número de factura) — las plantillas de impresión no están en el repositorio (se resuelven por `DocumentPrint`); no verificable en código.
- "el verificador de la SAT permite buscar por número de acceso" — depende del servicio externo de la SAT; no verificable.

## docs/ventas/facturas-electronicas-en-guatemala.md — SIN_CAMBIOS

### Verificado sin cambios
- `sales/settings/sales_settings/new` y certificado `.pfx` + contraseña — `config/routes.rb:652`, `app/views/sales/sales_settings/new.html.erb:360-366`.
- Credenciales del GFACE (usuario/contraseña) — `app/views/sales/sales_settings/new.html.erb:324-330`.
- `GET /sales/unpaid_invoices/1/external_storage_certified_response(.json)` — `config/routes.rb:704`.
- `.../external_storage_certified_response_for_voiding(.json)` — `config/routes.rb:705`.
- `POST /sales/unpaid_invoices/1/resend_mail.json` — `config/routes.rb:708`.
- `GET /sales/reports/export_certified_responses.json?date=&end_date=&include_credit_notes=1` — `config/routes.rb:860`, `app/controllers/sales/reports_controller.rb:6787-6816`; en Guatemala responde un hash `invoice_number => respuesta` (`reports_controller.rb:6884-6893`), forma compatible con el ejemplo.
- Proceso típico (SAT/GFACE/firma/credenciales/PDF) — trámite externo; sin contradicción en el repositorio.

### Pendiente
- Las afirmaciones históricas sobre FACE (2007-2019) y plazos de GFACE son externas a Zauru; conservadas.

## docs/ventas/facturas-no-fiscales-recibos.md — CORREGIDO

### Verificado sin cambios
- "Ventas" > "Facturas no Pagadas" > "Nueva Factura" — `app/views/sales/unpaid_invoices/index.html.erb:28`, `app/helpers/application_helper.rb:249-251`.
- Cheque "Sujeto a Impuestos" = `t("Taxable")` — `app/views/sales/unpaid_invoices/_form.html.erb:11-14`.
- Fecha, punto de venta con botón refrescar, cliente nuevo por autocompletar — `_form.html.erb:15-27,30`.
- Productos/servicios con cantidad y precio unitario — `_form.html.erb:143-161`.
- Botón "Crear factura" — `_form.html.erb:451-452` (Formtastic sin `label`: "Crear %{model}", `config/locales/es-DO.yml:180,305`).
- API `new.json` (invoice + items, bundles, payment_terms, invoice_discounts, employees, shippers) y `POST` con `taxable: false` — `app/controllers/sales/unpaid_invoices_controller.rb:442-453`; `create` acepta `taxable` en `invoice_params`.

### Cambio 1 — El vendedor se elige de una lista
- Antes: "c. Coloque el nombre del vendedor."
- Después: "c. Seleccione el vendedor."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/unpaid_invoices/_form.html.erb:27` (`form.input :seller, label: t("Seller"), collection: @employees`).
- Confianza: alta

### Pendiente
- "Para que esta transacción no registre impuestos remueva el cheque de «Sujeto a Impuestos»" es CONDICIONAL: si la empresa tiene activa la variable `hide_taxable_parameter`, el cheque se reemplaza por un campo oculto (`app/controllers/sales/unpaid_invoices_controller.rb:213`; `_form.html.erb:11-12`). Conservado sin cambio por no poder confirmar la configuración de cada empresa.

## docs/ventas/importar-facturas-no-pagadas.md — CORREGIDO

### Verificado sin cambios
- "Ventas" > "Facturas no Pagadas" > "Importar" — `app/views/sales/unpaid_invoices/index.html.erb:31` (`t("Import")`).
- Formulario de importación con un solo campo de archivo — `app/views/sales/unpaid_invoice_imports/new.html.erb:110`.
- Redirección al listado al terminar — `app/controllers/sales/unpaid_invoice_imports_controller.rb:25`.
- Clientes, ítems, vendedores y puntos de venta deben existir — `app/models/unpaid_invoice_import.rb:60-70,84-93`.
- API `new.json` y `POST` multipart con `unpaid_invoice_import[file]` — `config/routes.rb:864`, `unpaid_invoice_imports_controller.rb:10-32`.

### Cambio 1 — Nombre real del botón
- Antes: `Presionar **"Importar Facturas"**`.
- Después: `Presionar **"Importar factura"**`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/unpaid_invoice_imports/new.html.erb:113` (`t('helpers.submit.import', model: t('activerecord.models.invoice'))`), `config/locales/es-DO.yml:181,305`.
- Confianza: alta

### Cambio 2 — Formatos de archivo admitidos
- Antes: "(formato CSV, XLS o XLSX)".
- Después: "(formato CSV, XLS, XLSX u ODS)".
- Clasificación: INCOMPLETO
- Evidencia: `app/models/unpaid_invoice_import.rb:101-106`; `app/views/sales/unpaid_invoice_imports/new.html.erb:3-7`.
- Confianza: alta

### Cambio 3 — Límite de filas por archivo
- Antes: (no se mencionaba).
- Después: viñeta "Cada archivo admite un máximo de 100 facturas; si tiene más, divídalo en varios archivos."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/unpaid_invoice_import.rb:18-20,50-53`.
- Confianza: alta

## docs/ventas/tarjetas-de-credito.md — CORREGIDO

### Verificado sin cambios
- Sección "Tarjetas de crédito" del cliente y enlace de nueva tarjeta (solo si el cliente cumple los requisitos) — `app/views/sales/clients/show.html.erb:153,198-201`.
- Campos del formulario: Gateway, tarjetahabiente, número, CVV, mes, año, predeterminada; botón "Crear tarjeta de crédito" — `app/views/sales/credit_cards/_form.html.erb:12-21,32,43,51,63,78,94`.
- Tokenización en el gateway y no almacenamiento de PAN/CVV — `app/controllers/sales/credit_cards_controller.rb:35-61,156-163`.
- Primera tarjeta queda como predeterminada — `credit_cards_controller.rb:15`, `app/models/sales/credit_card.rb:108-114`.
- Redirección al detalle del cliente con mensaje de éxito — `credit_cards_controller.rb:65`.
- Requisito de gateway activo y opción de tokenización — `credit_cards_controller.rb:16`; `app/views/sales/gateway_configs/_form.html.erb:227-231`.
- Desactivación (soft delete) y no disponible para pagos — `credit_cards_controller.rb:88-95`, `app/models/sales/credit_card.rb:73-84`, `app/models/sales/credit_card.rb:32-34`.
- CVV solo cuando la pasarela lo exige — `app/views/sales/payments/_form.html.erb:32`, `app/controllers/sales/payments_controller.rb:764,1006,1021`.
- API: `POST /sales/clients/1/credit_cards.json`, `GET .../credit_cards/1.json`, `GET .../set_default.json`, `POST /sales/payments.json` con `gateway_cvv` — `config/routes.rb:653-660`, `credit_cards_controller.rb:142-154`, `config/routes.rb:725`, `payments_controller.rb:764`.

### Cambio 1 — El país es obligatorio para cualquier cliente
- Antes: "2. Si el cliente es extranjero, debe tener configurado el **país**."
- Después: "2. El cliente debe tener configurado el **país**."
- Clasificación: INCORRECTO
- Evidencia: `app/models/payee.rb:328-330` (`address_line_1.present? && country_id.present?`), `credit_cards_controller.rb:122-128`.
- Confianza: alta

### Cambio 2 — No existe campo "Tipo de tarjeta"
- Antes: "b. **Tipo de tarjeta**: Seleccione si es tarjeta de crédito o débito." (lista a-h).
- Después: se elimina ese punto y la lista queda de a a g con el mismo orden real del formulario.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/credit_cards/_form.html.erb:12-94` (no hay entrada `card_type`; solo gateway_config_id, cardholder_name, card_pan, card_cvv, exp_month, exp_year, is_default).
- Confianza: alta

### Cambio 3 — La ficha no muestra el nombre del tarjetahabiente
- Antes: "- El nombre del tarjetahabiente."
- Después: (eliminada la viñeta).
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/credit_cards/show.html.erb:3-39` (ID, activa, cliente, gateway, token, marca, número enmascarado, vencimiento, predeterminada, intenciones); `app/models/sales/credit_card.rb:44-46` (solo últimos 4).
- Confianza: alta
