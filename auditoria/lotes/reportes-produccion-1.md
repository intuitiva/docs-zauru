# Lote: reportes de producción (1)

Evidencia de código (solo lectura): `../baculo/app/views/production/reports`, `../baculo/app/controllers/production/reports_controller.rb`, `../baculo/config/routes.rb`, `../baculo/app/views/layouts/production/_reports.html.erb`, `../baculo/app/views/layouts/_navigation.erb`.

Nota transversal: los literales de botones/encabezados salen de Redis (`config/initializers/i18n_backend.rb:71`). Se validaron **claves** (`t('Change')`, `t('ExportExcel')`, `t('Tag')`…), no literales YAML (PLAN §9). El botón de los reportes es `submit_tag t("Change")`, no "Generar Reporte"; se documenta como "Cambiar" siguiendo el uso ya establecido en `docs/inventarios/existencias/index.md:25` y `app/views/inventories/stocks/index.html.erb:24`.

## docs/reportes-de-produccion/consolidado-de-detalles-de-ordenes-de-trabajo-por-etiqueta.md — CORREGIDO

### Verificado sin cambios
- Menú "Produccion > Reportes" y entrada del reporte en la barra lateral: `app/views/layouts/_navigation.erb:223`, `app/views/layouts/production/_reports.html.erb:10`.
- El reporte filtra órdenes de trabajo cerradas y no anuladas por etiqueta: `app/controllers/production/reports_controller.rb:285`.
- Incluye líneas de órdenes de compra de la misma etiqueta y facturas etiquetadas: `app/controllers/production/reports_controller.rb:377-415`, `448-476`; secciones en vista `consolidated_work_order_details_by_tag.html.erb:36-76`.
- Exportación a Excel: `consolidated_work_order_details_by_tag.html.erb:24`.
- Figcaption/URL `production/reports/consolidated_work_order_details_by_tag` existe como ruta: `config/routes.rb:1493`.

### Cambio 1 — El nombre del reporte en el menú incluye "de Detalles"
- Antes: `Seleccionar **"Consolidado de Ordenes de Trabajo por Etiqueta"**`
- Después: `Seleccionar **"Consolidado de Detalles de Ordenes de Trabajo por Etiqueta"**`
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/production/_reports.html.erb:10` (clave `ConsolidatedWorkOrderDetailsByTag`), mismo nombre que el título del documento (`title:` línea 2).
- Confianza: alta

### Cambio 2 — El reporte no tiene rango de fechas; pide una etiqueta
- Antes: `3. Seleccione el rango de fechas.` / `4. Presione **"Generar Reporte"**.`
- Después: `3. En el formulario del reporte, seleccione la etiqueta que desea analizar.` / `4. Presione **"Cambiar"**.`
- Clasificación: INCORRECTO
- Evidencia: el formulario solo tiene `select_tag "tag_id"` y `submit_tag t("Change")` (`consolidated_work_order_details_by_tag.html.erb:4-13`); la acción solo lee `params[:tag_id]`, sin `start_date`/`end_date` (`app/controllers/production/reports_controller.rb:223-246`).
- Confianza: alta

### Cambio 3 — Cantidad consumida es una sola, no "entregadas y requeridas"
- Antes: `Items o paquetes consumidos con cantidades entregadas y requeridas.`
- Después: `Items o paquetes consumidos y su cantidad.`
- Clasificación: INCORRECTO
- Evidencia: una sola columna de cantidad, `SUM(COALESCE(delivered_quantity, booked_quantity))` (`app/controllers/production/reports_controller.rb:309`; encabezado `t("Quantity")` en `consolidated_work_order_details_by_tag.html.erb:90`).
- Confianza: alta

### Cambio 4 — Faltaban la utilidad bruta, los importes con IVA y el orden real
- Antes: "Costos de los items consumidos." / "Filas de facturas asociadas." / "Resultados ordenados por referencia, etiqueta de item/paquete y proveedor."
- Después: costos unitarios y totales con y sin IVA; ingresos de facturas con y sin IVA; utilidad bruta (ingresos − costos); orden por etiqueta, referencia, item/paquete y proveedor.
- Clasificación: INCOMPLETO + INCORRECTO
- Evidencia: columnas `UnitCostWithoutVat`, `Quantity`, `TotalCostWithoutVat`, `TotalCostWithVat` (`consolidated_work_order_details_by_tag.html.erb:89-92`); bloque de ingresos y utilidad bruta (`:36-76`, `124-130`); orden `[tag_label, reference, source_zid, item_bundle_label, vendor]` (`app/controllers/production/reports_controller.rb:444-446`).
- Confianza: alta

## docs/reportes-de-produccion/consolidado-de-materias-primas-para-ordenes-planificadas.md — CORREGIDO

### Verificado sin cambios
- Solo órdenes planificadas: no iniciadas, no cerradas, no anuladas, con fecha de inicio planificada (`app/controllers/production/reports_controller.rb:25-26`).
- Desglose por fecha de inicio planificada y total: `app/controllers/production/reports_controller.rb:27-41`; columnas de fecha y total en `consolidated_raw_materials_from_planned_production_orders.html.erb:9-12,25`.
- Stock disponible por item: `app/controllers/production/reports_controller.rb:44`; vista `:26`.
- Contrato JSON (`dates`, `rows`, `stocks`, `items`, orden de campos de `rows`): `app/controllers/production/reports_controller.rb:41,48`; ruta `config/routes.rb:1488`.
- Figcaption/URL `production/reports/consolidated_raw_materials_from_planned_production_orders` existe: `config/routes.rb:1488`.

### Cambio 1 — Falta la columna "Faltante"
- Antes: lista sin la columna de faltante
- Después: `- Faltante, cuando el stock disponible no alcanza la cantidad total requerida.`
- Clasificación: INCOMPLETO
- Evidencia: encabezado `t('Missing')` (`consolidated_raw_materials_from_planned_production_orders.html.erb:14`) y celda que solo se llena si el stock es menor al total (`:27`).
- Confianza: alta

## docs/reportes-de-produccion/eficiencia-de-ordenes-de-produccion.md — CORREGIDO

### Verificado sin cambios
- Filtro por rango de fechas y exportación: `production_orders_efficiency.html.erb:6-13,33`; fechas en controlador `app/controllers/production/reports_controller.rb:153-167`.
- Solo órdenes cerradas y no anuladas: `app/controllers/production/reports_controller.rb:174-178`.
- Item fabricado y cantidad completada: `production_orders_efficiency.html.erb:69,72`.
- Subproductos sumados: `app/controllers/production/reports_controller.rb:191-194`; vista `:71`.
- Campo extra condicionado a la variable de la empresa: `app/controllers/production/reports_controller.rb:169-171`; vista `:49-51`.

### Cambio 1 — El botón no es "Generar Reporte"
- Antes: `4. Presione **"Generar Reporte"**.`
- Después: `4. Presione **"Cambiar"**.`
- Clasificación: INCORRECTO
- Evidencia: `submit_tag t("Change")` en `production_orders_efficiency.html.erb:15`.
- Confianza: alta

### Cambio 2 — Falta la fecha de cierre
- Antes: lista sin fecha de cierre
- Después: `- Fecha de cierre.`
- Clasificación: INCOMPLETO
- Evidencia: columna `t('ClosingDate')` (`production_orders_efficiency.html.erb:44`, valor `:68`).
- Confianza: alta

### Cambio 3 — El consumo es solo de cantidades entregadas
- Antes: `Total de materias primas consumidas (suma de cantidades entregadas vs cantidades requeridas).`
- Después: `Total de materias primas consumidas (suma de las cantidades entregadas).`
- Clasificación: INCORRECTO
- Evidencia: `sum(:delivered_quantity)` (`app/controllers/production/reports_controller.rb:185-189`); el reporte no calcula cantidades requeridas.
- Confianza: alta

### Cambio 4 — La última columna es una diferencia, no una comparación con lo planificado
- Antes: "Comparativa entre lo planificado y lo real…" (viñeta y párrafo final)
- Después: "Diferencia entre el consumo (materias primas y subproductos) y el resultado obtenido…" y párrafo final acorde.
- Clasificación: INCORRECTO
- Evidencia: `raw_materials_total + subproducts_total - finished_good_quantity` (o `- extra_field_value`), bajo `t('DifferenceIncomeOutput')` (`production_orders_efficiency.html.erb:52,75-77`); no existe cálculo de cantidades planificadas en `app/controllers/production/reports_controller.rb:196-215`.
- Confianza: alta

## docs/reportes-de-produccion/grupo-materias-primas.md — SIN_CAMBIOS

### Verificado sin cambios
- Único reporte del grupo y su enlace: `app/views/layouts/production/_reports.html.erb:1-6`; destino existe (`docs/reportes-de-produccion/consolidado-de-materias-primas-para-ordenes-planificadas.md`).
- Título de grupo "Materias primas" coincide con `t('RawMaterials')` (`app/views/layouts/production/_reports.html.erb:1`).

## docs/reportes-de-produccion/grupo-ordenes-de-produccion.md — SIN_CAMBIOS

### Verificado sin cambios
- Los tres reportes del grupo existen y están en el menú: `app/views/layouts/production/_reports.html.erb:17-19`; rutas `config/routes.rb:1489-1491`.
- Destinos de los enlaces existen en `docs/reportes-de-produccion/`.
- Título de grupo coincide con `t('ProductionOrders')` (`app/views/layouts/production/_reports.html.erb:14`).

## docs/reportes-de-produccion/grupo-ordenes-de-trabajo.md — SIN_CAMBIOS

### Verificado sin cambios
- El reporte listado existe y enlaza bien: `app/views/layouts/production/_reports.html.erb:10`; ruta `config/routes.rb:1493`.
- Título de grupo coincide con `t('WorkOrders')` (`app/views/layouts/production/_reports.html.erb:7`).

### Pendiente
- Falta el reporte hermano "Consolidado de Detalles de Órdenes de Trabajo por Categoría de Etiqueta": existe en el menú (`app/views/layouts/production/_reports.html.erb:11`), tiene ruta (`config/routes.rb:1492`), acción (`app/controllers/production/reports_controller.rb:248-272`) y vista, pero no tiene página en `docs/`. No se enlaza porque el destino no existe y crear documentación nueva está fuera del alcance; requiere decisión del orquestador.

## docs/reportes-de-produccion/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Produccion > Reportes": `app/views/layouts/_navigation.erb:223`.
- Página de reportes con título y texto de selección: `app/views/production/reports/index.html.erb:1-2`.
- Tres grupos coinciden con la barra lateral de reportes: `app/views/layouts/production/_reports.html.erb:1,7,14`; los destinos `grupo-*.md` existen.
- Figcaption/URL `production/reports` existe: `config/routes.rb:1490` (`resources :reports, only: [:index]`).

## docs/reportes-de-produccion/ordenes-de-produccion-finalizadas-por-responsable.md — CORREGIDO

### Verificado sin cambios
- Filtro por fechas y exportación: `finished_production_orders_by_responsible.html.erb:6-13,43`; controlador `app/controllers/production/reports_controller.rb:104-138`.
- Columnas responsable, item fabricado y fecha de cierre: `finished_production_orders_by_responsible.html.erb:53-58,71-73`.
- Campo extra condicionado a la variable de la empresa: `app/controllers/production/reports_controller.rb:131-132`; vista `:59-61,75-81`.
- Solo órdenes cerradas y no anuladas: `app/controllers/production/reports_controller.rb:136`.

### Cambio 1 — El botón no es "Generar Reporte"
- Antes: `4. Presione **"Generar Reporte"**.`
- Después: `4. Presione **"Cambiar"**.`
- Clasificación: INCORRECTO
- Evidencia: `submit_tag t("Change")` (`finished_production_orders_by_responsible.html.erb:19`).
- Confianza: alta

### Cambio 2 — El formulario también permite filtrar por responsable
- Antes: `3. Seleccione el rango de fechas (fecha inicial y fecha final).`
- Después: `3. Seleccione el rango de fechas (fecha inicial y fecha final) y, si lo desea, el responsable.`
- Clasificación: INCOMPLETO
- Evidencia: selector `responsible_id` con `t("Responsible")` (`finished_production_orders_by_responsible.html.erb:14-17`); filtro en `app/controllers/production/reports_controller.rb:124-129,140`.
- Confianza: alta

### Cambio 3 — No hay "cantidad objetivo"
- Antes: `- Cantidad objetivo y cantidad completada.`
- Después: `- Cantidad completada.`
- Clasificación: INCORRECTO
- Evidencia: única columna de cantidad, `po.completed_quantity` bajo `t('ManufacturedQuantity')` (`finished_production_orders_by_responsible.html.erb:58,74`); no se muestra cantidad planificada/objetivo.
- Confianza: alta

### Pendiente
- La vista muestra además la columna `t('IdNumber')` (`finished_production_orders_by_responsible.html.erb:54`, valor `po.id_number` en `:70`) que el documento no menciona. No se añadió porque el literal en español se resuelve desde Redis (PLAN §9) y no hay constancia de su texto exacto.

## docs/reportes-de-produccion/productos-terminados-por-responsable.md — CORREGIDO

### Verificado sin cambios
- Filtro por fechas y exportación: `finished_products_by_responsible.html.erb:6-13,43`; controlador `app/controllers/production/reports_controller.rb:52-100`.
- Agrupación por responsable e item con suma de cantidad completada: `app/controllers/production/reports_controller.rb:85-96`; columnas `Responsible`, `Code`, `Product`, `TotalQuantity` (`finished_products_by_responsible.html.erb:52-57`; mismo orden en `finished_products_by_responsible.xls.erb:45-48`).
- Solo órdenes cerradas y no anuladas: `app/controllers/production/reports_controller.rb:79-81`.

### Cambio 1 — El botón no es "Generar Reporte"
- Antes: `4. Presione **"Generar Reporte"**.`
- Después: `4. Presione **"Cambiar"**.`
- Clasificación: INCORRECTO
- Evidencia: `submit_tag t("Change")` (`finished_products_by_responsible.html.erb:19`).
- Confianza: alta

### Cambio 2 — El formulario también permite filtrar por responsable
- Antes: `3. Seleccione el rango de fechas (fecha inicial y fecha final).`
- Después: `3. Seleccione el rango de fechas (fecha inicial y fecha final) y, si lo desea, el responsable.`
- Clasificación: INCOMPLETO
- Evidencia: selector `responsible_id` (`finished_products_by_responsible.html.erb:14-17`); filtro `app/controllers/production/reports_controller.rb:72-77,83`.
- Confianza: alta

### Cambio 3 — El reporte no muestra fechas; muestra el código del item
- Antes: `- Fechas de las ordenes.`
- Después: `- Codigo del item.`
- Clasificación: INCORRECTO
- Evidencia: columnas `Responsible`, `Code`, `Product`, `TotalQuantity` (`finished_products_by_responsible.html.erb:52-57`; `finished_products_by_responsible.xls.erb:45-48`); el rango de fechas solo filtra (`app/controllers/production/reports_controller.rb:81`).
- Confianza: alta

## Comprobaciones finales

- `git -C ../baculo status --short` — solo aparece `M db/structure.sql`, preexistente (solo se ejecutaron lecturas: `ls`, `grep`, `sed`, `read`); este lote no modificó `../baculo`.
- `git diff --check` sobre los archivos del lote — sin errores.
- No se borraron imágenes ni `<figcaption>`.
