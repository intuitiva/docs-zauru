# Lote contabilidad-3 (5 documentos)

## docs/contabilidad/cuentas-contables/grupos-de-cuentas.md — CORREGIDO

### Verificado sin cambios
- Pasos Contabilidad > Cuentas > pestaña Grupo de Cuentas > "Nuevo Grupo de Cuentas" — `app/views/accounting/accounts/index.html.erb:3-6`, `app/views/accounting/account_groups/index.html.erb:3-12`, `app/helpers/application_helper.rb:248-250`
- Campos Nombre/Código/Color/Tipo de cuenta/Moneda/Descripción — `app/views/accounting/account_groups/_form.html.erb:3-67`; color existe vía `db/migrate/20260325192437_add_color_to_account_groups_and_accounts.rb:3-4`
- Botón "Crear grupo de cuenta" — `_form.html.erb:75` (`helpers.submit.create` + `activerecord.models.account_group`), `config/locales/es-DO.yml:178,284`
- Herencia tipo/moneda del grupo y bloqueo con movimientos — `app/models/account.rb:66-93,158-163`, `app/controllers/accounting/accounts_controller.rb:458-483`
- Nombre único en el grupo — `app/models/account.rb:34`
- Orden de reportes (grupo código, grupo nombre, cuenta código; sin grupo primero) — `app/controllers/accounting/accounts_controller.rb:60`, `:92,104,114`
- Eliminar solo sin cuentas / editar siempre — `app/models/account_group.rb:31-39`, `app/views/accounting/account_groups/index.html.erb:41-42`
- API grupos (index/show/create/update/delete, 204 en PUT y DELETE) — `config/routes.rb:367`, `app/controllers/accounting/account_groups_controller.rb:10-104`
- Campos del JSON de grupo (incluye `accounts_count` y `color`) — `app/models/account_group.rb:1-51`, migración de color citada arriba

### Cambio 1 — Una cuenta puede existir sin grupo
- Antes: "Cada cuenta pertenece a un grupo y hereda de él su tipo de cuenta y su moneda"
- Después: "Una cuenta puede pertenecer a un grupo y, cuando lo hace, hereda de él su tipo de cuenta y su moneda"
- Clasificación: CONDICIONAL
- Evidencia: `db/schema.rb:93` (`account_group_id` nullable), `app/controllers/accounting/accounts_controller.rb:60` (`account_groups.code NULLS FIRST`), `app/views/accounting/accounts/_form.html.erb:76` (grupo en blanco permitido); el propio doc (línea 71) menciona cuentas sin grupo
- Confianza: alta

### Pendiente
- "Código: identificador del grupo" sin decir que es opcional mientras Descripción y Color sí se marcan como opcionales — `app/models/account_group.rb:9` no valida `code` y `index.html.erb:33` lo muestra condicional; se conserva por ser una omisión, no una afirmación falsa.

## docs/contabilidad/cuentas-contables/index.md — CORREGIDO

### Verificado sin cambios
- Tabla de tipos de cuenta (1-5, categoría/débito) — `test/fixtures/account_types.yml:1-30`, `app/models/budget.rb:191,210`, `app/controllers/accounting/reports_controller.rb:67,524`
- Campos del formulario de cuenta (activa, líquido, costo, reconciliable, grupo, moneda, límite, descripción, color) — `app/views/accounting/accounts/_form.html.erb:10-116`
- Botón "Crear cuenta" / "Actualizar cuenta" — `_form.html.erb:122-124`, `config/locales/es-DO.yml:284,401-403`
- Filtros Todas/Activas/Inactivas — `app/views/accounting/accounts/index.html.erb:15-21`, `accounts_controller.rb:48-62`
- Exportación .xls de cuentas activas — `app/views/accounting/accounts/index.html.erb:12`, `app/helpers/application_helper.rb:280-282`, `accounts_controller.rb:76-125`
- Pasos de saldos iniciales (beneficiario, referencia, fecha, cuenta FROM, monto, cuenta TO, +IVA, "Crear transacción") — `app/views/accounting/entries/_form.html.erb:27-45,129-190,319`, `config/locales/es-DO.yml:288`
- API: detalle, listados indexados por tipo (1/2/5 y 3/4), balance, new, edit, datatables, cierres — `accounts_controller.rb:41,69-72,384-398,402-425`; `app/controllers/accounting/categories_controller.rb:12,37-57`; `config/routes.rb:369-379`

### Cambio 1 — El campo "Balance 0" no existe
- Antes: viñeta "**Balance 0**: si es una cuenta que deberia tener balance 0… alerta si quedan con saldo despues de una reconciliacion."
- Después: viñeta eliminada; su idea se consolidó en "Reconciliable"
- Clasificación: OBSOLETO (DUPLICADO)
- Evidencia: `app/views/accounting/accounts/_form.html.erb:56-66` (solo líquido, costo y reconciliable), `app/views/accounting/accounts/_account.html.erb:55-76`, `db/schema.rb:83-102` (sin columna de balance cero)
- Confianza: alta

### Cambio 2 — Reconciliable no viene marcado por defecto
- Antes: "Por defecto, las cuentas por pagar y por cobrar son reconciliables."
- Después: "Conviene marcar como reconciliables las cuentas por cobrar y por pagar; si quedan con saldo pendiente, aparecen en los reportes de partidas no conciliadas."
- Clasificación: INCORRECTO
- Evidencia: `app/models/account.rb:142-147` (fuerza `reconciliable = false` si viene nulo), `db/schema.rb:92` (default false), `app/models/company.rb:129-142` (el catálogo inicial se crea sin `reconciliable`); reportes: `app/controllers/accounting/reports_controller.rb:2561,2590`
- Confianza: alta

### Cambio 3 — El límite de crédito no es de cuentas por cobrar
- Antes: "monto maximo de credito para cuentas por cobrar."
- Después: "monto maximo de credito; el campo se muestra en cuentas de pasivo y capital."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/accounts/_form.html.erb:97-100` (visible solo si `!category && !debit`), `app/views/accounting/accounts/index.html.erb:41` (columna con la misma condición), `_account.html.erb:70-75`
- Confianza: alta

### Cambio 4 — La exportación separa gastos en costos y gastos operativos
- Antes: "organizadas por tipo de cuenta, liquidez (corriente/no corriente), grupo de cuenta y moneda."
- Después: "…por tipo de cuenta, grupo de cuenta y moneda; los activos y pasivos se separan en corrientes y no corrientes, y las cuentas de gastos en costos y gastos operativos."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/accounting/accounts/export.xls.erb:61-140`, `app/controllers/accounting/accounts_controller.rb:87-109`
- Confianza: alta

### Cambio 5 — El JSON de ejemplo de "Crear cuenta" es un error de validación
- Antes: "Esto devolverá un JSON similar a este: { "name": ["ya ha sido tomado"] }"
- Después: "Si el nombre ya está tomado dentro del grupo, la respuesta será un JSON con el error de validación:"
- Clasificación: CONDICIONAL
- Evidencia: `app/models/account.rb:34`, `app/controllers/accounting/accounts_controller.rb:439-444`, `config/locales/es-DO.yml:208`
- Confianza: alta

### Cambio 6 — Actualizar cuenta responde 204, no un JSON
- Antes: "Esto devolverá un JSON similar a este: { … }" con el objeto completo de la cuenta
- Después: "En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo). Si el tipo de cuenta enviado no coincide con el del grupo seleccionado, la respuesta será un JSON con el error correspondiente."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/accounts_controller.rb:495-506` (`format.json { head :no_content }`; solo el desajuste tipo/grupo devuelve JSON con 422, `:468-483`); el propio doc lo dice así en `tipificar-las-cuentas-de-egresos-gastos-o-costos.md:201`
- Confianza: alta

### Pendiente
- Paso 8 de saldos iniciales: "+IVA … calculara su IVA por cobrar (Proveedores) o IVA por pagar (Clientes)". El botón usa una sola cuenta configurada (`vat_to_charge`, "IVA por cobrar" de compras) sin distinguir cliente/proveedor: `app/controllers/accounting/entries_controller.rb:1073,1088-1099`, `app/assets/javascripts/accounting/entry_splits.js:951-1002`. Zona de impuestos: se conserva para revisión humana.
- "Los pasos para crear una cuenta están en Grupos de cuentas", pero ese documento solo apunta de vuelta; los pasos reales están en este mismo archivo (líneas 46-47). Conflicto de navegación, sin evidencia de código.

## docs/contabilidad/cuentas-contables/tipificar-las-cuentas-de-egresos-gastos-o-costos.md — SIN_CAMBIOS

### Verificado sin cambios
- Estado de resultados: ingresos → costos (utilidad bruta) → gastos (utilidad neta) — `app/controllers/accounting/reports_controller.rb:524,530-534,613-645`, `app/views/accounting/reports/profit_loss.html.erb:141,239`
- Orden por grupo (código, nombre) y código de cuenta — `reports_controller.rb:531-533`
- Casilla "Es costo" solo en tipo 3 — `app/views/accounting/accounts/_form.html.erb:60-62`, `app/models/account.rb:32,144`
- Detalle de cuenta tipo 3 muestra el renglón Costo — `app/views/accounting/accounts/_account.html.erb:55-60`
- Presupuestos eligen cualquier cuenta tipo 3 sin distinguir costo/gasto — `app/controllers/accounting/budgets_controller.rb:510-529`
- Exportación separa Costos (`cost = true`) y Gastos (`cost = false`) — `app/views/accounting/accounts/export.xls.erb:101-140`, `accounts_controller.rb:99-109`
- API con atributo `cost` y PUT 204 — `accounts_controller.rb:655-662,500`

### Pendiente
- Nada propio; los literales "Es costo"/"Costos"/"Gastos" viven en Redis y no se validan contra YAML.

## docs/contabilidad/cuentas-contables/tipificar-las-cuentas-patrimoniales.md — SIN_CAMBIOS

### Verificado sin cambios
- Tipos 1, 2 y 5 son patrimoniales; balance general usa [1,2,5] y estado de resultados [3,4] — `app/controllers/accounting/reports_controller.rb:67`, `:524`
- Campo "Líquido" solo en cuentas no-gestión — `app/views/accounting/accounts/_form.html.erb:56-58`
- Activos/pasivos separados en corriente y no corriente; capital completo — `app/views/accounting/reports/balance_sheet.html.erb:70-114`, `reports_controller.rb:69-75`
- Resumen: liquidez (activos líquidos − pasivos líquidos) y patrimonio neto (activos − pasivos) por moneda — `reports_controller.rb:146-166`
- Detalle con renglón "Líquido" y edición con "Actualizar cuenta" — `_account.html.erb:61-65`, `_form.html.erb:122`, `config/locales/es-DO.yml:284,403`
- Tipo y moneda bloqueados con movimientos; liquidez libre — `app/models/account.rb:158-163`, `accounts_controller.rb:660-662`
- API de liquidez 204 — `accounts_controller.rb:500`

### Pendiente
- Paso 4 dice que el detalle muestra "Líquido" con "Sí o No"; en pantalla es un icono de check o equis (`app/helpers/application_helper.rb:566-572`). Se conserva por ser equivalente semántico.

## docs/contabilidad/index.md — CORREGIDO

### Verificado sin cambios
- Numeración y enlaces de las 28 secciones (todos los destinos existen en `docs/`)
- Transacciones: verificación, auditoría, impresión/PDF, delegación, etiquetas, imagen/PDF, centro de costos, API — `config/routes.rb:380-389`, `app/views/accounting/entries/_form.html.erb:260-300`
- Bitácora de historial de ediciones — `app/models/entry_log.rb:1-39`, `app/models/entry.rb:775-787`
- Cierres temporales mensual/anual en segundo plano sobre cuenta de capital — `accounts_controller.rb:535-595`, `:578` (`Entry.delay`)
- Presupuestos: montos dinámicos y duplicación — `app/controllers/accounting/budgets_controller.rb:474-475,547`
- API REST con token — `app/controllers/accounting/accounts_controller.rb:6-8`

### Cambio 1 — Verificar no impide editar
- Antes: "marcado de transacciones como verificadas para evitar su edición o borrado posterior"
- Después: "marcado de transacciones como verificadas para evitar su borrado posterior"
- Clasificación: INCORRECTO
- Evidencia: `app/models/entry.rb:162-164` (`editable?` no considera `verified`; solo `audited` y conciliación), `:157-159` (`destroyable?` sí exige `!verified`), `app/views/accounting/entries/show.html.erb:526-527`, `app/models/entry.rb:525-546` (verificar solo cambia `verified`)
- Confianza: alta

### Pendiente
- `docs/contabilidad/verificar-partidas-contables.md:15` (otro lote) afirma que una partida verificada "no puede ser editada ni borrada"; el código permite editarla. Debe unificarse con este cambio.

## Nota de entorno
- `../baculo` presenta `db/structure.sql` modificado con fecha Dec 11 19:13, anterior a este lote; no fue tocado por esta auditoría (solo lecturas y `git log`).
