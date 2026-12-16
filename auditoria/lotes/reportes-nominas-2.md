# Lote reportes-nóminas 2

Menú verificado una vez para todo el lote: `app/views/layouts/payroll/_reports.html.erb:1-45` (bloques Pieceworks, PayrollRuns, Incidents, SystemAudit) y `config/routes.rb` (namespace payroll). Todos los reportes del lote existen y cuelgan de "Nominas > Reportes".

## docs/reportes-de-nominas/altas-y-bajas-de-empleados-por-rango-de-fechas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Nominas > Reportes > Altas y Bajas…" — `_reports.html.erb:25`
- Filtro "Rango de fechas" (StartDate/EndDate) — `employees_hires_and_terminations_by_date_range.html.erb:3-20`
- Exportación Excel (XLS) — `employees_hires_and_terminations_by_date_range.html.erb:35`
- Tablas de altas y bajas con fecha de inicio y de terminación — `employees_hires_and_terminations_by_date_range.html.erb:42-102`
- Cálculo: altas por `start_date` en rango; bajas por `close_date` o `termination_date` en rango — `payroll/reports_controller.rb:1136-1141`

## docs/reportes-de-nominas/cantidades-diarias-de-destajo-por-empleado-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `_reports.html.erb:10`
- Filtro "Rango de fechas" y "Ubicación" — `daily_pieceworks_employees_quantities_between_dates.html.erb:16-31`
- Exportación Excel (XLS) — `daily_pieceworks_employees_quantities_between_dates.html.erb:55`
- Matriz empleado × tipo de destajo con una columna por fecha y totales — `daily_pieceworks_employees_quantities_between_dates.html.erb:61-107`

### Cambio 1 — Falta un filtro: columna de ubicación
- Antes: parámetros "Rango de fechas" y "Ubicación".
- Después: se agrega "- Columna de ubicación (por ubicación del destajo o por la ubicación actual del empleado)."
- Clasificación: INCOMPLETO
- Evidencia: `daily_pieceworks_employees_quantities_between_dates.html.erb:6-13` (dos opciones de `location_column_type`), `:42`
- Confianza: alta

## docs/reportes-de-nominas/contratos-por-vencer.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `_reports.html.erb:24`
- Parámetro "Días (de 1 a 30)": selector `1..30` y recorte del controlador — `work_contracts_expiring_soon.html.erb:8`, `reports_controller.rb:1098`
- Exportación Excel (XLS) — `work_contracts_expiring_soon.html.erb:25`
- "Solo contratos activos con fecha de terminación": filtro `active: true`, rango de `termination_date`, `contract_term_type_id: 2` — `reports_controller.rb:1099-1103`; la fecha de terminación solo existe para tipo 2 (`FixedTerm`) — `app/models/work_contract.rb:8-12,33,147`
- Confianza: alta (doble evidencia: controlador + modelo)

## docs/reportes-de-nominas/costos-de-destajos-en-corrida-de-nomina.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `_reports.html.erb:16`
- Parámetros "Corrida de nomina" y "Ubicación" — `payroll_run_pieceworks_costs.html.erb:6-14`
- "Solo corridas aprobadas" — `reports_controller.rb:400` (`where(approved: true)`) y `payroll_run_pieceworks_costs.html.erb:8` (`@approved_payroll_runs`)
- Desglose por tipo de tarea agrupado y sumado — `reports_controller.rb:405-408`, `payroll_run_pieceworks_costs.html.erb:59-91`
- Exportación Excel (XLS) — `payroll_run_pieceworks_costs.html.erb:43`

## docs/reportes-de-nominas/costos-semanales-de-destajos.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `_reports.html.erb:5`
- Parámetros "Semana" y "Ubicación"; encabezado muestra el lunes-domingo de la semana — `weekly_pieceworks_costs.html.erb:6-14,25-27`, `reports_controller.rb:130-155`
- Tabla de tipos agrupados por grupo de destajo con subtotales y total — `weekly_pieceworks_costs.html.erb:50-83`
- Exportación Excel (XLS) — `weekly_pieceworks_costs.html.erb:35`

## docs/reportes-de-nominas/destajos-empleados-por-fecha.md — CORREGIDO

### Verificado sin cambios
- Menú y ruta — `_reports.html.erb:9`
- Filtros "Rango de fechas" y "Ubicación" — `pieceworks_employees_per_date.html.erb:21-31`
- Exportación Excel (XLS) — `pieceworks_employees_per_date.html.erb:55`
- Matriz empleado × tipo con subcolumnas Cantidad/Valor y total por fila — `pieceworks_employees_per_date.html.erb:67-101`

### Cambio 1 — Celdas muestran cantidad y valor, no solo el valor
- Antes: "cada celda muestra el valor total que esa persona acumuló".
- Después: "cada celda muestra la cantidad y el valor que esa persona acumuló en el rango de fechas".
- Clasificación: INCOMPLETO
- Evidencia: `pieceworks_employees_per_date.html.erb:73-76,86-87`
- Confianza: alta

### Cambio 2 — Falta un filtro: columna de ubicación
- Antes: parámetros "Rango de fechas" y "Ubicación".
- Después: se agrega "- Columna de ubicación (por ubicación del destajo o por la ubicación actual del empleado)."
- Clasificación: INCOMPLETO
- Evidencia: `pieceworks_employees_per_date.html.erb:6-13,42`
- Confianza: alta

## docs/reportes-de-nominas/destajos-sin-partida-contable.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `_reports.html.erb:39`
- Lista de destajos sin partida contable, con ID, notas, fecha, monto, supervisor y ubicación — `missing_entry_in_pieceworks.html.erb:9-36`, `reports_controller.rb:823-828`
- "Corregir" genera las partidas faltantes de todos los destajos listados: el arreglo usa la misma condición sin entrar en vigencia que el listado — `missing_entry_in_pieceworks.html.erb:38`, `reports_controller.rb:831-836`
- Reporte sin filtros, como describe el documento — `missing_entry_in_pieceworks.html.erb:1-40`

### Pendiente
- El comentario de captura pide `.btn-corregir`, clase que no existe (el botón usa `class: "button"`) — `missing_entry_in_pieceworks.html.erb:38`. Es solo metadato de captura; no se tocan imágenes.

## docs/reportes-de-nominas/empleados-por-tarea-por-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú — `_reports.html.erb:8`
- Parámetros "Tipo de destajo", "Ubicación" y "Rango de fechas" — `employees_per_task_per_date.html.erb:6-28`, `reports_controller.rb:230-264`
- Detalle con destajo, empleado, fecha, cantidad, valor unitario y valor — `employees_per_task_per_date.html.erb:65-72,85-88`
- Exportación Excel (XLS) — `employees_per_task_per_date.html.erb:55`

## docs/reportes-de-nominas/grupo-auditoria-del-sistema.md — CORREGIDO

### Verificado sin cambios
- Las seis entradas del grupo corresponden a los seis reportes del bloque "SystemAudit" — `_reports.html.erb:38-43`
- Todos los enlaces del grupo apuntan a documentos existentes en `docs/reportes-de-nominas/`
- "Destajos Sin Partida Contable" — `missing_entry_in_pieceworks.html.erb:9-36`

### Cambio 1 — "Total de Pago Sin Conciliar" no se compara con partidas contables
- Antes: "Compara el total de pago de las nóminas contra las partidas contables y muestra la diferencia."
- Después: "Recalcula el total de pago de cada nómina a partir de sus conceptos y lo compara con el total guardado, mostrando la diferencia."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:855-867`; `unmatched_payroll_total_pay.html.erb:20-21` (columnas total calculado / total guardado)
- Confianza: alta (doble evidencia)

### Cambio 2 — "Total de Costo Sin Conciliar" tampoco compara contra partidas contables
- Antes: "Compara el costo total de la nómina, con aportes patronales, contra las partidas contables."
- Después: "Recalcula el costo total de cada nómina, con aportes patronales, y lo compara con el costo guardado, mostrando la diferencia."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:893-905`; `unmatched_payroll_total_cost.html.erb:20-21`
- Confianza: alta (doble evidencia)

### Pendiente
- "Nóminas Sin Partida Contable: Lista las nóminas individuales que quedaron sin partida contable" — el reporte `unmatched_payroll_vs_entry` lista partidas cuyo monto difiere del salario de la nómina, no nóminas sin partida — `reports_controller.rb:843-851`. Coincide con el documento enlazado, que pertenece a otro lote; se conserva aquí y se registra para revisión humana.

## docs/reportes-de-nominas/grupo-corridas-de-nomina.md — SIN_CAMBIOS

### Verificado sin cambios
- Las diez entradas corresponden a los diez reportes del bloque "PayrollRuns" y en el mismo orden — `_reports.html.erb:16-25`
- Todos los enlaces apuntan a documentos existentes en `docs/reportes-de-nominas/`
- "Nóminas por Corrida": columnas de salario, horas extra, turno nocturno, comisiones, beneficios/deducciones y total — `payroll_run_payrolls.html.erb:52-76`
- "Contratos por Vencer": "próximos a vencer en el período elegido" — `work_contracts_expiring_soon.html.erb:8`, `reports_controller.rb:1098`

## Estado del repositorio

- Solo lectura sobre `../baculo`: no se modificó nada. `git -C ../baculo status --short` muestra ` M db/structure.sql`, con fecha de modificación del 11-dic 19:13, anterior a esta sesión (preexistente).
- `git diff --check` sin errores.
