# Lote compras-2 (6 documentos)

## docs/compras/ordenes-de-compra-cerradas.md — CORREGIDO

### Verificado sin cambios
- Listado = órdenes pagadas y recibidas — `app/controllers/purchases/closed_purchase_orders_controller.rb:30`
- Detalles (ojo) con título "Detalles" — `app/helpers/application_helper.rb:228-230`, `app/views/purchases/closed_purchase_orders/_show.json.jbuilder:20`
- Campos editables a–k (número, factura, referencia, 3 fechas, comprador, memo, imagen, PDF, etiquetas) — `app/views/purchases/closed_purchase_orders/shallow_edit.html.erb:6-109`, `app/controllers/purchases/closed_purchase_orders_controller.rb:252-269`
- Secciones del detalle (items, cuentas, recepciones, cargos, pagos, plantillas de impresión) — `app/views/purchases/shared/_purchase_order.html.erb:204,260,403,532,1128,1576`
- Botón de guardado = `helpers.submit.update` + modelo compra — `config/locales/es-DO.yml:403`, `.../shallow_edit.html.erb:114`

### Cambio 1 — El filtro del listado no busca por fecha ni comprador
- Antes: "Filtrar por fecha, proveedor, agencia, comprador y otros criterios. / Buscar por numero de orden, referencia o factura."
- Después: "Filtrar por numero de orden, referencia, factura, origen, proveedor o agencia."
- Clasificación: INCORRECTO
- Evidencia: `app/models/purchase_order.rb:160-182` (solo id_number, reference, invoice, origin, payee, agency; el global search de DataTables es server-side)
- Confianza: alta

### Cambio 2 — No existe el botón "Reabrir Orden de Compra"
- Antes: paso 4 "Seleccionar 'Reabrir Orden de Compra'" y "fue reabierta exitosamente".
- Después: la reapertura se hace con "Devolver" en "Recepciones asociadas"; mensaje "fue devuelta exitosamente".
- Clasificación: OBSOLETO (paso) / DESACTUALIZADO (mensaje)
- Evidencia: `app/views/purchases/shared/_purchase_order.html.erb:1580-1581` (acciones de orden cerrada: solo edición limitada), `app/views/purchases/closed_purchase_orders/_show.json.jbuilder:20` (única acción de fila: Detalles), enlace "Devolver" en recepciones `:911`; retiro confirmado en commit `485b8a887` ("Remove all links to purchase order rebound action")
- Confianza: alta (2 fuentes: vista + historial)

### Pendiente
- La captura `ordenes-de-compra-cerradas-6.png` muestra el botón retirado; no se elimina imagen. Revisión humana.
- El botón de edición limitada usa la clave `ShallowEdit` (`_purchase_order.html.erb:1581`), no verificable en Redis; el doc dice "Editar".

## docs/compras/ordenes-de-compra/cargos-adicionales-a-una-orden-de-compra-o-consolidado.md — CORREGIDO

### Verificado sin cambios
- "Agregar Cargo" en órdenes y "+$" en consolidados — `app/views/purchases/purchase_orders/_purchase_orders.json.jbuilder:13`, `app/views/purchases/consolidates/_show.json.jbuilder:8`
- Campos (referencia, factura, sujeto a impuestos, fecha, término, proveedor, tipo y monto) — `app/views/purchases/charges/_form.html.erb:12-67,94-138`
- "+" agrega otra línea de cargo — `.../_form.html.erb:160`, `app/controllers/purchases/charges_controller.rb:158-166`
- "Crear cargo" (helpers.submit.create + cargo) — `.../_form.html.erb:245`, `config/locales/es-DO.yml:315,401`
- Actualizar/anular devuelven 204 — `app/controllers/purchases/charges_controller.rb:273,296`

### Cambio 1 — En el consolidado no se elige una orden de compra
- Antes: "g. Seleccione la orden de compra a la que agrega el cargo."
- Después: confirmar el consolidado preseleccionado y dejar en blanco la orden de compra (son excluyentes).
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/charges_controller.rb:95-100` (preselecciona consolidado desde `c`), `app/views/purchases/charges/_form.html.erb:73-91`, `app/models/charge.rb:214-221` (`JustSelectOne` si ambos)
- Confianza: alta

### Pendiente
- No verificado el literal del tooltip `AddCharge`/`AddTariffsCharge` (Redis).

## docs/compras/ordenes-de-compra/cargos-de-aranceles.md — CORREGIDO

### Verificado sin cambios
- Ruta `charges/tariffs_charges` (new/edit/create/update) — `config/routes.rb:931`, `app/controllers/purchases/tariffs_charges_controller.rb`
- Campos a–i (referencia, sujeto a impuestos, fecha, término, proveedor, orden preseleccionada, tipo de cargo, monto por producto, "Crear cargo") — `app/views/purchases/tariffs_charges/_form.html.erb:10-91,94-122,213`
- Orden de compra preseleccionada por parámetro `po`; `taxable` inicia desmarcado — `app/controllers/purchases/tariffs_charges_controller.rb:47-61`
- Monto por línea de la orden (no por porcentaje) — `.../_form.html.erb:110-125`
- Actualizar responde el JSON del cargo — `app/controllers/purchases/tariffs_charges_controller.rb:133-162`

### Cambio 1 — Se registra un monto por producto, no un porcentaje
- Antes: "permite registrar el impuesto línea por línea, de modo que cada producto lleve su propio porcentaje".
- Después: "permite registrar el monto del arancel línea por línea, de modo que cada producto lleve su propio monto".
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/tariffs_charges/_form.html.erb:118-121` (campo `amount` por `purchase_order_detail_id`), `config/routes.rb:931`
- Confianza: alta

## docs/compras/ordenes-de-compra/consolidar-varias-ordenes-de-compra.md — CORREGIDO

### Verificado sin cambios
- Formulario: nombre, selección de órdenes, "Crear Consolidado" — `app/views/purchases/consolidates/_form.html.erb:9-11,40-55,66`
- Detalles del consolidado listan sus órdenes — `app/views/purchases/consolidates/show.html.erb:31-65`
- Factura especial: solo órdenes recibidas y no pagadas; ítem `item_for_consolidates` y término con `force_price_without_taxes` — `app/controllers/purchases/consolidates_controller.rb:155-165,238-247`
- Rutas `new_for_special_invoice`/`create_for_special_invoice` — `config/routes.rb:915-926`

### Cambio 1 — La ruta de navegación no lleva a consolidados
- Antes: "2. Seleccionar 'Ordenes de Compra'. 3. Seleccionar 'Nueva Orden de Compra'."
- Después: "2. Seleccionar 'Consolidados'. 3. Seleccionar 'Nuevo Consolidado'."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/index.html.erb:7`, `app/views/purchases/consolidates/index.html.erb:15`, `app/helpers/application_helper.rb:248-249`
- Confianza: alta

### Cambio 2 — Condición de las órdenes disponibles
- Antes: "b. Seleccione las órdenes de compra a consolidar."
- Después: añadido "solo aparecen las órdenes autorizadas y aún no recibidas".
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/purchases/consolidates_controller.rb:136` (`new`: authorized, received false)
- Confianza: alta

### Cambio 3 — El botón de fila se llama "Detalles"
- Antes: "Presione 'Verificar' (el ojo)".
- Después: "Presione 'Detalles' (el ojo)".
- Clasificación: INCORRECTO
- Evidencia: `app/helpers/application_helper.rb:228-230` (`t("Details")`), `app/views/purchases/consolidates/_show.json.jbuilder:7`
- Confianza: alta

### Pendiente
- "Numeración automática de documentos para facturas especiales (FEL)" como requisito: solo confirmado el uso de numeración/documento externo al emitir (`app/models/consolidate.rb:120-150`); no se pudo confirmar que sea obligatorio para crear el consolidado.

## docs/compras/ordenes-de-compra/crear-ordenes-de-compra.md — CORREGIDO

### Verificado sin cambios
- Campos locales a–k e importación k–p (incluye "Importar", INCOTERM, destino, transporte, forwarder) — `app/views/purchases/purchase_orders/_form.html.erb:20-120,127-163`
- En importaciones no se calcula IVA automático — `.../_form.html.erb:1` (`calculate_vat: 0` si `import`)
- "Crear orden de compra" (helpers.submit.create + órden registrada) — `.../_form.html.erb:539`, `config/locales/es-DO.yml:311,401`
- Se autoriza antes de recibir — `app/views/purchases/shared/_purchase_order.html.erb:1590-1596` (recibir dentro de `authorized`)
- Endpoints new/authorize/print_templates/export — `config/routes.rb:889-910`

### Cambio 1 — El export incluye órdenes pagadas pero no recibidas
- Antes: "Devuelve las órdenes de compra no pagadas y no recibidas".
- Después: "Devuelve las órdenes de compra abiertas (las no pagadas o no recibidas, incluidas las que están pagadas pero no recibidas)".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/purchase_orders_controller.rb:235` (`where('paid = ? OR received = ?', false, false)`)
- Confianza: alta

### Pendiente
- Los literales de las opciones de transporte (`Maritime`, `Aerial`, `Terrestrial`) viven en Redis; no verificables.

## docs/compras/ordenes-de-compra/devolver-orden-de-compra-recibida.md — CORREGIDO

### Verificado sin cambios
- Ruta UI: "Ordenes de Compra"/"Ordenes de Compra Cerradas" → Detalles → "Recepciones asociadas" → "Devolver" — `app/views/purchases/shared/_purchase_order.html.erb:403,910-911`
- Devolver revierte existencias y marca la recepción como anulada; la orden deja de estar recibida — `app/models/reception.rb:933-1050`
- Mensaje de éxito y endpoints de devolución — `app/controllers/purchases/receptions_controller.rb:127`, `config/routes.rb:908-912`

### Cambio 1 — Numeración de pasos rota
- Antes: paso "5." tras una lista de 3 pasos; "pasos 1 al 5".
- Después: paso "4."; "pasos 1 al 4".
- Clasificación: INCORRECTO
- Evidencia: estructura del propio documento (pasos 1–3 en líneas 18-20)
- Confianza: alta

### Cambio 2 — La devolución general solo aplica sin recepciones recibidas
- Antes: el bloque API "Devolver ordenes de compra" no indicaba condición.
- Después: nota de que solo devuelve si no hay recepciones recibidas y remite a la devolución de una recepción específica.
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/purchases/purchase_orders_controller.rb:829-844`, `app/models/purchase_order.rb:544-550`
- Confianza: alta

### Pendiente
- Confirmar si la devolución repone existencias también cuando la orden ya está pagada (flujo de costos): `app/models/reception.rb:944-999` solo verificado por lectura.
