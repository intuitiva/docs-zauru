# Lote ventas-3 (notas de crédito, anticipo, precios sugeridos)

## docs/ventas/emitir-notas-de-credito.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Facturas no Pagadas > NC" — `app/views/sales/unpaid_invoices/_invoice.json.jbuilder:14` (`t("CN")` → `credit_notes#new`).
- Campos de la nota: referencia, fecha, responsable, agencia, concepto, descuento — `app/views/sales/credit_notes/_form.html.erb:11-28`.
- Botón "Crear notas de crédito" = Formtastic "Crear %{model}" sobre `notas de crédito` — `config/locales/es-DO.yml:402`, `:325`.
- Conceptos Anulación / Descuento / Devolución parcial — `app/models/credit_note.rb:5`, `_form.html.erb:24-26`.
- "Preview"/"Refresh"/"+" — `_form.html.erb:102,112,133`; `app/controllers/sales/credit_notes_controller.rb:230-255`.
- Reservación Cliente → Bodega — `app/models/credit_note.rb:1122-1140` (from = agencia virtual tipo 3, to = agencia de la NC) + `app/models/agency.rb:3` (tipo 3 = Client).
- Transacciones: Notas de Crédito → Devoluciones y Rebajas + IVA por pagar — `credit_note.rb:1235-1240`.
- Límite de cantidad (suma de NC no anuladas) — `app/models/credit_note_detail.rb:39-68`.
- Error FEL Guatemala devuelve mensaje y redirige al listado de intenciones — `app/controllers/settings/submission_intent_for_credit_notes_controller.rb:132-139`.
- API: scope open/redeemed/voided, detalle, new.json, DELETE 204, POST — `credit_notes_controller.rb:20,46-53,160-164,212-215,301`; `config/routes.rb:747-755`.

### Cambio 1 — Respuesta del reenvío de correo
- Antes: `{"status": "ok"}`.
- Después: `{"status": "success", "message": "Correo reenviado exitosamente", "result": "1"}` + nota de que solo se reenvía una vez.
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/credit_notes_controller.rb:431-441`
- Confianza: alta

### Cambio 2 — Excepción de país en el límite de cantidad
- Antes: la validación se presentaba como universal.
- Después: "En empresas de República Dominicana esta validación de cantidad no se aplica."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/credit_note_detail.rb:41`
- Confianza: alta

### Pendiente
- Cuentas contables ("Notas de Crédito", "Devoluciones y Rebajas", "IVA por Pagar") son nombres configurables por empresa (`credit_note_account`, `credit_note_returns_account`, `vat_to_pay`); no se pueden verificar literales. `credit_note.rb:1235-1240`.
- Los ejemplos JSON del API son salidas históricas; no se regeneraron.

## docs/ventas/redimir-nota-de-credito-en-una-factura.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Facturas no Pagadas > Cobrar (la tarjeta)" — `app/views/sales/unpaid_invoices/_invoice.json.jbuilder:14` (`t("ChargeIt")`), `app/views/sales/payments/_form.html.erb:20-37`.
- Campos del pago (cliente, fecha, punto de pago, método, referencia, recibo, monto) — `_form.html.erb:20-37,58,102`.
- Botón "Crear Pago" — Formtastic sobre `Payment` (`config/locales/es-DO.yml:402` + `:307`).
- Mensaje de éxito y cobro de la factura — `app/controllers/sales/payments_controller.rb:326-334`, `app/models/payment.rb:426-449`.
- API `redeem_with_associated_invoice` es GET sobre la NC — `config/routes.rb:753`, `credit_notes_controller.rb:381-426`.

### Cambio 1 — La referencia no es opcional para redención
- Antes: "Coloque una breve referencia sobre el pago, este campo es opcional."
- Después: "…Para que Zauru asocie el pago con la nota de crédito, escriba en este campo el número de la nota de crédito."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/credit_notes_controller.rb:403` (la redención oficial crea el pago con `reference = credit_note.id_number`); `lib/tasks/scheduler.rake:2570-2589,2596-2605` (asocia pago↔NC por `TRIM(payments.reference) = credit_notes.id_number` con método de pago "nota de cr…"); `payments_controller.rb:971-1004` y `app/models/payment.rb` no tienen lógica de NC.
- Confianza: media-alta (revisar si el proceso de redención corre como tarea programada en producción).

### Pendiente
- El doc no menciona el botón "Redimir con factura asociada" del detalle de la NC (`app/views/sales/credit_notes/show.html.erb:532`), que es la vía que sí deja el pago ligado (`credit_note_id`).

## docs/ventas/ventas-impresion-notas-de-credito.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Notas de Ventas > pestaña Notas de Crédito" — `app/views/sales/credit_notes/index.html.erb:1-6`, `app/views/sales/index.html.erb:12`.
- Ícono de detalles abre la NC — `app/views/sales/credit_notes/_show.json.jbuilder:11`, `app/helpers/application_helper.rb:228-230`.
- Secciones del detalle y opción de imprimir al final — `app/views/sales/credit_notes/show.html.erb:222,335,375,412,501-509`.
- API: listado con `scope` y detalle con `credit_note_details` + `submissions` — `credit_notes_controller.rb:20,46-53,160-164`.

### Cambio 1 — Condición de las plantillas de impresión
- Antes: "Mostrando al final del documento la opción para imprimir la Nota de Crédito."
- Después: se añade "Las opciones de impresión aparecen solo si la empresa tiene plantillas de impresión configuradas para notas de crédito."
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/sales/credit_notes_controller.rb:115-130`, `app/views/sales/credit_notes/show.html.erb:506-509`
- Confianza: alta

## docs/ventas/ventas-cobrar-un-anticipo.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Órdenes > Cobrar" — `app/views/sales/orders/_show.json.jbuilder:14` (`t("ChargeIt")` → `payments#new_advance`).
- `new_advance` renderiza el formulario de pago y precarga el cliente y sus órdenes impagas — `app/controllers/sales/payments_controller.rb:262-269,864-931`.
- Campos y botón "Crear Pago" — `app/views/sales/payments/_form.html.erb:20-37,158-160`.
- Mensaje de éxito y detalle del pago — `payments_controller.rb:326-334`.
- API `new_advance.json?client=1` devuelve `{payment, orders}` — `payments_controller.rb:267`.
- API POST de pago con `payment_details_attributes` — `payments_controller.rb:971-1004`; error "Fecha mínima" por fecha de cierre — `app/models/payment.rb:296-301`.

### Cambio 1 — JSON inválido en el ejemplo
- Antes: un objeto con doble llave de apertura (`{ {`) dentro de `orders`.
- Después: objeto válido.
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/payments_controller.rb:267` (forma real: `{payment, orders:[...]}`)
- Confianza: alta

### Pendiente
- En el ejemplo curl de "Pagar parcialmente…" hay dos líneas `-X POST`; inocuo, no se tocó.

## docs/ventas/precios-sugeridos.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Precios Sugeridos" y pestañas Items/Paquetes — `app/views/sales/suggested_prices/index.html.erb:1-6`, `bundles.html.erb:1-6`.
- Paginación 40 y orden por ZID/código/nombre (items: `zid, code, name`; paquetes: `id, code, name`) — `suggested_prices_controller.rb:278-294`, `app/assets/javascripts/sales/suggested_prices.js.coffee:45,84-90`.
- Historial por item/paquete y listado de precios, con sus columnas — `suggested_prices_controller.rb:157-171`, `app/views/sales/suggested_prices/show.html.erb:90-129`.
- Fecha de expiración solo visible con precio flexible; se borra si no es flexible; monto obligatorio con fecha — `app/views/sales/suggested_prices/_form.html.erb:66-75`, `app/models/suggested_price.rb:15,53-55`; JS `suggested_prices.js.coffee:163-173`.
- Expiración por tarea programada (`expiration_date <= hoy`, solo cambia `flexible_price`) — `app/models/suggested_price.rb:33-39`, `lib/tasks/scheduler.rake:4706-4711`.
- Detección de paquete por prefijo "b" — `suggested_prices_controller.rb:212-214`, `app/models/bundle.rb:92-94`.
- Exportaciones XLS/JSON y columnas — `suggested_prices_controller.rb:104-153`, `app/views/sales/suggested_prices/export.xls.erb:22-36`.
- Importación desde cada pestaña con tipo fijo (`items_update` / `bundles_update`) — `index.html.erb:11`, `bundles.html.erb:11`.
- Columnas de composición `items_by_*` / `item_categories_by_*`, pares `id:cantidad` con ";" y cantidad 1 por defecto, nombre por coincidencia parcial — `app/models/data_import/bundle_composition_parser.rb:4-21,70-110`.
- Mensajes "El item no existe"/"La categoría no existe" con columna, "La moneda no existe", "La lista de precios no existe" — `app/models/data_import_row.rb:84-100,163-166`.
- Importación de items usa columnas con prefijo `price_` — `app/models/data_import.rb:191-214,231-233`, `data_import_row.rb:649-659`.
- API: listado/new/detalle/crear/borrar/export — `suggested_prices_controller.rb:14-22,180-206,210-244,246-262`; `config/routes.rb:662-667`.

### Cambio 1 — No existe botón "Nuevo" en el listado
- Antes: "3. Seleccionar **"Nuevo"**."
- Después: "3. En la fila del item o paquete, presione el botón **"+"** (Nuevo precio)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/suggested_prices/index.html.erb:10-13` (solo Importar/Exportar), `app/views/sales/suggested_prices/_suggested_price.json.jbuilder:8` (`plus` → `suggested_prices#new`).
- Confianza: alta

### Cambio 2 — Columnas visibles del listado de items
- Antes: incluía "La categoría del item".
- Después: se quita la categoría y se agrega "La fecha de la última actualización del precio público".
- Clasificación: INCORRECTO
- Evidencia: `index.html.erb:16-25`; `suggested_prices.js.coffee:84-90` (columnas zid, code, name, pblic, pblic_date, others, ra).
- Confianza: alta

### Cambio 3 — Búsqueda de la pestaña de paquetes
- Antes: "La búsqueda y paginación funcionan de la misma manera."
- Después: misma paginación, pero la búsqueda filtra por código, nombre, código de barras, descripción y categoría (no por listado de precios).
- Clasificación: INCORRECTO
- Evidencia: `suggested_prices_controller.rb:38-47,76-80`; `app/models/bundle.rb:68-80`.
- Confianza: alta

### Cambio 4 — Rótulo del monto
- Antes: "**Monto**".
- Después: "**Precio unitario**".
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/sales/suggested_prices/_form.html.erb:78` (`t("UnitPrice")`), `show.html.erb:33`.
- Confianza: media-alta (literal en Redis; la clave es `UnitPrice`).

### Cambio 5 — Faltaban los márgenes en el formulario
- Antes: la lista de campos terminaba en "Notas".
- Después: se añaden "Margen estimado" y "Margen mínimo" (opcionales, 0–99.9999).
- Clasificación: INCOMPLETO
- Evidencia: `_form.html.erb:88-130`; `app/models/suggested_price.rb:18-23`.
- Confianza: alta

### Cambio 6 — Parámetros de URL faltantes
- Antes: solo `i, p, a, b, c, f`.
- Después: se agregan `m` (margen estimado) y `mm` (margen mínimo).
- Clasificación: INCOMPLETO
- Evidencia: `suggested_prices_controller.rb:185-186`; `show.html.erb:83-84`.
- Confianza: alta

### Cambio 7 — La fecha de expiración no depende de una variable de empresa
- Antes: "La función debe estar habilitada en la empresa mediante la variable de configuración `flexible_price_expiration_date`…"
- Después: viñeta eliminada.
- Clasificación: OBSOLETO
- Evidencia: no existe esa variable en `app/`, `lib/`, `config/` ni `test/`; la fecha se guarda/limpia solo por `flexible_price` (`app/models/suggested_price.rb:53-55`, `_form.html.erb:66`).
- Confianza: alta

### Cambio 8 — Paso faltante para desactivar
- Antes: "1. En el listado… localice el precio. 2. Haga click sobre 'Destruirlo'."
- Después: se indica abrir el detalle del precio (el enlace "Destruirlo" solo existe en el detalle).
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/suggested_prices/show.html.erb:87`, `app/helpers/application_helper.rb:268-270`; `_suggested_price.json.jbuilder:8` (el listado solo ofrece "+").
- Confianza: alta

### Cambio 9 — No se reactiva el precio anterior
- Antes: "El nuevo precio activo será el siguiente en el historial (si existe)."
- Después: el item queda sin precio en ese listado hasta registrar uno nuevo.
- Clasificación: INCORRECTO
- Evidencia: `suggested_prices_controller.rb:250` (solo `toggle!(:current)`); `app/models/suggested_price.rb:57-67` (solo desactiva los anteriores al guardar uno nuevo); `app/models/invoice_detail.rb:521-526` (facturación solo usa `current: true`).
- Confianza: alta

### Cambio 10 — Exportación JSON de items
- Antes: "todos los items activos y vendibles que tienen precio en el listado general".
- Después: "todos los items que tienen precio en el listado de precios general".
- Clasificación: INCORRECTO
- Evidencia: `suggested_prices_controller.rb:123-128` (sin filtro `active`/`sellable`, a diferencia de la rama XLS en `:105`).
- Confianza: alta

### Cambio 11 — Regla de composición solo al crear paquetes
- Antes: "El paquete debe incluir al menos un item o una categoría…".
- Después: se acota a "Crear Paquetes con Precios".
- Clasificación: CONDICIONAL
- Evidencia: `app/models/data_import_row.rb:159-166` (el error solo se agrega para `bundles_with_prices`).
- Confianza: alta

### Cambio 12 — Columnas de precio en la importación de items
- Antes: "Las mismas columnas de precio aplican a la importación de items con 'Actualizar Ítems'."
- Después: en items llevan prefijo `price_` (`price_amount`, `price_price_list_name`, `price_flexible_price_expiration`, …).
- Clasificación: INCORRECTO
- Evidencia: `app/models/data_import.rb:191-214,231-233`, `data_import_row.rb:649-659`, `app/controllers/settings/data_imports_controller.rb:279-281`.
- Confianza: alta

### Pendiente
- Botón "Crear Precio": la vista usa `helpers.submit.create` con `t("SuggestedPrice")` (`_form.html.erb:144`, `es-DO.yml:177-179`); el literal depende de Redis y no se pudo confirmar si es "Crear Precio" o "Crear Precio sugerido".
- El ejemplo de respuesta de "Crear precios sugeridos para paquetes" (líneas 469-485) repite la respuesta de un item (`bundle_id: null`, `item_id: 3`); no se corrigió por ser un ejemplo ilustrativo.
- "Una tarea programada diaria": la tarea existe (`lib/tasks/scheduler.rake:4706-4711`) pero la frecuencia no es verificable desde el repositorio.

## Nota de estado del repositorio de la aplicación
- `../baculo` solo se leyó. `git -C ../baculo status --short` muestra `M db/structure.sql` con fecha del 11/12 19:13, anterior a este lote; no fue modificado por esta auditoría.
