# Lote contabilidad-5 (5 documentos de transacciones)

## docs/contabilidad/transacciones/index.md — CORREGIDO

### Verificado sin cambios
- Menú/acciones del listado: "Nueva Transacción" (`app/views/accounting/entries/index.html.erb:18`), scopes y filtros de fecha (`:24-27`, `app/controllers/accounting/entries_controller.rb:22,30`), nube de etiquetas (`:31`)
- Búsqueda por referencia, número, factura, memo, zid, monto y beneficiario — `app/models/entry.rb:238-265`
- Crear desde "Cuentas": botones Acreditar/Debitar — `app/views/accounting/accounts/index.html.erb:74-75`
- Campos Beneficiario/Referencia/Fecha/Factura/Monto/Etiquetas/Delegados/Memo/Imagen/PDF — `app/views/accounting/entries/_form.html.erb:26-61,270-305`, `app/views/accounting/entries/show.html.erb:503-521`
- Previsualizar — `_form.html.erb:315` (`t("Preview")`), `entries_controller.rb:463-470`
- Borrado reversible de saldos y edición de la bitácora — `app/models/entry.rb:774-784,100`, `entries_controller.rb:618-629`

### Cambio 1 — La transacción no es el único documento que mueve saldos
- Antes: "La transacción es el único documento que mueve los saldos entre cuentas"
- Después: "La transacción es el documento con el que se mueven los saldos entre cuentas"
- Clasificación: INCORRECTO
- Evidencia: `app/models/invoice.rb:2930`, `app/models/purchase_order.rb:790`, `app/models/payroll_run.rb:151` (crean `Entry` automáticamente)
- Confianza: alta

### Cambio 2 — El filtro se llama "Salidas", no "Egresos"
- Antes: "Filtrar por tipo: **Ingresos**, **Egresos**, **Transferencias** o **Todos**."
- Después: "Filtrar por tipo: **Todos**, **Ingresos**, **Salidas** o **Transferencias**."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/entries/index.html.erb:24-27` (`t("Outcomes")`), `app/views/accounting/entries/show.html.erb:263` (`t("Outcome")`); captura `transacciones-partidas-contables-1.png`
- Confianza: alta

### Cambio 3 — La búsqueda se lanza con Enter y tiene límite de 20 s
- Antes: "Al escribir… bloquea el campo… evita búsquedas fragmentadas cuando se escribe rápido"
- Después: "Al presionar Enter… el sistema bloquea el campo… Si repite la misma búsqueda en menos de 20 segundos, el sistema la omite"
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/assets/javascripts/accounting/entries.js:337-374` (throttle 20000, `keypress` Enter, `prop("disabled", true)`, desbloqueo en `xhr.dt`/`error.dt`)
- Confianza: alta

### Cambio 4 — Contrato no es un campo del formulario
- Antes: "**Contrato**: opcional, asociar la transacción a un contrato existente."
- Después: "**Contrato**: se asigna automáticamente cuando la transacción se crea desde un contrato; no es un campo del formulario."
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:12` (solo `hidden_field :contract_id`), `entries_controller.rb:284,316`, `app/views/contracts/shared/_show.html.erb:866`
- Confianza: alta

### Cambio 5 — El campo se llama "Generar Impresión"
- Antes: "**Imprimible**: marcar si desea poder imprimir la transacción…"
- Después: "**Generar Impresión**: …"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:63` (`t("GeneratePrint")`), `show.html.erb:272`, capturas `transacciones-partidas-contables-2.png`/`-3.png`
- Confianza: alta

### Cambio 6 — "No Negociable" solo aparece al marcar Generar Impresión
- Antes: "**Restriccion de endoso**: para cheques que requieren endoso restringido."
- Después: "**No Negociable**: … Solo aparece cuando marca \"Generar Impresión\"."
- Clasificación: INCORRECTO / CONDICIONAL
- Evidencia: `_form.html.erb:65-67` (`t("NotNegotiable")`), `show.html.erb:276`, `entries.js:86-92`
- Confianza: alta

### Cambio 7 — El centro de costo es condicional
- Antes: "**Centro de costo**: proyecto o departamento al que se asigna la transacción."
- Después: "… Solo aparece si la empresa tiene centros de costo activos."
- Clasificación: CONDICIONAL
- Evidencia: `_form.html.erb:168-178`, `show.html.erb:56-60`
- Confianza: alta

### Cambio 8 — "Tipo de documento fuente mensual" es "Tipo de Documento Origen" + "Póliza"
- Antes: "**Tipo de documento fuente mensual**: numeración secuencial del mes."
- Después: dos viñetas: "**Tipo de Documento Origen**…" y "**Póliza**: numeración secuencial del mes; solo aparece… 'Otros (Manual)'."
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `_form.html.erb:69-87` (dos selects), `entries.js:94-100` (condición `value === "0"`), `app/models/monthly_entry_source_doc_type.rb:4-17` (0 = ManualOther); captura `-2.png`
- Confianza: alta

### Cambio 9 — Solo existe el botón "+" para agregar splits
- Antes: "…con los botones \"+\", \"+2\" o \"+5\"."
- Después: "…con el botón \"+\"."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/assets/javascripts/accounting/entry_splits.js:1460-1478` (único botón `data-add-splits="1"`), sin markup `+2`/`+5` en vistas
- Confianza: alta (el controlador aún acepta `commit` "+2"/"+5": `entries_controller.rb:410,541`; ver pendiente)

### Cambio 10 — "+IVA" depende de la configuración de IVA de la entidad
- Antes: "…basado en la configuración de la entidad."
- Después: "…; solo aparece si la entidad tiene configurada su cuenta de IVA."
- Clasificación: CONDICIONAL
- Evidencia: `entry_splits.js:1469-1477`, `entries_controller.rb:339`
- Confianza: alta

### Cambio 11 — Las asociaciones se crean desde el documento de origen
- Antes: "Al crear una transacción, puede asociarla a una orden de compra…" (igual en notas de crédito y planillas)
- Después: "…desde una orden de compra con el botón \"Asociar nueva transacción\"…" (y equivalentes en notas de crédito y planillas)
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/shared/_purchase_order.html.erb:1605`, `app/views/sales/credit_notes/show.html.erb:531`, `app/views/payroll/payrolls/show.html.erb:538`, `app/views/sales/invoices/_show.html.erb:1129`; `entries_controller.rb:377-394,481-507`
- Confianza: alta

### Cambio 12 — El historial solo registra creación, edición y borrado
- Antes: "(creacion, edicion, verificacion, auditoria)"
- Después: "(creacion, edicion o borrado)"
- Clasificación: INCORRECTO
- Evidencia: `app/models/entry_log.rb:13-31` (CREATE/UPDATE/DESTROY), `entry.rb:774-784`; verificar/auditar usan `update_column`/`toggle!` sin callbacks (`entry.rb:525-545`, `entries_controller.rb:649-653`)
- Confianza: alta

### Cambio 13 — Condiciones para borrar
- Antes: solo describía el efecto del borrado
- Después: se añade "Solo se puede borrar si no está verificada, auditada ni conciliada, y si la fecha no cae en un periodo cerrado."
- Clasificación: INCOMPLETO
- Evidencia: `entry.rb:157-159`, `show.html.erb:527`
- Confianza: alta

### Cambio 14 — Verificar se hace desde la cuenta y no bloquea la edición
- Antes: "La verificación bloquea… para que no pueda ser editada ni borrada" + pasos desde el detalle con botón "Verificar"
- Después: "…no se puede borrar, pero sí editar…" + pasos desde el listado de movimientos de la cuenta, columna "V?"
- Clasificación: INCORRECTO
- Evidencia: `entry.rb:157-164` (`destroyable?` exige `!verified`; `editable?` solo exige `!audited`), `entry.rb:640-642`; `app/views/accounting/accounts/_balance.json.jbuilder:5-6`, `app/views/accounting/accounts/show.html.erb:54-55`; el detalle no tiene botones de verificar/auditar (`show.html.erb:524-531`) y su captura solo muestra "¿Verificado?"
- Confianza: alta

### Cambio 15 — Auditar también se hace desde la cuenta; no existe des-verificar
- Antes: pasos desde el detalle con botón "Auditar" + viñeta "Des-verificada"
- Después: pasos desde el listado de movimientos, columna "A?"; se elimina "Des-verificada"
- Clasificación: INCORRECTO / OBSOLETO
- Evidencia: `app/views/accounting/accounts/_balance.json.jbuilder:5`, `accounts/show.html.erb:54`; rutas sin acción de des-verificar (`config/routes.rb:384-394`) y `verify_entry_or_split` solo pone `true` (`entry.rb:525-546`)
- Confianza: alta

### Cambio 16 — Los botones de impresión son "Imprimir como <plantilla>"
- Antes: "haga clic en \"Imprimir\"…"
- Después: "haga clic en el botón de impresión de la plantilla… (por ejemplo, \"Imprimir como Cheque\")"
- Clasificación: INCORRECTO
- Evidencia: `show.html.erb:528-530`, `app/helpers/application_helper.rb:520-521`
- Confianza: alta

### Cambio 17 — La impresión múltiple está en el reporte de correlativos
- Antes: marcar transacciones en el listado y "Imprimir seleccionados"
- Después: se hace desde el reporte de activos imprimibles por correlativo (activo + prefijo + rango; botón por plantilla); el PDF se descarga junto a cada botón
- Clasificación: INCORRECTO
- Evidencia: el listado no tiene columna de selección (`entries.js:312-327`); `app/views/accounting/reports/correlative_printable_assets.html.erb:105-110`, `entries_controller.rb:689-725`
- Confianza: alta (ubicación del reporte en el menú no verificable: ver pendiente)

### Cambio 18 — El ejemplo de actualización es una respuesta de error
- Antes: "Esto devolverá un JSON similar a este:" (con errores)
- Después: "Si la validación falla, devolverá un JSON con los errores:"
- Clasificación: CONDICIONAL
- Evidencia: `entries_controller.rb:601-611` (`head :no_content` al guardar; errores en 422)
- Confianza: alta

### Cambio 19 — `show.json` de tipo de documento devuelve cuentas, no el tipo
- Antes: ejemplo JSON con atributos del tipo de documento
- Después: "La respuesta es un arreglo con las cuentas afectadas por las transacciones de ese tipo de documento."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/monthly_entry_source_doc_types_controller.rb:76-79` (`render json: @accounts`)
- Confianza: media-alta (posible bug de la app; ver pendiente)

### Cambio 20 — `show_entries.json` devuelve transacciones
- Antes: ejemplo JSON con atributos del tipo de documento
- Después: "La respuesta es un arreglo con las transacciones del tipo de documento fuente mensual."
- Clasificación: INCORRECTO
- Evidencia: `monthly_entry_source_doc_types_controller.rb:28-35` (`render json: @entries`)
- Confianza: alta

### Pendiente
- Todos los ejemplos `curl` envían `entry[payee_id]`, pero `entry_params` no lo permite (solo `payee_info`): `entries_controller.rb:854-879,396`. El beneficiario se ignoraría. Requiere decisión humana: cambiar los ejemplos a `payee_info` o habilitar `payee_id` en la API.
- `+2`/`+5`: la interfaz ya no los dibuja pero el controlador sigue aceptándolos (`entries_controller.rb:410,541`). Confirmar si se deben eliminar del servidor o reponer en la vista.
- El literal "Historial" (sección del detalle) y "Cuenta principal" no se pudieron verificar: las claves están en Redis (`config/initializers/i18n_backend.rb:71`); encabezado real `t("TransactionHistory")` (`show.html.erb:533`).
- `show.json` del tipo de documento devolviendo cuentas parece un bug de la app (calcula totales por cuenta en `:43-73` y renderiza `@accounts`); se documentó el comportamiento actual y se deja para revisión humana.

## docs/contabilidad/transacciones/cheques-emitidos.md — CORREGIDO

### Verificado sin cambios
- Pasos y campos (beneficiario, Generar Impresión, referencia, fecha, cuenta, monto, cuenta de gasto) — `app/views/accounting/entries/_form.html.erb:27-45,63,129-190`; capturas `transacciones-cheques-1..4`
- "Agregar Nuevo Beneficiario" — `_form.html.erb:30` (`t("AddNewPayee")`)
- Cheque post-fechado = usar en Fecha la fecha de cobro — `_form.html.erb:43-46`
- API de creación con `printable` y `endorsement_restriction` — `entries_controller.rb:854-879`, `config/routes.rb:384`
- Enlace a pago de orden de compra — `docs/compras/ordenes-de-compra/pagar-ordenes-de-compra-y-cargos-adicionales.md` (existe)

### Cambio 1 — El botón se llama "Crear transacción"
- Antes (2 veces): "Crear nueva transacción"
- Después: "Crear transacción"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319` (`helpers.submit.create` + `activerecord.models.entry`), `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Los ejemplos API usan `payee_id`, que no está permitido en `entry_params` (`entries_controller.rb:854-879`): el beneficiario se ignora. Misma decisión humana que en `index.md`.

## docs/contabilidad/transacciones/contrasenas-de-pago.md — CORREGIDO

### Verificado sin cambios
- Pasos y campos a-i (proveedor, Generar Impresión, referencia, factura, fecha de factura, fecha de pago, cuenta por pagar, monto, cuenta de gasto) — `_form.html.erb:27-45,50-61,63,129-190`; capturas `transacciones-contrasenas-de-pago-1..3`
- Mensaje de creación exitosa — `entries_controller.rb:509`
- "Imprimir como Contraseña de Pago" — `show.html.erb:528-530`, `application_helper.rb:520-521` (nombre de plantilla configurable)
- API de creación con `invoice`, `invoice_date`, `printable` — `entries_controller.rb:854-879`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes: "Crear nueva transacción"
- Después: "Crear transacción"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-879`).
- Que exista la plantilla "Contraseña de Pago" depende de la configuración de impresión de cada empresa; no verificable en el repositorio.

## docs/contabilidad/transacciones/control-de-viaticos.md — CORREGIDO

### Verificado sin cambios
- Flujo anticipado (transferencia a caja chica y luego gasto desde caja chica) — `_form.html.erb:129-190`; capturas `transacciones-control-de-viaticos-2.png,4.jpg`
- Flujo vencido (gasto contra cuentas por pagar a empleados y luego pago) — capturas `-6.jpg,8.jpg`, `_form.html.erb:129-190`
- "Generar Impresión" y "Agregar Nuevo Beneficiario" — `_form.html.erb:63,30`
- Liquidaciones (selección de partidas, suma, pago único y reconciliación) — `entries_controller.rb:727-760,763-810`, `app/views/accounting/accounts/_account.html.erb:125`
- Enlace a `/contabilidad/liquidaciones` — existe `docs/contabilidad/liquidaciones.md`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes (4 veces): "Crear nueva transaccion"
- Después: "Crear transaccion"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Cambio 2 — Las cuentas de los ejemplos f/g estaban intercambiadas entre anticipados y vencidos
- Antes: anticipados indicaba "cuentas por pagar a empleados" y vencidos "caja chica empleados"
- Después: anticipados indica "caja chica empleados" y vencidos "cuentas por pagar a empleados"
- Clasificación: INCORRECTO
- Evidencia: introducción del propio doc (líneas 17 y 104-105) y capturas `transacciones-control-de-viaticos-4.jpg` (flecha f = caja chica) y `-6.jpg` (flecha f = cuentas por pagar a empleados). Sin evidencia de código: el efecto contable depende de las cuentas que el usuario elija.
- Confianza: alta (revisar, por tratarse de una lista a-h de captura)

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-879`).
- El literal "Liquidar" (`t("Settlement")`) no se pudo confirmar: clave traducida en Redis (`config/initializers/i18n_backend.rb:71`); se conserva.

## docs/contabilidad/transacciones/depositos-en-banco.md — CORREGIDO

### Verificado sin cambios
- Pasos y campos a-f (persona, número de depósito en Referencia, fecha, cuenta de origen, monto, cuenta destino) — `_form.html.erb:27-45,129-190`; captura `transacciones-depositos-en-banco-2.jpg` (DESDE/HACIA)
- API de creación con `reference` para el número de depósito — `entries_controller.rb:854-879`
- Enlace y título del tutorial — `docs/contabilidad/transacciones/index.md:14`

### Cambio 1 — El botón se llama "Crear transacción"
- Antes: "Crear nueva transacción"
- Después: "Crear transacción"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:319`, `config/locales/es-DO.yml:178,287`
- Confianza: alta

### Pendiente
- Ejemplos API con `payee_id` ignorado (`entries_controller.rb:854-879`).
- El ejemplo de respuesta muestra `"income": true`; con dos cuentas de balance el sistema lo clasificaría como transferencia (`entry.rb:719-727`). El valor depende de los tipos de cuenta del ejemplo; se conserva y se registra.
- La captura `static/img/contabilidad/transacciones-partidas-contables-3.png` (usada en `index.md`) muestra "Tipo de Transacción: Transferencia" para un movimiento desde cuentas por cobrar hacia el banco, coherente con lo anterior; revisar si el ejemplo API de este doc debe decir `"income": null`.
