# Lote: contabilización de proyectos (1)

Proyecto = `Tag` (`activerecord.models.tag: "proyecto"`, `config/locales/es-DO.yml:274`);
grupo de proyectos = `TagCategory` (`config/locales/es-DO.yml:331`).
`../baculo` no fue modificado por este lote; `git -C ../baculo status --short` muestra
` M db/structure.sql`, alteración preexistente ajena a este lote.

## docs/contabilizacion-de-proyectos/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Proyectos agrupan transacciones, facturas, presupuestos y balances — `app/models/tag.rb:9-37`, `app/controllers/accounting/reports_controller.rb:2229-2247`, `app/controllers/accounting/tagged_budgets_controller.rb:1-30`
- Subproyectos como jerarquía de grupos de proyectos — `app/models/tag_category.rb:3-8`, `app/controllers/settings/tag_categories_controller.rb:138-149`

## docs/contabilizacion-de-proyectos/proyectos-crear-proyecto.md — CORREGIDO

### Verificado sin cambios
- Configuraciones > Proyectos — `app/views/layouts/_navigation.erb:43`, `app/views/settings/index.html.erb:9`, `app/views/settings/tags/index.html.erb:4`
- Campos nombre y descripción; botón de creación — `app/views/settings/tags/_form.html.erb:19-35,62-70`
- Mensaje de éxito al crear — `app/controllers/settings/tags_controller.rb:80-82`
- Rutas API `/settings/tags(.json)` y DELETE 204 — `config/routes.rb:260`, `app/controllers/settings/tags_controller.rb:113-120`
- Proyecto asociable a transacciones, facturas, envíos, casos, órdenes de compra y cotizaciones — `app/models/tag.rb:9-37`, `app/models/quote.rb:20`

### Cambio 1 — Actualizar proyecto responde 204, no un JSON
- Antes: "Esto devolverá un JSON similar a este:" + bloque JSON del proyecto.
- Después: "En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/tags_controller.rb:94-101` (`format.json { head :no_content }`)
- Confianza: alta

### Cambio 2 — Concordancia del título
- Antes: "### obtener proyecto disponibles"
- Después: "### obtener proyectos disponibles"
- Clasificación: INCORRECTO (redacción)
- Evidencia: listado de varios proyectos en `/settings/tags.json` — `app/controllers/settings/tags_controller.rb:34`
- Confianza: alta

### Pendiente
- El ejemplo de `POST /settings/tags.json` muestra un JSON de errores ("ya ha sido tomado") como respuesta esperada. Es una salida posible (`app/controllers/settings/tags_controller.rb:82-88`), pero conviene que un humano decida si debe ilustrarse con una respuesta exitosa.

## docs/contabilizacion-de-proyectos/proyectos-subproyectos.md — CORREGIDO

### Verificado sin cambios
- Subproyecto = grupo de proyectos con padre — `app/models/tag_category.rb:3-8`, `config/locales/es-DO.yml:331`
- Rutas `/settings/tags/tag_categories` y respuestas 204 al actualizar/borrar — `config/routes.rb:255`, `app/controllers/settings/tag_categories_controller.rb:80-98`
- Crear grupo de proyectos devuelve JSON con `parent_tag_category_id` — `app/controllers/settings/tag_categories_controller.rb:63-73,138-149`
- Video conservado (sin cambios, no se pudo verificar su contenido)

### Cambio 1 — Frase duplicada antes del video
- Antes: "...aprovecharlos al máximo." + "Este video muestra como poder utilizarlos y aprovecharlos al máximo:"
- Después: una sola frase introductoria terminada en dos puntos, seguida del video.
- Clasificación: DUPLICADO
- Evidencia: dos frases consecutivas remitían al mismo video (texto previo a la edición, `docs/contabilizacion-de-proyectos/proyectos-subproyectos.md:7-9`)
- Confianza: alta

## docs/contabilizacion-de-proyectos/proyectos-adjuntar-un-gasto-a-un-proyecto.md — CORREGIDO

### Verificado sin cambios
- Contabilidad > Transacciones > Nueva Transacción — `app/views/layouts/_navigation.erb:65`, `app/views/accounting/entries/index.html.erb:18`, `app/helpers/application_helper.rb:248-250`
- Selector de proyectos en Información adicional — `app/views/accounting/entries/_form.html.erb:260-278`
- Proyectos visibles en el detalle de la transacción — `app/views/accounting/entries/show.html.erb:439-441`
- `tag_ids` aceptado por la API y JSON de respuesta — `app/controllers/accounting/entries_controller.rb:509-512,854-874`
- El gasto aparece en el balance del proyecto — `app/controllers/accounting/reports_controller.rb:2240-2247`

### Cambio 1 — Al crear se genera una transacción, no una factura
- Antes: "Luego de crear la factura le aparecerá un mensaje..."
- Después: "Luego de crear la transacción le aparecerá un mensaje..."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/accounting/entries_controller.rb:509` (aviso con modelo `Entry`), `config/locales/es-DO.yml:287` (`entry: "transacción"`)
- Confianza: alta

### Cambio 2 — Concordancia y ortografía
- Antes: "crear un nueva transacción" / "se vera reflejada"
- Después: "crear una nueva transacción" / "se verá reflejada"
- Clasificación: INCORRECTO (redacción)
- Evidencia: contexto de la página (transacción de gasto) y `app/controllers/accounting/entries_controller.rb:509`
- Confianza: alta

## docs/contabilizacion-de-proyectos/proyectos-adjuntar-una-factura-a-un-proyecto.md — CORREGIDO

### Verificado sin cambios
- Ventas > Facturas no Pagadas > Nueva Factura — `app/views/layouts/_navigation.erb:100`, `app/views/sales/unpaid_invoices/index.html.erb:28`
- Proyecto en Información adicional del formulario de factura — `app/views/sales/unpaid_invoices/_form.html.erb:431-439`
- Proyectos visibles en el detalle de la factura — `app/views/sales/invoices/_show.html.erb:261-262`
- `tag_ids` aceptado y JSON de respuesta — `app/controllers/sales/unpaid_invoices_controller.rb:1307,620-624`

### Cambio 1 — Errores de palabra y tildes en el cierre del paso
- Antes: "le parecerá un mensaje de éxito" / "se mostraran" / "se vera reflejada"
- Después: "le aparecerá un mensaje de éxito" / "se mostrarán" / "se verá reflejada"
- Clasificación: INCORRECTO (redacción)
- Evidencia: aviso de creación — `app/controllers/sales/unpaid_invoices_controller.rb:621`
- Confianza: alta

## docs/contabilizacion-de-proyectos/proyectos-balance-mensual.md — REVISION_HUMANA

### Verificado sin cambios
- Contabilidad > Reportes > Balance del Proyecto (grupo Proyectos) — `app/views/layouts/_navigation.erb:69`, `app/views/layouts/accounting/_reports.html.erb:56-59`
- Selector de proyecto y botón Cambiar — `app/views/accounting/reports/tagged_balance.html.erb:3-15`
- Balance sin IVA — `app/views/accounting/reports/tagged_balance.html.erb:1` (`t("TaggedBalance") + " " + t("NoVAT")`)
- Lista de transacciones del proyecto — `app/views/accounting/reports/tagged_balance.html.erb:85-130`

### Pendiente
- El documento lo presenta como "balance mensual" y "mes a mes", pero el reporte lista todas las transacciones del proyecto sin filtro ni agrupación por mes (`app/controllers/accounting/reports_controller.rb:2229-2247,2269-2295`; único filtro: `tag`). No se pudo leer el rótulo real de `t("TaggedBalance")` (Redis, `config/initializers/i18n_backend.rb:71`); se conserva el texto y el título para revisión humana.

## docs/contabilizacion-de-proyectos/proyectos-presupuestos-mensuales.md — CORREGIDO

### Verificado sin cambios
- Contabilidad > Presupuestos > pestaña Presupuestos por Proyecto > Nuevo Presupuesto — `app/views/layouts/_navigation.erb:66`, `app/views/accounting/tagged_budgets/index.html.erb:3-10`, `app/views/accounting/tagged_budgets/new.html.erb:3-9`
- Tipo ingreso/gasto y selector de proyecto — `app/views/accounting/tagged_budgets/_form.html.erb:3-29`
- Botón "Crear presupuesto por proyecto" — `app/views/accounting/tagged_budgets/_form.html.erb:93`, `config/locales/es-DO.yml:290`
- Mensaje de éxito y botón Ver (ojo) — `app/controllers/accounting/tagged_budgets_controller.rb:428`, `app/views/accounting/tagged_budgets/index.html.erb:42`, `app/helpers/application_helper.rb:228-230`
- API: listado/detalle/creación con JSON, actualización con JSON y borrado 204 — `config/routes.rb:396-398`, `app/controllers/accounting/tagged_budgets_controller.rb:11-30,414-439,443-459,472-479`

### Cambio 1 — El monto total no se captura
- Antes: "c. Coloque el monto total del proyecto."
- Después: "c. El monto total del presupuesto se va calculando automáticamente con la suma de los rubros y se muestra en la parte inferior."
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/tagged_budgets/_form.html.erb:58,67,75` (solo montos por rubro y total calculado), `app/models/tagged_budget.rb:30-45` (`fill_amount`)
- Confianza: alta

### Cambio 2 — No existe el botón "+2" en este formulario
- Antes: "Para agregar un rubro extra presione "+" para agregar dos rubros extras presione "+2"."
- Después: "Para agregar otro rubro presione "+"."
- Clasificación: DESACTUALIZADO
- Evidencia: un solo botón de alta `add-tagged-budget-detail` — `app/views/accounting/tagged_budgets/_form.html.erb:60`; cada clic agrega una fila — `app/assets/javascripts/accounting/tagged_budgets.js:231-237`. No hay ningún botón "+2" en las vistas actuales; el controlador de transacciones solo conserva esos valores de `commit` como compatibilidad — `app/controllers/accounting/entries_controller.rb:410-424`
- Confianza: alta
