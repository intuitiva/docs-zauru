# Lote nóminas 3 (6 documentos)

## docs/nominas/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Módulo y enlaces de menú — `app/views/payroll/index.html.erb:1-13`
- Configuraciones generales: ciclo de pago, calendarios, umbrales, PTO de destajo, liquidación, control de partidas — `app/views/payroll/payroll_settings/new.html.erb:8,16,32,41,44,80,100,146,174`
- Destajos no pagados con botón "+" — `app/views/payroll/unpaid_pieceworks/_form.html.erb:142`
- Destajos de feriado generados desde la semana anterior — `app/models/piecework_holiday.rb:12-20`
- Nóminas pagadas con des-pagar e individuales con boletas/PDF — `config/routes.rb:1334-1343`, `app/views/payroll/payrolls/show.html.erb:533-536`
- Reportes listados en los ítems 22-26 — `config/routes.rb:1354-1390`

### Pendiente
- "las que antes se llamaba corrida de nómina" — afirmación histórica; no verificable en código.

## docs/nominas/tiempo-fuera-personal.md — CORREGIDO

### Verificado sin cambios
- Flujo y estados (En proceso, Aprobado, Rechazado, Gozado) — `app/models/personal_time_off_request.rb:25-35`, `app/views/payroll/personal_time_off_requests/show.html.erb:12-31`
- Navegación Nóminas → Tiempo fuera personal → Saldos/Solicitudes — `app/views/payroll/personal_time_off_requests/_subnavigation.html.erb:4-5`
- Cálculo de pago en destajo (promedio diario, subtotal, beneficios, total) y nóminas recientes configurables — `app/views/payroll/personal_time_off_requests/show.html.erb:75-127`, `app/models/personal_time_off_request.rb:57-70`
- Aprobar/Desaprobar/Desrechazar y edición/borrado solo sin aprobar ni rechazar — `app/views/payroll/personal_time_off_requests/show.html.erb:245-254`
- Impresión con plantillas configuradas — `app/views/payroll/personal_time_off_requests/show.html.erb:256-258`
- Endpoints de la API (approve, disapprove, reject, disreject) — `config/routes.rb:1350-1356`

### Cambio 1 — El listado de solicitudes también muestra notas
- Antes: "Cada fila muestra: ID, empleado, … dias solicitados y estado."
- Después: se agrega "notas".
- Clasificación: INCOMPLETO
- Evidencia: `app/views/payroll/personal_time_off_requests/index.html.erb:12-21,35`
- Confianza: alta

### Cambio 2 — "Notas" está en la sección Información Adicional
- Antes: "**Notas**: motivo o descripcion de la solicitud."
- Después: "**Notas** (dentro de **"Informacion Adicional"**): …"
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_requests/_form.html.erb:59-67`
- Confianza: alta

### Cambio 3 — El botón de guardar es "Crear", no "Guardar"
- Antes: "4. Hacer clic en **"Guardar"**."
- Después: "4. Hacer clic en **"Crear"**."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_requests/_form.html.erb:117`, `config/locales/es-DO.yml:178`
- Confianza: media-alta (el modelo se antepone al rótulo; su literal viene de Redis)

### Cambio 4 — El diálogo de rechazo confirma con "Rechazar"
- Antes: "3. Hacer clic en **"Confirmar rechazo"**."
- Después: "3. Hacer clic en **"Rechazar"**."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_requests/_reject_modal.html.erb:8,19`
- Confianza: alta

### Cambio 5 — Al editar, el botón es "Actualizar"
- Antes: "4. Hacer clic en **"Guardar"**."
- Después: "4. Hacer clic en **"Actualizar"**."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_requests/_form.html.erb:115`, `config/locales/es-DO.yml:179`
- Confianza: alta

### Cambio 6 — Columnas reales del listado de saldos
- Antes: "Cada fila muestra: empleado, dias disponibles, dias gozados, dias pendientes."
- Después: "empleado, fecha de inicio del contrato, dias disponibles y cantidad de eventos registrados en el historial."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_balances/index.html.erb:16-21`, `app/views/payroll/personal_time_off_balances/_show.json.jbuilder:2-5`
- Confianza: alta

### Cambio 7 — El listado de saldos se filtra, no lista todo
- Antes: "El listado muestra todos los empleados…"
- Después: "El listado muestra los empleados…"
- Clasificación: CONDICIONAL (el alcance por defecto es Activos)
- Evidencia: `app/controllers/payroll/personal_time_off_balances_controller.rb:15,29-42`
- Confianza: alta

### Cambio 8 — Se abre el detalle por el ID del saldo
- Antes: "hacer clic en el empleado para ver el historial completo"
- Después: "hacer clic en el ID del saldo…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/personal_time_off_balances/_show.json.jbuilder:1`
- Confianza: alta

## docs/nominas/nominas/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Agrupación de nóminas por periodo y detalle individual — `app/models/payroll_run.rb:17`, `app/views/payroll/payroll_runs/_show.html.erb:43-103`
- Los tres tutoriales enlazados existen — `config/routes.rb:1316-1343`
- Aprobación, pago, flexibles, exportación e impresión presentes — `app/views/payroll/payroll_runs/_show.html.erb:241-282`

## docs/nominas/nominas/nominas-individuales.md — CORREGIDO

### Verificado sin cambios
- Datos del empleado (ID, empleado, inicio de contrato, método de pago, días aplicables, PTO) — `app/views/payroll/payrolls/show.html.erb:19-46`
- Bonificación y comisiones condicionadas al puesto — `app/views/payroll/payrolls/show.html.erb:105,114`
- Destajos asociados con todas sus columnas y total — `app/views/payroll/payrolls/show.html.erb:319-362`
- Tiempo fuera personal utilizado y partidas contables con enlace — `app/views/payroll/payrolls/show.html.erb:368-408,413-480`
- Botones de creación ("+", "+2", "+5", Refrescar), Memo y "Crear/Actualizar Planillas" — `app/views/payroll/payrolls/_form.html.erb:175-208`
- Imprimir como / Descargar PDF como por plantilla — `app/views/payroll/payrolls/show.html.erb:533-536`, `app/helpers/application_helper.rb:520-529`

### Cambio 1 — Días pagados y calendario solo en ciclo regular
- Antes: "Días pagados en el periodo." / "Tipo de calendario de pago."
- Después: ambas se agrupan y se aclara que aplican solo a nóminas de ciclo regular.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/payroll/payrolls/show.html.erb:10`
- Confianza: alta

### Cambio 2 — Horas extra muestran la referencia, no la tarifa
- Antes: "…con la cantidad de horas y la tarifa horaria."
- Después: "…con la cantidad de horas y la referencia."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/payrolls/show.html.erb:81-92`
- Confianza: alta

### Cambio 3 — Jornada nocturna muestran la referencia, no la tarifa
- Antes: "…con la cantidad de horas y la tarifa horaria."
- Después: "…con la cantidad de horas y la referencia."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/payrolls/show.html.erb:93-104`
- Confianza: alta

### Cambio 4 — Las partidas no se generan al guardar la nómina individual
- Antes: "Al guardar … y genera las partidas contables correspondientes (salvo que …)"
- Después: "Las partidas contables se generan al aprobar o pagar la nómina del periodo (salvo que …)"
- Clasificación: INCORRECTO (doble evidencia)
- Evidencia: `app/models/payroll.rb:48` (solo totales y destajos tras guardar) vs. `app/models/payroll_run.rb:103-109,340-355` y `app/models/payroll.rb:57-58`
- Confianza: alta

### Pendiente
- "Método de Pago (por defecto, el del contrato)" — revisado `app/controllers/payroll/payrolls_controller.rb:87-93,232-241` y `app/views/payroll/payrolls/_form.html.erb:18-29`; no hay preselección del método del contrato al crear manualmente. No se corrige por no conocerse el comportamiento por defecto del selector.
- "Al borrar, las partidas contables asociadas también se eliminan" — `app/models/payroll.rb:31` elimina solo la asociación (`payroll_entries`), no la transacción; el borrado solo es posible sin aprobar (cuando aún no hay partidas). Revisión humana.

## docs/nominas/nominas/nominas-no-pagadas.md — CORREGIDO

### Verificado sin cambios
- Columnas y acciones del listado (llenado flexible, aprobar, desaprobar, pagar) — `app/views/payroll/unpaid_payroll_runs/index.html.erb:30-83`
- Botones de nóminas programadas y fuera de ciclo con rango de fechas — `app/views/payroll/unpaid_payroll_runs/index.html.erb:8-27`, `app/controllers/payroll/unpaid_payroll_runs_controller.rb:85-241`
- Al pagar: destajos a pagados e incidentes descontados — `app/models/payroll_run.rb:165-175`
- Desaprobar elimina partidas y permite editar de nuevo — `app/models/payroll_run.rb:112-118,358-363`
- "Generar PDFs de las Nóminas" y "… de mi Locación" con progreso asíncrono — `app/views/payroll/payroll_runs/_show.html.erb:254-274`, `app/controllers/payroll/unpaid_payroll_runs_controller.rb:672-764`
- Endpoints de la API (generate_from_dates, pay, fill_flexible…, gen_print_all…) — `config/routes.rb:1316-1333`

### Cambio 1 — Columnas reales del detalle y de las nóminas incluidas
- Antes: "Datos generales: …rango de fechas y estado"; "Cada fila muestra: empleado, salario, … beneficios, deducciones…"
- Después: se agregan días pagados, pago/costo total, número de empleado, agencia, método de pago y aclara que beneficios/deducciones/destajos/partidas se muestran como cantidades.
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/payroll_runs/_show.html.erb:8-23,43-103`
- Confianza: alta

### Cambio 2 — Las acciones están en una columna contigua
- Antes: "En la misma columna están los iconos de ver detalle, editar y borrar."
- Después: "En una columna de acciones contigua están…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/unpaid_payroll_runs/index.html.erb:62-70`
- Confianza: alta

### Cambio 3 — Al editar solo cambia el nombre
- Antes: "Modificar el nombre, el término del contrato o la frecuencia de pago."
- Después: "Modificar el nombre. Las fechas…, el término del contrato y la frecuencia… solo se definen al crear."
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/unpaid_payroll_runs/_form.html.erb:13,34-63`
- Confianza: alta

### Cambio 4 — Exportar a CSV no trae el detalle completo
- Antes: "descarga el mismo detalle completo en formato CSV"
- Después: "descarga un archivo CSV con … número de empleado, nombre, cuenta bancaria y total a pagar"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/unpaid_payroll_runs_controller.rb:313`
- Confianza: alta

### Cambio 5 — Faltaban dos variantes de frecuencia quincenal
- Antes: "mensual, quincenal, catorcenal, semanal o fuera de ciclo."
- Después: se añaden "dos variantes adicionales de pago quincenal".
- Clasificación: INCOMPLETO
- Evidencia: `app/models/job_position.rb:3-10`, `app/views/payroll/unpaid_payroll_runs/_form.html.erb:53`
- Confianza: media (los rótulos exactos de las variantes vienen de Redis)

### Pendiente
- Estado "Borrador / Aprobada / Pagado" — `app/models/payroll_run.rb:31-35` devuelve Draft/Approved/Paid; el género del rótulo depende de traducciones en Redis. Sin cambios.

## docs/nominas/nominas/nominas-pagadas.md — SIN_CAMBIOS

### Verificado sin cambios
- Listado de pagadas con las mismas columnas y búsqueda/orden de DataTables — `app/views/payroll/paid_payroll_runs/index.html.erb:3-35`, `app/assets/javascripts/payroll/paid_payroll_runs.js:8-15`, `app/assets/javascripts/datatables_registry.js:14`
- Detalle sin edición ni aprobación (mismo parcial que no pagadas) — `app/views/payroll/paid_payroll_runs/show.html.erb (archivo vacío)`, `app/views/payroll/payroll_runs/_show.html.erb:241-252`
- Des-pagar: regresa a Aprobada, destajos a no pagados, incidentes sin descontar — `app/models/payroll_run.rb:187-213`
- Impresión masiva disponible en pagadas — `app/views/payroll/payroll_runs/_show.html.erb:255-263`
- Endpoints unpay / gen_print_all / gen_print_all_from_my_agency — `config/routes.rb:1334-1340`

## Cierre del lote

- `git diff --check` sobre los 3 archivos editados: sin errores.
- `../baculo` sin cambios por este lote; `git -C ../baculo status --short` ya mostraba `M db/structure.sql` antes de empezar (ajeno a esta auditoría).
- Total: 3 documentos corregidos (17 cambios), 3 sin cambios.
