# Lote: nóminas — destajos e incidentes (2)

## Evidencia transversal

- Menú Nóminas: `app/views/payroll/index.html.erb:4-8` (Settings, Destajos no pagados, Destajos pagados, Incidentes).
- Submenú Settings (incluye Tipos de destajo, Grupos): `app/views/payroll/piecework_types/_subnavigation.html.erb:1-12`, `app/views/payroll/job_positions/_subnavigation.html.erb:1-12`.
- Rutas del lote: `config/routes.rb:1300-1315` (`piecework_type_groups`, `piecework_types` + export, `unpaid_pieceworks` + datatables, `paid_pieceworks`, `piecework_holidays`, `incidents` + duplicate).
- Rótulos de botones de creación/actualización: `f.submit t("helpers.submit.create"/"update", model: ...)`; `config/locales/es-DO.yml:401-403` ("Crear %{model}" / "Actualizar %{model}").
- Modelos: `piecework_type: "tipo de destajo"`, `piecework: "destajo"`, `piecework_holiday: "destajo de asueto"`, `piecework_type_group: "categoría de tipo de destajo"`, `incident: "incidente"` — `config/locales/es-DO.yml:337-346`.
- El rótulo "Filtrar:" de las tablas viene de `ZauruDataTables` — `app/assets/javascripts/datatables_registry.js:40`.

## docs/nominas/destajos/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Enlaces a los 5 tutoriales: los archivos existen con esos nombres en `docs/nominas/destajos/`.
- "Al generar/aprobar la nómina se incluyen los destajos no pagados del rango de fechas y de los empleados incluidos" — `app/models/payroll.rb:344-350,1086-1093`.
- "Al pagar la nómina los destajos pasan a pagados" — `app/models/payroll_run.rb:168-169`; al revertir el pago vuelven a no pagados — `app/models/payroll_run.rb:198-204`.

## docs/nominas/destajos/tipos-de-destajo.md — CORREGIDO

### Verificado sin cambios
- Navegación Nóminas > Settings > Tipos de destajo — `app/views/payroll/job_positions/_subnavigation.html.erb:8`.
- Exportar a Excel del listado — `app/views/payroll/piecework_types/index.html.erb:7`, `app/controllers/payroll/piecework_types_controller.rb:25-31`.
- Editar/Borrar desde el detalle — `app/views/payroll/piecework_types/show.html.erb:89-93`.
- Campos Valor, Unidad de medida, Cuenta contable, Grupo, Incluye bonificación, Forzar bonificación, Es hora extra — `app/views/payroll/piecework_types/_form.html.erb:6,39,48,51,60,62,75`.
- Muestras JSON de la API (índice con `piecework_type_group`, `new.json` sin envoltorio, 204 al actualizar/borrar) — `app/controllers/payroll/piecework_types_controller.rb:20,52,94,111`.

### Cambio 1 — El formulario también pide Código y Descripción
- Antes: la lista de campos saltaba de "Activo" a "Nombre".
- Después: se agregan **Código** (obligatorio) y **Descripción**.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/payroll/piecework_types/_form.html.erb:19-26` (Código), `:64-72` (Descripción); obligatoriedad de `id_number` en `app/models/piecework_type.rb:13`.
- Confianza: alta

### Cambio 2 — El botón de creación no dice "Guardar"
- Antes: `3. Hacer clic en **"Guardar"**.`
- Después: `3. Hacer clic en **"Crear tipo de destajo"**.`
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/piecework_types/_form.html.erb:93`, `config/locales/es-DO.yml:401-402`.
- Confianza: media-alta (el literal del modelo vive en Redis; la clave es `helpers.submit.create` + `PieceworkType`).

## docs/nominas/destajos/grupos-de-tipos-de-destajo.md — CORREGIDO

### Verificado sin cambios
- Navegación Nóminas > Settings > Grupos de tipos de destajo — `app/views/payroll/job_positions/_subnavigation.html.erb:7`.
- Campos Nombre, Número de identificación, Descripción — `app/views/payroll/piecework_type_groups/_form.html.erb:4,14,24`; solo `name` es obligatorio — `app/models/piecework_type_group.rb:8`.
- La API de creación devuelve la URL como texto — `app/controllers/payroll/piecework_type_groups_controller.rb:65` (coincide con la muestra del doc).

### Cambio 1 — El botón de creación no dice "Guardar"
- Antes: `3. Hacer clic en **"Guardar"**.`
- Después: `3. Hacer clic en **"Crear grupo de tipo de destajo"**.`
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/piecework_type_groups/_form.html.erb:39`, `config/locales/es-DO.yml:401-402`.
- Confianza: media (el literal del modelo vive en Redis).

## docs/nominas/destajos/destajos-pagados.md — CORREGIDO

### Verificado sin cambios
- Navegación Nóminas > Destajos pagados y ruta `/payroll/paid_pieceworks` — `app/views/payroll/index.html.erb:7`, `config/routes.rb:1307`.
- Columnas del listado (ID, supervisor, locación, fecha, notas, registros, empleados, valor, transacciones) — `app/views/payroll/paid_pieceworks/index.html.erb:16-25`.
- Filtro por agencia con "Locación" y "Cambiar" solo con permiso — `app/views/payroll/paid_pieceworks/index.html.erb:3-11`, `app/controllers/payroll/paid_pieceworks_controller.rb:22`.
- Búsqueda por ID, notas, agencia o empleado — `app/models/piecework.rb:25-44`.
- Detalle sin edición ni borrado para destajos pagados — `app/views/payroll/pieceworks/_show.html.erb:202-208`.

### Cambio 1 — `Ver un destajo pagado` no devuelve un objeto vacío
- Antes: "Esto devolverá un JSON similar a este: `{}`".
- Después: "La respuesta devuelve el destajo pagado con sus datos generales, sus detalles y los formularios asociados."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/paid_pieceworks_controller.rb:99-112` (`render json: jsn` con `piecework_details` y `submissions`).
- Confianza: alta

## docs/nominas/destajos/destajos-no-pagados.md — CORREGIDO

### Verificado sin cambios
- Navegación Nóminas > Destajos no pagados — `app/views/payroll/index.html.erb:6`.
- Columnas y acciones (ver, editar, borrar) — `app/views/payroll/unpaid_pieceworks/index.html.erb:21-30`, `app/views/payroll/unpaid_pieceworks/_show.json.jbuilder:2-12`.
- Búsqueda por ID, notas, agencia o empleado — `app/models/piecework.rb:25-44`.
- Supervisor = puesto asalariado; empleados activos con contrato de destajo — `app/controllers/payroll/unpaid_pieceworks_controller.rb:297,307`.
- Solo el botón "+" en pantalla (el controlador aún acepta +2/+5/+10/+20) — `app/views/payroll/unpaid_pieceworks/_form.html.erb:142`.
- "Enter como Tab", recálculo inmediato, valor 0 al borrar fila, filas repetidas en rojo — `app/assets/javascripts/payroll/unpaid_pieceworks.js:150-151,213-232,260-307,312-361,699-730`; `app/assets/stylesheets/scaffolds.css.scss:2489-2491`.
- Botones "Crear destajo"/"Actualizar destajo" — `app/views/payroll/unpaid_pieceworks/_form.html.erb:167-169`, `config/locales/es-DO.yml:339,401-403`.
- Solo los no pagados se pueden borrar — `app/views/payroll/pieceworks/_show.html.erb:202-208`.

### Cambio 1 — El detalle incluye la columna "Forzar bonificación de semana completa"
- Antes: la enumeración de columnas del detalle omitía esa columna.
- Después: se agrega "forzar bonificación de semana completa" a la lista.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/payroll/pieceworks/_show.html.erb:37,61`.
- Confianza: alta

### Cambio 2 — Los empleados se limitan a la agencia del supervisor
- Antes: "Solo se muestran empleados activos con contrato de tipo destajo."
- Después: se aclara que al elegir supervisor la lista se limita a los empleados de su agencia.
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/payroll/unpaid_pieceworks_controller.rb:299-304`, `app/views/payroll/unpaid_pieceworks/_form.html.erb:41,52` (`data-employee-filter-active`).
- Confianza: alta

### Cambio 3 — La papelera no borra al instante una fila ya guardada
- Antes: "**Icono de papelera**: borra la fila de inmediato."
- Después: "quita la fila de inmediato; si la fila ya estaba guardada, queda marcada en rojo y se borra al guardar el destajo."
- Clasificación: INCORRECTO
- Evidencia: `app/assets/javascripts/payroll/unpaid_pieceworks.js:630-648` (marca `_destroy` y clase `deleted`), `app/assets/stylesheets/scaffolds.css.scss:2489-2491`.
- Confianza: alta

### Cambio 4 — Las partidas contables dependen también de la cuenta por pagar
- Antes: "Genera las partidas contables... a menos que la configuración 'Evitar generación de partidas en destajos' esté marcada."
- Después: se agrega "también requiere que la cuenta por pagar de destajos esté configurada en los ajustes de nómina".
- Clasificación: CONDICIONAL
- Evidencia: `app/models/piecework.rb:49-52,72`, `app/views/payroll/payroll_settings/new.html.erb:24-27`.
- Confianza: alta

### Cambio 5 — La alerta de monto máximo es del formulario, no del guardado
- Antes: "Verifica si algún empleado supera el 'Monto máximo...' y muestra una alerta si corresponde" (dentro de "Al guardar...").
- Después: se describe como resaltado mientras se completa el formulario.
- Clasificación: INCORRECTO
- Evidencia: `app/assets/javascripts/payroll/unpaid_pieceworks.js:312-361`, `app/views/payroll/unpaid_pieceworks/_form.html.erb:6`.
- Confianza: alta

### Cambio 6 — Las respuestas de `show`, `edit` y `update` no son `{}`
- Antes: tres muestras "Esto devolverá un JSON similar a este: `{}`".
- Después: descripciones del contenido real (destajo + detalles; destajo + empleados; destajo actualizado).
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/unpaid_pieceworks_controller.rb:101-116,145-153,246-254`.
- Confianza: alta

## docs/nominas/destajos/destajos-de-feriado.md — SIN_CAMBIOS

### Verificado sin cambios
- Botón "Nuevo destajo de asueto" en el listado de no pagados — `app/views/payroll/unpaid_pieceworks/index.html.erb:5`, `config/locales/es-DO.yml:346`.
- Opciones de horas 9, 8, 5 y 4 — `app/controllers/payroll/piecework_holidays_controller.rb:15`.
- Solo tipos de destajo con valor 1.00 — `app/controllers/payroll/piecework_holidays_controller.rb:20`.
- Campos Día del asueto, Horas, Tipo de destajo, Locación — `app/views/payroll/piecework_holidays/_form.html.erb:4,14,27,40`.
- Cálculo: promedio ordinario/11 (4 h) + ordinario + extraordinario, entre 48; se toma el mayor entre ese valor y el salario por hora del contrato, por las horas del asueto — `app/models/piecework_holiday.rb:32-38`.
- Supervisor asalariado de la agencia, notas con el nombre del tipo y destino "Destajos no pagados" — `app/models/piecework_holiday.rb:19,42-50`; `app/controllers/payroll/piecework_holidays_controller.rb:37`.

## docs/nominas/incidentes.md — CORREGIDO

### Verificado sin cambios
- Navegación Nóminas > Incidentes — `app/views/payroll/index.html.erb:8`.
- Columnas del listado (ID, fecha, hora, empleado, tipo, notas, monto, descontado) — `app/views/payroll/incidents/index.html.erb:10-20`.
- Duplicar existe en cada fila — `app/views/payroll/incidents/index.html.erb:35`.
- Descuento por monto fijo, porcentaje o fórmula; flexible editable — `app/views/payroll/incident_types/_form.html.erb:48-123`, `app/assets/javascripts/payroll/incidents.js:234-266`.
- Descuento como días de tiempo fuera personal — `app/views/payroll/incident_types/_form.html.erb:35-46`, `app/models/incident.rb:92-104`.
- Los incidentes del rango de fechas se aplican al procesar la nómina; al pagarla quedan descontados y al revertir vuelven a "en proceso" — `app/models/payroll.rb:286,958`, `app/models/payroll_run.rb:172-175,198-204`.

### Cambio 1 — El listado no filtra por agencia
- Antes: "Se puede buscar por empleado y filtrar por agencia." (sección "Busqueda y filtros").
- Después: "El campo **'Filtrar'** de la tabla busca en todas las columnas, incluyendo el empleado." Sección renombrada a "Búsqueda".
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/incidents/index.html.erb:1-43` (sin formulario de agencia), `app/controllers/payroll/incidents_controller.rb:16-24` (no lee `params[:agency]`), `app/assets/javascripts/payroll/incidents.js:447-455`.
- Confianza: alta

### Cambio 2 — "Duplicar" guarda la copia de inmediato con la fecha un mes después
- Antes: pasos 2-4 decían que copiaba los datos, se modificaba la fecha y se hacía clic en "Guardar".
- Después: la copia se guarda al hacer clic, con la fecha un mes después; luego se abre y se edita si hace falta.
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/payroll/incidents_controller.rb:130-142` (`dup`, `date + 1.month`, `save`).
- Confianza: alta

### Cambio 3 — El formulario no tiene "Cantidad" ni "Referencia"
- Antes: campos Empleado, Tipo de incidente, Fecha, Cantidad, Referencia, Notas.
- Después: Empleado, Tipo de incidente, Fecha, Hora, Monto total (condicional), Cuotas (solo al crear, con frecuencia y vista previa), Notas, PDF.
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/payroll/incidents/_form.html.erb:19-30,42-50,52-63,67-121,127-146`; `app/models/incident.rb:15` (atributos virtuales `total_amount`, `installments`, `payment_frequency`); `app/models/incident.rb:165-193` (cuotas); la tabla no tiene columnas `quantity` ni `reference` — `db/schema.rb:1774-1797`.
- Confianza: alta

### Cambio 4 — El botón de creación es "Crear incidente"
- Antes: `3. Hacer clic en **"Guardar"**.`
- Después: `3. Hacer clic en **"Crear incidente"**.`
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/incidents/_form.html.erb:156`, `config/locales/es-DO.yml:341,401-402`.
- Confianza: alta

### Cambio 5 — El botón de actualización es "Actualizar incidente"
- Antes: `3. Hacer clic en **"Guardar"**.` (Editar un incidente).
- Después: `3. Hacer clic en **"Actualizar incidente"**.`
- Clasificación: INCORRECTO
- Evidencia: `app/views/payroll/incidents/_form.html.erb:154`.
- Confianza: alta

### Cambio 6 — El detalle muestra hora, estado del descuento, saldo de tiempo fuera personal y PDF
- Antes: "Fecha", "Referencia y notas".
- Después: "Fecha y hora", "Estado del descuento y enlace a la nómina", "Saldo de tiempo fuera personal", "PDF adjunto", "Notas".
- Clasificación: INCOMPLETO
- Evidencia: `app/views/payroll/incidents/show.html.erb:9-73`.
- Confianza: alta

### Cambio 7 — Editar y borrar desaparecen también mientras la nómina está en proceso
- Antes: "Solo se pueden borrar incidentes que no hayan sido incluidos en una nómina pagada."
- Después: los botones desaparecen cuando la nómina que incluye el incidente ya se generó o se pagó.
- Clasificación: CONDICIONAL
- Evidencia: `app/views/payroll/incidents/show.html.erb:116-117`, `app/views/payroll/incidents/index.html.erb:37-38`, `app/models/payroll.rb:958` (`deducted: nil` = en proceso).
- Confianza: alta

### Cambio 8 — La importación se inicia con el botón "Importar" del listado
- Antes: "En el submenú de incidentes, seleccionar 'Importar incidentes'... Seleccionar el archivo... Hacer clic en 'Importar'."
- Después: botón **"Importar"** en el listado; luego tipo de documento, archivo y nota; y revisión de los datos antes de confirmar.
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/payroll/incidents/index.html.erb:5`, `app/views/settings/data_imports/_form.html.erb:4,22,33,87`, `app/controllers/settings/data_imports_controller.rb:73-86,112-141,233-248`, `app/models/data_import.rb:15`.
- Confianza: alta

### Pendiente
- Muestra de "Obtener estructura para editar un incidente": el controlador envuelve la respuesta en `incident`, `employees` e `incident_types_grouped`, pero la muestra del doc es un objeto plano — `app/controllers/payroll/incidents_controller.rb:70-79`. No se editó por ser una muestra "similar a"; revisar si se documenta el envoltorio.
- Los literales "Cuotas" (`Installments`), "Frecuencia de cuotas" (`InstallmentsFrequency`), "Monto total" (`TotalAmount`), "Nuevo" (`NewPiecework`) e "Importar" (`Import`) viven en Redis (`config/initializers/i18n_backend.rb:71`); se validó la clave, no el literal.

## Notas de entorno

- `git -C ../baculo status --short` muestra ` M db/structure.sql` (modificado el 11-dic-2026 19:13, antes de esta sesión). No se tocó `../baculo`: solo lecturas (`ls`, `grep`, `sed`).
- `git diff --check` sin errores en los archivos del lote.
