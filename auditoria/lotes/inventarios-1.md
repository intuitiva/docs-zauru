# Lote inventarios-1 — Envíos (8 documentos)

Código revisado: `../baculo` (solo lectura). Traducciones: claves de vista + `config/locales/es-DO.yml` (los literales viven en Redis; no se usan como evidencia de rótulo).

## docs/inventarios/envios/anulaciones.md — CORREGIDO

### Verificado sin cambios
- Estado "Reservación" → Anulado solo desde BOOKED — `app/models/shipment.rb:33-39`, `shipment.rb:632-643`
- Liberar reservas al anular (descuento de `old_bookings_by_item` + seriales) — `shipment.rb:1110-1131`
- Anulado no se puede recuperar ni editar (VOIDED sin transiciones; solo se ofrece editar en BOOKED) — `shipment.rb:37`, `app/views/inventories/shipments/_show.html.erb:407-435`, `app/controllers/inventories/bookings_controller.rb:16,723-731`
- Tabla "Reservaciones Anuladas" (ID, Reservación #, Referencia, Necesita Transporte, Entrega Estimada, Anulado el, Origen, Destino, Tipo, Items, Memo) — `app/views/inventories/bookings/voided.html.erb:8-22`
- API `DELETE /inventories/bookings/1.json` responde 204 — `bookings_controller.rb:596-608`

### Cambio 1 — Un envío despachado no se revierte con Devoluciones
- Antes: "Si el envío ya fue despachado o entregado, se debe usar Devoluciones para revertirlo."
- Después: "Si el envío ya fue despachado, debe recibirse en la bodega destino desde Tránsitos. Si ya fue entregado, se debe usar Devoluciones para revertirlo."
- Clasificación: INCORRECTO
- Evidencia: `shipment.rb:33-39` (SHIPPED solo pasa a DELIVERED), `shipment.rb:646-657` (rebound exige DELIVERED), `app/controllers/inventories/transits_controller.rb:131-151` (Tránsitos solo entrega)
- Confianza: alta

### Pendiente
- El botón de anular en el detalle es `t('Destroy')` (`application_helper.rb:268-270`), no una clave `Void`; el doc no cita el rótulo, se conserva.

## docs/inventarios/envios/devoluciones.md — CORREGIDO

### Verificado sin cambios
- Rebound solo desde entregado y mueve existencias destino → origen — `shipment.rb:646-657`, `shipment.rb:1346-1362`
- Entregas solo editan campos secundarios (update con `update_column`, sin callbacks) — `app/views/inventories/deliveries/edit.html.erb:4-50`, `app/controllers/inventories/deliveries_controller.rb:176-221`
- Pestaña "Entregas Devueltas" y sus columnas — `app/views/inventories/deliveries/returned.html.erb:5-16`, `deliveries/index.html.erb:15`
- Devuelto no se puede recuperar — `shipment.rb:38`
- Respuesta certificada de anulación (JSON si SV, XML resto) — `deliveries_controller.rb:316-325`, `shipments/_show.html.erb:420-422`

### Cambio 1 — La API de devolución no responde 204
- Antes: "En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo)."
- Después: "En caso de éxito, retorna el envío devuelto en formato JSON."
- Clasificación: INCORRECTO
- Evidencia: `deliveries_controller.rb:229-231` (`rebound` + `save` → `render json: @shipment`)
- Confianza: alta

### Pendiente
- El botón de devolver es `t('Destroy')` (`shipments/_show.html.erb:445`, `application_helper.rb:268-270`); el doc no cita el rótulo literal.

## docs/inventarios/envios/entregas.md — CORREGIDO

### Verificado sin cambios
- Entregar reservación sin transporte y paso a "Entregas" — `shipments/_show.html.erb:432`, `shipment.rb:583-628`, `bookings_controller.rb:676-693`
- Columnas de la tabla de Entregas — `deliveries/index.html.erb:31-44`
- Campos editables (referencia, transportista, entregado el, memo, etiquetas, imagen) — `deliveries/edit.html.erb:4-50`
- Imprimir / exportar XLS con items y cantidades — `shipments/_show.html.erb:446-449`, `app/views/inventories/bookings/movements_export.xls.erb:24-34`
- Respuesta certificada JSON (SV) / XML (resto) y rutas de anulación — `deliveries_controller.rb:306-325`, `config/routes.rb:576-585`

### Cambio 1 — Cuándo aparece "Emitir documento externo"
- Antes: "Estas opciones aparecen en el detalle de la entrega cuando la entidad tiene configurado un servicio de almacenaje externo de documentos."
- Después: se añade que la emisión exige factura asociada y que el envío aún no tenga documento emitido; tras emitirlo la opción desaparece.
- Clasificación: CONDICIONAL
- Evidencia: `shipments/_show.html.erb:450` (servicio externo + `electronic_authorization_supporting_document.nil?` + `ShipmentInvoice.where(shipment_id: …).count > 0`), `bookings_controller.rb:156-163`
- Confianza: alta

### Cambios 2-5 — Comillas desbalanceadas
- "Entregar. / Editar. / Imprimir. / Emitir documento externo." → se cierra la cita en los cuatro pasos.
- Clasificación: INCORRECTO (formato)
- Evidencia: rótulos existentes `t('Deliver')`, `t('Edit')`, `t('PrintAs')`, `t('IssueExternalDocument')` — `application_helper.rb:516-522`, `shipments/_show.html.erb:432,444,450`
- Confianza: alta

### Pendiente
- En el detalle de una entrega, "Exportar a Excel" construye la ruta sin `:id` (`shipments/_show.html.erb:449`); es un posible defecto de la aplicación, no del doc. No se edita el documento.

## docs/inventarios/envios/index.md — CORREGIDO

### Verificado sin cambios
- Estados y flujos (BOOKED → SHIPPED/DELIVERED/VOIDED; DELIVERED → RETURNED) — `shipment.rb:33-39`
- Los cinco tutoriales enlazados existen en `docs/inventarios/envios/` (incluye `transitos.md`)
- Alcance Ingresos/Salidas/Transferencias/Todos y rango de fechas por entrega estimada — `bookings/index.html.erb:20-27`, `deliveries/index.html.erb:18-25`, `bookings_controller.rb:1102-1135`
- Nube de etiquetas en Reservaciones y Entregas — `bookings/index.html.erb:29`, `deliveries/index.html.erb:27`, `shared/_tag_cloud_lazy_shell.html.erb:1-12`

### Cambio 1 — Tránsitos no comparte los filtros
- Antes: "Las vistas de Reservaciones, Tránsitos y Entregas comparten estos filtros:"
- Después: "Las vistas de Reservaciones y Entregas comparten estos filtros:" + nota final "La vista de Tránsitos solo muestra el filtro de alcance."
- Clasificación: INCORRECTO
- Evidencia: `transits/index.html.erb:3-11` (solo scopes, sin fechas ni etiquetas), `assets/javascripts/inventories/transits.js:55` (`["scope","id"]`)
- Confianza: alta

### Cambio 2 — Se retira el filtro "Bodega origen/destino" de la lista
- Antes: "- **Bodega origen** y **Bodega destino**: filtrado por bodega específica."
- Después: (eliminado)
- Clasificación: INCORRECTO
- Evidencia: ninguna de las tres vistas tiene control de bodega (`bookings/index.html.erb:3-29`, `deliveries/index.html.erb:3-27`, `transits/index.html.erb:3-11`) y los parámetros enviados no incluyen bodegas (`bookings.js:105`, `deliveries.js:55`)
- Confianza: media-alta
- Nota: los endpoints `datatables` sí aceptan `agency_from`/`agency_to` (`bookings_controller.rb:91-102`, `deliveries_controller.rb:59-70`), pero no hay vista que los envíe; revisar si se quiere documentar el filtro por URL.

## docs/inventarios/envios/reemplazar-items-de-un-envio.md — CORREGIDO

### Verificado sin cambios
- Opción en el detalle de la reservación → importación con `document_type: replace_movements` — `shipments/_show.html.erb:433`, `app/models/data_import.rb:3-18`
- Tipo y envío preseleccionados; se muestran bodega origen y destino — `settings/data_imports_controller.rb:73-79`, `settings/data_imports/_form.html.erb:44-80`
- Solo en estado Reservación; al importar borra los movimientos previos — `data_imports_controller.rb:421-428`, `data_imports_controller.rb:452-462`
- Validar/Importar y error por fila inválida — `settings/data_imports/edit_data.html.erb:129-133`, `data_imports_controller.rb:512-520`
- La validación comprueba item, stock, lote y serie — `data_import_row.rb:175-229,260`, `movement.rb:89-131`
- Plantilla .xlsx/.csv y descarga — `_form.html.erb:24-25`, `data_import.rb:331-343`

### Cambio 1 — Botón de creación del formulario de importación
- Antes: `8. Presionar "Crear".`
- Después: `8. Presionar "Crear importación de datos".`
- Clasificación: CORRECTO→precisión (rótulo generado)
- Evidencia: `_form.html.erb:87` (`t('helpers.submit.create', model: t('activerecord.models.data_import'))`), `config/locales/es-DO.yml:367` (`data_import: "importación de datos"`)
- Confianza: alta

### Cambio 2 — Campos reales de la plantilla
- Antes: lista con `item_id`, `item_code`, `lot_id`, `serial_id`.
- Después: `zid`, `code`, `ean13`, `booked_quantity`, `reference`, `serial_name`, `lot_name`, `entity_id` + nota "al menos uno de zid, code o ean13".
- Clasificación: INCORRECTO
- Evidencia: `data_import.rb:98-107` (se excluyen `item_id`, `lot_id`, `serial_id`), `data_import.rb:235` (solo añade `zid, serial_name, lot_name, ean13, code`), `data_import_row.rb:175-181` (exige zid/code/ean13; `item_code` es interno)
- Confianza: alta

### Cambio 3 — Comillas desbalanceadas
- Pasos 4 y 7: se cierran las citas ("Reemplazar items de un envío", "Archivo").
- Clasificación: INCORRECTO (formato)
- Evidencia: `shipments/_show.html.erb:433`, `_form.html.erb:22`
- Confianza: alta

### Pendiente
- El rótulo real de la opción y del tipo de documento es la clave `ReplaceMovements` (`data_import.rb:8`); el doc dice "Reemplazar items de un envío". No se puede validar el literal (Redis).

## docs/inventarios/envios/reservaciones/crear-una-reservacion.md — CORREGIDO

### Verificado sin cambios
- Columnas de la tabla de Reservaciones — `bookings/index.html.erb:31-46`
- Campos del formulario (Reservación #, Referencia, Solicitante, Transportista, Necesita Transporte, Despacho/Entrega Estimada, Origen, Destino, Carga, Imagen, Etiquetas, Memo) — `bookings/_form.html.erb:6-44,48-102,108-204,206-227`
- "Crear envío" y "Refrescar" — `_form.html.erb:84,199,260`, `es-DO.yml:295`
- Paquetes con código `b<id>` — `bookings_controller.rb:377-394`
- Serie fija cantidad 1 y lote para perecederos — `_form.html.erb:146-155`, `movement.rb:153`
- Parámetros de URL `c,p,in,po,f,t,i,s` — `bookings_controller.rb:251-305`
- Edición solo en Reservación y exportación XLS — `bookings_controller.rb:16,723-731,696-705`

### Cambio 1 — Faltaban botones de filas
- Antes: sólo "+", "+2" y "+5".
- Después: se mencionan también "+10" y "+20".
- Clasificación: INCOMPLETO
- Evidencia: `bookings/_form.html.erb:199`
- Confianza: alta

### Cambio 2 — "Vista Previa" no muestra un documento
- Antes: "muestra una vista previa del envío sin crearlo…"
- Después: "valida y vuelve a mostrar el formulario del envío sin crearlo…"
- Clasificación: INCORRECTO
- Evidencia: `bookings_controller.rb:427-446` (valida, recalcula número y `render :action => "new"`), `bookings/new.html.erb:1-9` (no hay vista de previsualización)
- Confianza: alta

### Cambios 3-4 — Comillas desbalanceadas
- Pasos "Editar." e "Imprimir." → se cierran las citas.
- Clasificación: INCORRECTO (formato)
- Evidencia: `application_helper.rb:516-522`
- Confianza: alta

## docs/inventarios/envios/reservaciones/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Los tres tutoriales enlazados existen: `crear-una-reservacion.md`, `reservacion-de-numeros-de-serie.md`, `reservacion-de-lotes.md`
- Reservación = primer paso, reserva en origen sin salida de bodega — `shipment.rb:434-440`, `shipment.rb:1054-1108`

## docs/inventarios/envios/reservaciones/reservacion-de-lotes.md — SIN_CAMBIOS

### Verificado sin cambios
- Flujo Reservaciones → Nueva Reservación → "Crear envío" y aviso de éxito con detalle — `bookings_controller.rb:492`, `bookings/new.html.erb:1`
- Selección de lote en Carga (lista de lotes por item y bodega) — `bookings/_form.html.erb:149-151`, `bookings_controller.rb:862-912`
- El lote debe pertenecer al item o la reservación no se crea — `movement.rb:126-131`
- API con `lot_id` y consulta posterior — `bookings_controller.rb:371-403`, `config/routes.rb:561-572`

### Pendiente
- "Origen: bodega 'Vendor (Proveedor)'" depende de la agencia virtual tipo 2 (`app/models/agency.rb:3`) y del nombre configurado por la entidad; no se pudo confirmar el literal exacto.
