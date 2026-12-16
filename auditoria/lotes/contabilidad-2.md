# Lote contabilidad-2 (3 documentos)

## docs/contabilidad/configuraciones.md — CORREGIDO

### Verificado sin cambios
- Pasos 1-2 (Contabilidad > Configuraciones) — `config/routes.rb:365` (`accounting_settings`), `app/views/accounting/accounting_settings/new.html.erb:1`
- Campos IVA por pagar (ventas) / IVA por cobrar (compras) — `new.html.erb:7-19` (`vat_to_pay` + `LiabilityUsedInSales`, `vat_to_charge` + `AssetUsedInPurchases`)
- Activo de inventario y costo de inventario; traslado activo → gasto al vender — `new.html.erb:21-33`, `app/models/invoice.rb:3760-3775`
- Cuenta de capital para cierre de resultados — `new.html.erb:35-37` (`equity_results`)
- Prioridades de centro de costo (6 combinaciones, defecto "Payment Term > Agency > Employee") — `app/controllers/accounting/accounting_settings_controller.rb:8-15`
- Cuentas de combustible (1 y 2), impuesto de combustible (1 y 2), impuestos extra 1-3 — `new.html.erb:67-114`
- Botón "Actualizar Configuraciones" — `new.html.erb:119` (`helpers.submit.update` con modelo `Settings`), `config/locales/es-DO.yml:401-403`

### Cambio 1 — La fecha de cierre también impide crear
- Antes: "Las transacciones con fecha anterior a esta fecha no podran ser editadas ni borradas."
- Después: "…no podran ser creadas, editadas ni borradas."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/entry.rb:88` (valida `validate_date` en crear y actualizar), `app/models/entry.rb:158` (`destroyable?` false antes de la fecha), `app/views/accounting/accounting_settings/new.html.erb:45` (pista `ForbidCreatingDataBeforeThisDate`)
- Confianza: alta

### Cambio 2 — La columna de serial se deriva del número de factura
- Antes: "Active esta opcion si necesita mostrar una columna con el numero de serie o correlativo interno en el libro de compras."
- Después: "…El serial se toma del numero de factura: la parte anterior al primer espacio o guion se usa como serial y el resto como numero de documento…"
- Clasificación: INCOMPLETO
- Evidencia: `app/views/accounting/accounting_settings/new.html.erb:115` (`InferSerialFromInvoiceNumberAndCreateColumn` + `InvoiceNumberMustHaveSpaceOrDash`), `app/jobs/purchase_ledger_report_job.rb:75`, `:302-310`
- Confianza: alta

### Pendiente
- Nada pendiente propio; los literales de los rótulos viven en Redis y no se validan contra YAML (no se registra como defecto).

## docs/contabilidad/conciliacion-bancaria.md — CORREGIDO

### Verificado sin cambios
- Contabilidad > Conciliaciones > Nueva Conciliación — `config/routes.rb:410-416`, `app/views/accounting/conciliations/index.html.erb:4`
- Campos Cuenta de banco / Mes / Año / Saldo inicial / Saldo final / Memo — `app/views/accounting/conciliations/_form.html.erb:3-61`
- Se puede guardar sin cuadrar y reeditar — `app/models/conciliation.rb:42-44` (`closable?` solo afecta al cierre)
- Cierre exige diferencia cero; "Des-cerrar" disponible al cerrar — `conciliation.rb:38-56`, `index.html.erb:39-40`
- Reporte con conciliadas / no conciliadas y saldos — `conciliations_controller.rb:189-211`, `app/views/accounting/conciliations/report.html.erb:20-40,124-197`
- Endpoints de la sección API (index, show, new, edit, create, update, destroy, conciliate, conciliate_action, close, unclose, report) — `config/routes.rb:410-416`, `conciliations_controller.rb:15-211`; DELETE responde 204 — `conciliations_controller.rb:114`

### Cambio 1 — El paso 3 se hace con un icono, no con un botón rotulado
- Antes: "entrar al boton de "Conciliar""
- Después: "entrar al icono de conciliar (el de la lista)"
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:38` (enlace solo con `fa_icon("list-ol")`, sin `title` ni texto)
- Confianza: alta

### Cambio 2 — El listado arranca desde el primer movimiento, no solo el periodo
- Antes: "El sistema muestra todas las transacciones de la cuenta de banco en Zauru para el periodo."
- Después: "…desde el primer movimiento registrado hasta el final del mes de la conciliacion, incluidas las de meses anteriores que sigan pendientes."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/conciliations_controller.rb:122-134` (`from = entries.minimum(:date)`, `to = end_of_month`), `:204-205` (el reporte arrastra no conciliadas con `date <= end_of_month`)
- Confianza: alta

### Cambio 3 — El botón de guardado se llama "Actualizar conciliación"
- Antes: "Haga clic en "Guardar Conciliacion""
- Después: "Haga clic en "Actualizar conciliación""
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/conciliations/conciliate.html.erb:21,128` (`helpers.submit.update` con modelo `Conciliation`), `config/locales/es-DO.yml:389,401-403`
- Confianza: alta

### Pendiente
- "Una vez cerrada, la conciliacion ya no se puede editar ni borrar": la interfaz oculta editar/borrar (`index.html.erb:34-35`) y `destroy` valida `closed` (`conciliation.rb:24-26,84-89`), pero `editable?` devuelve siempre `true` (`conciliation.rb:29-31`) y la ruta `update` existe (`config/routes.rb:410`). Se conserva; revisión humana.
- Payloads JSON de ejemplo de la sección API: no verificables sin servidor en ejecución; se conservan.

## docs/contabilidad/contabilidad-presupuestos-mensuales.md — CORREGIDO

### Verificado sin cambios
- Tres tipos de presupuesto y sus pestañas — `app/views/accounting/budgets/index.html.erb:3-7`, `config/routes.rb:396-409`
- Cuenta o grupo de cuenta, monto fijo o dinámico por porcentaje de otra cuenta/grupo — `app/views/accounting/budgets/_form.html.erb:70-141`, `app/models/budget.rb:88-123`
- Rubros en rojo al superar lo presupuestado — `app/views/accounting/budgets/show.html.erb:65`, `show_grouped.html.erb:54`
- Vista "Agrupado" y vista "Otros" — `budgets_controller.rb:63-241,245-337`, `show.html.erb:12,120`
- Presupuesto por etiqueta: sin mes, acumulado histórico, una etiqueta por presupuesto — `tagged_budgets/_form.html.erb:2-28`, `app/controllers/accounting/tagged_budgets_controller.rb:518-521`
- Presupuesto por categoría de etiqueta con etiqueta o subcategoría y gráfico jerárquico — `tag_category_budgets/_form.html.erb:45-52`, `config/routes.rb:400-404`
- Endpoints API de los tres tipos — `config/routes.rb:396-409`; DELETE responde 204 — `budgets_controller.rb:464-472`

### Cambio 1 — La primera pestaña no se llama "Mensuales"
- Antes: "3. Seleccionar la pestana "Mensuales"."
- Después: "3. Confirmar que esta seleccionada la pestana "Presupuestos" (la primera del listado)."
- Clasificación: INCORRECTO
- Evidencia: `budgets/index.html.erb:4` (`t("Budgets")` seleccionada por defecto; las otras dos son `TagCategoryBudgets` y `TaggedBudgets`), `tagged_budgets/index.html.erb:4-6`
- Confianza: alta

### Cambio 2 — El campo se llama "Tipo de presupuesto"
- Antes: "**Es ingreso**: active esta opcion si es un presupuesto de ingresos…"
- Después: "**Tipo de presupuesto**: indique si es un presupuesto de ingresos o de gastos…"
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/accounting/budgets/_form.html.erb:5-9` (leyenda `BudgetType`, radios ingresos/gastos), `budgets/show.html.erb:33-34`
- Confianza: alta

### Cambio 3 — El monto adicional se rotula "Otros", no "Extras"
- Antes: "**Extras**: monto adicional…" (2 apariciones) y "**Extras**: monto de imprevistos configurado."
- Después: "**Otros**: …"
- Clasificación: INCORRECTO
- Evidencia: `budgets/_form.html.erb:152`, `budgets/show.html.erb:118`, `tag_category_budgets/_form.html.erb:62`; ninguna vista de contabilidad usa el rótulo "Extras"
- Confianza: alta

### Cambio 4 — Se agrega un rubro por clic
- Antes: "Use los botones "+"…, "+2"…, o "+5"…"
- Después: "Use el boton "+" al final de la ultima fila para agregar un rubro adicional (se agrega uno por cada clic)."
- Clasificación: OBSOLETO
- Evidencia: `budgets/_form.html.erb:146` (un único botón `.add-budget-detail`), `app/assets/javascripts/accounting/budgets.js:213-219,327-333` (clona una fila por clic); no existe "+5" en vistas ni JS
- Confianza: alta

### Cambio 5 — "Duplicar" usa el mes posterior al último presupuesto del mismo tipo
- Antes: "…en el mes siguiente disponible (sin presupuesto existente) para el mismo tipo (ingreso o gasto)."
- Después: "…en el mes siguiente al ultimo mes que tenga presupuesto del mismo tipo (ingreso o gasto)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/budgets_controller.rb:476-483` (`used_dates.last >> 1`), `budgets/index.html.erb:44` (acción `duplicate`)
- Confianza: alta

### Pendiente
- "Al ver el detalle de un presupuesto, el sistema muestra: Agrupado / No agrupado": el detalle (`show`) lista una fila por rubro más una fila "Otros"; "Agrupado" y "Otros" son vistas aparte. Se conserva por corresponder a las capturas; revisión humana.
- Payloads JSON de ejemplo de las dos secciones API: no verificables sin servidor en ejecución; se conservan.

## Nota de estado
- `../baculo` presentaba `db/structure.sql` modificado antes de este lote; no se escribió nada en `../baculo`.
