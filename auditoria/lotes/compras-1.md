# Lote compras-1 (6 documentos)

Código revisado en `../baculo` (solo lectura). Rutas: `config/routes.rb:870-957`.

## docs/compras/cargos-pagados.md — CORREGIDO

### Verificado sin cambios
- "Cargos Pagados" en el menú de Compras — `app/views/layouts/_navigation.erb:124`, `app/views/purchases/index.html.erb:10`
- Listado = cargos pagados no anulados — `app/controllers/purchases/paid_charges_controller.rb:23`
- "Detalles" (ojo) en la fila — `app/views/purchases/paid_charges/datatables.json.jbuilder`, `app/helpers/application_helper.rb:228-230`
- Ruta `paid_charges/:id/shallow_edit` y `shallow_update` — `config/routes.rb:942-946`
- Campos editables (número, factura, referencia, fecha, memo, etiquetas) y sin callbacks — `app/controllers/purchases/paid_charges_controller.rb:97-139`, `app/views/purchases/paid_charges/shallow_edit.html.erb:3-72`
- Secciones del detalle (general, término de pago, proveedor, tipos de cargo, OC, consolidado, partidas, pagos) — `app/views/purchases/shared/_charge.html.erb:18-215,217,292`

### Cambio 1 — Cargos Pagados no es una pestaña dentro de Cargos
- Antes: "2. Seleccionar «Cargos». 3. Seleccionar (la pestaña) «Cargos Pagados»." (en las 3 secciones)
- Después: "2. Seleccionar «Cargos Pagados»." (y pasos renumerados)
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:122-124`, `app/views/purchases/index.html.erb:8-10`; `app/views/purchases/charges/index.html.erb:3-7` no tiene pestañas ni enlace a cargos pagados
- Confianza: alta

### Cambio 2 — No existen filtros por proveedor/fecha/término/consolidado/OC
- Antes: "Filtrar por proveedor, fecha, termino de pago, consolidado y orden de compra." + "Buscar por numero de cargo, referencia o factura."
- Después: una sola viñeta de búsqueda en el cuadro "Filtrar" (número, referencia, factura, proveedor, OC o monto)
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/assets/javascripts/purchases/paid_charges.js:45,57,81-93` (solo `dom: '<"H"ifr>t<"F"p>'`, sin controles de filtro), `app/controllers/purchases/paid_charges_controller.rb:26-30`, `app/models/charge.rb:58-86`
- Confianza: alta

### Pendiente
- "i. Documentos electronicos asociados" — el detalle del cargo no tiene sección de documentos electrónicos; solo "Formularios asociados" (`app/views/purchases/shared/_charge.html.erb:411-417`). Los documentos electrónicos aparecen en la orden de compra, no en el cargo (`.../_purchase_order.html.erb:68-77`). Se conserva por posible dependencia de configuración; requiere revisión humana.
- Paso "Seleccionar «Editar»" — el botón usa la clave `ShallowEdit` (`.../_charge.html.erb:448`); el literal vive en Redis (`config/initializers/i18n_backend.rb:71`) y no se puede verificar.

## docs/compras/configuracion-de-variables.md — CORREGIDO

### Verificado sin cambios
- Ruta `purchases/settings/purchases_settings/new` — `config/routes.rb:880`
- Variables presentes en la pantalla: `purchase_orders_pre_authorized` (pre-autoriza OC), `item_for_consolidates`, `authorize_discharge`, `hide_tag_*`, `hide_cost_center_*`, `hide_other_agencies_*`, `hide_other_requestors_*`, `split_invoice_number_in_two_fields`, `eliminate_entries_on_voided_receptions`, flags POS, webhooks y 6 cuentas de impuesto — `app/views/purchases/purchases_settings/new.html.erb:12-109`
- Pre-autorización real — `app/models/purchase_order.rb:148`
- Webhooks — `app/models/purchase_order.rb:2322-2325`
- Impuestos extra por ítem — `app/models/purchase_order.rb:1725-1808`, `app/models/reception.rb:549-631`
- Autorización de pagos — `app/models/discharge.rb:185`

### Cambio 1 — La pestaña se llama "Otras configuraciones"
- Antes: "Seleccionar la pestana «Variables» o «Configuracion de Compras»."
- Después: "Seleccionar la pestana «Otras configuraciones»."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/charge_terms/index.html.erb:3-8`, `app/views/purchases/purchases_settings/new.html.erb:3-8`, `app/views/layouts/_navigation.erb:117`
- Confianza: alta

### Cambio 2 — Se elimina "Usar Recepcion al Recibir Automaticamente"
- Antes: sección que describía la variable `use_reception_when_receiving_automatically` y su efecto al desactivarla.
- Después: sección eliminada.
- Clasificación: OBSOLETO
- Evidencia: no existe el campo en el formulario (`app/views/purchases/purchases_settings/new.html.erb:14-44`), el controlador no la lee ni la guarda (`app/controllers/purchases/purchases_settings_controller.rb:17-45,49-345`) y `receive_automatically_when_no_items` ya no consulta la variable (`app/models/purchase_order.rb:2300-2319`); prueba explícita: `test/unit/purchase_order_test.rb:13-45` ("even if the old setting is off")
- Confianza: alta (modelo + prueba)

### Cambio 3 — Alcance real de "Ocultar Etiquetas"
- Antes: "…ordenes de compra, requisiciones y otros documentos de compras."
- Después: "…ordenes de compra y requisiciones."
- Clasificación: INCORRECTO
- Evidencia: solo se asigna en `app/controllers/purchases/purchase_orders_controller.rb:319,466,1425` y `app/controllers/purchases/purchase_requisitions_controller.rb:76,419`
- Confianza: alta

### Cambio 4 — Agencia por defecto en requisiciones tiene respaldo
- Antes: "Solo se muestra la agencia del empleado que esta creando la requisicion…"
- Después: se agrega "(o la primera agencia de bodega activa si el usuario no tiene agencia asignada)"
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/purchases/purchase_requisitions_controller.rb:440-452`
- Confianza: alta

### Cambio 5 — Solicitante por defecto tiene respaldo
- Antes: "Solo se muestra el empleado actual como solicitante."
- Después: se agrega "(o el primer empleado activo si el usuario no tiene empleado asociado)"
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/purchases/purchase_requisitions_controller.rb:424-431`
- Confianza: alta

### Cambio 6 — Al desactivar, se generan contra-partidas (no se dejan sin tocar)
- Antes: "Si esta desactivada, las partidas permanecen y deben ser eliminadas manualmente."
- Después: "Si esta desactivada, el sistema genera partidas de reversion (contra-partidas) en lugar de eliminarlas."
- Clasificación: INCORRECTO
- Evidencia: `app/models/reception.rb:962-973` ("create anti-entries"), `app/views/purchases/purchases_settings/new.html.erb:29` (ayuda `InsteadOfCreatingAntiEntries`)
- Confianza: alta (modelo + vista)

### Cambio 7 — El botón no dice "Guardar Configuracion"
- Antes: "presione «Guardar Configuracion»."
- Después: "presione «Actualizar» para guardar."
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/purchases_settings/new.html.erb:112` (`t('helpers.submit.update', model: t('Settings'))`), `config/locales/es-DO.yml:179` ("Actualizar %{model}")
- Confianza: alta en el verbo; el literal del modelo viene de Redis

### Pendiente
- Literal exacto del botón de guardado: la clave `Settings` se resuelve en Redis, no en `config/locales`.

## docs/compras/costo-real-de-la-orden-de-compra.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta del listado y "Verificar" (ojo) por fila — `app/views/purchases/purchase_orders/_purchase_orders.json.jbuilder:12`, `app/helpers/application_helper.rb:228-230`, `config/routes.rb:888`
- Bloque inferior con costo unitario y aumento por cargo — `app/views/purchases/shared/_purchase_order.html.erb:1263-1335` (`PreliminaryUnitCosts`, columnas Costo, Costo extra, cargo por cargo, Costo actual, Aumento de costo, Costo unitario)
- Reparto ponderado de cargos — `.../_purchase_order.html.erb:1288` (`preliminary_weighted_costs`)
- API `purchase_orders/1.json` con `purchase_order_details` — `app/views/purchases/purchase_orders/_show.json.jbuilder`
- API `charges/1.json` — `config/routes.rb:927`, `app/controllers/purchases/charges_controller.rb:119`
- Referencia a "costos totales consolidados" — `docs/compras/costos-totales-consolidados-costo-promedio-ponderado.md`

### Observación (sin cambio)
- El bloque se rotula "Costos unitarios" y no "preliminares" cuando la OC ya tiene recepciones, y solo aparece si hay líneas de detalle y ninguna recepción recibida (`.../_purchase_order.html.erb:1264`). El texto del doc es condicional pero no falso; se conserva.

## docs/compras/costos-totales-consolidados-costo-promedio-ponderado.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Costos Totales" y ruta `purchases/computed_costs` — `app/views/layouts/_navigation.erb:126`, `config/routes.rb:953`
- "Verificar" (ojo) por producto — `app/views/purchases/computed_costs/_show.json.jbuilder:8`
- Detalle con fecha, OC, cantidad, costo, costo por cantidad, promedio y FIFO — `app/views/purchases/computed_costs/show.html.erb:29-72`
- "Promedio" al pie con costo promedio ponderado — `app/views/purchases/computed_costs/show.html.erb:79-84`, cálculo en `app/controllers/purchases/computed_costs_controller.rb:96-108`
- API: listado, `average_calculation`, alta (201), actualización (204) y borrado (204) — `config/routes.rb:953-957`, `app/controllers/purchases/computed_costs_controller.rb:92-196`

### Pendiente
- "Esa es la cifra que Zauru utiliza para valorar su inventario…" — no se localizó en este lote el punto exacto donde el promedio ponderado alimenta la valoración del inventario (`item.average_cost`); se conserva por no poder refutarlo.

## docs/compras/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Requisiciones, órdenes de compra, consolidados, recepciones, cargos, aranceles, pagos y costos — `app/views/layouts/_navigation.erb:118-127`, `config/routes.rb:873-957`
- Importaciones — `app/views/purchases/shared/_purchase_order.html.erb:1280`
- Facturas especiales — `config/routes.rb:917-918`, `app/views/purchases/consolidates/index.html.erb:16`
- Reportes de inventario y cuentas por pagar — `config/routes.rb:958-993` (`inventory_cost*`, `vendors_unpaid_payments`)

### Pendiente
- "notas de crédito" dentro del módulo Compras: no se localizaron controladores, vistas ni rutas de notas de crédito en `purchases`; las únicas son de ventas (`config/routes.rb:747,763`). Se conserva y se registra para revisión humana.

## docs/compras/metodos-de-pago.md — CORREGIDO

### Verificado sin cambios
- "Métodos de pago" como pestaña de configuraciones de Compras — `app/views/purchases/charge_terms/index.html.erb:6`, `app/views/purchases/discharge_methods/index.html.erb:3-8`
- "Nuevo Método de Pago" — `app/views/purchases/discharge_methods/index.html.erb:13`, `app/helpers/application_helper.rb:248-250`
- Campos nombre y cuenta, más botón "Crear método de pago" — `app/views/purchases/discharge_methods/_form.html.erb:5-26,39`, `config/locales/es-DO.yml:178,316`
- Mensaje de éxito y cuenta usada al pagar — `app/controllers/purchases/discharge_methods_controller.rb:67`, `app/views/purchases/shared/_charge.html.erb:326`
- API listado/detalle/alta y borrado (204) — `app/controllers/purchases/discharge_methods_controller.rb:15-34,61-76,99-107`

### Cambio 1 — Faltaban las opciones del formulario
- Antes: solo se listaban nombre, cuenta y el botón de guardado.
- Después: se añade que el formulario ofrece "Activo?", "Generar impresión" y "No negociable".
- Clasificación: INCOMPLETO
- Evidencia: `app/views/purchases/discharge_methods/_form.html.erb:3,30,31`
- Confianza: alta

### Cambio 2 — La actualización por API no devuelve JSON
- Antes: "Esto devolverá un JSON similar a este: {…}" tras el `PUT`.
- Después: "En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/discharge_methods_controller.rb:87` (`head :no_content`)
- Confianza: alta (mismo patrón que el borrado, línea 105)
