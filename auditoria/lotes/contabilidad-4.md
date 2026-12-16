# Lote contabilidad-4 (importaciones, liquidaciones, IVA, reconciliar, verificar)

Código revisado (solo lectura): `app/views/accounting/{accounts,entries,entries_imports,account_imports,account_group_imports,reconciliations}`, `app/controllers/accounting/{entries,reconciliations,entries_imports,account_imports}`, `app/models/{entry,reconciliation,account,entries_import,account_import,account_group_import,purchase_order}`, `config/routes.rb`, `db/schema.rb`, `db/seeds.rb`, `config/locales/es-DO.yml`.

## docs/contabilidad/importaciones.md — CORREGIDO

### Verificado sin cambios
- Rutas de los formularios de importación — `config/routes.rb:368,382,494` (coinciden los tres `figcaption`).
- Grupos de cuentas: formatos CSV/Excel/ODS y columnas requeridas `name`, `account_type_id`, `currency_id`; primera fila = encabezado — `app/views/accounting/account_group_imports/new.html.erb:3-8,40-48`, `app/models/account_group_import.rb:47-70`.
- IDs de tipo de cuenta 1=Activo…5=Capital — `db/seeds.rb:686-690`.
- Transacciones: mensaje con las filas que no se pudieron importar — `app/controllers/accounting/entries_imports_controller.rb:28`, `app/models/entries_import.rb:47-57`.

### Cambio 1 — El botón del listado de cuentas dice "Importar", no "Importar Cuentas"
- Antes: `3. Hacer clic en "Importar Cuentas".`
- Después: `3. Hacer clic en "Importar".`
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/accounts/index.html.erb:9` (`t("Import")`); misma clave genérica en `app/views/accounting/entries/index.html.erb:19` y `app/views/accounting/account_groups/index.html.erb:12`
- Confianza: alta

### Cambio 2 — El botón del listado de transacciones dice "Importar", no "Importar Transacciones"
- Antes: `3. Hacer clic en "Importar Transacciones".`
- Después: `3. Hacer clic en "Importar".`
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/entries/index.html.erb:19`
- Confianza: alta

### Cambio 3 y 4 — Las importaciones aceptan CSV, Excel y ODS (no solo CSV)
- Antes: `Seleccionar el archivo CSV con el formato requerido.` (cuentas y transacciones)
- Después: `Seleccionar el archivo (CSV, Excel u ODS) con el formato requerido.`
- Clasificación: INCOMPLETO
- Evidencia: `app/views/accounting/account_imports/new.html.erb:3-8`, `app/views/accounting/entries_imports/new.html.erb:3-8`
- Confianza: alta

### Cambio 5 — La importación de cuentas no informa cantidad importada
- Antes: "Se mostrara un mensaje con la cantidad de cuentas importadas exitosamente."
- Después: "Se mostrara un mensaje confirmando que las cuentas se importaron exitosamente."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/account_imports_controller.rb:25-26` (`notice: t("SuccessfullyImported", model: Accounts)`, sin conteo)
- Confianza: alta

### Pendiente
- Ejemplos de respuesta de los `POST` de importación (cuentas, grupos y transacciones) muestran un objeto cuenta/transacción. El controlador renderiza el objeto de importación, que es `ActiveModel` (no un registro) — `app/controllers/accounting/account_imports_controller.rb:26`, `app/controllers/accounting/account_group_imports_controller.rb:25-26`, `app/models/account_import.rb:1-15`, `app/models/entries_import.rb:1-15`. No se reescribieron los ejemplos; requiere verificación humana de la salida real.
- `GET .../entries_import/new.json` renderiza `@daily_entries_import` (variable distinta de la del `new`) — `app/controllers/accounting/entries_imports_controller.rb:11-15`.
- La nota "solo CSV" del encabezado de cada sección ("Permite cargar masivamente ... desde un archivo CSV") se dejó por ser descriptiva.

## docs/contabilidad/liquidaciones.md — CORREGIDO

### Verificado sin cambios
- "Liquidar" en el detalle de la cuenta reconciliable — `app/views/accounting/accounts/_account.html.erb:125`.
- Monto calculado como suma de las partidas marcadas — `app/controllers/accounting/entries_controller.rb:769`.
- Se crea transacción + reconciliación con las partidas seleccionadas — `app/controllers/accounting/entries_controller.rb:793-806`.
- Botones "Previsualizar" y "Crear transacción" — `app/views/accounting/entries/settlement_form.html.erb:168-169`, `config/locales/es-DO.yml:178,287` (`helpers.submit.create` + `activerecord.models.entry`).
- Ruta de API `settlement_action` y payload `entries_ids` — `config/routes.rb:393`, `app/controllers/accounting/entries_controller.rb:769`.

### Cambio 1 — La liquidación también exige tipo de cuenta Activo o Pasivo
- Antes: "Solo las cuentas marcadas como 'Reconciliable' en su configuracion mostraran la opcion de liquidar."
- Después: "La opción de liquidar solo aparece en las cuentas marcadas como 'Reconciliable' en su configuración y cuyo tipo sea Activo o Pasivo."
- Clasificación: CONDICIONAL
- Evidencia: `app/views/accounting/accounts/_account.html.erb:125` (`@account.reconciliable && (@account.account_type_id == 1 || @account.account_type_id == 2)`); mismo filtro en `app/views/accounting/accounts/index.html.erb:76`
- Confianza: alta

### Pendiente
- "Un listado de todas las partidas abiertas (no reconciliadas) en esa cuenta": el formulario solo lista partidas cuya **cuenta principal** es la reconciliable (`account_id: @reconciliable_account.id`), no las que llegan por split — `app/controllers/accounting/entries_controller.rb:751,784`. No se editó por ser afirmación descriptiva de bajo impacto.

## docs/contabilidad/manejo-de-iva.md — CORREGIDO

### Verificado sin cambios
- La factura de venta genera la transacción de IVA por pagar solo si es gravable, no exenta y no exportación — `app/models/invoice.rb:3044,3122`.
- IVA de compras usa la cuenta `vat_to_charge` (activo) y el de ventas `vat_to_pay` (pasivo) — `app/views/accounting/accounting_settings/new.html.erb:6-19`, `app/controllers/accounting/entries_controller.rb:566`.
- "+IVA": con `vat_included` reduce los splits y agrega el split de IVA; sin él incrementa el monto — `app/controllers/accounting/entries_controller.rb:571-587`; botón renderizado solo si hay cuenta de IVA — `app/assets/javascripts/accounting/entry_splits.js:1469`.
- "Transacciones Asociadas" en factura y orden de compra — `app/views/sales/invoices/_show.html.erb:447`, `app/views/purchases/shared/_purchase_order.html.erb:421`.
- Reporte `monthly_account_balance` — `config/routes.rb:448`.

### Cambio 1 — El IVA de la compra se genera al recibir la orden, no al crearla
- Antes: "…cuando se hace una orden de compra local sujeta a impuestos (no importacion)…"
- Después: "…cuando se recibe una orden de compra local sujeta a impuestos (no importacion)…"
- Clasificación: INCORRECTO
- Evidencia: `app/models/purchase_order.rb:144` (el asiento se construye solo si `received_at` existe y `intent == 'receive'`), `app/models/purchase_order.rb:2049`; las órdenes sin ítems se reciben solas — `app/models/purchase_order.rb:154`
- Confianza: media-alta

### Pendiente
- Nada más detectado.

## docs/contabilidad/reconciliar-partidas.md — CORREGIDO

### Verificado sin cambios
- Enlace "Reconciliar" en la fila de la cuenta y solo si es reconciliable — `app/views/accounting/accounts/_entry.json.jbuilder:7`.
- La transacción de origen viene preseleccionada y el resto en orden cronológico inverso — `app/controllers/accounting/reconciliations_controller.rb:22-27`.
- Validación de que los totales cuadren — `app/models/reconciliation.rb:31-46`; totales en el pie — `app/views/accounting/reconciliations/new.html.erb:52-59`.
- Eliminar la reconciliación desvincula sin borrar transacciones — `app/models/reconciliation.rb:9` (`dependent: :nullify`), `app/controllers/accounting/reconciliations_controller.rb:110-119`.
- API: `new?a=&e=`, `create` con `entries_attributes`, `destroy` → `204` — `config/routes.rb:395`, `app/controllers/accounting/reconciliations_controller.rb:110-119,126-131`.

### Cambio 1 — Las cuentas por pagar/cobrar no son reconciliables por defecto
- Antes: "Por default, todas las cuentas por pagar y por cobrar son reconciliables (atributo `reconciliable`)."
- Después: "Verifique que la cuenta sea Reconciliable: es una opción de la configuración de la cuenta (Reconciliable: Sí). Si no está activa, la lista de transacciones no mostrará el enlace para reconciliar."
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:92` (`default: false`), `db/migrate/20120926150110_create_accounts.rb:12`, `app/views/accounting/accounts/_form.html.erb:64-65`, `app/helpers/application_helper.rb:398-400` (radio "Sí" solo marcado si el valor ya es verdadero). Las cuentas de `db/seeds.rb:733-740` se crean con `reconciliable => true`, pero es data de ejemplo, no un valor por defecto.
- Confianza: alta

### Pendiente
- "Verifique los totales de Debito y Credito": el pie de la tabla rotula las columnas como Payment/Deposit (`app/views/accounting/reconciliations/new.html.erb:57`), no Débito/Crédito. No se editó: los montos y la condición de cuadre son correctos.

## docs/contabilidad/verificar-partidas-contables.md — CORREGIDO

### Verificado sin cambios
- Enlaces "Verificar"/"Auditar" en las columnas V?/A? del listado de la cuenta y del balance — `app/views/accounting/accounts/_entry.json.jbuilder:5-6`, `app/views/accounting/accounts/_balance.json.jbuilder:4-5`.
- Mensaje de éxito y check verde al verificar — `app/controllers/accounting/entries_controller.rb:633-646`, `app/helpers/application_helper.rb:566-572`.
- La auditoría bloquea edición y borrado — `app/models/entry.rb:157-164,640-650`.
- `verify`/`audit` solo responden HTML/XML — `app/controllers/accounting/entries_controller.rb:633-645,649-669`.
- Fecha de cierre: bloquea guardar y borrar partidas anteriores a la fecha — `app/models/entry.rb:88-89,158,650-664`, `app/views/accounting/accounting_settings/new.html.erb:41-46`.

### Cambio 1 — Una partida verificada sí puede editarse
- Antes: "Una vez verificada, una transaccion no puede ser editada ni borrada."
- Después: "Una vez verificada, una transaccion ya no puede ser borrada." (+ "primer nivel de control" en lugar de "de bloqueo")
- Clasificación: INCORRECTO
- Evidencia: `app/models/entry.rb:162-164` (`editable?` no evalúa `verified`), `app/models/entry.rb:157-159` (`destroyable?` sí lo hace), `app/views/accounting/entries/show.html.erb:526` (el enlace Editar aparece en partidas verificadas)
- Confianza: alta

### Cambio 2 — El botón "Auditar" no está en el detalle de la transacción
- Antes: "1. Abra el detalle de la transaccion… 2. Haga clic en el boton 'Auditar'."
- Después: "1. Ir a 'Contabilidad' y abrir la cuenta contable… 2. …hacer clic en 'Auditar' en la columna 'A?'."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/entries/show.html.erb:524-527` (el detalle solo ofrece volver/editar/borrar/imprimir); el enlace "Auditar" está en `app/views/accounting/accounts/_entry.json.jbuilder:5`
- Confianza: alta

### Cambio 3 — La verificación no bloquea la edición (tabla comparativa)
- Antes: `| Bloquea edicion | Si | Si |`
- Después: `| Bloquea edicion | No | Si |`
- Clasificación: INCORRECTO
- Evidencia: `app/models/entry.rb:162-164`, `app/models/entry.rb:89` (`validate :validate_update` usa `editable?`)
- Confianza: alta

### Cambio 4 — No existe icono de candado para partidas auditadas
- Antes: fila `| Icono | Check verde | Candado / check azul |`
- Después: fila eliminada
- Clasificación: OBSOLETO
- Evidencia: `app/views/accounting/accounts/_entry.json.jbuilder:5-6` y `app/views/accounting/entries/show.html.erb:285,289` usan el mismo `true_false_image` (check verde) para `audited` y `verified`; `app/helpers/application_helper.rb:566-572` solo produce check verde o X roja
- Confianza: media-alta

### Pendiente
- "Si intenta auditarla de nuevo, el sistema indicara que ya esta auditada": al auditar, el enlace se sustituye por el icono, así que no hay forma de reintentar desde la lista; el aviso existe en el controlador (`entries_controller.rb:663-668`). Sin cambio.

## Notas del lote
- `git diff --check` sin errores en los 5 archivos.
- `../baculo` no fue modificado por este lote; `git -C ../baculo status --short` reporta `M db/structure.sql` con fecha del 11-dic, previo a esta sesión (no atribuible a la auditoría).
- `docs/contabilidad/index.md` (otro lote) ya ajustó la descripción de "verificar partidas" al mismo hallazgo del Cambio 1; queda consistente.
