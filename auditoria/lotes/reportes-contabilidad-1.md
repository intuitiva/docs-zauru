# Lote reportes-contabilidad-1

Menú de reportes: `app/views/layouts/accounting/_reports.html.erb:1-99`; rutas: `config/routes.rb:420-492`.
Traducciones en Redis (`config/initializers/i18n_backend.rb:71`): los rótulos se validan por clave, no por literal YAML.

## docs/reportes-de-contabilidad/activos-correlativos-imprimibles.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta y menú "General > Activos Correlativos Imprimibles": `config/routes.rb:444`, `app/views/layouts/accounting/_reports.html.erb:30`.
- Filtros Cuenta (`Assets`), Prefijo, Desde, Hasta y Nombre: `app/views/accounting/reports/correlative_printable_assets.html.erb:5-34`.
- Solo cuentas de activo (`account_type_id = 1`): `app/controllers/accounting/reports_controller.rb:2466-2471`.
- Filtro por prefijo + rango sobre `reference`/`id_number`: `app/controllers/accounting/reports_controller.rb:2486-2513`.
- Exportación Excel real: `app/views/accounting/reports/correlative_printable_assets.html.erb:65`, `app/views/accounting/reports/correlative_printable_assets.xls.erb`.
- Impresión de documentos de los comprobantes listados: `app/views/accounting/reports/correlative_printable_assets.html.erb:105-110`.

### Pendiente
- "**Nombre**: filtro por nombre de beneficiario" — el campo existe y se muestra en el resumen (`app/views/accounting/reports/correlative_printable_assets.html.erb:29-34,46-49`), pero la consulta de comprobantes no usa `params[:name]` (solo lo asigna en `app/controllers/accounting/reports_controller.rb:2484`; consulta en `:2494-2513`). El filtro no filtra. Se conserva: requiere decisión humana (corregir código o doc).

## docs/reportes-de-contabilidad/balance-de-cuenta-mensual.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:10`, `config/routes.rb:448`.
- Parámetros Cuenta, Mes y año, Cantidad de meses (máximo 6): `app/views/accounting/reports/monthly_account_balance.html.erb:5-23`.
- Columnas (fecha, documento, beneficiario, débitos, créditos, saldo corrido): `app/views/accounting/reports/monthly_account_balance.html.erb:67-120`.
- Orden de más reciente a más antiguo y saldo corrido: `app/controllers/accounting/reports_controller.rb:2735,2744-2775`.
- Exportación Excel y API JSON con `account_id`, `year`, `month`, `months`, `show_dolars`: `app/views/accounting/reports/monthly_account_balance.html.erb:61`, `app/controllers/accounting/reports_controller.rb:2780-2848`.

### Cambio 1 — "Mostrar dolares" no depende de que la cuenta tenga varias monedas
- Antes: "**Mostrar dolares**: si la cuenta maneja multiples monedas, muestra equivalente en dolares."
- Después: "**Mostrar dolares**: muestra el tipo de cambio y el equivalente en dolares. Solo aparece si la empresa tiene configurado el tipo de cambio diario del Banco de Guatemala."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/reports/monthly_account_balance.html.erb:24-26` (el control solo se pinta si `@gtq_usd_banguat`); `app/controllers/accounting/reports_controller.rb:2721-2734`; `app/models/exchange_rate.rb:155-165` (variable `gtq_usd_banguat`, servicio del Banguat).
- Confianza: alta

## docs/reportes-de-contabilidad/balance-general.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:4`, `config/routes.rb:421`.
- Activos y pasivos separados en corrientes/no corrientes y capital (tipos 1, 2 y 5): `app/controllers/accounting/reports_controller.rb:67-76`, `app/views/accounting/reports/balance_sheet.html.erb:55-100`.
- Totales por moneda: `app/controllers/accounting/reports_controller.rb:66,144-147`.
- Exportación Excel: `app/views/accounting/reports/balance_sheet.html.erb:44`.
- "En moneda local" se genera con un job en segundo plano: `app/controllers/accounting/reports_controller.rb:342-378,452-462`.

### Cambio 1 — El periodo se recorre hacia adelante, no hacia atrás
- Antes: "- **Mes y año**: fecha de corte del balance. / - **Cantidad de meses**: cuantos meses hacia atras mostrar (permite ver la evolucion mensual)."
- Después: "- **Fecha de inicio** (mes y año): primer mes del balance. / - **Cantidad de meses**: meses que se muestran a partir de ese mes (permite ver la evolucion mensual)."
- Clasificación: INCORRECTO
- Evidencia: etiqueta `StartDate` en `app/views/accounting/reports/balance_sheet.html.erb:5-10`; `@end = (@start + @months.months - 1).end_of_month` en `app/controllers/accounting/reports_controller.rb:51`; columnas por mes en `app/views/accounting/reports/balance_sheet.html.erb:60-64`.
- Confianza: alta

### Cambio 2 — "Versiones" son reportes aparte del menú
- Antes: sección "**Versiones**: Estandar / Por grupos de cuenta / En moneda local".
- Después: sección "**Reportes relacionados**: Balance General Categorizado / Balance General en Moneda Local".
- Clasificación: INCORRECTO
- Evidencia: no hay selector de versión en el formulario (`app/views/accounting/reports/balance_sheet.html.erb:3-29`); son entradas independientes del menú `BalanceSheetCategorized` y `BalanceSheetInLocalCurrency` (`app/views/layouts/accounting/_reports.html.erb:5-6`); consolidación por grupo en `app/controllers/accounting/reports_controller.rb:271-306`.
- Confianza: alta

### Pendiente
- Los rótulos "Balance General Categorizado" y "Balance General en Moneda Local" se deducen de las claves `BalanceSheetCategorized` y `BalanceSheetInLocalCurrency` (`app/views/layouts/accounting/_reports.html.erb:5-6`); el literal exacto está en Redis y no se pudo verificar.

## docs/reportes-de-contabilidad/balanza-de-comprobacion.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:23`, `config/routes.rb:490`.
- Fechas de inicio y fin: `app/views/accounting/reports/trial_balance.html.erb:5-19`.
- Columnas saldo anterior, cargos, abonos, movimientos y saldo final: `app/views/accounting/reports/trial_balance.html.erb:47-52`.
- Agrupación por tipo (activo, pasivo, capital, ingresos, gastos) y subtotales por tipo/moneda: `app/controllers/accounting/reports_controller.rb:5117-5118`, `app/views/accounting/reports/trial_balance.html.erb:57-285`.
- Comparación de débitos y créditos con marca verde/rojo: `app/views/accounting/reports/trial_balance.html.erb:345-350,660-679`.
- Exportación Excel: `app/views/accounting/reports/trial_balance.html.erb:39`.

### Cambio 1 — No lista cuentas sin movimientos ni saldo
- Antes: "Este reporte lista todas las cuentas con sus sumas del debe, sumas del haber y saldos…"
- Después: "Este reporte lista las cuentas con movimientos o saldo, con sus sumas del debe, sumas del haber y saldos…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/reports/trial_balance.html.erb:95` y `:406` (solo pinta cuentas en `@accounts_with_movements` o `@accounts_with_balance`).
- Confianza: alta

## docs/reportes-de-contabilidad/estado-de-resultados-categorizado.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:8`, `config/routes.rb:427`.
- Agrupación por grupo de cuenta (categoría) en lugar de cuenta individual: `app/controllers/accounting/reports_controller.rb:5786-5806`.
- Exportación Excel y API JSON (`start`, `end`, `currencies`, `periods`, `sales/costs/gross_profit/expenses/net_profit`, `groups`): `app/views/accounting/reports/profit_loss_cat.html.erb:43`, `app/controllers/accounting/reports_controller.rb:5735-5748,5786-5834`.
- JSON de ejemplo coherente (2200 − 1300 = 900; 900 − 450 = 450): `app/controllers/accounting/reports_controller.rb:907-953`.

### Cambio 1 — Faltaban los parámetros del reporte
- Antes: sin sección de parámetros.
- Después: "**Parametros**: **Fecha de inicio** y **Fecha de fin**: periodo del reporte. Si no se especifica, muestra el mes actual."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/accounting/reports/profit_loss_cat.html.erb:5-19`; valores por defecto (mes actual) en `app/controllers/accounting/reports_controller.rb:703-707`.
- Confianza: alta

## docs/reportes-de-contabilidad/estado-resultados.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:7`, `config/routes.rb:426`.
- Parámetros Fecha de inicio / Fecha de fin y periodo por defecto (mes actual): `app/views/accounting/reports/profit_loss.html.erb:5-19`, `app/controllers/accounting/reports_controller.rb:490-513`.
- Utilidad bruta = ingresos − costos; utilidad neta = bruta − gastos: `app/controllers/accounting/reports_controller.rb:618-637`, `app/views/accounting/reports/profit_loss.html.erb:218,239`.
- Exportación Excel y API JSON con `accounts` (sin grupos): `app/views/accounting/reports/profit_loss.html.erb:43`, `app/controllers/accounting/reports_controller.rb:670,5735-5748,5806-5808`.

### Cambio 1 — El reporte estándar no agrupa por grupo de cuenta
- Antes: "1. **Ingresos**: agrupados por grupo de cuenta."
- Después: "1. **Ingresos**: por cuenta individual, ordenadas por grupo de cuenta."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/reports/profit_loss.html.erb:75-121` (una fila por cuenta); orden por grupo de cuenta en `app/controllers/accounting/reports_controller.rb:531-536`.
- Confianza: alta

### Cambio 2 — "Versiones" es otro reporte del menú
- Antes: "**Versiones**: Estandar (por cuenta individual) / Por grupos de cuenta (consolidado por grupo de cuenta)".
- Después: "Para ver el consolidado por grupo de cuenta use el reporte "Estado de Resultados Categorizado"."
- Clasificación: INCORRECTO
- Evidencia: sin selector de versión en `app/views/accounting/reports/profit_loss.html.erb:3-21`; `ProfitLossCategorized` es entrada aparte del menú (`app/views/layouts/accounting/_reports.html.erb:8`) y agrupa por `account_group_id` (`app/controllers/accounting/reports_controller.rb:5786-5806`).
- Confianza: alta

## docs/reportes-de-contabilidad/flujos-de-caja.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:9`, `config/routes.rb:430`.
- Parámetros Mes y Año, con acumulado hasta el mes elegido: `app/views/accounting/reports/cash_flow.html.erb:5-11`, `app/controllers/accounting/reports_controller.rb:1176-1184`.
- Flujo neto = utilidad neta + cuentas por cobrar + cuentas por pagar + capital: `app/controllers/accounting/reports_controller.rb:1334`.
- Acumulado del flujo: `app/controllers/accounting/reports_controller.rb:1338-1342`.
- Exportación Excel: `app/views/accounting/reports/cash_flow.html.erb:30`.

### Cambio 1 — Faltaba la fila de cuentas líquidas y se mezclaban flujo neto y acumulado
- Antes: 6 puntos ("…4. Cambios en cuentas de activo y pasivo. 5. Cambios en cuentas de capital. 6. Flujo de efectivo neto (acumulado).").
- Después: 7 puntos, en el orden real del reporte: utilidad neta, cuentas por cobrar (activos no líquidos), cuentas por pagar (pasivos no líquidos), capital, flujo neto, cuentas líquidas de activo y pasivo, flujo acumulado.
- Clasificación: INCOMPLETO
- Evidencia: filas del reporte en `app/views/accounting/reports/cash_flow.html.erb:44-116` (`NetProfit`, `AccountsReceivableChange`, `AccountsPayableChange`, `EquityChange`, `CashFlow`, `LiquidChange`, `CummulatedCashFlow`); cálculo de `@liquids` en `app/controllers/accounting/reports_controller.rb:1317-1328`.
- Confianza: alta

## docs/reportes-de-contabilidad/gasto-por-cuenta-y-etiqueta.md — CORREGIDO

### Verificado sin cambios
- Menú `TaggedExpense` (`Tags`) y ruta: `app/views/layouts/accounting/_reports.html.erb:63`, `config/routes.rb:438`.
- Filtros Etiqueta y Cuenta de gasto, sin selección de grupo: `app/views/accounting/reports/tagged_expense.html.erb:5-16`.
- Columnas de detalle (ID, número de partida, referencia, fecha, beneficiario, cuenta, ref, pago, depósito): `app/views/accounting/reports/tagged_expense.html.erb:42-80`.
- Solo consulta cuentas de tipo gasto: `app/controllers/accounting/reports_controller.rb:1965,1973-1974`.
- Total por cuenta y total de referencias: `app/views/accounting/reports/tagged_expense.html.erb:32-39`, `app/controllers/accounting/reports_controller.rb:1992-1996`.

### Cambio 1 — El reporte no tiene rango de fechas
- Antes: "…filtrada por etiqueta (tag), con posibilidad de elegir un rango de fechas."
- Después: "…filtrada por etiqueta (tag)."
- Clasificación: INCORRECTO
- Evidencia: el formulario solo tiene `tag` y `account_id` (`app/views/accounting/reports/tagged_expense.html.erb:5-16`); la consulta no filtra por fecha (`app/controllers/accounting/reports_controller.rb:1991-1996`).
- Confianza: alta

### Cambio 2 — No se puede elegir un grupo de cuenta
- Antes: "- **Cuenta** (o grupo de cuenta). / - **Rango de fechas** (desde mes/ano hasta mes/ano)."
- Después: "- **Cuenta**: cuenta de gasto. / - **Etiqueta**." + nota de que incluye todas las transacciones y el total de referencias.
- Clasificación: INCORRECTO
- Evidencia: `option_groups_from_collection_for_select(@accounts_grouped, :accounts, ...)` solo usa el grupo como rótulo y los valores son cuentas (`app/views/accounting/reports/tagged_expense.html.erb:14`); el controlador resuelve siempre una cuenta (`app/controllers/accounting/reports_controller.rb:1979-1987`).
- Confianza: alta

### Pendiente
- Nombre del menú: el ítem es la clave `TaggedExpense` (`app/views/layouts/accounting/_reports.html.erb:63`) y el doc lo llama "Gasto por Cuenta y Etiqueta". El literal vive en Redis; no se pudo verificar. Se conserva.

## docs/reportes-de-contabilidad/gastos-acumulados-por-etiqueta.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú `TaggedExpenses` (`Tags`) y ruta: `app/views/layouts/accounting/_reports.html.erb:62`, `config/routes.rb:437`.
- Filtros Etiqueta y Agrupado: `app/views/accounting/reports/tagged_expenses.html.erb:5-15`.
- Sin límite de fechas: la consulta suma todo el historial de la etiqueta, sin `date` (`app/controllers/accounting/reports_controller.rb:1878-1955`).
- "Agrupado" consolida por grupo de cuenta: `app/controllers/accounting/reports_controller.rb:1894-1902`.
- Detalle por cuenta/grupo con cantidad y montos por moneda: `app/views/accounting/reports/tagged_expenses.html.erb:34-81`.

### Pendiente
- Nombre del menú: el ítem es la clave `TaggedExpenses` (`app/views/layouts/accounting/_reports.html.erb:62`) y el doc lo llama "Gastos Acumulados por Etiqueta". El literal vive en Redis; no se pudo verificar. Se conserva.

## docs/reportes-de-contabilidad/gastos-agrupados-por-documento-fuente.md — CORREGIDO

### Verificado sin cambios
- Menú `TaggedGroupedExpensesByDocument` (`Tags`) y ruta: `app/views/layouts/accounting/_reports.html.erb:67`, `config/routes.rb:443`.
- Filtros Etiqueta, Nombre, Desde y Hasta: `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:5-28`.
- Columnas fecha, proveedor, concepto, documento y monto por moneda, con total: `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:56-90`.
- Una fila por partida de gasto (no hay agrupación por documento): `app/controllers/accounting/reports_controller.rb:2354`, `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:67-78`.
- Solo gastos (`income = false`) de la etiqueta en el rango de fechas: `app/controllers/accounting/reports_controller.rb:2354`.

### Cambio 1 — El reporte no agrupa por documento
- Antes: "…le muestra los gastos de una etiqueta (tag) agrupados por número de factura o documento fuente, en un rango de fechas."
- Después: "…le muestra los gastos de una etiqueta (tag) con su número de factura o documento fuente, en un rango de fechas."
- Clasificación: INCORRECTO
- Evidencia: `@entries` se recorre partida por partida sin `group_by` (`app/controllers/accounting/reports_controller.rb:2354`, `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:67-78`); el documento se pinta por fila (`:72`).
- Confianza: alta

### Pendiente
- El campo "Nombre" del formulario no se usa: el controlador no asigna `@name` ni filtra por `params[:name]` (`app/controllers/accounting/reports_controller.rb:2310-2368`), aunque la vista lo pinta (`app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:11-16,40-43`). Por eso no se documentó como filtro; requiere decisión humana.
- Nombre del menú: clave `TaggedGroupedExpensesByDocument` frente al título "Gastos Agrupados por Documento Fuente". Literal en Redis, no verificable. Se conserva.

## Notas de lote
- `git -C ../baculo status --short` muestra `M db/structure.sql` con fecha 11-dic-2026, anterior a este lote; no proviene de estas lecturas. No se modificó nada en `../baculo`.
