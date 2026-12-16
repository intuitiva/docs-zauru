# Lote compras-3 (8 documentos)

Código leído en `/Users/laika/dev/baculo` (solo lectura). Traducciones: la UI sale de
Redis (`config/initializers/i18n_backend.rb:71`), así que se validaron **claves** de
vista, no literales; los literales citados se derivan de `helpers.submit.*`
(`config/locales/es-DO.yml:177-181`) y de `activerecord.models` (`es-DO.yml:248-330`).
`../baculo` no fue modificado (su `db/structure.sql` ya venía modificado del 11-dic 19:13,
antes de este lote).

## docs/compras/ordenes-de-compra/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 7 destinos del listado existen (`ls docs/compras/ordenes-de-compra`).
- Cada descripción coincide con el `title` y con la sección `## API` de su destino
  (`crear-ordenes-de-compra.md:2`, `devolver-orden-de-compra-recibida.md:2`, etc.).

## docs/compras/ordenes-de-compra/pagar-ordenes-de-compra-y-cargos-adicionales.md — CORREGIDO

### Verificado sin cambios
- "Compras > Ordenes de Compra > Pagar": icono `credit-card` con `t("Pay")` en
  `app/views/purchases/purchase_orders/_purchase_orders.json.jbuilder:13`.
- "Compras > Cargos > Pagar": icono con `t("Pay")` en
  `app/views/purchases/charges/_charges.json.jbuilder:15`.
- "Crear Pago": `t("helpers.submit.create", model: t("activerecord.models.discharge"))`
  = "Crear Pago" (`app/views/purchases/discharges/_form.html.erb:234`, `es-DO.yml:317`).
- Redirección a "Pagos" (`discharges_controller.rb:244`) y 204 en DELETE/autorizar
  (`:293-294`, `:390`).

### Cambio 1 — El pago incluye cargos y órdenes a la vez
- Antes: "Aparecerán las órdenes de compra del proveedor".
- Después: "…las órdenes de compra pendientes del proveedor y, si las tiene, también sus cargos pendientes".
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/discharges_controller.rb:157-176` construye el detalle
  con `purchase_orders` **y** `charges` del proveedor.
- Confianza: alta

### Cambio 2 — El método de pago no es solo efectivo o cheque
- Antes: "Seleccione el método de pago: efectivo o cheque." (2 veces)
- Después: "Seleccione el método de pago configurado en la empresa (por ejemplo, efectivo o cheque)."
- Clasificación: INCORRECTO
- Evidencia: `discharges_controller.rb:122` (`discharge_methods.where(active: true)`),
  `app/views/purchases/discharges/_form.html.erb:36-40`.
- Confianza: alta

### Cambio 3 — La conversión es condicional
- Antes: "Verá la conversión en quetzales según el tipo de cambio configurado…".
- Después: "Si la moneda del pago no coincide con la de la orden, verá además el monto equivalente…".
- Clasificación: CONDICIONAL
- Evidencia: `discharges_controller.rb:159-170` (amount/exchange_amount solo al diferir monedas),
  `app/views/purchases/discharges/_form.html.erb:126-130`.
- Confianza: alta

### Cambio 4 — La casilla de exclusión es la papelera
- Antes: `marque "Eliminar"…` / `marque el recuadro "Destruir"…`.
- Después: "marque la casilla de la papelera…" (ambas secciones).
- Clasificación: INCORRECTO
- Evidencia: encabezado con `fa-trash-can` y `check_box(:_destroy)`
  (`app/views/purchases/discharges/_form.html.erb:67,89`); no hay rótulo de texto junto a la casilla.
- Confianza: media

### Cambio 5 — La respuesta del POST no trae el detalle
- Antes: "devuelve el mismo objeto del pago que 'Ver detalles de un pago'".
- Después: "devuelve los datos generales del pago (…para el detalle consulte 'Ver detalles de un pago')".
- Clasificación: INCORRECTO
- Evidencia: `create` responde `render json: @discharge` (`discharges_controller.rb:245`) mientras
  `show` arma `discharge_details` + `submissions` (`:82-90`).
- Confianza: media-alta

## docs/compras/ordenes-de-compra/recibir-los-productos-de-orden-de-compra.md — CORREGIDO

### Verificado sin cambios
- "Compras > Ordenes de Compra" y acción de recepción: `t("ReceiveReception")` →
  `receptions#new` (`app/views/purchases/shared/_purchase_order.html.erb:1596`); icono
  `dropbox` con `t("Receive")` en la lista (`_purchase_orders.json.jbuilder:13`).
- Bodega destino, fecha de entrega y cantidades entregadas:
  `app/views/purchases/receptions/new.html.erb:69,93,134-220`.
- "Crear recepción": `es-DO.yml:351` (`reception: "recepción"`) +
  `receptions/new.html.erb:305`.
- Mensaje de éxito y regreso al listado: `app/controllers/purchases/receptions_controller.rb:114`.

### Cambio 1 — El tipo de cambio solo aparece si difieren las monedas
- Antes: "Coloque el tipo de cambio de la moneda en la que se hizo la compra."
- Después: "Si la moneda de la orden es distinta a la de la cuenta del término de pago… este campo solo aparece en ese caso."
- Clasificación: CONDICIONAL
- Evidencia: `app/views/purchases/receptions/new.html.erb:83-89`.
- Confianza: alta

### Cambio 2 — Faltaban dos campos del formulario
- Antes: (no se mencionaban Factura ni Necesita transporte).
- Después: párrafo con "Factura" (si la orden no tiene número) y "Necesita transporte".
- Clasificación: INCOMPLETO
- Evidencia: `receptions/new.html.erb:101-124` (factura; serial+número si la variable
  `split_invoice_number_in_two_fields` está activa) y `:132-134`.
- Confianza: alta

### Cambio 3 — El ingreso puede quedar en tránsito
- Antes: "Con la recepción creada, la mercadería ya forma parte de su inventario…".
- Después: "…ingresa a su inventario… (si marcó 'Necesita transporte', quedará en tránsito hasta que se registre la entrega)".
- Clasificación: CONDICIONAL
- Evidencia: `receptions/new.html.erb:132-134`; `shared/_purchase_order.html.erb:873` muestra
  "Recibido (Tránsito)" mientras haya envíos sin entregar.
- Confianza: media-alta

### Pendiente
- "Seleccionar 'Nueva recepción' (La Caja)" — las claves usadas son `Receive` (lista) y
  `ReceiveReception` (detalle); no se puede leer el literal en Redis. Se conservó.

## docs/compras/preparacion-subir-costos-iniciales.md — CORREGIDO

### Verificado sin cambios
- "Costos Totales > Nuevo Costo Inicial": `t("NewInitialCost")`
  (`app/views/purchases/computed_costs/index.html.erb:4`, `new.html.erb:1`).
- "Crear costo": `es-DO.yml:318` (`computed_cost: "costo"`) +
  `computed_costs/_form.html.erb:48`.
- Campos producto/cantidad/costo promedio: `computed_costs/_form.html.erb:3-31`.
- "Importar" e "Importar costos iniciales": `computed_costs/index.html.erb:5`,
  `initial_cost_imports/new.html.erb:84` (`import: "Importar %{model}"`, `es-DO.yml:181`).
- Plantillas descargables: `initial_cost_imports/new.html.erb:52-54`.

### Cambio 1 — También se admite item_code
- Antes: "Los campos obligatorios… 1. item_id, o item_zid."
- Después: "1. item_id, item_zid o item_code."
- Clasificación: INCOMPLETO
- Evidencia: `initial_cost_imports/new.html.erb:31-36` ("JustOneOf: item_id, item_zid, item_code").
- Confianza: alta

## docs/compras/proveedores.md — CORREGIDO

### Verificado sin cambios
- "Compras > proveedores > nuevo proveedor": `t("NewVendor")` por
  `action_add_link` (`app/helpers/application_helper.rb:248-249`).
- Características (bienes/servicios, nombre, CUI, referencia, notas, NIT, exento/pequeño/gran
  contribuyente, dirección 1 y 2, lat/long, comunicación, contactos):
  `app/views/purchases/vendors/_form.html.erb:36-43,137-171,182-192,216-248`.
- Ver/Editar en el listado y detalle con órdenes y cargos:
  `app/views/purchases/vendors/_show.json.jbuilder:12-13`,
  `vendors/show.html.erb:186,226`.
- Desactivar en lugar de eliminar: campo `active` (`_form.html.erb:1`) y ruta sin `destroy`
  (`config/routes.rb:881`).

### Cambio 1 — El botón de edición no se llama "Editar Beneficiario"
- Antes: "…“Crear beneficiario” o \"Editar Beneficiario\"".
- Después: "…“Crear beneficiario” o \"Actualizar beneficiario\"".
- Clasificación: INCORRECTO
- Evidencia: `t("helpers.submit.update", model: t("Vendor"))` →
  `Actualizar %{model}` (`app/views/purchases/vendors/_form.html.erb:253`, `es-DO.yml:179`).
- Confianza: media (el sustantivo depende de la clave `Vendor`, en Redis)

### Pendiente
- El sustantivo de los botones ("beneficiario" vs "proveedor") no se puede confirmar:
  la vista pasa `t("Vendor")` y esa clave no está en `config/locales`. Se conservó
  "beneficiario" y solo se corrigió el verbo.

## docs/compras/registrar-facturas-especiales-a-proveedores.md — CORREGIDO

### Verificado sin cambios
- "Configuración > Nuevo término de pago": `t("NewPaymentTerm")`
  (`app/views/purchases/charge_terms/new.html.erb:10`).
- "Plantillas > Nuevo número automático de documentos": `t("NewDocumentAutomaticNumber")`
  (`app/views/settings/document_automatic_numbers/index.html.erb:12`).
- Documento + botón "Actualizar", campo `id_number`, texto fijo, emisor electrónico:
  `document_automatic_numbers/_form.html.erb:11-17,21-33,35-42,87-96`.
- "Detalle de ítem" / "Detalle de cuentas": secciones Ítems/Cuentas del formulario
  (`purchase_orders/_form.html.erb:167,267`).
- Consolidado de factura especial: `config/routes.rb:916-918`.

### Cambio 1 — Orden de navegación invertido
- Antes: "1. Seleccionar Ordenes de compra. 2. Seleccionar Compras."
- Después: "1. Seleccionar Compras. 2. Seleccionar Ordenes de compra."
- Clasificación: INCORRECTO
- Evidencia: menú Compras → Ordenes de Compra (`app/views/layouts/_navigation.erb:115-130`)
  y botón nueva orden (`purchase_orders/index.html.erb:15`).
- Confianza: alta

### Cambio 2 — Rótulo del botón de crear
- Antes: "…dar click en __Crear la orden compra.__"
- Después: "…dar click en __Crear orden de compra.__"
- Clasificación: INCORRECTO
- Evidencia: `t("helpers.submit.create", model: t("activerecord.models.purchase_order"))`
  (`purchase_orders/_form.html.erb:539`), con `purchase_order: "órden de compra"`
  (`es-DO.yml:312`).
- Confianza: alta

## docs/compras/registrar-notas-de-credito-en-compras.md — SIN_CAMBIOS

### Verificado sin cambios
- Botón "asociar transacción": `t("AsociateNewTransaction")` →
  `accounting/entries#new` (`app/views/purchases/shared/_purchase_order.html.erb:1605`).
- Botón "asociar nuevo envío": `t("AsociateNewShipment")` →
  `inventories/bookings#new` (`shared/_purchase_order.html.erb:1606`).
- Método de pago de notas de crédito: `purchases/settings/discharge_methods`
  (`config/routes.rb:932`, vista `discharges/_form.html.erb:36-40`).
- Pago de la OC y autorización del pago: `discharges_controller.rb:192-253,382-403`.
- Todo el detalle contable (contra-cuentas, IVA) es procedimiento, no funcionalidad
  verificable en código: se conserva.

## docs/compras/requisiciones-de-compra.md — CORREGIDO

### Verificado sin cambios
- "Compras > Requisiciones de Compra": `app/views/layouts/_navigation.erb:119`.
- "Crear requisicion de compra": `es-DO.yml:384` + `_form.html.erb:224`.
- Referencia, agencia, solicitante y fecha esperada: `purchase_requisitions/_form.html.erb:17-68`.
- "Detalles" (ojo) y "Aprobar": `index.html.erb:76-88`, `show.html.erb:194-196`.
- Resumen tras aprobar en lote: `purchase_requisitions_controller.rb:320-326`.

### Cambio 1 — No existe selector de tipo de detalle
- Antes: "e. Seleccione el tipo de detalle: Detalle de item / Detalle de cuentas".
- Después: secciones **Ítems** y **Cuentas** descritas por separado.
- Clasificación: INCORRECTO
- Evidencia: `purchase_requisitions/_form.html.erb:64,149` muestran ambas tablas siempre;
  no hay radio/select de tipo de detalle en la vista ni en
  `app/assets/javascripts/purchases/purchase_requisitions.js`.
- Confianza: alta

### Cambio 2 — El costo no se captura al crear la requisición
- Antes: "…la cantidad solicitada y el costo unitario estimado" / "…el costo y una referencia".
- Después: "El costo unitario… se asignan al aprobar la requisición".
- Clasificación: INCORRECTO
- Evidencia: la tabla de ítems solo tiene ítem, cantidad, etiqueta, centro de costo y
  referencia (`_form.html.erb:88-135`); la cuenta solo cuenta/etiqueta/centro/referencia
  (`:160-205`); `unit_cost` se exige al aprobar
  (`app/models/purchases/purchase_requisition.rb:58-72`).
- Confianza: alta

### Cambio 3 — Botón "+1", no "+"
- Antes: "Para agregar mas productos/cuentas presione '+'."
- Después: "…presione \"+1\"."
- Clasificación: INCORRECTO
- Evidencia: `button_tag '+1'` (`purchase_requisitions/_form.html.erb:141,211`).
- Confianza: alta

### Cambio 4 — La aprobación individual abre el formulario de aprobación
- Antes: (el paso 4 terminaba en "Seleccionar 'Aprobar'").
- Después: se explica que hay que indicar proveedor y costo unitario y confirmar con "Aprobar".
- Clasificación: INCOMPLETO
- Evidencia: el enlace "Aprobar" hace POST a `bulk_approve_form`
  (`show.html.erb:195`), que exige proveedor y costo (`bulk_approve_form.html.erb:47-72`).
- Confianza: alta

### Cambio 5 — El costo sugerido se copia con un clic
- Antes: "El sistema le sugerira automaticamente el costo de la ultima compra…".
- Después: "En la columna \"Ultimo Costo\"… haga clic en el enlace para copiarlo al costo unitario".
- Clasificación: INCORRECTO
- Evidencia: `bulk_approve_form.html.erb:21,56-64` (columna "LastUnitCost" con enlace
  `fill-cost-link` "ClickToUseThisCost"); no autocompleta el campo `unit_cost` (`:67`).
- Confianza: alta

### Cambio 6 — El botón final es "Aprobar"
- Antes: "d. Presione \"Aprobar y Crear Ordenes de Compra\"."
- Después: "d. Presione \"Aprobar\"."
- Clasificación: INCORRECTO
- Evidencia: `submit_tag t("Approve")` (`bulk_approve_form.html.erb:159`).
- Confianza: alta

### Cambio 7 — El resultado de la aprobación está en otra pantalla
- Antes: "3. Seleccionar 'Detalles'… En la parte inferior de la pagina podra ver las ordenes…".
- Después: paso 4 "Seleccionar 'Detalles de aprobación'" y "Allí podrá ver las ordenes…".
- Clasificación: INCORRECTO
- Evidencia: `show.html.erb` no lista órdenes de compra; el listado está en
  `approval_result.html.erb:24-36` y se abre con `t('ApprovalDetails')` (`show.html.erb:198-201`).
- Confianza: alta

### Cambio 8 — No hay "Anular": es la acción de eliminar, y "Anuladas" no es una pestaña
- Antes: "4. Seleccionar 'Anular'" y "seleccionando la pestana 'Anuladas'".
- Después: "Seleccionar la opción de eliminar (el icono de papelera). La requisicion no se borra: queda anulada" y "con el botón 'Requisiciones Anuladas'".
- Clasificación: INCORRECTO
- Evidencia: `action_destroy_link` → `t('Destroy')` y `destroy` llama `void`
  (`show.html.erb:192`, `purchase_requisitions_controller.rb:202-211`); las pestañas son
  solo Pendientes/Aprobadas/Todas (`index.html.erb:21-23`) y las anuladas viven en
  `voided.html.erb` (`:5`, `routes.rb:875`).
- Confianza: media-alta

### Pendiente
- "Seleccionar 'Aprobar en Lote'" — el botón es `t("ApproveSelected")` y solo aparece al
  marcar casillas (`index.html.erb:28-31`, `purchase_requisitions.js:50-64`). No se puede
  confirmar el literal; se conservó.
- Figcaption de `requisiciones-de-compra-4.png` apunta a `/:id/approval_result` aunque el
  paso muestra el formulario de aprobación (`bulk_approve_form`), que no tiene URL GET
  propia. No se toca la imagen; se registra para revisión humana.
