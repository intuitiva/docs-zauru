# Lote nóminas 1 (8 documentos)

Rango: configuraciones de nómina y contratos de trabajo.
Código Rails leído (solo lectura): `app/views/payroll/*`, `app/controllers/payroll/*`,
`app/models/{payroll_benefits_deduction,job_position,payroll_payment_method,incident_type,personal_time_off_type,work_contract,work_contract_termination}.rb`,
`app/helpers/application_helper.rb`, `config/routes.rb`, `config/locales/es-DO.yml`.

Evidencia de rótulos: capturas ya existentes en `static/img/nominas/` (se abrieron; no se
modificaron). Las capturas muestran que el módulo se llama **"Planillas"**, que el grupo de
configuración se titula **"Configuraciones"** con pestañas ("Puestos de Trabajo", "Beneficios y
Deducciones", "Métodos de Pago", "Tipos de incidentes", "Tipos de tiempo fuera", "Otras
Configuraciones") y que los botones de envío son del tipo "Crear …"/"Actualizar …"
(`config/locales/es-DO.yml:177-180`, coherente con `f.submit t("helpers.submit.*")` de cada vista).

---

## docs/nominas/configuraciones/index.md — CORREGIDO

### Verificado sin cambios
- Los 6 tutoriales descritos coinciden con las pestañas reales del grupo — `app/views/payroll/payroll_settings/_subnavigation.html.erb:4-11`, captura `configuraciones-de-nomina-4.png`.
- "Beneficios … porcentajes, montos fijos, fórmulas, cuentas contables, umbrales de salario, ciclos fuera de nómina (anual, semestral, trimestral, bimestral), montos flexibles" — `app/views/payroll/payroll_benefits_deductions/_form.html.erb` (todos los campos existen).
- "Tipos de incidentes … descuentos por monto, porcentaje o fórmula, descuento como días de tiempo fuera personal" — `app/views/payroll/incident_types/_form.html.erb`.

### Cambio 1 — "Tipo de pago" y "por defecto" no son los rótulos del listado de puestos
- Antes: "tipo de pago (asalariado o destajo), frecuencia de pago … horas extra … beneficios y deducciones por defecto".
- Después: "tipo de contrato (jornal o destajo), frecuencia del pago de salario … salario extraordinario … beneficios y deducciones predeterminadas".
- Clasificación: INCORRECTO
- Evidencia: `app/models/job_position.rb:3-14`; `app/views/payroll/job_positions/index.html.erb:16-18` (`PaymentFrequency`, `ContractType`, `DefaultBenefitsDeductions`); `app/views/payroll/job_positions/_form.html.erb`; captura `configuraciones-de-nomina-2.png`.
- Confianza: alta

---

## docs/nominas/configuraciones/configuraciones-generales-de-nomina.md — CORREGIDO

### Verificado sin cambios
- Campos del ciclo, cuenta por pagar de destajos, umbral y "evitar partidas en destajos" — `app/views/payroll/payroll_settings/new.html.erb:5-41`.
- Parámetros de PTO por destajo (1-52 y atributo de nómina) — `new.html.erb:80-98`, `app/models/payroll.rb:3`.
- Liquidación despido/renuncia y cuentas de terminación — `new.html.erb:100-190`; `app/models/work_contract_termination.rb:290-345`.
- "El valor por defecto es liquidar en la terminación" — `app/controllers/payroll/payroll_settings_controller.rb:45`.
- Guardado a nivel de entidad creando variables si no existen — `payroll_settings_controller.rb:60-76`.

### Cambio 1 — El módulo se llama "Planillas" y la configuración general es "Otras Configuraciones"
- Antes: `Ir a "Nominas"` / `En el submenu de "Settings", seleccionar "Configuraciones"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Otras Configuraciones"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:194`, `app/views/payroll/payroll_settings/_subnavigation.html.erb:11` (clave `OtherSettings`), captura `configuraciones-de-nomina-6.png` (pestaña "Otras Configuraciones").
- Confianza: alta

### Cambio 2 — Rango del campo de anticipación
- Antes: "cantidad de días antes de la fecha de inicio…" (sin rango).
- Después: "(de 1 a 28)".
- Clasificación: INCOMPLETO
- Evidencia: `payroll_settings_controller.rb:76` (`>= 1 && <= 28`).
- Confianza: alta

### Cambio 3 — Los calendarios son los de esta pantalla; el segundo ciclo quincenal empieza 15 días después
- Antes: "El sistema soporta cuatro frecuencias de pago." / "Quincenal: … (1 al 14)."
- Después: "Aquí se configuran cuatro calendarios de pago." / "… (1 al 14); el segundo ciclo inicia 15 dias después."
- Clasificación: CONDICIONAL
- Evidencia: `new.html.erb:44-78` (4 selectores), clave de ayuda `DayOfTheMonthFirstSemiMonthTheOtherSemiMonthWillStart15DaysAfter`; `app/models/job_position.rb:3-10` tiene 6 frecuencias en puestos (2 variantes quincenales), por eso se acota el alcance a esta pantalla.
- Confianza: alta

### Cambio 4 — "Evitar generación de partidas en nóminas" aplica al aprobar/pagar
- Antes: "… al guardar nominas."
- Después: "… al aprobar o pagar nóminas."
- Clasificación: INCORRECTO
- Evidencia: `new.html.erb:41` (ayuda `WhenApprovingOrPayingPayrolls`); `app/models/payroll.rb:56-60`.
- Confianza: alta

### Pendiente
- Captura `configuraciones-de-nomina-6.png` (figcaption `/payroll/settings/payroll_settings/new`) muestra en realidad el formulario de **Métodos de Pago**; la misma imagen se usa en `metodos-de-pago.md`. No se borra ni se reemplaza (regla 5): requiere captura nueva del formulario de configuraciones.
- Al elegir **0** en "Cantidad de nóminas para promedio de salario mensual" del despido, el controlador no guarda el valor (valida `>= 1`, y además compara con un parámetro inexistente) y borra la variable: `payroll_settings_controller.rb:220`. El doc dice "(de 0 a 52)", que es lo que ofrece el selector; posible defecto de la aplicación, revisar con humanos.
- El selector de puestos ofrece 6 frecuencias (quincenal, catorcenal, semanal, mensual y dos variantes quincenales: `Semimonthly_100_0`, `Semimonthly_0_100`) — `job_position.rb:3-10`; aquí solo se documentan los 4 calendarios configurables.

---

## docs/nominas/configuraciones/puestos-de-trabajo.md — CORREGIDO

### Verificado sin cambios
- Botones "+", "+2", "+5" de la tabla de beneficios — `app/views/payroll/job_positions/_form.html.erb` (tfoot).
- Campos obligatorios (Nombre, Cuenta de Salario) — `app/models/job_position.rb:37-38`.
- Borrado condicionado a contratos — `job_position.rb:44-46`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `En "Settings", seleccionar "Puestos de trabajo"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Puestos de Trabajo"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:194`, `job_positions/_subnavigation.html.erb:4`, captura `configuraciones-de-nomina-2.png`.
- Confianza: alta

### Cambio 2 — Columnas reales del listado
- Antes: "nombre, tipo de pago, frecuencia de pago y estado".
- Después: estado, nombre, puesto superior, frecuencia del pago de salario, tipo de contrato, cantidad de beneficios predeterminados, cuenta de salario y comisiones habilitadas.
- Clasificación: INCORRECTO (no existe columna "tipo de pago"; es "Tipo de Contrato")
- Evidencia: `app/views/payroll/job_positions/index.html.erb:12-21`, captura `configuraciones-de-nomina-2.png`.
- Confianza: alta

### Cambio 3 — Botón de creación
- Antes: `"Nuevo Puesto"`. Después: `"Nuevo Puesto de Trabajo"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:6` (`action_add_link 'JobPosition'`), `application_helper.rb:248-250`, captura `configuraciones-de-nomina-2.png`.
- Confianza: alta

### Cambio 4 — Rótulos y semántica de campos del formulario
- Antes: Cuenta de horas extra / Habilitar comisiones / Cuenta de comisiones / Habilitar bonificación (Decreto 42-92) / Cuenta de bonificación / Puesto padre / Frecuencia de pago (4 opciones).
- Después: Cuenta para Salario Extraordinario / Habilitar Comisiones de Ventas / Cuenta para las Comisiones de Ventas / Habilitar la bonificación e incentivo (Decreto 78-89, monto en el contrato de trabajo) / Cuenta contable para la bonificación e incentivo / Puesto de Trabajo Superior / Frecuencia del pago de salario (6 opciones, dos variantes quincenales).
- Clasificación: INCORRECTO
- Evidencia: `job_positions/_form.html.erb` (campos `overtime_salary_account_id`, `enable_sales_commissions`, `mandatory_bonus_account_id`, `parent_job_position_id`, `JobPosition::PAY_SCHEDULES`), `job_position.rb:3-10`, captura `configuraciones-de-nomina-3.png`.
- Confianza: alta

### Cambio 5 — Botones de guardado y acceso al detalle
- Antes: "Hacer clic en Guardar" / "En el listado … clic en el nombre del puesto".
- Después: "Crear Puesto de Trabajo" / "Actualizar Puesto de Trabajo" / clic en el ID o en el icono del ojo.
- Clasificación: INCORRECTO
- Evidencia: `job_positions/_form.html.erb` (`helpers.submit.create/update`, `es-DO.yml:177-180`); `index.html.erb` (el nombre no es enlace; el ID sí: `auth_text_or_link_to job_position.zid`).
- Confianza: alta

### Cambio 6 — Borrado también bloqueado por puestos subordinados
- Antes: "…que no tengan contratos asociados."
- Después: "…ni otros puestos que dependan de él como Puesto de Trabajo Superior."
- Clasificación: INCOMPLETO
- Evidencia: `job_position.rb:44-46` (`children_job_positions.empty? && work_contracts.empty?`).
- Confianza: alta

### Cambio 7 — Nombre de la tabla de beneficios del puesto
- Antes: **"Beneficios y deducciones"**. Después: **"Beneficios y Deducciones de Planilla"**.
- Clasificación: DESACTUALIZADO
- Evidencia: `job_positions/_form.html.erb` (`t("PayrollBenefitsDeductions")` como encabezado de la tabla).
- Confianza: alta

---

## docs/nominas/configuraciones/beneficios-y-deducciones.md — CORREGIDO

### Verificado sin cambios
- Rangos de meses de ciclo (anual 1-12, semestral 1-6, trimestral 1-3, bimestral 1-2) — `payroll_benefits_deductions/_form.html.erb` (selects con `[0..5]`, `[0..2]`, `[0..1]`).
- "Monto flexible" es casilla (si/no) — misma vista (`modern_form_boolean_field :employee_flexible_amount`), captura `configuraciones-de-nomina-5.png`.
- Cuentas del empleado y de la entidad (origen/destino) y "aplica al cálculo de liquidación" — misma vista (`entity_account_from_id`, `entity_account_to_id`, `applies_to_contract_terminations`).
- Fórmulas se administran fuera de nóminas — `config/routes.rb:120-188` (`namespace :admin`), `app/controllers/admin/benefits_deductions_incidents_formulas_controller.rb`, `app/views/admin/benefits_deductions_incidents_formulas/`; el módulo se abre con el icono de engranaje (`app/views/layouts/_navigation.erb:3-4`).
- DELETE por API responde 204 — `payroll_benefits_deductions_controller.rb:105-115`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `En "Settings", seleccionar "Beneficios y deducciones"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Beneficios y Deducciones"`.
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:194`, `payroll_benefits_deductions/_subnavigation.html.erb:5`, captura `configuraciones-de-nomina-4.png`.
- Confianza: alta

### Cambio 2 — Filtros: falta "Activos" y los nombres reales
- Antes: "En ciclo", "Fuera de ciclo", "Tiempo fuera personal", "Inactivos".
- Después: "Activos", "Planillas en ciclos normales", "Planillas fuera de ciclo", "Tiempo Fuera Personal", "Inactivos".
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `index.html.erb:9-16` (scopes `Actives`, `POSSIBLE_APPLICATIONS`, `Inactive`), `payroll_benefits_deduction.rb:3-7`, captura `configuraciones-de-nomina-4.png`.
- Confianza: alta

### Cambio 3 — "Aplica a" no incluye "inactivo"
- Antes: "seleccionar el ambito: nomina regular, fuera de ciclo, tiempo fuera personal o inactivo."
- Después: solo las tres opciones; la inactividad se controla con la opción Activa.
- Clasificación: INCORRECTO
- Evidencia: `payroll_benefits_deduction.rb:3-7` (3 claves), `_form.html.erb` (radio buttons sobre `POSSIBLE_APPLICATIONS`), captura `configuraciones-de-nomina-5.png`.
- Confianza: alta

### Cambio 4 — Botón de creación
- Antes: `"Nuevo"`. Después: `"Nuevo Beneficio o Deducción de Planilla"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:6` (`action_add_link 'PayrollBenefitsDeduction'`), captura `configuraciones-de-nomina-4.png`.
- Confianza: alta

### Cambio 5 — Editar: el nombre no es enlace; botones reales
- Antes: "hacer clic en el nombre" / botón "Guardar".
- Después: clic en el ID (o icono del ojo) / "Crear Beneficio o Deducción de Planilla" y "Actualizar Beneficio o Deducción de Planilla".
- Clasificación: INCORRECTO
- Evidencia: `index.html.erb` (el nombre se imprime como texto; el ID usa `auth_text_or_link_to`), `_form.html.erb` (`helpers.submit.create/update`, `es-DO.yml:177-180`).
- Confianza: alta

### Cambio 6 — Regla de borrado más amplia
- Antes: "Solo se pueden borrar … que no tengan uso en nominas."
- Después: "…que no estén asignados a ningún puesto de trabajo ni se hayan usado en nóminas; el icono de borrar aparece únicamente en esos casos."
- Clasificación: INCOMPLETO
- Evidencia: `payroll_benefits_deduction.rb:35-37`, `index.html.erb` (`if payroll_benefits_deduction.destroyable?`).
- Confianza: alta

---

## docs/nominas/configuraciones/metodos-de-pago.md — CORREGIDO

### Verificado sin cambios
- Campos existentes y cuenta por empleado obligatoria — `payroll_payment_methods/_form.html.erb`, `payroll_payment_method.rb:13`.
- Rutas de la API y DELETE 204 — `config/routes.rb:1298`, `payroll_payment_methods_controller.rb`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `En "Settings", seleccionar "Metodos de pago"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Métodos de Pago"`.
- Clasificación: INCORRECTO
- Evidencia: `_navigation.erb:194`, `payroll_payment_methods/_subnavigation.html.erb:5`, captura `configuraciones-de-nomina-6.png`.
- Confianza: alta

### Cambio 2 — Botón de creación
- Antes: `"Nuevo"`. Después: `"Nuevo Método de Pago para la Planilla"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:6` (`action_add_link 'PayrollPaymentMethod'`), captura `configuraciones-de-nomina-6.png`.
- Confianza: alta

### Cambio 3 — Nombres y funciones de las dos cuentas
- Antes: "Cuenta de nomina individual" / "Cuenta de nómina: … aprobación y pago consolidado".
- Después: "Cuenta DESDE para transacción por empleado" (obligatoria) / "Cuenta DESDE para transacción por método de pago para nómina" (opcional; consolidada al pagar).
- Clasificación: INCORRECTO
- Evidencia: `payroll_payment_methods/_form.html.erb` (`AccountPerEmployee`, `AccountPerPayrollRun`, `include_blank: false` vs `true`); `app/models/payroll.rb:174` (cuenta por empleado); `app/models/payroll_run.rb:134-146` (cuenta consolidada al pagar); captura `configuraciones-de-nomina-6.png` con las ayudas de cada campo.
- Confianza: alta

### Cambio 4 — Falta el campo "Activa" y el botón de guardado real
- Antes: no se mencionaba "Activa"; "Hacer clic en Guardar".
- Después: se agrega "Activa" y "Crear método de pago de planilla".
- Clasificación: INCOMPLETO / INCORRECTO
- Evidencia: `_form.html.erb` (`modern_form_boolean_field :active`, `helpers.submit.create`), captura `configuraciones-de-nomina-6.png`.
- Confianza: alta

### Cambio 5 — Nombre del campo en el contrato
- Antes: "Metodo de pago por defecto". Después: "Método de pago predeterminado para la nómina".
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/payroll/work_contracts/_form.html.erb:96-105`, captura `contratos-de-trabajo-2.png`.
- Confianza: alta

---

## docs/nominas/configuraciones/tipos-de-incidentes.md — CORREGIDO

### Verificado sin cambios
- Editar/Borrar desde el detalle — `incident_types/show.html.erb` (últimas líneas), `index.html.erb`.
- Rutas de la API — `config/routes.rb:1311`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `En "Settings", seleccionar "Tipos de incidentes"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Tipos de incidentes"`.
- Clasificación: INCORRECTO
- Evidencia: `_navigation.erb:194`, `incident_types/_subnavigation.html.erb:10`, captura `configuraciones-de-nomina-7.png`.
- Confianza: alta

### Cambio 2 — Los campos reales del formulario
- Antes: Activo, Nombre, Categoría, Monto, Porcentaje, Fórmula, "Cuenta contable", flexible, "días de tiempo fuera personal (si se marca)".
- Después: se agregan Código y Descripción; se separan las dos cuentas ("Deducción de Monto Fijo en Cuenta" y "Deducción en porcentaje o fórmula en Cuenta"); el descuento en días de tiempo fuera personal es un **campo numérico**, no una casilla.
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `incident_types/_form.html.erb` (`f.text_field :code`, `f.number_field :deduction_as_pto_days`, `account_for_amount_id`, `account_for_percent_id`, `f.text_area :description`), `incident_types.js:93-140` (si hay días, se ocultan los demás modos), captura `configuraciones-de-nomina-7.png`.
- Confianza: alta

### Cambio 3 — Botones de creación
- Antes: `"Nuevo"` / `"Guardar"`. Después: `"Nuevo Tipo de incidente"` / `"Crear tipo de incidente"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:6` (`action_add_link 'IncidentType'`), `_form.html.erb` (`helpers.submit.create`), captura `configuraciones-de-nomina-7.png`.
- Confianza: alta

---

## docs/nominas/configuraciones/tipos-de-tiempo-fuera-personal.md — CORREGIDO

### Verificado sin cambios
- Editar/Borrar desde el detalle — `personal_time_off_types/show.html.erb` (últimas líneas).
- Rutas de la API — `config/routes.rb:1312`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `En "Settings", seleccionar "Tipos de tiempo fuera personal"`.
- Después: `Ir a "Planillas"` / `En "Configuraciones", seleccionar "Tipos de tiempo fuera"`.
- Clasificación: INCORRECTO
- Evidencia: `_navigation.erb:194`, `personal_time_off_types/_subnavigation.html.erb:10`, captura `configuraciones-de-nomina-8.png` (pestaña "Tipos de tiempo fuera").
- Confianza: alta

### Cambio 2 — El campo se llama "Categoría", no "Tipo general"; falta "Activa"
- Antes: Nombre, Descripción, "Tipo general". Después: Activa, Nombre, Descripción, Categoría.
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `personal_time_off_types/_form.html.erb` (`f.label :general_type, t("Category")`, `modern_form_boolean_field :active`), `personal_time_off_types/index.html.erb:17` (columna `t 'Category'`), captura `configuraciones-de-nomina-8.png`.
- Confianza: alta

### Cambio 3 — Botones de creación
- Antes: `"Nuevo"` / `"Guardar"`. Después: `"Nuevo tipo de tiempo fuera"` / `"Crear tipo de tiempo fuera personal"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `index.html.erb:6` (`action_add_link 'PersonalTimeOffTypes'`), `_form.html.erb` (`helpers.submit.create`), captura `configuraciones-de-nomina-8.png`.
- Confianza: alta

---

## docs/nominas/contratos-de-trabajo.md — CORREGIDO

### Verificado sin cambios
- Rutas de contrato, impresión y terminación — `config/routes.rb:1287-1295`.
- Cálculo de liquidación (promedio de nóminas pagadas, porcentaje, PTO pendiente) — `work_contract_termination.rb:290-420`.
- Al terminar se desactiva el empleado y al revertir se reactiva — `work_contract_termination.rb` (`deactivate_work_contract`, `before_destroy :reactivate_work_contract`).
- API de terminaciones (`shallow`) y DELETE 204 — `routes.rb:1295`, `work_contract_terminations_controller.rb:72-80`.

### Cambio 1 — Navegación
- Antes: `Ir a "Nominas"` / `Seleccionar "Contratos de trabajo"`.
- Después: `Ir a "Planillas"` / `Seleccionar "Contratos de Trabajo"`.
- Clasificación: INCORRECTO
- Evidencia: `_navigation.erb:194,197`, captura `contratos-de-trabajo-1.png`.
- Confianza: alta

### Cambio 2 — El filtro se llama "Locación" y es condicional
- Antes: "**Agencia**: filtrar contratos por agencia del empleado."
- Después: "**Locación**: … Se muestra cuando el usuario tiene el permiso para filtrar por agencia."
- Clasificación: INCORRECTO / CONDICIONAL
- Evidencia: `work_contracts/index.html.erb:19-26` (`label_tag "agency", t("Location")` dentro de `if @agency_filter`), `work_contracts_controller.rb:30` (`allow_permission('work_contracts','agency_filter',18)`), captura `contratos-de-trabajo-1.png`.
- Confianza: alta

### Cambio 3 — Columnas reales del listado
- Antes: "ID, empleado, puesto de trabajo, fecha de inicio, fecha de cierre y estado."
- Después: ID, estado, empleado, referencia, puesto, tipo de contrato, término, frecuencia de pago, beneficios predeterminados, hora diaria ordinaria, método de pago, fecha de inicio, fecha de terminación y locación.
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/index.html.erb:32-46`, `work_contracts/_show.json.jbuilder:2-16`, captura `contratos-de-trabajo-1.png`.
- Confianza: alta

### Cambio 4 — Botón de creación y rótulos de campos
- Antes: "Nuevo", "Numero de contrato", "Tipo de termino de contrato", "Metodo de pago por defecto", "Salario por hora ordinario/extraordinario", "Bonificacion mensual (Decreto 42-92)".
- Después: "Nuevo Contrato de Trabajo", "Contrato de trabajo #", "Término del Contrato de Trabajo" (+ "Fecha de terminación" si es plazo fijo), "Método de pago predeterminado para la nómina", "Hora Diaria/Diurna Extraordinaria/Nocturna Extraordinaria", "Bonificación-Incentivo (Decreto 78-89) Mensual".
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/_form.html.erb:1-170`, `es-DO.yml`, capturas `contratos-de-trabajo-2.png` y `-3.png`; validación de fecha de terminación solo para plazo fijo en `work_contract.rb:33`.
- Confianza: alta

### Cambio 5 — La tarifa no "sugiere" un cálculo según frecuencia y horas
- Antes: "El sistema muestra una sugerencia del calculo mensual basado en la frecuencia de pago y las horas de trabajo del puesto."
- Después: "En el detalle del contrato, el sistema muestra su equivalente mensual (hora × 8 × días del año / 12)."
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/show.html.erb:109-115` (equivalente mensual), `_form.html.erb:106-111` (solo ayuda "Salario Ordinario Mensual * 12 / 365 / 8").
- Confianza: media-alta

### Cambio 6 — Botones de guardado (crear/editar/terminar)
- Antes: "Guardar" en los tres flujos.
- Después: "Crear Contrato de Trabajo", "Actualizar Contrato de Trabajo", "Crear Terminación de Contrato de Trabajo".
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/_form.html.erb` y `work_contract_terminations/_form.html.erb` (`helpers.submit.*`, `es-DO.yml:177-180`), captura `contratos-de-trabajo-5.png` (botón visible).
- Confianza: alta

### Cambio 7 — Al guardar el contrato no se "copian" los beneficios
- Antes: "Asigna los beneficios y deducciones configurados en el puesto de trabajo."
- Después: "Toma los beneficios y deducciones configurados en el puesto de trabajo para aplicarlos en las nóminas del empleado."
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/show.html.erb:69-91` (se leen de `job_position.job_position_deductions`), `work_contract.rb:47` (solo se crea el saldo de PTO).
- Confianza: alta

### Cambio 8 — Solo el ID es enlace en el listado
- Antes: "hacer clic en el numero de contrato o en el nombre del empleado".
- Después: "hacer clic en el ID del contrato (o en el icono del ojo)".
- Clasificación: INCORRECTO
- Evidencia: `_show.json.jbuilder:2-3` (`zid` con `auth_text_or_link_to`, `emp` como texto).
- Confianza: alta

### Cambio 9 — Nombre de la tabla de beneficios del puesto
- Antes: `"Beneficios y deducciones por defecto"`. Después: `"Beneficios o Deducciones Predeterminadas"`.
- Clasificación: DESACTUALIZADO
- Evidencia: `work_contracts/show.html.erb:69` (`t 'DefaultBenefitsDeductions'`), captura `contratos-de-trabajo-3.png`.
- Confianza: alta

### Cambio 10 — El detalle de terminación tiene fecha de notificación y PDF
- Antes: solo fecha, tipo y razón. Después: se agregan "Fecha de notificación" y "PDF".
- Clasificación: INCOMPLETO
- Evidencia: `work_contract_terminations/_form.html.erb:31-59`, captura `contratos-de-trabajo-5.png`.
- Confianza: alta

### Cambio 11 — La nómina final sí se muestra cuando se paga en la próxima nómina
- Antes: "Si la configuracion indica incluirlo en la proxima nomina, este pago no aparece aqui…".
- Después: la tabla se muestra igual; solo cambia el resaltado en rojo y aparece un aviso.
- Clasificación: INCORRECTO
- Evidencia: `work_contract_terminations/show.html.erb:150-192` (la tabla se renderiza siempre que haya días/monto; `include_in_next_payroll?` solo agrega el aviso y quita `background-red`).
- Confianza: alta

### Cambio 12 — Regla de borrado del contrato
- Antes: "…que no tengan nominas asociadas ni terminaciones de contrato."
- Después: "…cuyo empleado no tenga nóminas ni destajos asociados y que no tengan una terminación de contrato registrada."
- Clasificación: INCOMPLETO
- Evidencia: `work_contract.rb:85-87` (`destroyable?` con `piecework_details`, `pieceworks`, `payrolls`), `work_contract.rb:123-127` (bloqueo por terminación).
- Confianza: alta

### Cambio 13 — Botones de impresión
- Antes: `"Imprimir"` / `"Descargar PDF"`.
- Después: `"Imprimir como …"` / `"Descargar PDF como …"` (un botón por plantilla).
- Clasificación: INCORRECTO
- Evidencia: `application_helper.rb:520-534` (`action_print_link`, `action_download_pdf_link`), `work_contracts/show.html.erb:237-239`.
- Confianza: alta

### Cambio 14 — Rótulos del detalle ("término" y "método de pago predeterminado")
- Antes: "tipo de termino de contrato" / "metodo de pago por defecto".
- Después: "término del contrato de trabajo" / "método de pago predeterminado para la nómina".
- Clasificación: INCORRECTO
- Evidencia: `work_contracts/show.html.erb:26` (`WorkContractTermType`), `work_contracts/show.html.erb:105` (`DefaultPaymentMethod`), captura `contratos-de-trabajo-3.png`.
- Confianza: alta

### Pendiente
- La figura de `contratos-de-trabajo-4.png` (figcaption `/payroll/work_contracts/1/edit`) se presenta como "detalle de la terminación", pero la captura muestra el **formulario de edición del contrato**. La descripción en viñetas sí corresponde a `work_contract_terminations/show.html.erb`. No se borra ni se cambia la captura: requiere captura nueva del detalle de la terminación.
- El listado muestra la columna "Close Date" sin traducir (`work_contracts/show.html.erb:40`, clave `CloseDate`); el doc la llama "fecha de cierre". Posible faltante de traducción en la aplicación, no del doc.

---

## Observaciones transversales (para el orquestador)

1. **Botones de envío**: las pantallas de configuración de nómina y los formularios de contrato usan
   `helpers.submit.create` / `helpers.submit.update` con el modelo
   (`es-DO.yml:177-180`; capturas muestran "Crear método de pago de planilla", "Crear tipo de
   incidente", "Crear tipo de tiempo fuera personal", "Crear Terminación de Contrato de Trabajo").
   Se corrigieron las instrucciones "Guardar" de este lote. Otros módulos probablemente tengan el
   mismo patrón; conviene una revisión global.
2. **Nombre del módulo**: el menú superior dice "Planillas" (`_navigation.erb:194`, `t("Payroll")`),
   no "Nóminas". Los documentos de otros lotes de nóminas deberían revisarse con el mismo criterio.
3. **`../baculo`**: `git -C ../baculo status --short` reporta `M db/structure.sql` con fecha
   Dec 11 19:13 (anterior a esta sesión). No se modificó ningún archivo de la aplicación desde este
   lote; solo se leyeron archivos.

## Comprobaciones finales

- `git diff --check -- docs/nominas/` sin errores.
- Sin cambios en `docusaurus.config.js`, `sidebars.js`, `package.json`, `static/`, `src/`.
- Sin cambios en `auditoria/{PROGRESO,CAMBIOS,PENDIENTES,RESUMEN,PLAN}.md` ni en docs de otros lotes.
- No se ejecutó build ni comandos de git que alteren estado.
