# Lote: reportes de nóminas (1)

## Discrepancia de nombres en el encargo

De los 10 nombres solicitados, 7 no existen en `docs/reportes-de-nominas/`:

| Solicitado | Archivo real usado |
|---|---|
| `boletas-de-pago.md` | no existe; ningún reporte de "boletas" en el directorio |
| `contratos-de-trabajo-por-vencer.md` | `contratos-por-vencer.md` |
| `costo-de-nomina-por-centro-de-costo.md` | no existe; el más cercano es `costos-de-destajos-en-corrida-de-nomina.md` |
| `detalle-de-incidentes.md` | `incidencias-por-tipo-entre-fechas.md` |
| `grupo-empleados.md` | no existe; el directorio solo tiene 4 grupos |
| `grupo-incidentes.md` | `grupo-incidencias.md` |
| `grupo-nominas.md` | `grupo-corridas-de-nomina.md` |
| `index.md` | existe |
| `nomina-mensual-por-empleado.md` | `nominas-por-corrida-de-nomina.md` |
| `nomina-mensual-por-puesto.md` | no existe; no hay reporte por puesto |

Como el lote pedía "10 reportes cortos" y el directorio completo son 30 documentos de ~1 KB, **audité los 30** para no dejar territorio sin cubrir ni inventar equivalencias. Ningún otro lote tiene bitácora de este módulo (`auditoria/lotes/` no tenía `reportes-nominas-*`).

## Evidencia transversal

- Menú: **Nóminas > Reportes** — `app/views/layouts/_navigation.erb:204`.
- Grupos del panel lateral (Destajos, Corridas de Nómina, Incidencias, Auditoría del Sistema) — `app/views/layouts/payroll/_reports.html.erb:1-45`.
- Rutas de los 30 reportes — `config/routes.rb:1357-1387`.
- Las 4 URLs de `<figcaption>` del lote (`weekly_piecework_values_by_employees`, `weekly_pieceworks_costs`, `employee_tasks_per_date`, `employee_tasks_consolidated_by_piecework_per_date`, `employees_per_task_per_date`, `pieceworks_employees_per_date`, `payroll_run_pieceworks_costs`, `payroll_run_payrolls`, `daily_payroll_run_payrolls`, `employee_payroll_runs_payrolls_between_dates`, `employee_payroll_runs_detailed_payrolls_between_dates`, `benefit_deduction_type_in_agency_between_dates`, `wage_ledger_between_dates`, `work_contracts_expiring_soon`, `incidents_by_type_between_dates`, `incidents_with_status_by_employee_between_dates`, `employees_hires_and_terminations_by_date_range`, `missing_entry_in_pieceworks`) existen todas en `config/routes.rb:1357-1387`.
- Todos los `format.xls` declarados en el controlador tienen botón **ExportExcel** en su vista; los reportes de auditoría (`unmatched_*`, `missing_entry_in_pieceworks`, `fix_deducted_incidents`) no exportan y ningún documento lo afirma.

## docs/reportes-de-nominas/index.md — SIN_CAMBIOS

### Verificado sin cambios
- "Ir a **Nominas** > **Reportes**" — `app/views/layouts/_navigation.erb:204`.
- Los 4 grupos y sus enlaces existen y coinciden con los encabezados del panel — `app/views/layouts/payroll/_reports.html.erb:1,13,28,35`.
- Los 4 archivos enlazados existen en el directorio.

## docs/reportes-de-nominas/grupo-destajos.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 7 reportes y su orden coinciden con el panel — `app/views/layouts/payroll/_reports.html.erb:4-10`.
- Descripciones compatibles con vistas y controlador (p. ej. "matriz empleados por día" — `weekly_piecework_values_by_employees.html.erb:52-58`).

## docs/reportes-de-nominas/grupo-corridas-de-nomina.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 10 reportes y su orden coinciden con el panel — `app/views/layouts/payroll/_reports.html.erb:16-25`.

## docs/reportes-de-nominas/grupo-incidencias.md — SIN_CAMBIOS

### Verificado sin cambios
- Ambos reportes y su orden coinciden — `app/views/layouts/payroll/_reports.html.erb:31-32`.

## docs/reportes-de-nominas/grupo-auditoria-del-sistema.md — REVISION_HUMANA

### Verificado sin cambios
- El grupo existe con 6 entradas — `app/views/layouts/payroll/_reports.html.erb:35-44`.
- "Destajos Sin Partida Contable", "Total de Pago Sin Conciliar", "Total de Costo Sin Conciliar" e "Incidencias No Descontadas Correctamente" corresponden a `MissingEntryInPieceworks`, `UnmatchedPayrollTotalPay`, `UnmatchedPayrollTotalCost` y `FixDeductedIncidents`.

### Pendiente
- Las entradas "Nóminas Sin Partida Contable" y "Partidas Faltantes en Destajos" no tienen una acción propia: el panel solo ofrece `UnmatchedPayrollVsEntry` y `UnmatchedPieceworkVsEntry` (`app/views/layouts/payroll/_reports.html.erb:38,40`). Los rótulos vienen de Redis y no pude confirmar a qué clave corresponde cada uno; no se editó.

## docs/reportes-de-nominas/valores-semanales-de-destajo-por-empleado.md — CORREGIDO

### Verificado sin cambios
- "Filas empleados, columnas días, celda valor del día" — `weekly_piecework_values_by_employees.html.erb:52-58,82-86`.

### Cambio 1 — El filtro es una semana, no un rango, y faltaban filtros y exportación
- Antes: "**Parametros**: - Rango de fechas (semana)."
- Después: "- Semana. - Ubicación. - Incluir beneficios y deducciones." + "**Opcion de exportacion**: descarga en Excel (XLS)."
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `weekly_piecework_values_by_employees.html.erb:6,12,17,40`, `app/controllers/payroll/reports_controller.rb:21-27,39`
- Confianza: alta

## docs/reportes-de-nominas/costos-semanales-de-destajos.md — CORREGIDO

### Verificado sin cambios
- Agrupa por grupo y tipo de destajo — `weekly_pieceworks_costs.html.erb:51-72`.

### Cambio 1 — El reporte es de una semana, no de un rango
- Antes: "…para cada semana del rango que elija." / "- Rango de fechas."
- Después: "…para la semana que elija." / "- Semana. - Ubicación." + exportación XLS.
- Clasificación: INCORRECTO
- Evidencia: `weekly_pieceworks_costs.html.erb:6-14,35`, `app/controllers/payroll/reports_controller.rb:144-145`
- Confianza: alta

## docs/reportes-de-nominas/tareas-por-empleado-por-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- Columnas descritas (fecha, tipo, cantidad, valor unitario, valor total) — `employee_tasks_per_date.html.erb:55-66`.
- Parámetros empleado + rango y exportación XLS — `employee_tasks_per_date.html.erb:8,12,18,45`.
- URL del figcaption — `config/routes.rb:1362`.

## docs/reportes-de-nominas/tareas-por-empleado-consolidadas-por-tipo-de-destajo-por-fecha.md — SIN_CAMBIOS

### Verificado sin cambios
- Agrupa por tipo de destajo y fecha — `app/controllers/payroll/reports_controller.rb:218-221`.
- Parámetros y exportación — `employee_tasks_consolidated_by_piecework_per_date.html.erb:8,12,18,45`.

## docs/reportes-de-nominas/empleados-por-tarea-por-fecha.md — CORREGIDO

### Verificado sin cambios
- Lista empleados de un tipo de destajo con fecha, cantidad y valor — `employees_per_task_per_date.html.erb:65-72`.

### Cambio 1 — Faltaba el filtro Ubicación
- Antes: "- Tipo de destajo. - Rango de fechas."
- Después: se agrega "- Ubicación."
- Clasificación: INCOMPLETO
- Evidencia: `employees_per_task_per_date.html.erb:6,12,18`, `app/controllers/payroll/reports_controller.rb:250-257`
- Confianza: alta

## docs/reportes-de-nominas/destajos-empleados-por-fecha.md — CORREGIDO

### Verificado sin cambios
- Matriz empleados × tipos de destajo con total por empleado — `pieceworks_employees_per_date.html.erb:64-70,85-89`.

### Cambio 1 — Faltaba el filtro Ubicación
- Antes: "**Parametros**: - Rango de fechas."
- Después: se agrega "- Ubicación."
- Clasificación: INCOMPLETO
- Evidencia: `pieceworks_employees_per_date.html.erb:15-20`, `app/controllers/payroll/reports_controller.rb:290-295`
- Confianza: alta

## docs/reportes-de-nominas/cantidades-diarias-de-destajo-por-empleado-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Exportación XLS — `daily_pieceworks_employees_quantities_between_dates.html.erb:55`.

### Cambio 1 — La celda no es la cantidad total del día
- Antes: "…las columnas son las fechas y cada celda muestra la cantidad total destajada por esa persona en ese día."
- Después: "…las columnas agrupan los tipos de destajo con una columna por fecha, y cada celda muestra la cantidad de ese tipo de destajo…"
- Clasificación: INCORRECTO
- Evidencia: `daily_pieceworks_employees_quantities_between_dates.html.erb:67-77,86-91`, `app/controllers/payroll/reports_controller.rb:373`
- Confianza: alta

### Cambio 2 — Faltaba el filtro Ubicación
- Antes: "- Rango de fechas."
- Después: se agrega "- Ubicación."
- Clasificación: INCOMPLETO
- Evidencia: `daily_pieceworks_employees_quantities_between_dates.html.erb:15-20`
- Confianza: alta

## docs/reportes-de-nominas/costos-de-destajos-en-corrida-de-nomina.md — CORREGIDO

### Verificado sin cambios
- Desglose por grupo y tipo de destajo de la corrida — `payroll_run_pieceworks_costs.html.erb:56-84`.

### Cambio 1 — Faltaban Ubicación y la restricción a corridas aprobadas
- Antes: "- Corrida de nomina."
- Después: "- Corrida de nomina. - Ubicación." + "En el selector solo aparecen las corridas aprobadas."
- Clasificación: CONDICIONAL / INCOMPLETO
- Evidencia: `app/controllers/payroll/reports_controller.rb:395-400`, `payroll_run_pieceworks_costs.html.erb:8,12`
- Confianza: alta

## docs/reportes-de-nominas/grupos-de-cuentas-y-cuentas-por-corrida-de-nomina.md — CORREGIDO

### Verificado sin cambios
- Matriz de grupos de cuentas × cuentas con totales — `payroll_run_account_groups_and_accounts_names.html.erb:49-76`.

### Cambio 1 — Faltaban Ubicación y la restricción a corridas aprobadas
- Antes: "- Corrida de nomina."
- Después: "- Corrida de nomina. - Ubicación." + "En el selector solo aparecen las corridas aprobadas."
- Clasificación: CONDICIONAL / INCOMPLETO
- Evidencia: `app/controllers/payroll/reports_controller.rb:420-425`, `payroll_run_account_groups_and_accounts_names.html.erb:8,12`
- Confianza: alta

## docs/reportes-de-nominas/nominas-por-corrida-de-nomina.md — CORREGIDO

### Verificado sin cambios
- Columnas salario, horas extra, jornada nocturna, total pago; parámetros corrida y exportación — `payroll_run_payrolls.html.erb:55-66,108-120`.

### Cambio 1 — No muestra total costo de la entidad
- Antes: "- Total costo entidad."
- Después: eliminado.
- Clasificación: INCORRECTO
- Evidencia: `payroll_run_payrolls.html.erb:47-66,120` (no hay columna de costo); `app/controllers/payroll/reports_controller.rb:467-471` (solo totales de pago)
- Confianza: alta

### Cambio 2 — Los beneficios se muestran solo por empleado
- Antes: "Lista de beneficios y deducciones con montos de empleado y entidad."
- Después: "…con el monto que corresponde al empleado."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:489-491` (suma `employee_amount`), `payroll_run_payrolls.html.erb:117-119`
- Confianza: alta

### Cambio 3 — Comisiones y bonificación son condicionales
- Antes: se listaban sin condición.
- Después: se aclara que esas columnas aparecen solo si la corrida incluye el concepto.
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/payroll/reports_controller.rb:472-473`, `payroll_run_payrolls.html.erb:58-63`
- Confianza: alta

### Cambio 4 — Faltaba Ubicación
- Después: se agrega "- Ubicación." a los parámetros.
- Clasificación: INCOMPLETO
- Evidencia: `payroll_run_payrolls.html.erb:12`

## docs/reportes-de-nominas/nominas-diarias-por-corrida-de-nomina.md — CORREGIDO

### Verificado sin cambios
- Columnas por fecha con valores de destajo y horas extra — `daily_payroll_run_payrolls.html.erb:59-76,123-129`.

### Cambio 1 — Faltaba el filtro Ubicación
- Antes: "- Corrida de nomina."
- Después: se agrega "- Ubicación."
- Clasificación: INCOMPLETO
- Evidencia: `daily_payroll_run_payrolls.html.erb:12`, `app/controllers/payroll/reports_controller.rb:501-507`
- Confianza: alta

## docs/reportes-de-nominas/historial-de-nominas-de-empleado-entre-fechas-consolidado.md — SIN_CAMBIOS

### Verificado sin cambios
- Totales por corrida de salario, horas extra, nocturna, comisiones, bonificación, beneficios y deducciones — `employee_payroll_runs_payrolls_between_dates.html.erb:62-86`.
- Parámetros empleado + rango y exportación — `employee_payroll_runs_payrolls_between_dates.html.erb:8,12,18,45`.

## docs/reportes-de-nominas/historial-de-nominas-de-empleado-entre-fechas-detallado.md — SIN_CAMBIOS

### Verificado sin cambios
- Un concepto por columna (beneficios y deducciones separados) — `employee_payroll_runs_detailed_payrolls_between_dates.html.erb:78-85,127-133`.
- Exportación — `employee_payroll_runs_detailed_payrolls_between_dates.html.erb:45`.

## docs/reportes-de-nominas/totales-de-beneficios-y-deducciones-por-agencia-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Filtro por rango de fechas y exportación — `benefit_deduction_type_in_agency_between_dates.html.erb:6-14,60`.

### Cambio 1 — No está "agrupado por agencia"
- Antes: "…se lo presenta agrupado por agencia en el rango de fechas que elija."
- Después: "…filtrado por agencia y por tipo de beneficio o deducción… Muestra una fila por empleado y una columna por corrida de nómina…"
- Clasificación: INCORRECTO
- Evidencia: `benefit_deduction_type_in_agency_between_dates.html.erb:66-88`, `app/controllers/payroll/reports_controller.rb:570-571,619-641`
- Confianza: alta

### Cambio 2 — Faltaban dos filtros
- Antes: "- Rango de fechas."
- Después: se agregan "- Ubicación." y "- Beneficio o deducción."
- Clasificación: INCOMPLETO
- Evidencia: `benefit_deduction_type_in_agency_between_dates.html.erb:17-27`
- Confianza: alta

## docs/reportes-de-nominas/libro-de-salarios-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Parámetros empleado + rango y exportación — `wage_ledger_between_dates.html.erb:8,12,18,45`.

### Cambio 1 — La lista de conceptos no coincide con las columnas
- Antes: "…salario, horas extra, comisiones, bonificación, beneficios, deducciones, incidencias, destajos, tiempo personal…"
- Después: "…salario ordinario, horas extra, séptimo y feriados, vacaciones, bonificación, deducciones y total liquidado…"
- Clasificación: INCORRECTO
- Evidencia: `wage_ledger_between_dates.html.erb:62-84` (no hay columnas de comisiones, incidencias ni destajos)
- Confianza: media-alta

## docs/reportes-de-nominas/incidencias-por-tipo-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Exportación XLS — `incidents_by_type_between_dates.html.erb:45`.

### Cambio 1 — No hay columnas de tipo ni de cantidad
- Antes: "…agrupadas por tipo… Muestra para cada incidencia: empleado, fecha, tipo, cantidad y descuento aplicado."
- Después: "…de un tipo en un periodo… Muestra para cada incidencia: empleado, fecha, monto a descontar y notas; el tipo de incidencia se elige en el filtro."
- Clasificación: INCORRECTO
- Evidencia: `incidents_by_type_between_dates.html.erb:55-66,73-97`, `app/controllers/payroll/reports_controller.rb:1086-1089`
- Confianza: alta

### Cambio 2 — Faltaba el filtro Tipo de incidencia
- Después: se agrega "- Tipo de incidencia."
- Clasificación: INCOMPLETO
- Evidencia: `incidents_by_type_between_dates.html.erb:6`
- Confianza: alta

## docs/reportes-de-nominas/incidencias-con-estado-por-empleado-entre-fechas.md — CORREGIDO

### Verificado sin cambios
- Columna de estado por incidencia (Descontada / No descontada / Pendiente) — `incidents_with_status_by_employee_between_dates.html.erb:64-90`.

### Cambio 1 — Faltaban parámetros y exportación
- Después: se agregan "**Parametros**: Empleado / Rango de fechas" + exportación XLS.
- Clasificación: INCOMPLETO
- Evidencia: `incidents_with_status_by_employee_between_dates.html.erb:9-23,48`
- Confianza: alta

## docs/reportes-de-nominas/incidencias-no-descontadas-correctamente.md — CORREGIDO

### Verificado sin cambios
- Compara el estado "descontado" con las nóminas reales — `app/controllers/payroll/reports_controller.rb:934-942`.

### Cambio 1 — No lista las incidencias, solo cuenta cuántas no coinciden
- Antes: "…y le señala las que no coinciden."
- Después: "…e indica cuántas incidencias no coinciden."
- Clasificación: INCORRECTO
- Evidencia: `fix_deducted_incidents.html.erb:9` (solo `@unmatched.size`)
- Confianza: alta

### Cambio 2 — No hay botón "Corregir": la corrección ocurre al abrir el reporte
- Antes: "el boton **"Corregir"** sincroniza el estado de descuento…"
- Después: "al abrir el reporte se sincroniza el estado de descuento… no hay un botón adicional…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:944-950`, `fix_deducted_incidents.html.erb:1-11`
- Confianza: alta

## docs/reportes-de-nominas/destajos-sin-partida-contable.md — SIN_CAMBIOS

### Verificado sin cambios
- Lista destajos sin asiento contable — `app/controllers/payroll/reports_controller.rb:823-829`.
- El botón genera las partidas faltantes al regrabar los destajos — `app/controllers/payroll/reports_controller.rb:831-841`, `app/models/piecework.rb:23`.
- URL del figcaption — `config/routes.rb:1377`.

## docs/reportes-de-nominas/partidas-faltantes-en-destajos.md — REVISION_HUMANA

### Verificado sin cambios
- La URL del figcaption y el botón de corrección existen — `config/routes.rb:1377-1378`.
- El botón genera las partidas faltantes — `app/models/piecework.rb:23`.

### Pendiente
- El documento describe un reporte "complementario" que parte de las partidas, pero apunta a la misma URL que `destajos-sin-partida-contable`. No existe acción ni vista distinta con esa semántica (`config/routes.rb:1377-1387`, `app/views/payroll/reports/`). Posible duplicado o rótulo de Redis mal mapeado: conservar.

## docs/reportes-de-nominas/nominas-sin-partida-contable.md — REVISION_HUMANA

### Verificado sin cambios
- El grupo de auditoría del panel tiene una entrada que podría corresponder (`UnmatchedPayrollVsEntry`) — `app/views/layouts/payroll/_reports.html.erb:40`.

### Pendiente
- No existe acción ni vista que liste nóminas sin partida contable. `unmatched_payroll_vs_entry` hace otra cosa: lista asientos cuya suma no coincide con el salario de la nómina (`app/controllers/payroll/reports_controller.rb:843-851`, `unmatched_payroll_vs_entry.html.erb:18-39`). Sin URL en el documento no se puede confirmar el mapeo; conservar.

## docs/reportes-de-nominas/total-de-pago-sin-conciliar.md — CORREGIDO

### Verificado sin cambios
- Lista solo nóminas descuadradas y permite corregirlas — `app/controllers/payroll/reports_controller.rb:854-889`.

### Cambio 1 — No compara contra la contabilidad
- Antes: "Compara el total de pago de las nóminas contra las partidas contables…"
- Después: "Recalcula el total de pago de cada nómina a partir de sus conceptos… y lo compara con el total de pago guardado…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:855-863`, `unmatched_payroll_total_pay.html.erb:17-22`
- Confianza: alta

### Cambio 2 — La corrección no toca partidas contables
- Antes: "el boton **"Corregir"** ajusta las partidas contables…"
- Después: "…actualiza el total de pago guardado de cada nómina con el monto recalculado."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:883-885`
- Confianza: alta

### Cambio 3 — Se ajusta la introducción para no hablar de contabilidad
- Antes: "Cuando la contabilidad no refleja lo que realmente se les pagó…"
- Después: "Cuando el total de pago de una nómina no coincide con la suma de sus conceptos…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:855-863`
- Confianza: alta

## docs/reportes-de-nominas/total-de-costo-sin-conciliar.md — CORREGIDO

### Verificado sin cambios
- Lista solo nóminas con costo descuadrado — `app/controllers/payroll/reports_controller.rb:892-904`.

### Cambio 1 — No compara contra la contabilidad
- Antes: "Compara el costo total —incluidos los aportes patronales— contra las partidas contables…"
- Después: "Recalcula el costo total de cada nómina —salario, horas extra, comisiones, y el detalle de beneficios y deducciones tanto del empleado como de la entidad—…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:893-899`, `unmatched_payroll_total_cost.html.erb:17-22`
- Confianza: alta

### Cambio 2 — La corrección actualiza el costo guardado, no las partidas
- Antes: "el boton **"Corregir"** ajusta las partidas contables…"
- Después: "…actualiza el costo total guardado de cada nómina con el monto recalculado."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:923-925`
- Confianza: alta

### Cambio 3 — Ajuste de la introducción y del cierre
- Antes: "Si el costo de la nómina no coincide con lo que refleja la contabilidad…" / "…queda reflejado en contabilidad sin discrepancias."
- Después: "Si el costo total de una nómina no coincide con la suma de sus conceptos…" / "…queda cuadrado con su detalle de conceptos."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/reports_controller.rb:893-899`
- Confianza: alta

## docs/reportes-de-nominas/contratos-por-vencer.md — CORREGIDO

### Verificado sin cambios
- Selector de días y ejemplo de 30 días — `work_contracts_expiring_soon.html.erb:8`, `app/controllers/payroll/reports_controller.rb:1098`.
- URL del figcaption — `config/routes.rb:1385`.

### Cambio 1 — Faltaban parámetros, exportación y el alcance del reporte
- Después: "**Parametros**: Días (de 1 a 30)" + exportación XLS + "Solo se incluyen los contratos activos que tienen fecha de terminación definida."
- Clasificación: INCOMPLETO / CONDICIONAL
- Evidencia: `app/controllers/payroll/reports_controller.rb:1098-1104`, `app/models/work_contract.rb:33`
- Confianza: alta

## docs/reportes-de-nominas/altas-y-bajas-de-empleados-por-rango-de-fechas.md — CORREGIDO

### Verificado sin cambios
- Dos tablas (altas y bajas) por rango de fechas — `employees_hires_and_terminations_by_date_range.html.erb:38-102`.

### Cambio 1 — Faltaban parámetros y exportación
- Después: "**Parametros**: Rango de fechas" + exportación XLS.
- Clasificación: INCOMPLETO
- Evidencia: `employees_hires_and_terminations_by_date_range.html.erb:6-14,35`
- Confianza: alta

## Notas de cierre

- No se borraron imágenes ni `<figcaption>`; no se modificó `../baculo`. `git -C ../baculo status --short` muestra `M db/structure.sql`, con fecha del 11/12 19:13, anterior a esta sesión: no proviene de este lote.
- `git diff --check` sin errores en `docs/reportes-de-nominas/`.
- Revisión humana sugerida: nombres de los 6 ítems de Auditoría del Sistema (rótulos en Redis) y posible duplicado `partidas-faltantes-en-destajos` / `destajos-sin-partida-contable`.
