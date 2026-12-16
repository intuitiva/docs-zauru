# Lote crm-1

## docs/crm/cotizaciones.md — CORREGIDO

Documento de API. Se cotejaron las 23 llamadas contra `config/routes.rb:1176-1202` (namespace `crm`, `resources :quotes, only: [:index]`): verbo, URL y formato de todos los ejemplos coinciden, incluidos `get_valid_agencies_for_items` (POST, `routes.rb:1190`), `entity_name` como member (`routes.rb:1188`, URL `/crm/quotes/1/entity_name.json`), `update_payee/:id` con PATCH (`routes.rb:1198`) y los diez POST finales (`routes.rb:1190-1200`).

### Verificado sin cambios
- Autenticación por `X-User-Email` / `X-User-Token` — `app/controllers/crm/quotes_controller.rb:4` (`acts_as_token_authentication_handler_for User`).
- Estructura de respuestas de catálogos (`[nombre, {flexible, price}, existencias, descuentos, imagen, unidad, payee]`, agrupadas por categoría) — `quotes_controller.rb:449-465`.
- `active_sellers`, `active_tags`, `contact_methods`, `payee_categories`, `print_templates`, `entity_name`, `seller_info`, `discounts` devuelven los mapas documentados — `quotes_controller.rb:528-552`, `:555-571`, `:573-599`, `:617-631`, `:633-642`, `:644-681`.
- "Crear contrato en borrador": un contrato sin `running` y sin `closed` es borrador — `app/views/contracts/shared/_show.html.erb:2`, `db/schema.rb:930-934`.
- `contract_details_attributes.unit_price_cost` existe — `db/schema.rb:845`.
- `Quote-Type` con `INVOICE|CONTRACT|CASE` es obligatorio en HTML y PDF de plantilla — `quotes_controller.rb:705-706`, `:751-752`.
- `quote.date_raw` es el campo válido; `date` solo existe como lector — `app/models/quote.rb:13`, `:85-87`.

### Cambio 1 — El estado de agencias válidas depende del resultado
- Antes: "…devuelve las agencias que tienen existencias suficientes para cumplir con el pedido."
- Después: se agrega que `status` es 200 con las agencias válidas o 500 con el máximo disponible por ítem faltante.
- Clasificación: INCOMPLETO
- Evidencia: `quotes_controller.rb:520` (`status: (valid_agencies.empty? ? 500 : 200)`), `:518-519`.
- Confianza: alta

### Cambio 2 — "Monedas activas" no aplica filtro
- Antes: "## Obtener monedas activas"
- Después: "## Obtener monedas"
- Clasificación: INCORRECTO
- Evidencia: `quotes_controller.rb:546-552` (`Currency.all`); la tabla `currencies` no tiene columna `active` (`db/schema.rb:1059-1067`) y el modelo no define scopes ni `default_scope` — `app/models/currency.rb` (archivo completo).
- Confianza: alta

### Cambio 3 — Los ejemplos de plantilla usaban `date`, que provoca error
- Antes: `"date": "2024-05-01"` en los cuatro ejemplos de `get_html_from_print_template`, `get_pdf_from_print_template`, `send_print_template_mail` y `get_url_from_template`.
- Después: `"date_raw": "2024-05-01"`.
- Clasificación: INCORRECTO
- Evidencia: `app/models/quote.rb:13` (attr `date_raw`), `:85-87` (solo `def date`), `:38-44` (`send("#{name}=", value)`); el propio documento mostraba el error `undefined method 'date='`.
- Confianza: alta

### Cambio 4 — Muestras de error reemplazadas por la forma real de la respuesta
- Antes: `{"quote_html": "", "error": "undefined method 'date='…"}` y `{"status": 5, "message": "undefined method 'date='…"}`.
- Después: `{"quote_html": "<html>…</html>", "error": null}` + nota de error; `{"status": 1, "url": "…"}` + nota de error.
- Clasificación: DESACTUALIZADO (consecuencia del cambio 3)
- Evidencia: `quotes_controller.rb:729` (`quote_html`/`error`), `:866` (`status: 1, url`), `:871` (`status: 5, message`).
- Confianza: alta

### Cambio 5 — `update_payee` no devuelve el beneficiario
- Antes: bloque JSON con todos los campos del `Payee` (id, zid, tin, created_at…).
- Después: `{"status": "ok"}` y nota de 422 con la lista de errores.
- Clasificación: INCORRECTO
- Evidencia: `quotes_controller.rb:950-960` (`render json: {status: 'ok'}`; `:unprocessable_entity` en el else).
- Confianza: alta

### Cambio 6 — La orden de venta no queda como factura no pagada
- Antes: "Crea una orden de venta (factura no pagada) a partir de los detalles de la cotización."
- Después: "Crea una orden de venta… La orden queda sin emitir, por lo que todavía no es una factura no pagada."
- Clasificación: INCORRECTO
- Evidencia: `quotes_controller.rb:1034-1036` (solo `build` + `ordr` + `save`, sin emitir); `app/models/invoice.rb:1044-1054` (`issued` falso ⇒ `ORDER`); `:1383-1385` (`ordr` solo asigna `updater_id`); `db/schema.rb:1979` (`issued` default false).
- Confianza: alta

### Pendiente
- `docs/crm/cotizaciones.md` "Crear una cotización efímera": el controlador hace `Quote.new(params)` con todos los parámetros (`quotes_controller.rb:685-693`) y `Quote#initialize` llama `send("#{name}=")` por cada clave (`app/models/quote.rb:38-44`), lo que incluiría `controller`/`action`. No se pudo ejecutar la petición para confirmar si responde o falla; se conserva el texto.
- "Obtener términos de pago activos … según su categoría": cuando el cliente no tiene categoría se devuelven los términos marcados para beneficiarios sin categoría (`quotes_controller.rb:601-615`). Condición no documentada; se conserva por ser un detalle menor.
- "Enviar correo con archivo adjunto … uno o más archivos": el endpoint acepta `attached_1_url`/`attachment_1_name` y `attached_2_url`/`attachment_2_name` además de `attached_file_url` (`quotes_controller.rb:912-917`); el documento solo muestra uno. No se amplió.

## docs/crm/index.md — SIN_CAMBIOS

### Verificado sin cambios
- El módulo existe y se rotula "CRM" (`app/views/crm/index.html.erb:1`, `config/routes.rb:1174`).
- La vista del módulo es una página de bienvenida; la funcionalidad real son los endpoints de cotizaciones (`app/views/crm/index.html.erb:1-3`, `config/routes.rb:1176-1202`).

### Pendiente
- "…llevar el control y seguimiento de contactos y cotizaciones registrando todas las comunicaciones…": no hay en este repositorio un registro de comunicaciones por contacto (solo `conversation_zid` en `app/models/quote.rb:20` y campos de contacto del `Payee`). Es texto introductorio de marketing; se conserva para revisión humana.
