# Lote reportes-de-contabilidad-2

10 documentos cortos. Código de referencia: `app/views/accounting/reports`,
`app/controllers/accounting/reports_controller.rb`, `app/views/layouts/accounting/_reports.html.erb`.

Menú del módulo (sidebar): `app/views/layouts/accounting/_reports.html.erb:38-98`
(cabeceras Fiscal / General / Expenses / CostCenters / Tags / TagCategories / SystemAudit).
Los literales de los rótulos vienen de Redis, por lo que se valida la **clave** usada.

## docs/reportes-de-contabilidad/gastos-etiquetados-a-proveedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Contabilidad > Reportes > Gastos Etiquetados a Proveedor" — `app/views/layouts/accounting/_reports.html.erb:68` (`t('TaggedExpensesToVendor')`).
- "gastos asociados a un proveedor (beneficiario), agrupados por etiqueta" — `app/views/accounting/reports/tagged_expenses_to_vendor.html.erb:47-49` (un `<h3>` por etiqueta), `app/controllers/accounting/reports_controller.rb:2905-2918` (aísla por `payee` y agrupa por `tagging_entries.tag_id`).
- parámetro Beneficiario — vista `:6-9` con `select_tag "payee_id"`; controlador `:2901-2904` (solo beneficiarios con gastos etiquetados).
- parámetro Etiqueta opcional — vista `:12-15` (`prompt: t('All')`); controlador `:2907-2910` sólo asigna `@tag` si llega `tag_id`, `@tag` nulo = todas.
- Título visible incluye "NoVAT": no contradice el doc (no afirma nada sobre IVA).

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/gastos-fiscales-mensuales.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Expenses > Gastos Fiscales Mensuales" — `app/views/layouts/accounting/_reports.html.erb:43` (`t('MonthlyFiscalExpenses')`).
- Parámetros "año y mes de inicio" + "cantidad de meses" — `app/views/accounting/reports/monthly_fiscal_expenses.html.erb:8-18` (selects `month`, `year`, `months` 1..12); controlador `app/controllers/accounting/reports_controller.rb:1744-1750`.
- "transacciones que tienen factura asociada" — controlador `:1753` y `:1757` (`entries.invoice` no nulo y no vacío, `payee_id` no nulo).
- "moneda local de la entidad" — controlador `:1753` y `:1764` filtran `accounts.currency_id = selected_entity.currency_id`; vista `:54` usa `selected_entity.currency.prefix`.
- "agrupados por proveedor" — vista `:45-56` (columna Vendor + porcentaje), controlador `:1791` ordena por porcentaje.

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/gastos-mensuales-por-etiqueta.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `app/views/layouts/accounting/_reports.html.erb:60` (`t('TaggedMonthlyExpenses')`).
- Parámetros "Mes y año", "Etiqueta", "Agrupado" — `app/views/accounting/reports/tagged_monthly_expenses.html.erb:8-9` (month/year), `:16` (tag), `:12` (`modern_form_boolean_tag "grouped"`).
- "Agrupado … por grupo de cuenta" — controlador `app/controllers/accounting/reports_controller.rb:1360` (`@grouped`) y `:1387`/`:1410` agrupan por `account_group_id`.
- "gastos de un mes específico" — controlador `:1356-1357` (`beginning_of_month..end_of_month`).
- Columnas Gasto / Cantidad / Monto + total — vista `:48-52`, `:74-82`.

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/gastos-mensuales-por-proveedor-y-cuenta.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Expenses > Gastos Mensuales por Proveedor y Cuenta" — `app/views/layouts/accounting/_reports.html.erb:44` (`t('MonthlyExpensesByVendorAndAccount')`).
- Parámetros "año y mes de inicio" + "cantidad de meses" — `app/views/accounting/reports/monthly_expenses_by_vendor_and_account.html.erb:8-15`.
- Desglose por cuenta y por proveedor — vista `:42-52` (columnas Account, Vendor, Amount, Percentage).
- figcaption a `/accounting/reports/monthly_expenses_by_vendor_and_account` — coincide con `config/routes.rb:436`.

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/gastos-mensuales-por-proyecto.md — CORREGIDO

### Verificado sin cambios
- figcaption apunta a `/accounting/reports/tagged_monthly_expenses` (línea 29 del doc), ruta existente — `config/routes.rb:432`.
- Filtro por mes concreto — controlador `app/controllers/accounting/reports_controller.rb:1356-1357,1390-1391`.
- Columnas y total: "nombre del gasto, cantidad, monto, suma total" — vista `app/views/accounting/reports/tagged_monthly_expenses.html.erb:48-49,65-69,74-82` (el reporte agrega por cuenta de gasto, no lista asientos uno por uno).

### Cambio 1 — No es un listado de transacciones, es un resumen por cuenta de gasto
- Antes: "lista todas las transacciones que se han realizado en un proyecto específico, en un mes específico."
- Después: "resume los gastos de un proyecto específico (su etiqueta) dentro de un mes específico."
- Clasificación: INCORRECTO
- Evidencia: vista `tagged_monthly_expenses.html.erb:56-71` (una fila por cuenta o grupo de gasto con cantidad y monto, no una fila por asiento); controlador `:1390`, `:1409-1410` y `:1413` (sumas agrupadas por `account`/`account_group_id`).
- Confianza: alta.

### Cambio 2 — Los filtros no son rango de fechas ni agrupación "por categorías"
- Antes: "aparecerá varias casillas para seleccionar el nombre del proyecto, de que fecha a que fecha aparecerá el reporte y si se quiere agrupar por categorías la información."
- Después: "aparecerán varias casillas para seleccionar el mes y el año, la etiqueta que corresponde al proyecto y si se quiere agrupar la información por grupo de cuenta."
- Clasificación: INCORRECTO
- Evidencia: vista `tagged_monthly_expenses.html.erb:6-18` (solo mes+año, etiqueta y casilla "Grouped"; no hay rango de fechas); controlador `:1360` `@grouped` y `:1387`/`:1410` agrupa por `account_group_id`.
- Confianza: alta (doble evidencia vista + controlador).

### Pendiente
- Paso 3 "Hacer click en Gastos Mensual por Proyectos": el menú usa `t('TaggedMonthlyExpenses')` (`_reports.html.erb:60`), cuyo literal vive en Redis y no se puede leer; el documento comparte acción con `gastos-mensuales-por-etiqueta.md` (misma URL de captura). Revisar si el rótulo real dice "…por Etiqueta" y si ambos documentos deben consolidarse; se conserva por decisión del plan (duda = no borrar) y porque `grupo-proyectos.md:14` enlaza a este archivo.

## docs/reportes-de-contabilidad/gastos-por-categoria-de-beneficiario.md — CORREGIDO

### Verificado sin cambios
- Menú "Tags > Gastos por Categoría de Beneficiario" — `app/views/layouts/accounting/_reports.html.erb:73` (`t('TaggedExpensesByPayeeCategory')`).
- Parámetro único "Categoría de beneficiario" — `app/views/accounting/reports/tagged_expenses_by_payee_category.html.erb:6-9`.

### Cambio 1 — El agrupamiento estaba invertido
- Antes: "¿Quiere saber cómo se reparte su gasto entre las distintas categorías de beneficiarios…? Este reporte le muestra los gastos asociados a una etiqueta (tag), agrupados por categoría de beneficiario."
- Después: "¿Quiere saber cuánto gastó con un tipo de beneficiario puntual…? Este reporte le muestra los gastos de una categoría de beneficiario, agrupados por etiqueta (tag)."
- Clasificación: INCORRECTO
- Evidencia: vista `:6-9` (filtro por `payee_category_id`) y `:28-29` (`<h3>` por etiqueta); controlador `app/controllers/accounting/reports_controller.rb:4768-4789` filtra por categoría y agrupa por `tagging_entries.tag_id`.
- Confianza: alta.

### Cambio 2 — Cierre ajustado al alcance real (una categoría a la vez)
- Antes: "Con esta vista puede identificar rápidamente a qué tipo de beneficiario se va su dinero y evaluar si el reparto es el que esperaba."
- Después: "Con esta vista puede ver en qué etiquetas se concentra el gasto de esa categoría de beneficiario y evaluar si el reparto es el que esperaba."
- Clasificación: INCORRECTO
- Evidencia: igual que el cambio 1 (el reporte no compara categorías entre sí).
- Confianza: alta.

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/gastos-por-proveedor-y-etiqueta.md — CORREGIDO

### Verificado sin cambios
- Menú "Tags > Gastos por Proveedor y Etiqueta" — `app/views/layouts/accounting/_reports.html.erb:65` (`t('TaggedExpensesByVendor')`).
- "gastos asociados a una etiqueta, agrupados por proveedor (beneficiario)" — vista `app/views/accounting/reports/tagged_expenses_by_vendor.html.erb:31-45`; controlador `app/controllers/accounting/reports_controller.rb:2062-2071`.
- Parámetro Etiqueta — vista `:8`; `config/routes.rb:440`.
- figcaption a `/accounting/reports/tagged_expenses_by_vendor` coincide con la ruta.

### Cambio 1 — El reporte no filtra por mes ni año
- Antes: "- Opcionalmente por mes y año."
- Después: "- El reporte acumula todos los movimientos de la etiqueta elegida; no tiene filtro por mes ni por año."
- Clasificación: INCORRECTO
- Evidencia: vista `tagged_expenses_by_vendor.html.erb:4-14` (único filtro: `tag`); controlador `:2061-2156` no lee `params[:year]` ni `params[:month]` ni filtra por `entries.date` (la variante mensual es otra acción, `monthly_tagged_expenses_by_vendor`, `:2160`).
- Confianza: alta (doble evidencia).

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/grupo-auditoria-del-sistema.md — CORREGIDO

### Verificado sin cambios
- Enlace y destino existentes — `docs/reportes-de-contabilidad/verificacion-de-transacciones-del-mes-de-creacion.md`; ruta `config/routes.rb:489`.
- Sección del menú "SystemAudit" — `app/views/layouts/accounting/_reports.html.erb:93`.

### Cambio 1 — La descripción atribuía un filtro de verificación que el reporte no aplica
- Antes: "Muestra qué transacciones creadas en el mes quedaron verificadas en una cuenta."
- Después: "Muestra las transacciones de una cuenta en un mes, con su estado de verificación y su saldo."
- Clasificación: INCORRECTO
- Evidencia: controlador `app/controllers/accounting/reports_controller.rb:5042-5049` filtra por `entries.date` del mes y por cuenta, sin condición de `verified`; vista `app/views/accounting/reports/verified_within_created_at_month.html.erb:47` (columna Verified) y `:60` (Balance); además el controlador `:5042` usa la fecha del asiento, no `created_at`.
- Confianza: alta.

### Pendiente
- La sección "SystemAudit" del menú tiene además "FixAccountsWithWrongValue" y "UnbalancedEntries" (`_reports.html.erb:96-97`) sin documento enlazado; completar requiere documentación nueva, fuera de las reglas del plan.

## docs/reportes-de-contabilidad/grupo-beneficiarios.md — SIN_CAMBIOS

### Verificado sin cambios
- "Movimientos de Beneficiario en Cuenta" — enlace existente; vista `app/views/accounting/reports/payee_movements_in_account.html.erb:6-15` (filtros cuenta + beneficiario), listado con saldo corrido `:39-52`; ruta `config/routes.rb:449`.
- "Pagos Pendientes de un Beneficiario … partidas no reconciliadas" — controlador `app/controllers/accounting/reports_controller.rb:2532` (solo cuentas conciliables) y `:2536-2538` (beneficiarios con asientos `reconciliation_id` nulo); vista `unpaid_payments_of_payee.html.erb:6-15`.
- Enlace a `pagos-pendientes-de-un-beneficiario.md` existente en el directorio.

### Pendiente
- `unpaid_payments_of_payee` lista los asientos del beneficiario sin volver a filtrar por `reconciliation_id` (`reports_controller.rb:2546`), aunque el selector de beneficiarios sí se limita a no reconciliados. La frase del doc es defendible; se conserva.

## docs/reportes-de-contabilidad/grupo-categorias-de-etiquetas.md — SIN_CAMBIOS

### Verificado sin cambios
- Sección del menú "TagCategories" — `app/views/layouts/accounting/_reports.html.erb:78-88`.
- Enlace a `reportes-por-categoria-de-etiqueta.md` existente; su descripción ("resultados consolidados de un área o departamento usando sus categorías de etiqueta") coincide con el contenido de ese documento y con la acción `tagged_group_monthly_expenses` (`app/views/accounting/reports/tagged_group_monthly_expenses.erb:14-19`, filtro por `tag_category`).

### Pendiente
- Ninguno.
