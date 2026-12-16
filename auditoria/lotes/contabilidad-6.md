# Lote contabilidad-6 (5 documentos de transacciones contables)

## docs/contabilidad/transacciones/gastos-de-insumos.md — CORREGIDO

### Verificado sin cambios
- Navegación Contabilidad > Transacciones > Nueva Transacción — `app/views/layouts/_navigation.erb:56,65` (`t("Accounting")`, `t("Entries")`), `app/views/accounting/entries/index.html.erb:18` (`t("NewEntry")`), `config/routes.rb:384`
- Campos a-h (Beneficiario, Referencia, N.º factura, Fecha de factura, Fecha, cuenta DESDE, Monto, cuenta HACIA) — `app/views/accounting/entries/_form.html.erb:27-61,63,129-220`
- "Agregar Nuevo Beneficiario" — `_form.html.erb:30` (`t("AddNewPayee")`)
- Factura y fecha de factura opcionales — `_form.html.erb:50-61`; sin validación de presencia (solo `validates_presence_of :date, :account_id, :amount` en `app/models/entry.rb:79`)
- Con un solo split, el monto del split se copia del total — `app/models/entry.rb:673-684`
- El gasto no toca inventario: el formulario no tiene campos de ítems/existencias — `_form.html.erb:1-323`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes: "Para crear el gasto seleccione “Crear Transacción”…"
- Después: "…“Crear transacción”…"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319` (`t('helpers.submit.create', model: t('activerecord.models.entry'))`), `config/locales/es-DO.yml:178` ("Crear %{model}"), `config/locales/es-DO.yml:287` (`entry: "transacción"`)
- Confianza: alta

### Pendiente
- Los ejemplos `curl` envían `payee_id`, que `entry_params` no permite (`app/controllers/accounting/entries_controller.rb:854-880`; el beneficiario solo se asigna por `payee_info`, `app/models/entry.rb:118-128`): el beneficiario del ejemplo se ignora. Misma decisión humana que en `contabilidad-5`.
- El JSON de respuesta muestra `"source_doc_type_id": 3` y `"income": false`; el valor por defecto de la columna es 0 y no se envía el campo (`db/schema.rb:1601`, `app/models/monthly_entry_source_doc_type.rb:4-5`). Se conserva por ser ejemplo ilustrativo.

## docs/contabilidad/transacciones/manejo-de-cajas-chicas.md — CORREGIDO

### Verificado sin cambios
- Traslado a caja chica a-g (empleado, Generar Impresión, referencia, fecha, cuenta banco DESDE, monto, caja chica HACIA) — `_form.html.erb:27-45,63,129-220`
- Gasto desde caja chica y pago al empleado (cuentas DESDE/HACIA y montos por split) — `_form.html.erb:129-220`, `app/models/entry.rb:634-638` (la suma de splits debe igualar el monto)
- "Agregar Nuevo Beneficiario" y "Generar Impresión" — `_form.html.erb:30,63`
- Liquidaciones: botón en el detalle de cuenta reconciliable, suma de partidas seleccionadas, transacción única y reconciliación — `app/views/accounting/accounts/_account.html.erb:125`, `app/views/accounting/accounts/index.html.erb:76-78`, `app/controllers/accounting/entries_controller.rb:729-760,763-810`
- Enlace `/contabilidad/liquidaciones` — existe `docs/contabilidad/liquidaciones.md`
- Saldo negativo (descuentos) admitido en splits — `app/models/split.rb:12-13`

### Cambio 1 — El botón se llama "Crear transacción" (4 lugares)
- Antes: "Crear Transaccion", "Crear transaccion", "Crear nueva transaccion" (x2)
- Después: "Crear transacción" en los cuatro
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-880`).
- El JSON del traslado de fondos muestra `"income": false`, pero banco → caja chica (dos cuentas de balance) se clasifica como transferencia (`income = nil`): `app/models/entry.rb:719-727`. Depende de los tipos de cuenta de cada empresa; se conserva.
- El literal "Liquidar" (`t("Settlement")`) no se puede confirmar (traducciones en Redis: `config/initializers/i18n_backend.rb`), coherente con `docs/contabilidad/liquidaciones.md`; se conserva.

## docs/contabilidad/transacciones/pagar-salarios.md — CORREGIDO

### Verificado sin cambios
- Salarios a-g (empleado, Generar Impresión, referencia, fecha, cuenta origen DESDE, monto, cuenta de gasto HACIA) — `_form.html.erb:27-45,63,129-220`
- Varias cuentas de gasto en un mismo pago (comisiones, gasolina) — `_form.html.erb:192-220`
- Prestaciones a-g (misma mecánica: cuenta origen + cuenta de gasto) — `_form.html.erb:129-220`
- Navegación y creación de la transacción — `_navigation.erb:56,65`, `index.html.erb:18`, `config/routes.rb:384`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes: "Para crear el cheque presione “Crear nueva transacción”…"
- Después: "…“Crear transacción”…"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-880`).
- La lista a-g de "Pagar prestaciones" no indica el botón de guardado (la sección de salarios sí); se conserva porque la captura cierra el paso.

## docs/contabilidad/transacciones/pagar-servicios-basicos.md — SIN_CAMBIOS

### Verificado sin cambios
- Pasos al contado 1-11 (proveedor, Agregar Nuevo Beneficiario, Generar Impresión, referencia, factura, fecha de factura, fecha de pago, cuenta monetaria DESDE, monto, cuenta de gasto HACIA, "Crear transacción") — `_form.html.erb:27-61,63,129-220,319`
- Pasos de factura al crédito 1-10 (cuenta "Cuentas por pagar" DESDE y gasto HACIA) — `_form.html.erb:129-220`
- Pasos del cheque posterior 1-10 (cuenta monetaria DESDE y cuentas por pagar HACIA) — `_form.html.erb:129-220`
- Mensaje de éxito al crear — `entries_controller.rb:509` (`t("SuccessfullyCreated", model: t('Entry'))`)
- Impresión: botón por plantilla en el detalle, y ruta `/accounting/entries/:id/print` — `app/views/accounting/entries/show.html.erb:528-530`, `app/helpers/application_helper.rb:520-522`, `config/routes.rb:389`
- Enlace a órdenes de compra — existe `docs/compras/ordenes-de-compra/crear-ordenes-de-compra.md`

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-880`).
- "Imprimir como Cheque" depende del nombre de la plantilla de impresión configurada en la empresa (`app/helpers/application_helper.rb:520-522`); no verificable en el repositorio.
- "Le aparecerá una nueva ventana": el enlace de impresión no define `target` (`application_helper.rb:520-522`) y la plantilla se renderiza en el mismo flujo (`entries_controller.rb:684-687`); el comportamiento depende del navegador. Se conserva.

## docs/contabilidad/transacciones/pagar-y-cobrar-a-un-beneficiario.md — CORREGIDO

### Verificado sin cambios
- Ejemplo numérico (4,500 = 3,000 salario + 1,500 comisiones; cheque 4,000 con -500 al préstamo) y regla de suma de splits = monto — `app/models/entry.rb:634-638`, `_form.html.erb:192-220`
- Descuento en negativo sobre la cuenta por cobrar: split negativo admitido y resta del saldo del activo — `app/models/split.rb:12-13`, `app/models/split.rb:59-67`
- Campos a-h (empleado, Generar Impresión, referencia, fecha, cuenta monetaria DESDE, monto, salario, comisiones y descuento) — `_form.html.erb:27-45,63,129-220`
- Múltiples splits no se sobreescriben con el total — `app/models/entry.rb:673-684`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes: "Por ultimo haga click sobre “Crear nueva transacción”…"
- Después: "…“Crear transacción”…"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-880`).
- El ejemplo usa una cuenta de activo (por cobrar) con split negativo; la clasificación `income` resultante es `false` por el split de gasto (`app/models/entry.rb:719-727`), coherente con el JSON mostrado.
