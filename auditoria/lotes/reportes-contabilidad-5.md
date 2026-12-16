# Lote reportes-contabilidad-5 (10 reportes de contabilidad)

Evidencia de menú: `app/views/layouts/accounting/_reports.html.erb` (sección `Tags`, rótulos vía Redis según PLAN §9).
Las capturas de este lote muestran que en la interfaz `Tag` = "Proyecto" y `TagCategory` = "Categoría de Proyecto".

## docs/reportes-de-contabilidad/pagos-pendientes-de-un-beneficiario.md — CORREGIDO

### Verificado sin cambios
- "Ir a Contabilidad > Reportes" — menú `app/views/layouts/accounting/_reports.html.erb:31` (`UnpaidPaymentsOfPayee`, sección General).
- "Cuenta: cuenta reconciliable" — `app/controllers/accounting/reports_controller.rb:2532`.
- "Beneficiario: cliente o proveedor" — `app/controllers/accounting/reports_controller.rb:2536-2542`, `app/views/accounting/reports/unpaid_payments_of_payee.html.erb:11-16`.
- Tabla con deuda, pago y saldo — `app/views/accounting/reports/unpaid_payments_of_payee.html.erb:49-52,69-74`.
- URL del figcaption — ruta `config/routes.rb:445`.

### Cambio 1 — Rótulo exacto del reporte en el menú
- Antes: `3. Seleccionar "Pagos Pendientes de un Beneficiario".`
- Después: `3. Seleccionar "Pagos pendientes del Beneficiario".`
- Clasificación: DESACTUALIZADO
- Evidencia: captura reciente `static/img/reportes-de-contabilidad/reportes-por-categoria-de-etiqueta-2.png` (menú: "Pagos pendientes del Beneficiario"); `app/views/accounting/reports/unpaid_payments_of_payee.html.erb:1`.
- Confianza: alta

### Pendiente
- "Le muestra todas las partidas que aún no se han reconciliado…" — el selector de beneficiarios sí se limita a partidas sin conciliar (`reports_controller.rb:2536-2537`), pero la lista de detalle no filtra `reconciliation_id` (`reports_controller.rb:2546`) ni el saldo (`:2548-2549`). El texto coincide con la intención del reporte y con `docs/reportes-de-contabilidad/grupo-beneficiarios.md:10`; no se cambia: verificar si es defecto de código.

## docs/reportes-de-contabilidad/reportes-contabilidad-categoria-de-gastos-por-proyecto.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:64` (`TaggedExpenseGroup`).
- Filtros "Proyecto" y "Categoría de Gastos" — `app/views/accounting/reports/tagged_expense_group.html.erb:5-16` (`tag`, `account_group_id`).
- Lista de transacciones de la categoría en el proyecto y totales — `app/controllers/accounting/reports_controller.rb:2011-2047`, `app/views/accounting/reports/tagged_expense_group.html.erb:42-91`.
- URL del figcaption — ruta `config/routes.rb:439`.

## docs/reportes-de-contabilidad/reportes-contabilidad-gasto-por-proyecto.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:63` (`TaggedExpense`).
- Filtros "Proyecto" y "Gasto" — `app/views/accounting/reports/tagged_expense.html.erb:5-16`.
- Detalle de transacciones, total y total de referencias — `app/controllers/accounting/reports_controller.rb:1963-1996`, `app/views/accounting/reports/tagged_expense.html.erb:23-40`.
- URL del figcaption — ruta `config/routes.rb:438`.

## docs/reportes-de-contabilidad/reportes-contabilidad-gastos-agrupados-por-documento-por-proyecto.md — CORREGIDO

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:67` (`TaggedGroupedExpensesByDocument`).
- Filtros Proyecto, Nombre, Desde y Hasta — `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:5-28`; fechas por defecto y límites del proyecto — `app/controllers/accounting/reports_controller.rb:2325-2352`.
- Columnas Fecha, Proveedor, Concepto, Documento, Monto y total — `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:56-90`; sólo gastos (`income = false`) — `app/controllers/accounting/reports_controller.rb:2354-2355`.
- URL del figcaption — ruta `config/routes.rb:443`.

### Cambio 1 — Nombre exacto de la opción del menú
- Antes: `3. Seleccionar Gastos Agrupados por Documentos por Proyectos`
- Después: `3. Seleccionar Gastos Agrupados por Documento por Proyecto`
- Clasificación: INCORRECTO
- Evidencia: captura `static/img/reportes-de-contabilidad/reportes-contabilidad-gastos-agrupados-por-documento-por-proyecto-1.png` (menú: "Gastos Agrupados por Documento por Proyecto").
- Confianza: alta

## docs/reportes-de-contabilidad/reportes-contabilidad-gastos-del-proveedor-agrupado-por-proyecto.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:68` (`TaggedExpensesToVendor`).
- Filtro "Beneficiario" obligatorio y "Proyecto" opcional ("Todos") — `app/views/accounting/reports/tagged_expenses_to_vendor.html.erb:5-16`; `app/controllers/accounting/reports_controller.rb:2898-2910`.
- Resultados agrupados por proyecto, con columnas y total por proyecto — `app/views/accounting/reports/tagged_expenses_to_vendor.html.erb:47-89`; sólo gastos (`income = false`) — `app/controllers/accounting/reports_controller.rb:2916-2917`.
- URL del figcaption — ruta `config/routes.rb:450`.

## docs/reportes-de-contabilidad/reportes-contabilidad-gastos-mensuales-por-proyecto-por-proveedor.md — CORREGIDO

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:66` (`MonthlyTaggedExpensesByVendor`).
- Filtros Mes, Año y Proyecto — `app/views/accounting/reports/monthly_tagged_expenses_by_vendor.html.erb:5-16`.
- Tabla Proveedor, Cantidad, Monto por moneda y total — `app/views/accounting/reports/monthly_tagged_expenses_by_vendor.html.erb:39-77`; cálculo por mes — `app/controllers/accounting/reports_controller.rb:2157-2184`.
- URL del figcaption — ruta `config/routes.rb:441`.

### Cambio 1 — Nombre exacto de la opción del menú
- Antes: `3. Seleccionar Gastos Mensuales por Proyectos por Proveedor`
- Después: `3. Seleccionar Gastos Mensuales por Proyecto por Proveedor`
- Clasificación: INCORRECTO
- Evidencia: captura `static/img/reportes-de-contabilidad/reportes-contabilidad-gastos-mensuales-por-proyecto-por-proveedor-2.png` (título: "Gastos Mensuales por Proyecto por Proveedor").
- Confianza: alta

## docs/reportes-de-contabilidad/reportes-contabilidad-gastos-por-proyecto-por-proveedor.md — CORREGIDO

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:65` (`TaggedExpensesByVendor`).
- El único filtro es "Proyecto" — `app/views/accounting/reports/tagged_expenses_by_vendor.html.erb:5-9`.
- Tabla de proveedores con monto por moneda y total — `app/views/accounting/reports/tagged_expenses_by_vendor.html.erb:28-60`; cálculo por proveedor — `app/controllers/accounting/reports_controller.rb:2061-2107`.
- URL del figcaption — ruta `config/routes.rb:440`.

### Cambio 1 — No se selecciona un proveedor
- Antes: "Al seleccionar el proyecto, se verá enlistada toda la información de los gastos que se han realizado con el proveedor seleccionado."
- Después: "Al seleccionar el proyecto, se verá la lista de proveedores con el monto gastado en cada uno."
- Clasificación: INCORRECTO
- Evidencia: vista sin filtro de beneficiario (`tagged_expenses_by_vendor.html.erb:5-9`); tabla `Proveedor | Monto` (`:28-47`); captura `reportes-contabilidad-gastos-por-proyecto-por-proveedor-2.png`.
- Confianza: alta

### Cambio 2 — Nombre exacto de la opción del menú
- Antes: `3. Seleccionar Gastos por Proyectos por Proveedor`
- Después: `3. Seleccionar Gastos por Proyecto por Proveedor`
- Clasificación: INCORRECTO
- Evidencia: misma captura (título y menú) y `_reports.html.erb:65`.
- Confianza: alta

## docs/reportes-de-contabilidad/reportes-contabilidad-gastos-por-proyecto.md — CORREGIDO

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:62` (`TaggedExpenses`).
- Filtros "Proyecto" y casilla "Agrupado" — `app/views/accounting/reports/tagged_expenses.html.erb:5-14`; opción `grouped` — `app/controllers/accounting/reports_controller.rb:1864`.
- Tabla Gasto / Cantidad / Monto con total al pie — `app/views/accounting/reports/tagged_expenses.html.erb:34-81`.
- URL del figcaption — ruta `config/routes.rb:437`.

### Cambio 1 — La columna Cantidad no cuenta usos
- Antes: "Este reporte le enlista todos los gastos del proyecto, con la cantidad de veces que se ha utilizado cada uno y su monto total…"
- Después: "Este reporte le enlista todos los gastos del proyecto y su monto total…"
- Clasificación: INCORRECTO
- Evidencia: la columna "Cantidad" muestra la suma de referencias numéricas de los splits (`reports_controller.rb:1905,1927`; `tagged_expenses.html.erb:37,63`), no un conteo de usos; en la captura `reportes-contabilidad-gastos-por-proyecto-2.png` la columna aparece vacía.
- Confianza: media-alta

## docs/reportes-de-contabilidad/reportes-contabilidad-ingresos-del-cliente-agrupado-por-proyecto.md — CORREGIDO

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:69` (`TaggedIncomesFromClient`).
- Filtro "Beneficiario" (cliente) — `app/views/accounting/reports/tagged_incomes_from_client.html.erb:5-8`; `app/controllers/accounting/reports_controller.rb:2937-2942`.
- Agrupación por proyecto con total por moneda — `app/views/accounting/reports/tagged_incomes_from_client.html.erb:28-66`; sólo ingresos (`income = true`) — `reports_controller.rb:2950-2951`.
- URL del figcaption — ruta `config/routes.rb:451`.

### Cambio 1 — Título duplicado
- Antes: `title: "Ingresos del Cliente Agrupado por Proyecto Ingresos del Cliente Agrupado por Proyecto"` y el mismo texto en `sidebar_label`.
- Después: `title`/`sidebar_label` = "Ingresos del Cliente Agrupado por Proyecto".
- Clasificación: INCORRECTO
- Evidencia: captura `reportes-contabilidad-ingresos-del-cliente-agrupado-por-proyecto-2.png` (título único); `_reports.html.erb:69`.
- Confianza: alta

## docs/reportes-de-contabilidad/reportes-por-categoria-de-etiqueta.md — REVISION_HUMANA

### Verificado sin cambios
- Sección de menú "Categorías de Proyecto" — `app/views/layouts/accounting/_reports.html.erb:78-89` (ocho reportes por categoría).
- Gastos mensuales por categoría — `app/views/accounting/reports/tagged_group_monthly_expenses.erb:5-28`; ruta `config/routes.rb:473`.
- Gastos acumulados por categoría — `app/views/accounting/reports/tagged_group_expenses.html.erb:5-19`; ruta `config/routes.rb:475`.
- Detalle por cuenta con rango de meses — `app/views/accounting/reports/tagged_group_monthly_expense.erb:5-36`; ruta `config/routes.rb:474`.
- Balance por categoría — `app/views/accounting/reports/tagged_group_balance.html.erb:5-18`; ruta `config/routes.rb:472`.
- Gastos por documento fuente y categoría — `app/views/accounting/reports/tagged_groups_grouped_expenses_by_docs.html.erb:5-30`; ruta `config/routes.rb:480`.
- Gastos por proveedor y categoría — `app/views/accounting/reports/tagged_expenses_to_vendor_by_tag_category.html.erb:5-15`; ruta `config/routes.rb:479`.

### Pendiente
- Las figuras 2 y 3 ilustran reportes **por proyecto/tag**, no por categoría: la captura 2 muestra "Gastos Mensuales por Proyecto sin IVA" con filtro "Proyecto" (`static/img/reportes-de-contabilidad/reportes-por-categoria-de-etiqueta-2.png`) y su figcaption apunta a `tagged_monthly_expenses` (`config/routes.rb:432`, reporte por tag); la captura 3 muestra "Balance del Proyecto sin IVA" y apunta a `tagged_balance` (`config/routes.rb:442`). Los reportes por categoría equivalentes son `tagged_group_monthly_expenses` (`:473`) y `tagged_group_balance` (`:472`). No se tocan imágenes ni figcaptions (PLAN §4); se requiere captura correcta.

### Pendiente (transversal)
- Varios documentos de este lote describen los mismos reportes que `gastos-*.md` / `gastos-por-proveedor-y-etiqueta.md` / `ingresos-etiquetados-de-cliente.md` con distinto vocabulario (proyecto vs etiqueta). No se consolidó: ambos grupos están enlazados desde `index.md` y `grupo-proyectos.md`/`grupo-etiquetas.md`; decisión del orquestador.
