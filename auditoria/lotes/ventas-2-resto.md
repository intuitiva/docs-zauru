# Lote ventas-2-resto (Descuentos, Métodos de pago, Index de Configuraciones)

## docs/ventas/configuraciones/descuentos.md — CORREGIDO

### Verificado sin cambios
- "Ventas > Configuraciones > Descuentos" — `app/views/sales/shared/_settings_sub_navigation.html.erb:5`, `app/views/layouts/_navigation.erb:96`
- Filtros Activos/Inactivos/Todos — `app/views/sales/discounts/index.html.erb:11-13`, `app/controllers/sales/discounts_controller.rb:18-27`
- "Nuevo Descuento" — `app/helpers/application_helper.rb:248-250` (`t("NewDiscount")`), `app/views/sales/discounts/new.html.erb:3`
- "Crear descuento" / "Actualizar descuento" (Formtastic sin `label`) — `app/views/sales/discounts/_form.html.erb:146-148`, `config/locales/es-DO.yml:401-403`, `config/locales/es-DO.yml:301` (`discount: "descuento"`)
- Columna "Descuentos Permitidos" en Términos de pago — `app/views/sales/payment_terms/index.html.erb:28,56`, `app/views/sales/payment_terms/show.html.erb:94`
- Nota "al actualizar se eliminan y recrean las asignaciones" — `app/controllers/sales/discounts_controller.rb:88-104`, `app/models/discount.rb:75-77`
- API JSON (lista/detalle/new/POST/PUT/DELETE) — `config/routes.rb:645`, `app/controllers/sales/discounts_controller.rb:16-58,84-88,116-127`

### Cambio 1 — Objetivos del descuento mal enumerados
- Antes: "descuentos aplicables al término de pago, a ítems específicos, a paquetes o a categorías de clientes"
- Después: "aplicables a ítems específicos, a paquetes, a categorías de ítems o a términos de pago, con la posibilidad de filtrarlos por categoría de cliente"
- Clasificación: INCORRECTO
- Evidencia: `app/models/discount.rb:7`, `app/views/sales/discounts/_form.html.erb:13-21`
- Confianza: alta

### Cambio 2 — "Aplicable a" no es ítem/término "o ambos"
- Antes: "3. Seleccione si el descuento es aplicable a un ítem (Producto), a un término de pago, o a ambos."
- Después: "3. Seleccione a qué aplica el descuento: ítems (productos), paquetes, categorías de ítems o términos de pago. Solo se puede elegir una opción."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/discounts/_form.html.erb:13-21` (radio, 4 opciones), `app/models/discount.rb:7,50-54`
- Confianza: alta

### Cambio 3 — Falta el campo obligatorio de agencias
- Antes: (la lista saltaba de "Aplicable a" a "Moneda")
- Después: nuevo paso "4. Seleccione las agencias en las que estará disponible el descuento (puede seleccionar varias; es obligatorio)." (renumerados 4-13 → 5-14)
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/discounts/_form.html.erb:22-30`, `app/models/discount.rb:99-101`, `db/structure.sql:16550`
- Confianza: alta

### Cambio 4 — `invoice_details_or_invoices` no es un campo del formulario
- Antes: "11. Seleccione si el descuento aplica a detalles de factura o a la factura completa (`invoice_details_or_invoices`)."
- Después: "12. La opción elegida en Aplicable a determina también si el descuento se aplica a los detalles de la factura (ítems, paquetes o categorías de ítems) o a la factura (términos de pago)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/discounts/_form.html.erb:10-56` (no existe el input), `app/models/discount.rb:50-54`, `app/controllers/sales/discounts_controller.rb:146-186`
- Confianza: alta (mecanismo) / media (redacción "a la factura")

### Cambio 5 — Filtro por categoría de cliente sin categoría: no es "no aplica a ninguna"
- Antes: "Si el filtro está activado y no se selecciona una categoría, el descuento no aplica a ninguna."
- Después: "…aplica solo a los clientes que no tienen categoría asignada."
- Clasificación: INCORRECTO
- Evidencia: `app/models/invoice.rb:2326`, `app/models/case.rb:252`, `app/views/sales/discounts/_form.html.erb:51` (hint "leave blank for payees without category")
- Confianza: alta

### Cambio 6 — La asignación de ítems/paquetes es obligatoria al crear, no posterior
- Antes: "Después de crear el descuento deberá editarlo para especificar qué términos de pago, ítems o paquetes son aplicables:"
- Después: "…se seleccionan en el mismo formulario de creación, en la sección que corresponde a la opción marcada en Aplicable a, y la selección es obligatoria. Para modificarla después de crear el descuento:" (+ paso de categorías de ítems y "Actualizar descuento" en minúscula)
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/models/discount.rb:103-117`, `app/views/sales/discounts/_form.html.erb:58-144`, `app/models/discount.rb:50-54`
- Confianza: alta

### Cambio 7 — No hay eliminación de descuentos en la interfaz
- Antes: "1. En la lista de descuentos, localice el que desea eliminar. 2. Haga click sobre Destruirlo."
- Después: "La lista de descuentos no ofrece la opción de eliminar un descuento. Para eliminarlo debe usar la API (ver Eliminar descuento más abajo). El descuento se elimina físicamente… y no se puede eliminar si tiene facturas o casos asociados."
- Clasificación: OBSOLETO / DESACTUALIZADO
- Evidencia: `app/models/discount.rb:66-68` (`destroyable? → false`), `app/views/sales/discounts/index.html.erb:52`, `app/views/sales/discounts/show.html.erb:152`, `app/models/discount.rb:21-22`
- Confianza: alta

### Pendiente
- "Si coloca el cheque de Activo" — el rótulo de la vista es `t("Active?")` (`_form.html.erb:11`), que en la captura `configuraciones-8.jpg` aparece como "¿Activa?"; el literal real vive en Redis. No se cambia.
- "Presione el botón de Editar" — en la lista de descuentos la acción de edición es un ícono con título "Editar" (`app/helpers/application_helper.rb:232-234`), no un botón con texto; la página de detalle sí tiene botón.
- Figcaption `.../discounts/:id/edit` (`descuentos.md:95`) — la ruta Rails es `/sales/settings/discounts/:id/edit`; no se halló ningún enlace a esa URL literal con dos puntos. No se elimina la captura.

## docs/ventas/configuraciones/metodos-de-pago.md — CORREGIDO

### Verificado sin cambios
- Pestaña "Métodos de Pago" y "Nuevo Método de Pago" — `app/views/sales/shared/_settings_sub_navigation.html.erb:6`, `app/views/sales/payment_methods/index.html.erb:6`, `app/helpers/application_helper.rb:248-250`
- Filtros Activos/Inactivos/Todos — `app/views/sales/payment_methods/index.html.erb:11-13`, `app/controllers/sales/payment_methods_controller.rb:16-25`
- Nombre, cuenta principal, segunda cuenta, % y monto fijo (`account2_rate` = fracción 0–1) — `app/views/sales/payment_methods/_form.html.erb:5,14-17`, `app/models/payment_method.rb:16`
- Fila resaltada en verde tras crear — `app/views/sales/payment_methods/index.html.erb:33`, `app/controllers/sales/payment_methods_controller.rb:78`
- "Crear método de pago" / "Actualizar método de pago" (Formtastic sin `label`) — `app/views/sales/payment_methods/_form.html.erb:20-22`, `config/locales/es-DO.yml:401-403`, `config/locales/es-DO.yml:302`
- API JSON (lista/detalle/new/POST/PUT/DELETE, 204 al eliminar) — `config/routes.rb:649`, `app/controllers/sales/payment_methods_controller.rb:111-118`

### Cambio 1 — El rótulo de `printable_entry` no es "Asiento contable imprimible"
- Antes: "Marque Asiento contable imprimible (`printable_entry`) si desea que la transacción contable del pago sea visible en los reportes de impresión."
- Después: "Marque Generar impresión (`printable_entry`) para que la transacción contable del pago quede marcada como imprimible en los reportes."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/sales/payment_methods/_form.html.erb:12` (`t("GeneratePrint")`, hint `t("ChequeReceipt")`), `app/models/payment.rb:339` (`:printable => payment_method.printable_entry`)
- Confianza: media (el literal exacto vive en Redis; se usa la semántica de la clave)

### Cambio 2 — "Evitar mostrar cambio" no solo oculta el cambio
- Antes: "…para que cuando un cliente pague de más no se muestre el cambio en la interfaz."
- Después: "…para que, cuando un cliente pague de más, el monto del pago se limite al saldo pendiente de la factura en lugar de mostrar cambio."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/payment.rb:225-230`, `app/views/sales/payment_methods/_form.html.erb:13`
- Confianza: alta

### Cambio 3 — "Destruirlo" es condicional
- Antes: (la sección enumeraba solo los dos pasos)
- Después: "La opción Destruirlo solo aparece si el método de pago no tiene pagos registrados, y el sistema no permite eliminarlo si tiene contratos asociados."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/payment_method.rb:57-59`, `app/models/payment_method.rb:11-12`, `app/views/sales/payment_methods/index.html.erb:58`, `app/views/sales/payment_methods/show.html.erb:96`
- Confianza: alta

### Pendiente
- Falta en la lista el campo **Activo** y el campo **Configuración de gateway** (`_form.html.erb:3,6-11`). No se añadieron para no fijar rótulos cuya traducción vive en Redis; `Activo` además determina la disponibilidad en cobros (`app/models/payment_method.rb:42-48`).
- "Comercio electrónico … disponible para pagos en línea" — el campo se guarda y se lista (`_form.html.erb:4`, `index.html.erb:53`), pero no se encontró lógica que lo consuma al elegir métodos de pago en la tienda en línea; no se pudo confirmar ni refutar.
- `gateway_config_id` está en el formulario pero no en la documentación de la página; ver `app/views/sales/payment_methods/_form.html.erb:6-11`.

## docs/ventas/configuraciones/index.md — CORREGIDO

### Verificado sin cambios
- Las 8 pestañas coinciden con la sub-navegación — `app/views/sales/shared/_settings_sub_navigation.html.erb:4-11`
- Términos de pago (crédito, cuentas, categorías de clientes) — `app/views/sales/payment_terms/index.html.erb:23-28,55`
- Listados de precios por categoría de cliente o agencia — `app/models/price_list.rb:6-7`
- Operaciones de Gateway con filtro por estado y fecha — `app/views/sales/gateway_operation_intents/index.html.erb:6-20,30-37`
- Gateway: tokenización y reembolsos — `app/views/sales/gateway_configs/_form.html.erb:168-171,228-229`
- Otras Configuraciones: webhooks, correo y almacenamiento externo de documentos — `app/views/sales/sales_settings/new.html.erb:182-183,257-295,315-343`
- Enlaces del listado apuntan a documentos existentes en `docs/ventas/configuraciones/`

### Cambio 1 — Resumen de Descuentos: el objetivo no es "categorías de clientes"
- Antes: "aplicables a términos de pago, ítems, paquetes y categorías de clientes."
- Después: "aplicables a términos de pago, ítems, paquetes o categorías de ítems, filtrables por categoría de cliente."
- Clasificación: INCORRECTO
- Evidencia: `app/models/discount.rb:7`, `app/views/sales/discounts/_form.html.erb:13-21,43-52`
- Confianza: alta
