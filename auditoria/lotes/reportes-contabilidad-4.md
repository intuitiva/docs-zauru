# Lote: reportes de contabilidad (4)

Código leído: `app/views/accounting/reports`, `app/views/layouts/accounting/_reports.html.erb`,
`app/controllers/accounting/reports_controller.rb`, `app/controllers/accounting/accounts_controller.rb`,
`app/views/accounting/entries`, `config/routes.rb` (solo lectura).

## docs/reportes-de-contabilidad/grupo-gastos.md — CORREGIDO

### Verificado sin cambios
- Enlaces y títulos de los dos reportes existen: `config/routes.rb:443-444`, `app/views/accounting/reports/monthly_fiscal_expenses.html.erb`, `app/views/accounting/reports/monthly_expenses_by_vendor_and_account.html.erb`
- Ambos están en la sección "Gastos" del menú: `app/views/layouts/accounting/_reports.html.erb:38-46`
- "Desglosa el gasto mensual por proveedor y cuenta contable" — agrupa por cuenta y beneficiario: `app/controllers/accounting/reports_controller.rb:1811,1822`; columnas Cuenta/Proveedor: `monthly_expenses_by_vendor_and_account.html.erb:42-45`

### Cambio 1 — El reporte de gastos fiscales no calcula IVA ni ISR
- Antes: "Agrupa por proveedor los gastos mensuales con factura para IVA o ISR."
- Después: "Agrupa por proveedor los gastos mensuales que tienen número de factura."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:1753` (filtra asientos con `invoice` presente y agrupa por beneficiario), `monthly_fiscal_expenses.html.erb:3` (descripción propia: "gastos con proveedor y con # de factura"), columnas solo Proveedor/Monto/Porcentaje `monthly_fiscal_expenses.html.erb:45-47`
- Confianza: alta

### Pendiente
- El índice solo lista 2 de los 4 reportes de la sección "Gastos" (`_reports.html.erb:41-44`). Los reportes `monthly_expenses` y `monthly_expense` no tienen documento; no se añaden enlaces a páginas inexistentes.

## docs/reportes-de-contabilidad/grupo-general.md — SIN_CAMBIOS

### Verificado sin cambios
- "Activos Correlativos Imprimibles" existe y está en la sección "General": `config/routes.rb:447`, `app/views/layouts/accounting/_reports.html.erb:30`
- Descripción ("lista transacciones de cuentas de activo para ubicar comprobantes por serie o número") coherente con `reports_controller.rb:2465`

### Pendiente
- La sección "General" del menú tiene 5 reportes (`_reports.html.erb:30-34`); el índice lista 1. "Movimientos de Beneficiario en Cuenta" y "Pagos Pendientes de un Beneficiario" ya están documentados en `grupo-beneficiarios.md`; "Activos/Paquetes Reconciliables Desbalanceados" no tienen documento. Se conserva sin cambios para no duplicar ni crear enlaces rotos.

## docs/reportes-de-contabilidad/grupo-proyectos.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 10 enlaces apuntan a documentos existentes en `docs/reportes-de-contabilidad/`.
- Las 11 acciones citadas (incluida "Movimientos en Cuentas de Proyecto") existen en rutas: `config/routes.rb:440-456`
- Todas aparecen en la sección "Etiquetas" del menú de reportes: `app/views/layouts/accounting/_reports.html.erb:60-72`
- Descripciones coinciden con las páginas enlazadas (p. ej. "Gastos por Proyecto" con cantidad de usos y monto total).

## docs/reportes-de-contabilidad/ingresos-etiquetados-de-cliente.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta/menú: `config/routes.rb:451`; `_reports.html.erb:69`; vista `tagged_incomes_from_client.html.erb:1`
- Filtro único **Beneficiario**: `tagged_incomes_from_client.html.erb:5-13`
- Agrupa por etiqueta y suma por moneda: `reports_controller.rb:2944-2952`; bloques por etiqueta `tagged_incomes_from_client.html.erb:28-69`
- El reporte no tiene exportación (solo `format.html`): `reports_controller.rb:2955-2957`; el documento no la promete.
- Captura apunta a la ruta real `accounting/reports/tagged_incomes_from_client`.

## docs/reportes-de-contabilidad/libro-de-ventas-consolidado.md — CORREGIDO

### Verificado sin cambios
- Menú/ruta: `config/routes.rb:454`; `_reports.html.erb:13`; vista `consolidated_sales_ledger.html.erb:1`
- "Agrupa las facturas por serie de numeración correlativa": `reports_controller.rb:3415-3445` (agrupa por serie y rango de correlativos)
- Exportación Excel real: `consolidated_sales_ledger.html.erb:27`, `reports_controller.rb:3504`

### Cambio 1 — No existe filtro por agencia; existe agrupación por FEL
- Antes: "**Agencia** (opcional): filtrar por agencia especifica."
- Después: "**Agrupar por factura electrónica** (opcional): agrupa las facturas por su número de FEL en lugar de por el número de documento."
- Clasificación: INCORRECTO
- Evidencia: formulario solo con Mes, Año y casilla FEL `consolidated_sales_ledger.html.erb:5-15`; `reports_controller.rb:3388` (mes/año) y `:3401` (`params[:FEL]`); no hay `agency` en la acción `:3384-3505`
- Confianza: alta

## docs/reportes-de-contabilidad/libro-de-ventas-diario.md — CORREGIDO

### Verificado sin cambios
- Menú/ruta: `config/routes.rb:453`; `_reports.html.erb:15`; vista `daily_sales_ledger.html.erb:1`
- "Consultar el libro de ventas para un día específico o un rango de días" — correcto: el rango es fecha + días (`reports_controller.rb:3618-3621`)
- Exportación Excel real: `daily_sales_ledger.html.erb:35`, `reports_controller.rb:3682`

### Cambio 1 — Los filtros son fecha y días, no mes/año ni agencia
- Antes: "**Mes y año**: mes a reportar." / "**Agencia** (opcional): filtrar por agencia especifica."
- Después: "**Fecha de inicio**: fecha desde la que inicia el reporte." / "**Días**: cantidad de días a incluir (de 1 a 31)."
- Clasificación: INCORRECTO
- Evidencia: campos Fecha y Días (1..31) `daily_sales_ledger.html.erb:5-16`; `reports_controller.rb:3609-3621`; no hay parámetros `month`/`year`/`agency` en la acción `:3605-3684`
- Confianza: alta

## docs/reportes-de-contabilidad/libro-diario.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación "Contabilidad > Transacciones": `app/views/layouts/_navigation.erb:65`; ruta `accounting/entries` `config/routes.rb:390`
- Filtros Desde/Hasta con "filtrar por fecha del asiento o por fecha de creación": `app/views/accounting/entries/index.html.erb:5-14`; `entries_controller.rb:107-117`
- Etiqueta y tipo (Todos/Ingresos/Egresos/Transferencias): `entries/index.html.erb:22-29`; `entries_controller.rb:97,142-151`
- Columnas (ID, número de partida, referencia, A?/V?/R?, beneficiario, origen/destino, monto): `entries/index.html.erb:34-50`; `entries/_show.json.jbuilder:31-43`
- Reporte mensual, una fila por partida y una por cuenta afectada, con las 10 columnas descritas: `reports/daily_ledger_datatables.json.jbuilder:41,99,105-114`; filtro mes/año `daily_ledger.html.erb:9-10`
- Consolidado por tipo de documento y cuenta: `consolidated_daily_ledger.html.erb:73-79`
- Excel en segundo plano: `daily_ledger.html.erb:33-34`; `reports_controller.rb:3967-3985`
- API: endpoint y parámetros `f_start`/`f_end`/`draw`/`start`/`length` reales `reports_controller.rb:3882-3887`; autenticación `X-User-Email`/`X-User-Token` soportada por `simple_token_authentication` (`Gemfile:12`).

### Pendiente
- La ordenación del endpoint solo mapea columnas 0 (`zid`) y 1 (`date`): `reports_controller.rb:5660-5663`. El ejemplo usa `order[0][column]=1`, por lo que es válido; no se documenta más.

## docs/reportes-de-contabilidad/libro-mayor.md — SIN_CAMBIOS

### Verificado sin cambios
- Navegación Contabilidad > Cuentas > cuenta > pestaña Balance: `_navigation.erb:62`; `app/views/accounting/accounts/show.html.erb:5`; `balance.html.erb:4-6`
- Columnas de la pestaña (fecha, beneficiario, débito, crédito, saldo corrido): `balance.html.erb:20-25`
- Orden del más reciente al más antiguo y sin filtro mensual: `accounts_controller.rb:263,268`
- Reporte mensual con saldo anterior, movimientos y saldo: `general_ledger.html.erb:105-147,149-164`
- Reporte diario y Excel en ambos: `daily_general_ledger.html.erb:65-71`; `general_ledger.html.erb:65-67`; `reports_controller.rb:4917,4990`
- Generación en segundo plano con avance y descarga: `general_ledger.html.erb:33-58`

## docs/reportes-de-contabilidad/movimientos-de-beneficiario-en-cuenta.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta/menú: `config/routes.rb:452`; `_reports.html.erb:34`; vista `payee_movements_in_account.html.erb:1`
- Filtros **Cuenta** y **Beneficiario**: `payee_movements_in_account.html.erb:5-20`
- Historial del beneficiario dentro de la cuenta con balance corrido: `reports_controller.rb:2868-2888`; columna Saldo `payee_movements_in_account.html.erb:51,67`
- Captura apunta a ruta real.

## docs/reportes-de-contabilidad/movimientos-en-cuentas-de-proyecto.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta/menú: `config/routes.rb:455`; `_reports.html.erb:70`; vista `movement_in_project_accounts.html.erb:1`
- Filtros **Cuenta** y **Etiqueta**: `movement_in_project_accounts.html.erb:5-16`; `reports_controller.rb:2962-2967`
- Transacciones y balance corrido por etiqueta: `reports_controller.rb:2979-2998`; columna Saldo `movement_in_project_accounts.html.erb:52,68`
- Exportación Excel real (no citada en el doc): `reports_controller.rb:3004`
- Captura apunta a ruta real.

## Comprobación final
- `git diff --check` sin errores en los archivos del lote.
- `../baculo` sin modificaciones atribuibles a este lote (lectura únicamente).
