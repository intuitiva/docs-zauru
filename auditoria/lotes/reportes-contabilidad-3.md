# Lote reportes-contabilidad-3

Menú de reportes: `app/views/layouts/accounting/_reports.html.erb:1-99`. Navegación principal: `app/views/layouts/_navigation.erb:56-69`. Rutas: `config/routes.rb:453-491`. Los literales de los rótulos viven en Redis (`config/initializers/i18n_backend.rb:71`); se valida la clave usada.

## docs/reportes-de-contabilidad/grupo-estados-financieros-y-libros.md — CORREGIDO

### Verificado sin cambios
- Los 12 enlaces resuelven a archivos existentes (`docs/reportes-de-contabilidad/`).
- "Libro de Ventas Consolidado … agrupadas por serie": `app/views/accounting/reports/consolidated_sales_ledger.html.erb:75-76,95-96`.
- "Libro de Ventas Diario … un día específico": `app/views/accounting/reports/daily_sales_ledger.html.erb:6-8`.
- "Balanza de Comprobación … debe, haber y saldos": `app/views/accounting/reports/trial_balance.html.erb:47-52`.
- "Estado de Resultados Categorizado … por categorías": `app/controllers/accounting/reports_controller.rb:5786-5806`.

### Cambio 1 — El Estado de Resultados estándar no agrupa por categoría
- Antes: "Desglosa ingresos y gastos por categoría y muestra el resultado del período."
- Después: "Desglosa ingresos, costos y gastos por cuenta y muestra el resultado del período."
- Clasificación: INCORRECTO
- Evidencia: una fila por cuenta en `app/views/accounting/reports/profit_loss.html.erb:75-82`; orden por grupo de cuenta, no agrupación, en `app/controllers/accounting/reports_controller.rb:533-537`.
- Confianza: alta (coincide con `auditoria/lotes/reportes-contabilidad-1.md:101-106`).

### Pendiente
- El grupo no enlaza "Balance General Categorizado" ni "Balance General en Moneda Local", que sí son entradas del menú (`app/views/layouts/accounting/_reports.html.erb:5-6`); documentarlos excede este lote.

## docs/reportes-de-contabilidad/grupo-etiquetas.md — CORREGIDO

### Verificado sin cambios
- Los 8 enlaces resuelven a archivos existentes.
- "Ingresos Etiquetados de Cliente … ingresos de un cliente agrupados por etiqueta": `app/controllers/accounting/reports_controller.rb:2944-2951`, `app/views/accounting/reports/tagged_incomes_from_client.html.erb:25-27`.
- "Gastos por Proveedor y Etiqueta … por proveedor": `app/controllers/accounting/reports_controller.rb:2062-2071`.
- "Gastos Etiquetados a Proveedor … por etiqueta": `app/controllers/accounting/reports_controller.rb:2905-2918`.
- "Gastos Mensuales por Etiqueta": `app/views/accounting/reports/tagged_monthly_expenses.html.erb:8-16`; "Gastos Acumulados por Etiqueta" sin límite de fechas y con agrupación opcional por grupo de cuenta: `app/controllers/accounting/reports_controller.rb:1878-1902`.

### Cambio 1 — Gastos por Categoría de Beneficiario agrupa por etiqueta, no por categoría
- Antes: "Agrupa los gastos de una etiqueta por categoría de beneficiario."
- Después: "Agrupa por etiqueta los gastos de una categoría de beneficiario."
- Clasificación: INCORRECTO
- Evidencia: filtro `payee_category_id` en `app/controllers/accounting/reports_controller.rb:4773-4775`; encabezado por etiqueta en `app/views/accounting/reports/tagged_expenses_by_payee_category.html.erb:28-29`.
- Confianza: alta.

### Cambio 2 — Gastos Agrupados por Documento Fuente no agrupa por documento
- Antes: "Agrupa los gastos de una etiqueta por número de factura o documento fuente."
- Después: "Lista los gastos de una etiqueta con su número de factura o documento fuente."
- Clasificación: INCORRECTO
- Evidencia: una fila por partida en `app/views/accounting/reports/tagged_grouped_expenses_by_docs.html.erb:67-78`; sin `group_by` en `app/controllers/accounting/reports_controller.rb:2354`.
- Confianza: alta (coincide con `auditoria/lotes/reportes-contabilidad-2.md:178-183`).

## docs/reportes-de-contabilidad/index.md — CORREGIDO

### Verificado sin cambios
- Los 8 enlaces a grupos resuelven a archivos existentes.
- Descripciones de Proyectos, Gastos, Etiquetas, Categorías de etiquetas, Beneficiarios y General coinciden con el contenido de cada grupo (`docs/reportes-de-contabilidad/grupo-proyectos.md:7-18`, `grupo-gastos.md:7-10`, `grupo-etiquetas.md:7-16`, `grupo-categorias-de-etiquetas.md`, `grupo-beneficiarios.md:7-10`, `grupo-general.md:7-9`).

### Cambio 1 — Auditoría del sistema no filtra por verificación
- Antes: "Verificación de transacciones creadas en el mes."
- Después: "Transacciones de una cuenta en el mes, con su estado de verificación y su saldo."
- Clasificación: INCORRECTO
- Evidencia: consulta por mes y cuenta, sin condición de `verified`, en `app/controllers/accounting/reports_controller.rb:5044-5049`; columnas Verified y Balance en `app/views/accounting/reports/verified_within_created_at_month.html.erb:47-60`.
- Confianza: alta.

## docs/reportes-de-contabilidad/libro-de-compras.md — CORREGIDO

### Verificado sin cambios
- Menú "Contabilidad > Reportes > Libro de compras": `app/views/layouts/accounting/_reports.html.erb:17`, ruta `config/routes.rb:458`.
- Solo mes y año: `app/views/accounting/reports/purchase_ledger.html.erb:5-20`.
- Generación en segundo plano con porcentaje de avance: `app/controllers/accounting/reports_controller.rb:3686-3712`, `app/views/accounting/reports/purchase_ledger.html.erb:34-35`.
- Excel real: `app/views/accounting/reports/purchase_ledger.html.erb:65-67`, `app/views/accounting/reports/purchase_ledger.xls.erb`.
- Cuentas de combustible/impuestos extra configuradas en Configuraciones: `app/views/accounting/accounting_settings/new.html.erb:67-111`, `docs/contabilidad/configuraciones.md:69-88`.

### Cambio 1 — El reporte no incluye documentos sin proveedor o sin número de documento
- Antes: "Es un reporte fiscal que lista todas las compras y gastos del mes."
- Después: "…lista las compras y gastos del mes que tienen proveedor y número de documento."
- Clasificación: INCORRECTO
- Evidencia: `with_purchase_ledger_invoice` exige `payee_id` y `invoice` no vacío (`app/jobs/purchase_ledger_report_job.rb:173-177`) y se aplica a todas las categorías (`:352`, `:403`, `:436`, `:470`, `:506`, `:536`, `:554`).
- Confianza: alta (doble evidencia: filtro + comentario del propio job).

### Cambio 2 — Faltaban columnas del reporte
- Antes: lista de 7 campos (documento, NIT, nombre, monto, IVA, impuestos extra, total).
- Después: se agregan fecha/tipo/referencia, importaciones y exentas, pequeño contribuyente, combustible e impuesto al combustible; "impuestos extra" acotado a los configurados (hasta tres).
- Clasificación: INCOMPLETO
- Evidencia: encabezados en `app/views/accounting/reports/purchase_ledger.html.erb:76-105`; configuración opcional de columnas en `app/jobs/purchase_ledger_report_job.rb:138-149`.
- Confianza: alta.

### Cambio 3 — La generación siempre es asíncrona
- Antes: "Para meses con muchas transacciones, el reporte se genera en segundo plano."
- Después: "el reporte se genera en segundo plano… permitirá consultarlo en pantalla y descargar el Excel."
- Clasificación: CONDICIONAL
- Evidencia: si no hay reporte listo siempre se crea uno y se encola (`app/controllers/accounting/reports_controller.rb:3693-3712`, `:5625-5634`).
- Confianza: alta.

### Pendiente
- El título visible agrega la clave `NoVAT` (`app/views/accounting/reports/purchase_ledger.html.erb:1`); el literal está en Redis y no se pudo verificar.

## docs/reportes-de-contabilidad/libro-de-ventas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta: `app/views/layouts/accounting/_reports.html.erb:8`, `config/routes.rb:454`.
- Mes y año + agencia en el formulario: `app/views/accounting/reports/sales_ledger.html.erb:5-20`.
- Excel real con los mismos filtros: `app/views/accounting/reports/sales_ledger.html.erb:36`, `app/views/accounting/reports/sales_ledger.xls.erb`.
- Columnas productos, servicios, exportaciones, IVA, exentas y total: `app/views/accounting/reports/sales_ledger.html.erb:57-66`; totales en `:216-232`.
- Solo facturas emitidas y afectas del mes: `app/controllers/accounting/reports_controller.rb:3049-3055`.

### Cambio 1 — Las notas de crédito no son una columna por factura
- Antes: "Aquí se registran … todas las ventas e ingresos … con el detalle de IVA débito fiscal y notas de crédito de cada factura" + campo "Notas de credito asociadas".
- Después: se registran las facturas emitidas y sus notas de crédito; las notas de crédito del mes se listan como filas adicionales al final, con montos negativos.
- Clasificación: INCORRECTO
- Evidencia: segundo bloque de filas para notas de crédito en `app/views/accounting/reports/sales_ledger.html.erb:172-190`; consulta independiente en `app/controllers/accounting/reports_controller.rb:3296-3299`.
- Confianza: alta.

### Cambio 2 — La agencia no inicia en "todas"
- Antes: "**Agencia** (opcional): filtrar por agencia especifica."
- Después: se aclara que al ingresar se muestra la primera agencia de punto de venta y que hay una opción para incluir todas.
- Clasificación: CONDICIONAL
- Evidencia: agencia por defecto en `app/controllers/accounting/reports_controller.rb:3016-3037`; opción "All" en `app/views/accounting/reports/sales_ledger.html.erb:16-19`.
- Confianza: alta.

### Pendiente
- Ninguno.

## docs/reportes-de-contabilidad/libro-diario.md — CORREGIDO

### Verificado sin cambios
- "Contabilidad > Transacciones": `app/views/layouts/_navigation.erb:65`, ruta `config/routes.rb:384`.
- Listado con DataTables, ordenable por ID, partida, referencia, fecha, beneficiario, cuenta y monto: `app/views/accounting/entries/index.html.erb:33-51`, `app/assets/javascripts/accounting/entries.js:279-287`.
- Reporte mensual con una fila por partida y otra por cuenta: `app/views/accounting/reports/daily_ledger_datatables.json.jbuilder:41,44,99,104-114`.
- Columnas del reporte (fecha, referencia, código, cuenta, concepto, debe, haber, segunda moneda, tipo de cambio): `app/views/accounting/reports/daily_ledger.html.erb:40-49`.
- Excel generado en segundo plano: `app/controllers/accounting/reports_controller.rb:3967-3978`.
- JSON de ejemplo coincide con el jbuilder (`zid`, `date`, `reference`, `code`, `account`, `memo`, `owe`, `have`, `second_currency`, `exchange_rate`): `app/views/accounting/reports/daily_ledger_datatables.json.jbuilder:104-114`.

### Cambio 1 — Parámetros de Transacciones no son "mes y año"
- Antes: "**Mes y año**: mes a reportar."
- Después: "**Desde** y **Hasta**… filtra por fecha del asiento o de creación; **Etiqueta** y **tipo de transacción** opcionales (Todos, Ingresos, Egresos o Transferencias)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/entries/index.html.erb:4-27`; filtros en `app/controllers/accounting/entries_controller.rb:31-46`.
- Confianza: alta.

### Cambio 2 — Las columnas listadas no son las de Transacciones
- Antes: "Numero de documento / Cuenta debitada / Cuenta acreditada / Debe-Haber en moneda local y extranjera / Numero de factura."
- Después: ID y número de partida, referencia, fecha, beneficiario, cuenta de origen y destino, monto, estado de auditoría/verificación/conciliación.
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/entries/index.html.erb:33-51`.
- Confianza: alta.

### Cambio 3 — "Versiones" mezclaba la pantalla con reportes aparte
- Antes: "Libro diario estandar / Libro diario consolidado / Descarga Excel" como versiones del mismo reporte.
- Después: se separa Transacciones, reporte Libro Diario (mes y año, con sus columnas) y reporte Libro Diario Consolidado, con el Excel asíncrono.
- Clasificación: INCORRECTO
- Evidencia: `DailyLedger` y `ConsolidatedDailyLedger` son entradas independientes del menú (`app/views/layouts/accounting/_reports.html.erb:15-16`); columnas del reporte en `app/views/accounting/reports/daily_ledger.html.erb:40-49`.
- Confianza: alta.

### Pendiente
- La captura apunta a `/accounting/entries` (pantalla de Transacciones) mientras los parámetros y columnas descritos corresponden al reporte `/accounting/reports/daily_ledger` (`config/routes.rb:462`). No se borra ni se cambia la imagen/figcaption; requiere captura nueva.

## docs/reportes-de-contabilidad/libro-mayor.md — CORREGIDO

### Verificado sin cambios
- Pasos "Contabilidad > Cuentas > cuenta > pestaña Balance": `app/views/layouts/_navigation.erb:61`, `app/views/accounting/accounts/balance.html.erb:3-8`, ruta `config/routes.rb:376`.
- Columnas de la pestaña (fecha, beneficiario, débito, crédito, saldo): `app/views/accounting/accounts/balance.html.erb:20-25`.
- Orden del más reciente al más antiguo: `app/controllers/accounting/accounts_controller.rb:258-269`.
- Reporte mensual con saldo anterior y movimientos: `app/views/accounting/reports/general_ledger.html.erb:73-82,111-119`.
- Reporte diario por cuenta: `app/views/accounting/reports/daily_general_ledger.html.erb:77-82,94`.
- Generación en segundo plano y Excel: `app/controllers/accounting/reports_controller.rb:4884-4912`, `app/views/accounting/reports/general_ledger.html.erb:63-67`, `app/views/accounting/reports/daily_general_ledger.html.erb:68-69`.

### Cambio 1 — La pestaña Balance no es un reporte mensual
- Antes: "El reporte muestra el movimiento de cada cuenta contable durante el mes, con su saldo inicial, movimientos del mes y saldo final…"
- Después: la pestaña muestra todos los movimientos con saldo corrido y sin filtro de mes; para el corte mensual se indica Contabilidad > Reportes > Libro Mayor.
- Clasificación: INCORRECTO
- Evidencia: sin parámetros de fecha en `app/views/accounting/accounts/balance.html.erb:3-8`; consulta sin filtro de mes en `app/controllers/accounting/accounts_controller.rb:261-269`.
- Confianza: alta.

### Cambio 2 — "Versiones" son dos reportes del menú y siempre asíncronos
- Antes: "Libro mayor mensual: acumulado del mes / Libro mayor diario… / Ambas versiones se generan asincronamente para meses con alto volumen."
- Después: se describe el contenido mensual (saldo anterior, movimientos y saldo final), se agrega la descarga Excel y se aclara que la generación en segundo plano es siempre.
- Clasificación: INCORRECTO + CONDICIONAL
- Evidencia: `GeneralLedger` y `DailyGeneralLedger` como entradas independientes (`app/views/layouts/accounting/_reports.html.erb:18-19`); cola obligatoria al no haber caché (`app/controllers/accounting/reports_controller.rb:4887-4912`).
- Confianza: alta.

### Pendiente
- El texto dice "pestaña Balance", pero la vista usa la clave `AccountBalance` (`app/views/accounting/accounts/balance.html.erb:6`), distinta de `Balance` (columna). El literal está en Redis; no se pudo confirmar.

## docs/reportes-de-contabilidad/mayor-por-cuenta.md — PENDIENTE

### Pendiente
- El archivo **no existe** en el repositorio: `ls docs/reportes-de-contabilidad` no lo lista (49 archivos) y `git log --all --diff-filter=D -- docs/reportes-de-contabilidad` no registra ese nombre. No se crea documentación nueva (regla 3 del plan). Posible destino: `libro-mayor.md` (ya cubierto en este lote).

## docs/reportes-de-contabilidad/movimientos-por-cuenta.md — PENDIENTE

### Pendiente
- El archivo **no existe**: ausente del listado del directorio y sin historial de borrado en git. Candidatos existentes en el mismo módulo: `movimientos-de-beneficiario-en-cuenta.md` y `movimientos-en-cuentas-de-proyecto.md`, no incluidos en este encargo para no invadir otros lotes.

## docs/reportes-de-contabilidad/partidas-contables-por-etiqueta.md — PENDIENTE

### Pendiente
- El archivo **no existe**: ausente del listado del directorio y sin historial de borrado en git. No hay documento equivalente con ese título en `docs/reportes-de-contabilidad`; el más cercano es `reportes-por-categoria-de-etiqueta.md`, fuera de este encargo.

## Notas de lote
- `git diff --check` sin errores en los 7 archivos tocados.
- `git -C ../baculo status --short` muestra `M db/structure.sql` con fecha anterior a este lote; no proviene de estas lecturas. No se modificó nada en `../baculo`.
