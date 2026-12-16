# Lote: primeros-pasos (proyectos, reportes entregables)

## docs/primeros-pasos/proyectos.md — CORREGIDO

`Proyectos` = `Tag`; `Categorías de proyectos` = `TagCategory` (pestañas `t("Tags")` / `t("TagCategories")`).

### Verificado sin cambios
- Navegación Configuraciones > "proyectos" — `app/views/layouts/_navigation.erb:43`, `app/views/settings/index.html.erb:9`
- Pestañas Proyectos / Categorías de proyectos — `app/views/settings/tags/index.html.erb:4-5`, `app/views/settings/tag_categories/index.html.erb:4-5`
- Campos activo / padre / nombre / descripción / imagen / PDF — `app/views/settings/tag_categories/_form.html.erb:3,6-11,19-21,29-59` y `app/views/settings/tags/_form.html.erb:3,6-11,19-21,29-59`
- Duplicar y Gráfico en el listado de categorías — `app/views/settings/tag_categories/index.html.erb:43,45`; rutas `config/routes.rb:255-259`
- Sufijo "copia" al duplicar — `app/controllers/settings/tag_categories_controller.rb:110`
- Nube de proyectos en Ítems y Beneficiarios — `app/views/settings/items/index.html.erb:20`, `app/views/settings/payees/index.html.erb:18`, `app/views/shared/_tag_cloud_body.html.erb:5-21`
- Rutas de API `/settings/tags`, `/settings/tags/tag_categories`, DELETE 204 — `config/routes.rb:255-260`, `app/controllers/settings/tags_controller.rb:101`, `app/controllers/settings/tag_categories_controller.rb:86`

### Cambio 1 — Duplicar también copia los proyectos de la categoría
- Antes: "Zauru creará una copia de la categoría con el sufijo "copia" y todas sus subcategorías hijas serán duplicadas también."
- Después: "Zauru creará una copia de la categoría con el sufijo "copia", y también se duplicarán sus subcategorías hijas y los proyectos que contenga."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/tag_category.rb:72-84` (duplica hijos y `tags`)
- Confianza: alta

### Cambio 2 — La categoría de un proyecto es opcional
- Antes: "cada uno pertenece a una Categoría de Proyecto."
- Después: "cada uno puede pertenecer a una Categoría de Proyecto."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/tag.rb:44-47` (sin presencia de `tag_category_id`), `config/environments/production.rb:113` (`belongs_to_required_by_default = false`), `app/views/settings/tags/_form.html.erb:10` (opción en blanco)
- Confianza: alta

### Cambio 3 — Concordancia de género en el flujo de Proyectos
- Antes: "crear una nueva proyecto" / "el proyecto no estará Activa" / "esta proyecto" / "la proyecto se creó"
- Después: "crear un nuevo proyecto" / "el proyecto no estará Activo" / "este proyecto" / "el proyecto se creó"
- Clasificación: INCORRECTO (redacción)
- Evidencia: `activerecord.models.tag: "proyecto"` — `config/locales/es-DO.yml:274`
- Confianza: alta

### Cambio 4 — El gráfico muestra "los proyectos"
- Antes: "y las proyectos contenidas en cada categoría."
- Después: "y los proyectos contenidos en cada categoría."
- Clasificación: INCORRECTO (redacción)
- Evidencia: `app/controllers/settings/tag_categories_controller.rb:238-249` (nodos de tags en el grafo)
- Confianza: alta

### Cambio 5 — Actualizar proyecto no devuelve JSON
- Antes: bloque JSON con el registro (id 13545…)
- Después: "En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/tags_controller.rb:99-101`
- Confianza: alta

### Cambio 6 — Actualizar categoría de proyecto no devuelve JSON
- Antes: bloque JSON con el registro (id 3106…)
- Después: "En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/tag_categories_controller.rb:84-86`
- Confianza: alta

### Pendiente
- Terminología "Categoría de proyecto" vs `activerecord.models.tag_category: "grupo de proyectos"` (`config/locales/es-DO.yml:331`, `es-GT.yml:338`). No se puede leer el backend de Redis (`config/initializers/i18n_backend.rb:71`), y otro doc del repo ya usa "grupo de proyectos" (`docs/contabilizacion-de-proyectos/proyectos-subproyectos.md:91`). Se conserva el texto actual.
- Rótulos "Nueva Proyecto" (línea 104), "Crear Proyecto" (127) y "Crear Categoría de proyecto" (39): generados por `t("NewTag")`, `t("NewTagCategory")` y `helpers.submit.create` + `activerecord.models.*`; literal real solo en Redis. Se conservan.

## docs/primeros-pasos/reportes-entregables.md — CORREGIDO

### Verificado sin cambios
- Navegación Configuraciones > Reportes Entregables — `app/views/layouts/_navigation.erb:47` (el enlace del índice de Configuraciones está comentado: `app/views/settings/index.html.erb:12`)
- Campos activo / usuario / operación / argumentos / asunto / zoom / orientación / tamaño — `app/views/settings/deliverable_reports/_form.html.erb:3,6-8,16-18,27-33,43-45,92-94,102-104,112-114`
- Usuarios ofrecidos (suscripción activa + administradores) — `app/controllers/settings/deliverable_reports_controller.rb:30-32`
- Botón de envío de prueba "Enviar Email" en el listado — `app/views/settings/deliverable_reports/index.html.erb:38`
- Envío inmediato: parámetros `p_id`, `r_url`, `r_params`, `r_to`, `r_name`, `r_body` y asunto por defecto "Reporte desde Zauru" — `app/controllers/settings/deliverable_reports_controller.rb:212-292`
- Respuestas hardcodeadas `{"notice":"SuccessfullySent"}` / `{"alert":"Error"}` — `app/controllers/settings/deliverable_reports_controller.rb:194,199`
- Orientación Vertical/Horizontal — `app/models/deliverable_report.rb:11-14`

### Cambio 1 — La repetición es diaria, no cada hora
- Antes: "**Repetir cada hora:** Seleccione la hora del día en que se enviará el reporte diariamente (formato 24 horas)."
- Después: "**Repetir diariamente:** Seleccione la hora del día en que se enviará el reporte (formato 24 horas, de 0 a 23)."
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/deliverable_reports/_form.html.erb:53-59` (clave `DailyAt`, opciones 0..23), `app/models/deliverable_report.rb:23`
- Confianza: alta

### Cambio 2 — El día de la semana se elige por nombre
- Antes: "(0=Domingo, 1=Lunes, ..., 6=Sábado)"
- Después: sin paréntesis numérico
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/deliverable_reports/_form.html.erb:66` (opciones con `t('date.day_names')`), `app/models/deliverable_report.rb:24`
- Confianza: alta

### Cambio 3 — El día del mes llega hasta 28
- Antes: "Seleccione el día del mes en que se enviará el reporte (1-31)."
- Después: "(1-28)"
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/deliverable_reports/_form.html.erb:77`, `app/models/deliverable_report.rb:25`
- Confianza: alta

### Cambio 4 — Solo una frecuencia a la vez
- Antes: (no se indicaba)
- Después: "Solo puede configurar una de las tres frecuencias; si completa más de una, el reporte no se guarda."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/deliverable_report.rb:76-82`
- Confianza: alta

### Cambio 5 — Valores de zoom y tamaños de página
- Antes: "Ajuste el nivel de zoom del reporte PDF generado." / "Carta (Letter), Oficio (Legal), A4, etc."
- Después: "(80, 90, 100, 110 o 120 %)" / "Carta (Letter), Oficio (Legal), A4 o B5."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/settings/deliverable_reports/_form.html.erb:94`, `app/models/deliverable_report.rb:4-9`
- Confianza: alta

### Cambio 6 — El envío inmediato no está en todos los reportes
- Antes: "Esta funcionalidad está disponible desde cualquier reporte del sistema" / "la opción de envío inmediato siempre está a la mano"
- Después: "disponible en algunos reportes del sistema" / "use la opción de envío inmediato en los reportes que la incluyen"
- Clasificación: INCORRECTO
- Evidencia: botones solo en `app/views/sales/reports/client_pending_payments.html.erb`, `client_pending_overdue_payments.html.erb`, `record_of_clients_between_months_pdf.html.erb` y `app/views/contracts/active_contracts/contract_status.html.erb`; JS limitado a `app/assets/javascripts/sales/reports.js.coffee` y `contracts/active_contracts.js`
- Confianza: alta

### Cambio 7 — Respuesta del envío de prueba
- Antes: `{"status": "ok"}`
- Después: "un JSON con la clave `notice`, que contiene el mensaje de confirmación… si falla, la misma clave contiene el mensaje de error."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/deliverable_reports_controller.rb:113-119`
- Confianza: alta

### Cambio 8 — Actualizar reporte entregable no devuelve JSON
- Antes: bloque JSON con el registro (id 27…)
- Después: "En caso de éxito, retorna un código HTTP `200 OK` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/deliverable_reports_controller.rb:80-82`
- Confianza: alta

### Pendiente
- Rótulos "Crear Reporte entregable" (línea 52), "Enviar Email" (75) y etiquetas de repetición (`DailyAt`/`WeeklyOn`/`MonthlyOn`): literales solo en Redis. Se conservan.
- `activerecord.models.deliverable_report` traduce "reporte por correo" (`config/locales/es-DO.yml:279`), distinto del título "Reportes Entregables" de la navegación; no se puede confirmar el literal en producción. Se conserva.
