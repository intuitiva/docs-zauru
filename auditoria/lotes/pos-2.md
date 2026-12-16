# Lote POS-2 — Operaciones de punto de venta

Rutas base: `app/controllers/pos`, `app/views/pos`, `config/routes.rb:1050-1117`.

## docs/punto-de-venta/crear-compra.md — CORREGIDO

### Verificado sin cambios
- "P.D.V. > Nueva Compra" y "Nueva Compra de Gastos" — `app/views/pos/index.html.erb:11-12` (`NewPurchase`, `NewExpensePurchase`)
- Campos de la orden (referencia, proveedor, comprador, término de cargo, sujeto a impuestos, fecha de envío, código, cantidad +/-, costo unitario y último costo, descuento, 4 impuestos, imagen/PDF) — `app/views/pos/purchases/_form.html.erb:12-21,51-74,99-171`
- "El sistema autoriza la orden y crea una recepción pendiente" — `app/controllers/pos/purchases_controller.rb:759-780` (`authorize` + `receptions.build` en transacción)
- "Pagar" en el detalle y campos del descargo — `app/views/pos/purchases/show.html.erb:1301`, `app/views/pos/purchases/new_discharge.html.erb:78-115`

### Cambio 1 — El botón del descargo se llama "Guardar"
- Antes: `5. Presione "Crear descargo".`
- Después: `5. Presione "Guardar".`
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/purchases/new_discharge.html.erb:136-137` (`t("Preview")`, `t("Save")`)
- Confianza: alta

### Cambio 2 — La compra de gastos no pide cantidad por línea
- Antes: "Especifique el costo, la cantidad y la referencia de cada línea de gasto."
- Después: "Especifique el costo de cada línea de gasto."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/purchases/new_expense_purchase.html.erb:44` (cantidad en campo oculto, valor 1), `:240` (blueprint sin cantidad ni botones +/-); la referencia va en el inciso d
- Confianza: alta

## docs/punto-de-venta/recibir-compra.md — CORREGIDO

### Verificado sin cambios
- Condiciones del listado (autorizadas, no recibidas, no anuladas, no pagadas, agencia) — `app/controllers/pos/receptions_controller.rb:27-29`
- Acciones del listado (detalle y recibir) — `app/views/pos/receptions/_show.json.jbuilder:6-7`
- Lotes con nombre y vencimiento; series; paquetes — `app/views/pos/receptions/receive.html.erb:35-67`, `receptions_controller.rb:144-177`
- Recepción parcial mantiene la orden pendiente — `app/models/purchase_order.rb:710`

### Cambio 1 — Falta el paso para abrir el formulario de recepción
- Antes: solo 2 pasos (click en la orden → se muestran productos)
- Después: se agrega `3. Presione "Recibir" para abrir el formulario de recepcion.`
- Clasificación: INCOMPLETO
- Evidencia: `app/views/pos/receptions/show.html.erb:131` (botón `t('Receive')` hacia `receive_pos_reception_path`)
- Confianza: alta

### Cambio 2 — La cantidad no viene precargada con el total comprado
- Antes: "Por defecto se muestra la cantidad total comprada."
- Después: "Al agregar el producto se coloca 1 por defecto y el maximo permitido es la cantidad comprada."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/receptions/receive.html.erb:150` (`value="1"` en el blueprint), `app/assets/javascripts/pos/receptions.js.coffee:122` (solo fija `max` = cantidad reservada)
- Confianza: alta

### Cambio 3 — Las series no llevan descripción en esta pantalla
- Antes: "debera especificar el numero de serie y una descripcion para cada unidad recibida."
- Después: "debera seleccionar el numero de serie de cada unidad recibida."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/receptions/receive.html.erb:45-49` (solo select de serie), `app/assets/javascripts/pos/receptions.js.coffee:112-119` (el JS solo inserta el select)
- Confianza: alta

### Cambio 4 — La orden se marca recibida solo al completar el total
- Antes: "La orden de compra se marcara como recibida (total o parcialmente)."
- Después: "…se marcara como recibida solo cuando se complete la cantidad total; si la recepcion es parcial, permanece pendiente de recibir."
- Clasificación: INCORRECTO (contradecía el párrafo siguiente del mismo documento)
- Evidencia: `app/models/purchase_order.rb:710,722` (`self.received = true if received_all_items`)
- Confianza: alta

### Cambio 5 — El botón final se llama "Recibir"
- Antes: `Presione "Guardar Recepcion"`
- Después: `Presione "Recibir"`
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/receptions/receive.html.erb:78` (`form.submit t("Receive")`)
- Confianza: alta

## docs/punto-de-venta/gestionar-envios.md — CORREGIDO

### Verificado sin cambios
- Listado de envíos en tránsito: enviados, no entregados, no anulados, no devueltos — `app/controllers/pos/shipments_controller.rb:11`
- Filtro "Todos" (origen o destino) — `shipments_controller.rb:19`
- No se puede sobre-entregar (error) — `shipments_controller.rb:121-139`, `app/models/shipment.rb:599-610`
- Entrega parcial genera back order — `app/models/shipment.rb:1250-1326`, `shipments_controller.rb:123-127`
- Cantidad entregada y referencia por línea en el formulario — `app/views/pos/shipments/edit.html.erb:99,106-109`

### Cambio 1 — "Editar" no es una acción del listado
- Antes: `2. Haga click en el boton de "Editar" o "Entregar".`
- Después: `2. Haga click en el icono del camion ("Entregar").`
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/shipments/index.html.erb:37-40` (solo detalle + icono camión con `title: t("Deliver")`)
- Confianza: alta

### Cambio 2 — Imprimir no está en el listado
- Antes: "c. **Imprimir**: Imprima el documento de envio utilizando las plantillas configuradas."
- Después: "c. **Imprimir**: Abra el detalle del envio para imprimir el documento con las plantillas configuradas."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/shipments/_show.html.erb:289-290` (plantillas de impresión en el detalle), `index.html.erb:37-40`
- Confianza: alta

### Pendiente
- "Salidas (Outcomes) = origen / Entradas (Incomes) = destino" — el controlador los invierte: el listado `incomes` filtra por `agency_from_id` y `outcomes` por `agency_to_id` (`shipments_controller.rb:14-17`), mientras los contadores usan el criterio opuesto (`:24-26`). Hay contradicción interna del código; se conserva el texto y se requiere revisión humana.

## docs/punto-de-venta/solicitar-traslado.md — CORREGIDO

### Verificado sin cambios
- Listado no anulado, filtrado por agencia origen/destino — `app/controllers/pos/transfer_requests_controller.rb:17`
- Sin agencia asignada no se puede crear — `transfer_requests_controller.rb:43-46`
- Agencia origen con valor predeterminado y opción "ocultar otras agencias" — `transfer_requests_controller.rb:48-57,234-258`
- Solo productos stockeables y desglose de paquetes — `transfer_requests_controller.rb:269,91-108`
- Eliminar existe desde el detalle, no desde el listado — `app/views/pos/transfer_requests/show.html.erb` (`action_destroy_link … if @transfer_request.destroyable?`)

### Cambio 1 — El solicitante se puede cambiar
- Antes: "Se asigna automaticamente."
- Después: "Se asigna automaticamente al abrir el formulario; puede cambiarlo en la lista."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/pos/transfer_requests/_form.html.erb:8` (select de solicitante), `transfer_requests_controller.rb:58` (precarga)
- Confianza: alta

### Cambio 2 — No hay referencia por línea en el formulario
- Antes: "j. **Referencia por linea**: Puede agregar una referencia en cada linea de producto (opcional)."
- Después: (se elimina el inciso)
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/transfer_requests/_form.html.erb:28-37` (solo cantidad), blueprint `:155-173` sin campo de referencia; la captura `/img/punto-de-venta/solicitar-traslado-2.png` muestra solo Referencia, Entrega, Solicitante, Transportista y Origen
- Confianza: alta

## docs/punto-de-venta/crear-caso.md — CORREGIDO

### Verificado sin cambios
- Menú, campos del alta (Sujeto a Impuestos, Síntoma, Cliente, Números de serie, productos por código o lista) — `app/views/pos/cases/_form.html.erb:8-27`, `app/views/pos/index.html.erb:9`
- Iconos del listado (detalle, editar, imprimir, cerrar, cobrar) — `app/views/pos/cases/_show.json.jbuilder:11`
- El listado muestra solo casos abiertos — `app/controllers/pos/cases_controller.rb:53`
- No hay edición desde el detalle (solo volver e imprimir) — `app/views/pos/cases/show.html.erb:259-265`

### Cambio 1 — Campos realmente editables del caso
- Antes: Síntoma, Diagnóstico, Solución, Productos y servicios, Descuento, Garantía, Cortesía, Crítico, Fecha esperada de cierre, Etiquetas
- Después: Síntoma, Cliente, Números de serie, Garantía, Sujeto a impuestos, Productos y servicios, Descuento (si hay descuentos), Imagen (si está habilitada)
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/cases/_form.html.erb:8-23,98-122` (formulario completo de alta y edición; es el mismo parcial), `app/views/pos/cases/edit.html.erb:1-5`
- Confianza: alta

### Cambio 2 — Cerrar no pide confirmación
- Antes: "El sistema pedirá confirmación. Una vez cerrado, el caso no se puede editar."
- Después: "El caso se cierra de inmediato. Una vez cerrado, deja de aparecer en el listado de casos abiertos y ya no se puede modificar desde el punto de venta."
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/cases/_show.json.jbuilder:11` (enlace de cierre sin `data-confirm`), `app/controllers/pos/cases_controller.rb:397-405`
- Confianza: media-alta

### Pendiente
- "Sujeto a Impuestos: selecciónelo para emitir factura; déjelo en blanco para emitir un recibo" — `taxable` controla el IVA del total (`app/models/case.rb:349-356`), no el tipo de documento; se conserva por posible uso comercial del término.
- Diagnóstico, Solución, Cortesía, Crítico, Fecha esperada de cierre y Etiquetas existen en el modelo y en el formulario del módulo de soporte (`app/views/support/cases/_form.html.erb`), pero no en la pantalla de edición del punto de venta; confirmar si el documento debe remitir a ese módulo.

### Cambio 3 — El botón cambia de nombre si hay plantilla de impresión
- Antes: "Presione \"Guardar\"." (alta y edición)
- Después: se aclara que aparece como "Imprimir" si hay plantilla de impresión configurada
- Clasificación: CONDICIONAL
- Evidencia: `app/views/pos/cases/_form.html.erb:125-129` (`t("Save")` / `t("Print")` según `@print_templates`), `app/controllers/pos/cases_controller.rb:824-827`
- Confianza: alta

## docs/punto-de-venta/cobrar-caso.md — CORREGIDO

### Verificado sin cambios
- "P.D.V. > Casos > icono Cobrar" — `app/views/pos/cases/_show.json.jbuilder:11` (`title: t("ChargeIt")`)
- Detalle de factura y campos del cobro (método de pago, referencia, monto) — `app/views/pos/charges/new.html.erb:121-215`
- Botón "+" para un segundo método de pago — `new.html.erb:177`
- El cobro queda en borrador y la factura sigue impaga hasta confirmar — `app/controllers/pos/charges_controller.rb:256` (`@payment.draft = true`)
- Listado de cobros sin confirmar y botón "Confirmar" — `app/views/pos/charges/index.html.erb:1,31`, `_show.json.jbuilder:11`
- "Anular" con confirmación — `app/helpers/application_helper.rb:240-242` (`data: {confirm: t('sure?')}`)

### Cambio 1 — El botón del cobro se llama "Guardar" (o "Imprimir")
- Antes: `Presione “Crear pago”.`
- Después: `Presione “Guardar” (el botón aparece como “Imprimir” si el punto de venta tiene una plantilla de impresión configurada).`
- Clasificación: INCORRECTO
- Evidencia: `app/views/pos/charges/new.html.erb:244-248` (`t("Preview")` + `t("Save")` o `t("Print")`)
- Confianza: alta
