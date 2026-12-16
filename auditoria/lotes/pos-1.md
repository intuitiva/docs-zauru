# Lote POS-1 — Punto de venta (6 documentos)

Código leído en solo lectura. `../baculo` no fue modificado; su `git status` muestra
`M db/structure.sql` con fecha 11-dic 19:13, anterior a este lote (no es un cambio mío).
No se borraron imágenes ni `<figcaption>`; todas las URLs de las capturas corresponden a
rutas existentes en `config/routes.rb:1050-1101`.

## docs/punto-de-venta/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú del módulo: `app/views/pos/index.html.erb:4-18` (Configuraciones, Nueva Orden, Órdenes, Nueva Factura, Facturas, Casos, Compras, Cobros, Envíos, Recepciones, Solicitudes de traslado, Reportes).
- Navegación lateral: `app/views/layouts/_navigation.erb:146-166` (incluye Reservas y Nueva Reserva).
- Todos los enlaces del índice apuntan a archivos existentes en `docs/punto-de-venta/` (verificado listado del directorio).
- Enlace a reportes: `docs/reportes-de-puntos-de-venta/index.md` existe.

## docs/punto-de-venta/configuraciones.md — CORREGIDO

### Verificado sin cambios
- Paso de navegación y formulario: `app/views/pos/pos_settings/new.html.erb:1-3`; icono de configuraciones en `_navigation.erb:149`.
- Campos principales, casos, compras, traslados y otras opciones existen: `pos_settings/new.html.erb:5-670`.

### Cambio 1 — La agencia predeterminada tiene prioridad, no la del empleado
- Antes: "Si el empleado tiene una agencia asignada, esta tendra prioridad."
- Después: "Si define una agencia aqui, esta tiene prioridad sobre la agencia asignada al empleado."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/pos/invoices_controller.rb:258-259`, `app/controllers/pos/sale_orders_controller.rb:202`, `app/controllers/pos/bookings_controller.rb:63-65`; el texto de ayuda de la propia vista es `OverrideEmployeeAgency` (`pos_settings/new.html.erb:108-110`).
- Confianza: alta

### Cambio 2 — "Agregar por código" aplica a facturas y órdenes
- Antes: "en facturas, ordenes, casos y compras."
- Después: "en facturas y ordenes de venta."
- Clasificación: INCORRECTO
- Evidencia: `pos_settings/new.html.erb:232-239` (variable `show_add_by_code_button_invoices`); se usa en `pos/invoices/_form.html.erb:83` y `pos/sale_orders/_form.html.erb:46`. Casos y compras tienen su propia casilla (`pos_settings/new.html.erb:390-397` y `498-505`).
- Confianza: alta

### Cambio 3 — La referencia es por línea
- Antes: "Active esta opcion para que el campo de referencia este visible al crear una nueva factura."
- Después: "…para que el campo de referencia de cada linea este visible al crear una nueva factura."
- Clasificación: INCOMPLETO
- Evidencia: `pos_settings/new.html.erb:205-212` (ayuda `ShowReferenceInputInInvoiceDetails`); `pos/invoices/_form.html.erb:246`.
- Confianza: alta

### Cambio 4 — "No establecer tránsito en destino" afecta reservas, no compras
- Antes: "Para cada agencia de compras … al recibir productos hacia esa agencia."
- Después: "Para cada agencia de destino … las reservas dirigidas a esa agencia no generen un envio en transito…"
- Clasificación: INCORRECTO
- Evidencia: opción en la sección de envíos/reservas `pos_settings/new.html.erb:619-633`; se consume en `app/controllers/pos/bookings_controller.rb:224-225` (`needs_transport`).
- Confianza: alta

### Cambio 5 — "Agregar por código" es para envíos, no para reservas
- Antes: "**…en reservas**: … al crear reservas."
- Después: "**…en envios**: … al editar los envios."
- Clasificación: INCORRECTO
- Evidencia: `pos_settings/new.html.erb:589-600` (sección `NewShipmentsDefaults`, clave `ShowFieldAndAddByCodeButtonInShipments`); único uso en `app/views/pos/shipments/edit.html.erb:7`; el formulario de reservas (`pos/bookings/_form.html.erb`) no tiene ese botón.
- Confianza: alta

### Pendiente
- "**Mostrar imagenes de productos**" — la variable es `show_items_image` y al marcarla se muestran (`pos/invoices_controller.rb:1409`), pero las claves de rótulo son negativas (`DontShowItemsImages`, `pos_settings/new.html.erb:84-86`). No se pudo leer el literal de Redis; conservado.
- "**Proveedor predeterminado para compras**" (ah) y "**Metodo de descargo predeterminado por agencia**" (aq) — no existe campo en `pos_settings/new.html.erb` (leído completo); el backend sí lee `default_vendor_purchase_orders` (`pos/purchases_controller.rb:114`) y `default_discharge_method_in_agency_*` (`pos_settings_controller.rb:130-138`, `pos/purchases_controller.rb:631`). Conservado por no poder descartar que se configure en otra pantalla.
- "**Agencia predeterminada para compras**" (ae) — el formulario guarda `default_agency_purchase_orders` (`pos_settings/new.html.erb:479-480`, `pos_settings_controller.rb:347-361`), pero el POS de compras lee `default_agency_purchases` (`pos/purchases_controller.rb:30-31`). Posible desalineación de código, no del doc; conservado.

## docs/punto-de-venta/crear-factura.md — CORREGIDO

### Verificado sin cambios
- Condiciones del listado: `app/controllers/pos/invoices_controller.rb:85-87` (pagadas=false, emitidas=true, anuladas=false, POS, agencia).
- Filtros vendedor y etiquetas: `app/views/pos/invoices/index.html.erb:7-13`, `pos/invoices_controller.rb:61-65`.
- Acciones del listado (detalle, cobrar, imprimir, anular): `app/views/pos/invoices/_show.json.jbuilder:14`.
- Emitir rápido (rayo): `app/views/pos/sale_orders/show.html.erb:522`; ruta `config/routes.rb:1060`.
- API: rutas de `config/routes.rb:1052-1063` coinciden con las llamadas documentadas.

### Cambio 1 — El botón de emisión es condicional
- Antes: "Seleccionar "Imprimir" para emitir la factura."
- Después: botón "Imprimir" si hay plantilla de impresión; "Guardar" si no.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/pos/invoices/_form.html.erb:396-401`.
- Confianza: alta

### Cambio 2 — No hay campo "Proyecto" en la factura del POS
- Antes: "**Proyecto**: asocia la factura a un proyecto."
- Después: "**Etiquetas**: asocia etiquetas a la factura (por ejemplo, para identificar un proyecto)."
- Clasificación: INCORRECTO
- Evidencia: `pos/invoices/_form.html.erb:82` es el selector de etiquetas; no existe entrada de proyecto en `app/views/pos` ni modelo `Project`. Las importaciones llaman "Proyecto" a una etiqueta: `app/models/data_import_row.rb:478`.
- Confianza: media

### Cambio 3 — El listado de facturas no tiene acción "Editar"
- Antes: "- **Editar**: abre una factura que todavía está en estado de orden."
- Después: eliminada.
- Clasificación: OBSOLETO
- Evidencia: `pos/invoices/_show.json.jbuilder:14` genera detalle, anular, cobrar e imprimir, sin editar; el listado solo trae facturas emitidas (`invoices_controller.rb:85-87`). La edición de órdenes está en el listado de órdenes (`pos/sale_orders/_show.json.jbuilder:11`).
- Confianza: alta

### Cambio 4 — El botón al convertir una orden también es condicional
- Antes: "3. Seleccionar "Guardar" para emitirla con los cambios."
- Después: se aclara que aparece como "Imprimir" si hay plantilla.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/pos/invoices/_form.html.erb:396-401` (mismo formulario de `invoices#edit`).
- Confianza: alta

### Cambio 5 — Rótulo generado por Formtastic en edición de datos
- Antes: "4. Seleccionar "Guardar"."
- Después: "4. Seleccionar "Actualizar factura"."
- Clasificación: INCORRECTO
- Evidencia: `pos/invoices/shallow_edit.html.erb:18-19` (`f.action :submit` sin `label`), `config/locales/es-DO.yml:401-403` (`Actualizar %{model}`) y `es-DO.yml:305` (`invoice: "factura"`).
- Confianza: alta

### Pendiente
- "**Vendedor**" como campo principal: solo se muestra si hay más de un vendedor (`pos/invoices/_form.html.erb:64`). Conservado.
- El remapeo "Proyecto" → "Etiquetas" es de confianza media; conviene revisión humana de la captura 1.

## docs/punto-de-venta/crear-orden-de-venta.md — CORREGIDO

### Verificado sin cambios
- Condiciones del listado: `app/controllers/pos/sale_orders_controller.rb:56` (no emitidas, no pagadas, no anuladas, POS, agencia); filtro por etiquetas `pos/sale_orders_controller.rb:64-67`.
- Acciones del listado (detalle, editar, emitir, imprimir, anular, cobrar): `app/views/pos/sale_orders/_show.json.jbuilder:11-12`.
- Reserva de existencias al guardar: `app/models/invoice.rb:412` (`build_shipment` para ORDER), `app/models/invoice.rb:1512-1520` (book del envío).
- Anulación bloqueada con envío en tránsito: `app/controllers/pos/sale_orders_controller.rb:639-644`.
- Casilla "Sujeto a impuestos": `app/views/pos/sale_orders/_form.html.erb:303-310`.

### Cambio 1 — Faltaban dos campos del formulario
- Antes: la lista terminaba en "f. Sujeto a impuestos".
- Después: se añade "El formulario también permite elegir el término de pago y las etiquetas de la orden."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/pos/sale_orders/_form.html.erb:44-45`.
- Confianza: alta

### Pendiente
- "**Cobrar**: registre el cobro si la orden ya fue emitida como factura." — el listado solo muestra órdenes no emitidas (`sale_orders_controller.rb:56`), y un pago sobre una orden no marca `paid` (`app/models/payment.rb:428-445`). El icono de cobro sí aparece con saldo (`_show.json.jbuilder:12`). Conservado por no poder determinar el flujo previsto.

## docs/punto-de-venta/cobrar-una-factura-o-una-orden-de-venta.md — CORREGIDO

### Verificado sin cambios
- Cobro en borrador: `app/controllers/pos/charges_controller.rb:256-262` (`draft = true`, `pos = true`).
- Listado de cobros en borrador y confirmación masiva: `pos/charges_controller.rb:36-56`, `pos/charges/index.html.erb:11-35`.
- Confirmar pago individual: `pos/charges_controller.rb:421-427`; marca pagada en `app/models/payment.rb:440-445` (doble evidencia).
- Confirmar por método de pago: `pos/charges_controller.rb:437-486`.
- Editar/anular cobro: `pos/charges/edit.html.erb:4-10`, `pos/charges_controller.rb:375-418`.
- Columnas del listado: `app/views/pos/charges/_show.json.jbuilder:2-12`.

### Cambio 1 — El botón del cobro nuevo no se llama "Crear pago"
- Antes: "Presione "Crear pago"."
- Después: "Presione "Guardar" … (aparece como "Imprimir" si hay plantilla de impresión)."
- Clasificación: INCORRECTO
- Evidencia: `pos/charges/new.html.erb:244-250` (`label => t("Save")` / `t("Print")` según `@print_templates`).
- Confianza: media (el literal de `Save` proviene de la traducción en Redis)

### Cambio 2 — Rótulo generado por Formtastic al editar un cobro
- Antes: "4. Presione "Guardar"."
- Después: "4. Presione "Actualizar pago"."
- Clasificación: INCORRECTO
- Evidencia: `pos/charges/edit.html.erb:13-14` (`f.action :submit` sin `label`), `config/locales/es-DO.yml:401-403` y `es-DO.yml:307` (`payment: "pago"`).
- Confianza: alta

### Pendiente
- Ninguno.

## docs/punto-de-venta/crear-reserva.md — CORREGIDO

### Verificado sin cambios
- Listado filtrado (no enviadas, no entregadas, no anuladas, no devueltas, POS, agencia): `app/controllers/pos/bookings_controller.rb:14`.
- Fecha de entrega por defecto hoy: `pos/bookings_controller.rb:103`.
- Filtrado de agencias por categoría: `pos/bookings_controller.rb:68-84`.
- Lotes por vencimiento: `pos/bookings_controller.rb:205-208`.
- Series por producto identificable: `pos/bookings_controller.rb:577-587`; `pos/bookings/_form.html.erb:52-59`.
- Copia desde solicitud de traslado: `pos/bookings_controller.rb:109-122`.
- Enviar/entregar: `pos/bookings_controller.rb:411-448`.

### Cambio 1 — El origen se toma de la configuración, no solo del usuario
- Antes: "Se asigna automaticamente segun la agencia del usuario."
- Después: agencia del empleado o agencia predeterminada configurada; no se edita en el formulario.
- Clasificación: INCOMPLETO
- Evidencia: `pos/bookings_controller.rb:63-65`; campo oculto en `pos/bookings/_form.html.erb:11`.
- Confianza: alta

### Cambio 2 — El responsable no se fija al usuario actual
- Antes: "Se asigna automaticamente segun el usuario actual."
- Después: se propone el primer empleado y es un campo editable.
- Clasificación: INCORRECTO
- Evidencia: `pos/bookings_controller.rb:99` (`booker_id: @employees.first.id`); `pos/bookings/_form.html.erb:8`.
- Confianza: alta

### Cambio 3 — No hay casilla "Necesita transporte"
- Antes: "Marque esta casilla … Por defecto viene activado."
- Después: el sistema lo determina; por defecto activado y se desactiva con "No establecer transito en destino" en la agencia destino.
- Clasificación: INCORRECTO
- Evidencia: no existe entrada `needs_transport` en `pos/bookings/_form.html.erb`; `pos/bookings_controller.rb:224-225`.
- Confianza: alta

### Cambio 4 — Se eliminó "Referencia por linea"
- Antes: "l. **Referencia por linea**: Puede agregar una referencia adicional en cada linea…"
- Después: eliminado.
- Clasificación: OBSOLETO
- Evidencia: el bloque depende de `@show_reference_on_new_shipments` (`pos/bookings/_form.html.erb:60`), variable que no se asigna en ningún archivo del proyecto (búsqueda en `app/`), por lo que nunca se muestra.
- Confianza: alta

### Cambio 5 — Se documentó el campo "Transportista"
- Antes: no aparecía.
- Después: "El formulario tambien incluye el campo opcional "Transportista"."
- Clasificación: INCOMPLETO
- Evidencia: `pos/bookings/_form.html.erb:9`.
- Confianza: alta

### Cambio 6 — "Enviar" depende de que la reserva necesite transporte
- Antes: "**Enviar (Ship)**: … lo que la convierte en un transito."
- Después: se aclara que el icono envía si necesita transporte y, si no, entrega directamente.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/pos/bookings/index.html.erb:31-35`.
- Confianza: alta

### Cambio 7 — Imprimir no está en el listado
- Antes: "e. **Imprimir**: Imprima la reserva …" dentro de "Desde el listado".
- Después: nota aparte indicando que la impresión está en el detalle.
- Clasificación: INCORRECTO
- Evidencia: `pos/bookings/index.html.erb:27-36` (detalle, editar, anular, enviar); impresión en `app/views/pos/shipments/_show.html.erb:289-290`.
- Confianza: alta
