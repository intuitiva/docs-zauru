# Lote produccion-1 (10 documentos)

Código revisado: `app/views/production/**`, `app/controllers/production/**`, `app/models/production/**`, `app/helpers/**`, `app/views/layouts/_navigation.erb`, `config/locales/es-DO.yml`.

## docs/produccion/index.md — CORREGIDO

### Verificado sin cambios
- Menú Producción y sus entradas — `app/views/layouts/_navigation.erb:214-227`
- Reportes listados (5) y exportación .xls — `app/views/production/reports/*.xls.erb` (5 archivos)
- Configuraciones descritas (bodega virtual, cuentas, campo extra, política de sub-ensamblajes, métricas) — `app/views/production/production_settings/new.html.erb:12-138`

### Cambio 1 — Las materias primas de la lista de materiales no llevan bodega
- Antes: "Definicion de materias primas con cantidades y bodegas de origen."
- Después: "Definicion de materias primas con cantidades y descripcion por linea."
- Clasificación: INCORRECTO · Evidencia: `app/views/production/bill_of_materials/_form.html.erb:76-84` · Confianza: alta

### Cambio 2 — La orden de trabajo no tiene "agencia de destino" en el formulario
- Antes: "Asignacion de responsable, factura relacionada, agencia de destino y centro de costos."
- Después: "Asignacion de responsable, factura relacionada y centro de costos por linea."
- Clasificación: INCORRECTO · Evidencia: `app/views/production/open_work_orders/_form.html.erb:48-57` (agencia = bodega de origen), `:144-151` (centro de costos por línea) · Confianza: alta

## docs/produccion/configuraciones-de-produccion.md — CORREGIDO

### Verificado sin cambios
- Nombres de campos y ayudas del formulario — `app/views/production/production_settings/new.html.erb:12-137`
- Políticas de sub-ensamblajes, métricas de orden y de lote — `app/models/production/production_order.rb:3-19`
- Campo extra (activar, nombre, tipo) — `new.html.erb:75-91`; solo aparece en el cierre si está activo — `app/views/production/running_production_orders/close.html.erb:41-68`

### Cambio 1 — La cuenta de destino de costos de OT es de gasto, no de activo
- Antes: "cuenta contable de activo a donde se transferiran los costos al cerrar una orden de trabajo."
- Después: cuenta de gasto usada cuando la OT no tiene factura o la factura no tiene cuenta de costos en su plazo de pago.
- Clasificación: INCORRECTO · Evidencia: `production_settings_controller.rb:86-90` (`account_type_id: 3`), `app/models/production/work_order.rb:965-987` · Confianza: alta

### Cambio 2 — La cuenta de materia prima se acredita, no se debita
- Antes: "cuenta contable de activo de donde se debitara el consumo de materia prima".
- Después: cuenta de activo que se acredita (disminuye) al consumir, cuando el item no tiene cuenta propia.
- Clasificación: INCORRECTO · Evidencia: `app/models/production/production_order.rb:928-933` (destino +, materia prima −), `:884` (fallback al item) · Confianza: alta

### Cambio 3 — Literales del tipo de campo extra
- Antes: "Las opciones disponibles son: entero, decimal, fecha o texto."
- Después: "Integer, Float, Date y Text (entero, decimal, fecha y texto)."
- Clasificación: INCORRECTO · Evidencia: `new.html.erb:88` (opciones literales) · Confianza: alta

### Cambio 4 — Faltaban dos campos del formulario y el rótulo del botón
- Añadido: párrafo con "Inicio Automático de la Siguiente Orden de la Máquina" y "Factura Asignable".
- Antes: botón "Guardar Configuraciones" → Después: "Actualizar Configuraciones".
- Clasificación: INCOMPLETO / INCORRECTO · Evidencia: `new.html.erb:36` (`AutoStartNextMachineOrder`), `:107-115` (`AssignableInvoice`), `:141` (`helpers.submit.update`) + `config/locales/es-DO.yml:177-179` · Confianza: alta (literal "Settings" no verificable, ver pendiente)

### Pendiente
- Orden de los incisos a-l: no coincide con el orden real de los campos del formulario (métrica de orden y auto-inicio van antes de las cuentas; lotes al final). No se reordenó para no romper la numeración de las capturas.
- Literal de `t("Settings")` y de `t("AutoStartNextMachineOrder")`/`t("AssignableInvoice")`: viven en Redis (`config/initializers/i18n_backend.rb:71`); se usó la semántica de la clave.
- `configuraciones-de-produccion-1.png` y `-2.png` no existen en `static/img/produccion/` (ver pendiente del lote).

## docs/produccion/listas-de-materiales.md — CORREGIDO

### Verificado sin cambios
- Pasos de navegación, botones "+", "+2", "+5" por sección — `bill_of_materials/_form.html.erb:112-116` y `:160-164`
- "Crear Lista de Materiales" / "Actualizar Lista de Materiales" — `:176-182`
- "Eliminar" solo si no hay dependencias — `app/models/production/bill_of_material.rb:29-31`, `index.html.erb:52-54`
- Campos de la API y tipos — `bill_of_materials_controller.rb` (`bill_of_material_params`)

### Cambio 1 — La línea de materia prima no tiene bodega; tiene descripción
- Antes: "**Bodega**: La bodega fisica desde donde se tomara la materia prima."
- Después: "**Descripcion**: Un texto libre para identificar o detallar la linea."
- Clasificación: INCORRECTO · Evidencia: `_form.html.erb:78-84` · Confianza: alta

### Cambio 2 — El subproducto lleva referencia, no bodega
- Antes: "**Bodega**: La bodega donde se recibira el subproducto."
- Después: "**Referencia**: Un texto libre para identificar el subproducto."
- Clasificación: INCORRECTO · Evidencia: `_form.html.erb:126-132` · Confianza: alta

### Cambio 3 — Faltaban campos del formulario
- Añadido: "Activo", "Duracion Esperada en Segundos", "Tamano de Produccion por Defecto", "Requiere Maquina" + "Maquina por Defecto", "Permite Desensamblaje", "Descripcion".
- Clasificación: INCOMPLETO · Evidencia: `_form.html.erb:3-52`; máquina obligatoria — `bill_of_material.rb:78-83` · Confianza: alta

### Cambio 4 — No existe botón "Previsualizar"
- Antes: 'puede presionar **"Previsualizar"** para ver como quedara la lista antes de guardarla.'
- Después: '**"Refrescar"** valida y vuelve a mostrar el formulario sin guardar.'
- Clasificación: INCORRECTO · Evidencia: `_form.html.erb:116` (único submit extra), `bill_of_materials_controller.rb` (rama `params[:commit] == "preview" || params[:commit] == t('Refresh')`) · Confianza: alta

### Cambio 5 — También bloquean el borrado las órdenes de desensamblaje
- Antes: "que no tenga ordenes de produccion asociadas"
- Después: "que no tenga ordenes de produccion ni ordenes de desensamblaje asociadas"
- Clasificación: INCOMPLETO · Evidencia: `bill_of_material.rb:29-31` · Confianza: alta

### Pendiente
- Rótulo real de `default_agency_id` (`DefaultDestinationAgency`) no verificable en Redis; el doc lo llama "Bodega por Defecto para Producto Terminado" (semánticamente correcto).
- `listas-de-materiales-2.png` y `-4.png` no existen en `static/img/produccion/`.

## docs/produccion/lotes-de-produccion.md — CORREGIDO

### Verificado sin cambios
- Columnas de la lista y progreso según métrica — `app/views/production/production_batches/index.html.erb:10-42`, `production_batches_controller.rb:12-21`
- Anulación solo si el lote está abierto y todas sus órdenes planificadas; anula las órdenes — `app/models/production/production_batch.rb:35-43`
- Detalle: orden raíz, órdenes, progreso individual y consolidado — `production_batches/_show.html.erb:42-131`
- "Mover a Lote" y "Remover del Lote" — `production_batches/_show.html.erb:112-126`
- Cierre automático al cerrarse todas las órdenes activas — `production_batch.rb:47-53`

### Cambio 1 — El botón de anulación se llama "Anular"
- Antes: 'Presione el boton **"Eliminar"**.'
- Después: 'Presione el boton **"Anular"**.'
- Clasificación: INCORRECTO · Evidencia: `app/helpers/application_helper.rb:240-242` (`void_link`, `title: t("Void")`), `production_batches/index.html.erb:28` · Confianza: alta

### Cambio 2 — Los anulados se abren con un botón, no con una pestaña
- Antes: 'Seleccionar la pestana **"Anulados"**.'
- Después: 'Presione el boton **"Lotes de Produccion Anulados"**.'
- Clasificación: INCORRECTO · Evidencia: `production_batches/index.html.erb:4-6` (`VoidedProductionBatches`) · Confianza: alta

### Pendiente
- `lotes-de-produccion-3.png` y `-4.png` no existen en `static/img/produccion/`.

## docs/produccion/lotes-de-produccion-cerrados.md — CORREGIDO

### Verificado sin cambios
- Orden por fecha de cierre descendente — `closed_production_batches_controller.rb:16-20`
- Los lotes cerrados solo incluyen `status: closed`; un lote totalmente anulado no aparece aquí — `production_batch.rb:23-27`

### Cambio 1 — La lista no muestra la orden raíz
- Antes: "se muestra la orden raiz, la fecha de cierre y el progreso final alcanzado."
- Después: número de lote, referencia, cantidad de órdenes, progreso, estado y fecha de cierre.
- Clasificación: INCORRECTO · Evidencia: `closed_production_batches/index.html.erb:5-15` · Confianza: alta

### Cambio 2 — El detalle no muestra cantidades completadas ni subproductos
- Antes: "El resultado final de cada orden (cantidad completada, materias primas consumidas, subproductos generados)" + dos viñetas sobre métricas.
- Después: cantidad a producir, progreso y estado final por orden; progreso consolidado del lote.
- Clasificación: INCORRECTO · Evidencia: `production_batches/_show.html.erb:53-100` (misma vista para cerrados) · Confianza: alta

### Pendiente
- `lotes-de-produccion-cerrados-1.png` y `-2.png` no existen en `static/img/produccion/`.

## docs/produccion/ordenes-de-produccion.md — CORREGIDO

### Verificado sin cambios
- Campos reales del formulario (número, fecha, BOM, bodega destino, responsable, referencia, inicio/fin, máquina, detalles) — `production_orders/_form.html.erb:1-268`
- "Cambiar Lista de Materiales" limpia y recarga detalles desde la receta — `production_orders_controller.rb:205-243`
- Botones "+", "+2", "+5" — `_form.html.erb:255-262`
- "Iniciar Produccion" valida lotes de perecederos y stock — `production_order.rb:268-285`
- Anulación revierte envíos — `production_order.rb:376-400`

### Cambio 1 — El item manufacturable no es un campo del formulario
- Antes: "Este campo se llena automaticamente al seleccionar la lista de materiales. Muestra el producto…"
- Después: "No es un campo editable: lo define la lista de materiales seleccionada…"
- Clasificación: INCORRECTO · Evidencia: `_form.html.erb` (no existe input de item manufacturable), `production_orders_controller.rb:112` (`manufacturable_item_id` desde la BOM) · Confianza: alta

### Cambio 2 — El formulario no permite elegir lote; faltaba la fecha de fin esperada
- Antes: "i. **Lote de Produccion**: …seleccionelo aqui."
- Después: nuevo inciso i "Fecha y Hora de Fin Esperada"; el lote pasa a "el formulario no pide lote… use «Mover a Lote»".
- Clasificación: INCORRECTO / INCOMPLETO · Evidencia: `_form.html.erb:96-101` (`expected_end_time`), `:141-152` (solo `create_as_batch`) · Confianza: alta

### Cambio 3 — "Crear como Lote" es condicional
- Después: "solo aparece cuando la lista de materiales tiene sub-ensamblajes y la política de generación no es «Nunca»."
- Clasificación: CONDICIONAL · Evidencia: `production_orders_controller.rb:556-560` · Confianza: alta

### Cambio 4 — La bodega sugerida no es la de mayor existencia
- Antes: "El sistema sugerira la bodega con mayor disponibilidad de stock."
- Después: "El sistema propone una bodega con existencia del item y usted puede cambiarla."
- Clasificación: INCORRECTO · Evidencia: `production_orders_controller.rb:499-521` (sin orden por existencia), `:184-189` (asigna la primera) · Confianza: alta

### Cambio 5 — Botón de anulación y ubicación de la reagrupación
- "Eliminar" → "Anular" (`index.html.erb:78`, `void_link` en `application_helper.rb:240-242`).
- "En la seccion de lote, seleccione «Mover a Lote»" → botón "Mover a Lote" en la barra de acciones (`production_orders/_show.html.erb:585-591`).
- "Remover del Lote" solo existe en el detalle del lote (`production_batches/_show.html.erb:118-120`).
- Clasificación: INCORRECTO · Confianza: alta

### Pendiente
- `ordenes-de-produccion-2.png`, `-4.png` y `-5.png` no existen en `static/img/produccion/`.

## docs/produccion/ordenes-de-produccion-en-ejecucion.md — CORREGIDO

### Verificado sin cambios
- Columnas y filtro por lote — `running_production_orders/index.html.erb:3-62`, `running_production_orders_controller.rb:10-17`
- Pausa con notas y reanudación registran eventos — `production_orders/_show.html.erb:345-362`, `running_production_orders_controller.rb:61-83`
- Cierre: pausa, entrega de producto terminado, consumo, desperdicio, subproductos, costos, asientos, cierre de lote — `production_order.rb:715-1000` (`:947-964` desperdicio, `:996` lote)
- Devolver a planificada libera lotes y anula envíos no entregados — `production_order.rb:344-374`

### Cambio 1 — La lista no muestra cantidad completada
- Antes: "…cantidad objetivo, cantidad completada, responsable y tiempo acumulado…"
- Después: "…cantidad objetivo, progreso (segun la metrica configurada), responsable y tiempo acumulado…"
- Clasificación: INCORRECTO · Evidencia: `running_production_orders/index.html.erb:7-29` · Confianza: alta

### Cambio 2 — El conteo parcial es incremental y el botón no depende de la métrica
- Antes: 'boton **"Conteo Parcial"** … cantidad de unidades producidas hasta el momento.'
- Después: 'boton **"Registrar Conteo Parcial"** … unidades producidas desde el ultimo conteo'; el conteo alimenta el avance cuando la métrica es conteo parcial.
- Clasificación: INCORRECTO · Evidencia: `production_orders/_show.html.erb:366-383` (`UnitsSinceLastCount`), `production_order.rb:411-419` (suma de eventos) · Confianza: alta

### Cambio 3 — Botón de cierre
- "Cerrar" → "Cerrar Orden de Produccion" (dos ocurrencias).
- Clasificación: INCORRECTO · Evidencia: `running_production_orders/close.html.erb:241`, `production_orders/_show.html.erb:577` · Confianza: alta

### Cambio 4 — El item de los subproductos no se elige y el cierre no tiene notas
- Antes: "Por cada subproducto especifique el item, la cantidad y la bodega de destino." + viñeta "Notas".
- Después: item proviene de la BOM; se indica cantidad y agencia; viñeta "Notas" eliminada (el botón final solo envía cantidades, campo extra, detalles y subproductos).
- Clasificación: INCORRECTO · Evidencia: `close.html.erb:176-201` (item oculto), `running_production_orders_controller.rb:203-213` (`production_order_params` sin `:notes`) · Confianza: alta

### Pendiente
- `ordenes-de-produccion-en-ejecucion-2.png` a `-7.png` no existen en `static/img/produccion/`.

## docs/produccion/ordenes-de-produccion-cerradas.md — CORREGIDO

### Verificado sin cambios
- Columnas de la lista y filtro por lote — `closed_production_orders/index.html.erb:5-21`, `closed_production_orders_controller.rb:12-13`
- Reapertura: elimina subproductos, revierte envíos entregados, recrea reservas, elimina asientos, vuelve a ejecución — `production_order.rb:647-700`, `work_order.rb` n/a
- Botón "Devolver a Ejecucion" — `production_orders/_show.html.erb:593-595` (`ReturnToRunning`)

### Cambio 1 — La impresión es un enlace por plantilla, no un selector
- Antes: "Seleccione la plantilla … y presione «Imprimir» … boton «Descargar PDF»."
- Después: enlaces "Imprimir como …" y "Descargar PDF como …" por plantilla.
- Clasificación: INCORRECTO · Evidencia: `production_orders/_show.html.erb:597-601` (`PrintAs`, `DownloadPdfAs`) · Confianza: alta

### Pendiente
- Los enlaces de impresión dependen de plantillas configuradas (`load_print_templates`): pueden no aparecer.
- `ordenes-de-produccion-cerradas-2.png` y `-4.png` no existen en `static/img/produccion/`.

## docs/produccion/ordenes-de-trabajo.md — CORREGIDO

### Verificado sin cambios
- Token "b42" interpretado como paquete — `open_work_orders_controller.rb` (`work_order_params`, `token.match?(/\Ab\d+\z/)`)
- "Refrescar", "+" / "+2" / "+5" — `open_work_orders/_form.html.erb:236-241`
- Búsqueda por etiqueta jerárquica, número, agencia, responsable, factura/orden, lote y serial — `open_work_orders_controller.rb` (`filter_work_orders`)
- Cierre: asiento con débito a la cuenta de destino y crédito a inventarios — `work_order.rb:200-380`
- Endpoints JSON y respuestas 204 en anulación — `open_work_orders_controller.rb` (`destroy`)

### Cambio 1 — La lista de campos no correspondía al formulario
- Antes: a Referencia, b Fecha, c Requiere Entrega, d Bodega, e Responsable, f Factura, g Agencia de Destino, h Lote de Destino, i Serial de Destino, j Etiqueta, k Centro de Costos, l Detalles.
- Después: a Número de Orden, b Orden / Factura, c Bodega de Origen, d Responsable, e Etiqueta, f Fecha de Orden, g Requiere Entrega, h Referencia, i Detalles, j Memo. Se eliminan los campos de destino que no existen en el formulario y se agregan los reales.
- Clasificación: INCORRECTO / INCOMPLETO · Evidencia: `_form.html.erb:13-92` (campos de cabecera), `:247-254` (Memo) · Confianza: alta

### Cambio 2 — Solo bodegas físicas y la factura no asigna la agencia al seleccionarla
- Antes: "Puede ser una bodega fisica o una bodega virtual" y "Al seleccionar una factura, la agencia se asignara automaticamente desde la factura."
- Después: solo bodegas físicas activas; la agencia se toma de la factura únicamente cuando la orden se crea desde una factura.
- Clasificación: INCORRECTO · Evidencia: `open_work_orders_controller.rb` (`load_form_collections`: `warehouse: true, virtual: false`), `new` (`params[:assigned_invoice_id]` → `agency_id`); sin JS que reaccione al select (`data-first_project_tags` no se consume) · Confianza: alta

### Cambio 3 — "Explotar" se hace desde el recuadro al pie, no desde la línea de detalle
- Antes: 'seleccione el paquete en el campo de detalle … accion "Explotar" en el pie'.
- Después: recuadro "Paquete" + "Cantidad" + "Referencia" y botón "Explotar"; se describe que genera una línea por componente y cantidad 1 por unidad en identificables.
- Clasificación: INCORRECTO · Evidencia: `_form.html.erb:206-232`, `open_work_orders_controller.rb` (`explode_open_work_order_bundle_into_details!`) · Confianza: alta

### Cambio 4 — El cierre no tiene campo "Costo Unitario"
- Antes: "b. **Costo Unitario**: El sistema calculara automaticamente el costo unitario…"
- Después: el costo no se captura; se calcula con costo promedio o costos computados.
- Clasificación: INCORRECTO · Evidencia: `open_work_orders/close.html.erb:27-69` (solo cantidad entregada), `work_order.rb:200-231` (cálculo de costo) · Confianza: alta

### Cambio 5 — Anulación: botón "Anular" y condición de envío
- Antes: 'boton **"Eliminar"** … los movimientos de inventario asociados seran revertidos.'
- Después: 'boton **"Anular"**'; solo se puede anular si el envío no salió de bodega.
- Clasificación: INCORRECTO / CONDICIONAL · Evidencia: `open_work_orders/_show.json.jbuilder:13` (`t("Void")`), `work_order.rb:498-525` · Confianza: alta

### Pendiente
- `assigned_agency_id`, `assigned_lot_id` y `assigned_serial_id` existen en el modelo y en los parámetros, pero ningún formulario los captura: no se documentaron como campos.
- `ordenes-de-trabajo-2.png`, `-4.png`, `-5.png`, `-6.png` y `-7.png` no existen en `static/img/produccion/`.

## docs/produccion/ordenes-de-trabajo-cerradas.md — CORREGIDO

### Verificado sin cambios
- Filtro por etiqueta e búsqueda por número, agencia, responsable, factura/orden, lote y serial — `closed_work_orders_controller.rb` (`filter_work_orders`, tag cloud)
- Reapertura: revierte envíos entregados, elimina asientos, limpia cantidades y costos, vuelve a abierta — `work_order.rb:441-490`
- Botón "Reabrir" — `work_orders/_show.html.erb:377-379` (`Unclose`)

### Cambio 1 — Columnas reales de la lista
- Antes: "referencia, agencia, responsable, factura asociada, etiqueta, lote/serial de destino y fecha de cierre."
- Después: número de orden, fecha, fecha de cierre, agencia, factura asociada (o agencia/lote/serial de destino), responsable, etiqueta y cantidad de líneas.
- Clasificación: INCORRECTO · Evidencia: `closed_work_orders/index.html.erb:7-19`, `_show.json.jbuilder:1-13`, `open_work_orders_helper.rb:5-26` · Confianza: alta

### Cambio 2 — La impresión es un enlace por plantilla
- Antes: "Seleccione la plantilla … y presione «Imprimir» … boton «Descargar PDF»."
- Después: enlaces "Imprimir como …" y "Descargar PDF como …" por plantilla.
- Clasificación: INCORRECTO · Evidencia: `work_orders/_show.html.erb:383-392` (`PrintAs`, `DownloadPdfAs`) · Confianza: alta

### Pendiente
- `ordenes-de-trabajo-cerradas-2.png`, `-3.png` y `-4.png` no existen en `static/img/produccion/`.

## Pendientes del lote

- **Capturas inexistentes**: 26 de las 43 imágenes referenciadas en estos 10 documentos no están en `static/img/produccion/` (solo hay 14 archivos versionados). No se borró ninguna figura ni `figcaption`; requiere decisión del orquestador.
- **Orden de incisos** en `configuraciones-de-produccion.md` y `listas-de-materiales.md`: se conserva el orden del documento porque las listas alfabéticas describen recuadros de capturas.
- **Rótulos desde Redis**: no se pudo verificar el literal de `Settings`, `DefaultDestinationAgency`, `OpenProductionBatches`, `ClosedProductionBatches`, `VoidedProductionBatches`, `MoveToBatch`, `ReturnToRunning`, `Unclose`; se validó la clave de la vista y su semántica.
- **`../baculo/db/structure.sql` aparece modificado** en `git -C ../baculo status`. No se tocó ese repositorio (solo lecturas con `cat`/`grep`/`sed`); la modificación es previa o de otro proceso.
