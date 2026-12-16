# Lote inventarios-2

Lote: 7 documentos de inventarios (reservación de series, tránsitos, existencias, índice y auditoría).
Código leído: `../baculo/app/views/inventories`, `../baculo/app/controllers/inventories`,
`../baculo/app/models` (`stock.rb`, `movement.rb`, `shipment.rb`, `bundle.rb`,
`inventory_audit.rb`, `inventory_audit_detail.rb`), `../baculo/config/routes.rb`,
`../baculo/config/locales/es-DO.yml`.

## docs/inventarios/envios/reservaciones/reservacion-de-numeros-de-serie.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú y botón "Nueva reservación de #s de Serie" — `app/views/inventories/bookings/index.html.erb:16` (`t("NewSerialsBooking")`, botón `new_serials`).
- Paso 1: selector "Bodega" + "Cambiar de Bodega" — `app/views/inventories/bookings/new_serials.html.erb:6-8` (`t("Warehouse")`, `t("ChangeWarehouse")`); origen virtual (Vendor) en `app/controllers/inventories/bookings_controller.rb:208-213`.
- Paso 1: selección de números de serie y "Generar Reservación" — `new_serials.html.erb:11-16` (`t("Serials")`, `t("GenerateReservation")`).
- Paso 2: referencia, entrega estimada, "Necesita Transporte" y "Crear envío" — `app/views/inventories/bookings/_form.html.erb:14-20,39-48,259-261` + `config/locales/es-DO.yml:295` (shipment = "envío").
- Ruta `POST /inventories/bookings` con `movements_attributes` y `serial_id` — `config/routes.rb:561-572`, `bookings_controller.rb:374` (`permit!`).
- `booked_quantity` = 1 para identificables — `app/models/movement.rb:153` y `_form.html.erb:154-155`.
- El serial debe pertenecer al ítem — `app/models/movement.rb:119-121`.

## docs/inventarios/envios/transitos.md — CORREGIDO

### Verificado sin cambios
- "TransitShipmentDetails", "Entregar Envío en Tránsito" y "Actualizar envío" — `app/views/inventories/shipments/_show.html.erb:4`, `app/views/inventories/transits/edit.html.erb:1,215`.
- Columnas de la tabla de tránsitos — `app/views/inventories/transits/index.html.erb:15-23`.
- Icono del camión abre la recepción — `app/views/inventories/transits/_show.json.jbuilder:11`.
- "Despachar" solo con transporte — `app/views/inventories/shipments/_show.html.erb:431`, `app/models/shipment.rb:443-453`.
- Faltantes/excedentes generan reservaciones — `app/models/shipment.rb:1307-1343`.
- API: `ship.json`, `transits/1.json`, `PUT` con `delivered_quantity` — `config/routes.rb:567,573-575`, `app/controllers/inventories/transits_controller.rb:131-151`.

### Cambio 1 — La devolución de excedente no aplica a envíos de salida
- Antes: "Si recibe más, Zauru genera una reservación para devolver el excedente."
- Después: se añade "…; esto último no aplica a los envíos de salida, en los que no se permite entregar más de lo reservado."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/shipment.rb:599-610` (rechaza sobreentrega si `income == false`), `app/models/shipment.rb:1326-1343` (crea la reservación de excedente), `app/controllers/inventories/transits_controller.rb:137` (llama a `deliver` sin permitir sobreentrega).
- Confianza: alta

### Pendiente
- "campo 'Entregados' por cada uno" — el encabezado real usa la clave `DeliveredQuantity` (`app/views/inventories/transits/edit.html.erb:97,113`). No se puede confirmar el literal (traducciones en Redis); se conserva.

## docs/inventarios/existencias/existencias-de-items.md — CORREGIDO

### Verificado sin cambios
- Columnas y enlaces de la vista por bodega — `app/views/inventories/stocks/index.html.erb:41-49`, `app/views/inventories/stocks/_show.json.jbuilder:2-10`.
- "Física" = disponible + por egresar; fila roja bajo el punto de reorden — `_show.json.jbuilder:7,10`.
- Vista de todas las bodegas (ID, Código, Nombre, celdas por bodega, Total, camión) — `app/views/inventories/stocks/all_warehouses.html.erb:43-53`, `_all_warehouse_row.json.jbuilder:1-17`.
- "Detalles de la Existencia": bloques Agencia/Ítem/Cantidades y tabla "Envíos" — `app/views/inventories/stocks/show.html.erb:4-145`.
- "Editar" solo punto de reorden y cantidad económica — `app/views/inventories/stocks/_form.html.erb:84-101`, `stocks_controller.rb:546-551`.
- "Detalles de las existencias de Item" y "Detalles del Ítem" — `app/views/inventories/stocks/item.html.erb:1-119`.
- Acciones Todas las Bodegas / Importar / Vaciar / Exportar a Excel / con Precios — `stocks/index.html.erb:10-16`, `stocks_controller.rb:278-294,492-499`.
- API `stocks.json`, `item.json`, `all_warehouses.json`, `datatables_show/item` — `config/routes.rb:529-542`, `stocks_controller.rb:63-86,299-369`.

### Cambio 1 — La tabla no tiene solo enlaces
- Antes: "Cada columna de la tabla es un enlace a una vista distinta".
- Después: "Algunas columnas de la tabla son enlaces a vistas con más detalle…".
- Clasificación: INCORRECTO
- Evidencia: `stocks/_show.json.jbuilder:2,5,6,7` (código, por ingresar, por egresar y física son texto plano).
- Confianza: alta

### Cambio 2 — Una celda en 0 sí puede ser enlace
- Antes: "Si la celda muestra 0, no hay enlace."
- Después: "…cada celda con existencia registrada es un enlace; si no hay existencia registrada, muestra 0 sin enlace."
- Clasificación: INCORRECTO
- Evidencia: `stocks/_all_warehouse_row.json.jbuilder:4-11` (enlaza siempre que exista el registro de existencia, aunque el valor sea 0).
- Confianza: alta

### Cambio 3 — El camión no preselecciona el producto
- Antes: "enlace a 'Nueva Reservación' con el producto preseleccionado".
- Después: "enlace a 'Nueva Reservación' para crear un envío directamente."
- Clasificación: INCORRECTO
- Evidencia: `stocks/_all_warehouse_row.json.jbuilder:16` envía `id: item.id`; `bookings_controller.rb:328-332` preselecciona el ítem desde `params[:i]`, no desde `:id`.
- Confianza: alta

## docs/inventarios/existencias/existencias-de-paquetes.md — CORREGIDO

### Verificado sin cambios
- Cálculo del disponible (piso por componente y mínimo) y 1000 sin componentes stockables — `app/models/bundle.rb:104-131`, `bundle.rb:192-203`.
- Vista por bodega y columnas — `app/views/inventories/bundle_stocks/index.html.erb:38-44`, `_show.json.jbuilder:2-12`.
- Vista de todas las bodegas y total — `bundle_stocks/all_warehouses.html.erb:27-34`, `app/controllers/inventories/bundle_stocks_controller.rb:145-159`.
- Detalle por bodega (Agencia, Paquete, métricas, tabla Items con divisiones) — `bundle_stocks/show.html.erb:3-102`.
- Detalle en todas las bodegas y botón "Detalles del Paquete" — `bundle_stocks/item.html.erb:5-104`.
- Acciones Todas las Bodegas / Exportar a Excel — `bundle_stocks/index.html.erb:8-11`.
- API `bundle_stocks/:id.json`, `all_warehouses.json`, `item.json` — `config/routes.rb:543-549`, `bundle_stocks_controller.rb:161-164,202-206,225-227`.

### Cambio 1 — Las celdas en 0 también son enlaces
- Antes: "…Si la celda muestra 0, no hay enlace."
- Después: se elimina esa frase.
- Clasificación: INCORRECTO
- Evidencia: `bundle_stocks_controller.rb:145-153` llena `@stocks[[agencia, paquete]]` para todas las combinaciones; `_bundle.html.erb:8-12` solo deja de enlazar cuando el registro es `nil`.
- Confianza: alta

### Cambio 2 — El camión no preselecciona el paquete
- Antes: "enlace a 'Nueva Reservación' con el paquete preseleccionado".
- Después: "enlace a 'Nueva Reservación' para crear un envío directamente."
- Clasificación: INCORRECTO
- Evidencia: `_bundle.html.erb:19` envía `id: bundle.bid`; `bookings_controller.rb:328-332` usa `params[:i]`.
- Confianza: alta

## docs/inventarios/existencias/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Dos pestañas; "Existencias de paquetes" solo si hay paquetes — `app/views/inventories/stocks/index.html.erb:4-7`, `stocks_controller.rb:35`.
- Selector "Bodega" + "Cambiar" e importación/exportación compartidas — `stocks/index.html.erb:20-26`, `bundle_stocks/index.html.erb:8-22`.
- Cuatro filtros Todos/Normales/Identificables/Perecederos — `stocks/index.html.erb:28-35`, `bundle_stocks/index.html.erb:24-31`; tipos 1/2/3 en `stocks_controller.rb:103-112`.
- Nube de etiquetas — `stocks/index.html.erb:37`, `bundle_stocks/index.html.erb:33`.

## docs/inventarios/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Bodegas virtuales/físicas, punto de reorden, números de serie y lotes con vencimiento — `app/controllers/inventories/stocks_controller.rb:18-31`, `app/views/inventories/stocks/_show.json.jbuilder:10`, `app/views/inventories/lots/_form.html.erb:21-23`, `config/routes.rb:518-528,550-557`.

## docs/inventarios/inventarios-auditoria-de-inventario.md — CORREGIDO

### Verificado sin cambios
- Menú "Auditorías" y "Nueva Auditoría de Inventario" — `app/views/inventories/index.html.erb:13`, `inventory_audits/index.html.erb:4`.
- Campos agencia, fecha, referencia y tipo de existencia — `inventory_audits/_form.html.erb:3-35`.
- Botones "+", "+2", "+10", "+1/+2/+10 Aleatorio", "+Todos", "+Todos (existencia > 0)" — `_form.html.erb:108-116`, `inventory_audits_controller.rb:140-247`.
- "Vista Previa" y "Refrescar" no guardan y recargan cantidades — `_form.html.erb:51,127`, `inventory_audits_controller.rb:249-257`.
- Editar/eliminar solo sin envíos — `app/models/inventory_audit.rb:26-33,249-251`, `inventory_audit.rb:13`.
- "Desasociar envíos devueltos" — `inventory_audits/show.html.erb:220`, `inventory_audits_controller.rb:552-567`.
- Asientos con costo promedio y cuentas configuradas — `app/models/inventory_audit.rb:35-70`.
- API (listar, ver, crear, actualizar, eliminar, `update_system_quantities`, `generate_shipment`, `disassociate_returned_shipments`, reemplazo) — `config/routes.rb:586-593`, `inventory_audits_controller.rb:130-151,416-477,480-604`.

### Cambio 1 — "+Todos (incluyendo sin existencia)" no agrega más productos
- Antes: "Agrega absolutamente todos los productos, incluso los que no tienen stock."
- Después: "Agrega todos los productos con registro de existencia en la bodega; en la práctica obtiene la misma lista que '+Todos'."
- Clasificación: INCORRECTO
- Evidencia: `inventory_audits_controller.rb:216-225` y `238-247` (ambos ejecutan `prefill(true)` + `add_allowed_items_to_audit(@allowed_items)`).
- Confianza: alta

### Cambio 2 — Los costos no están en la pantalla de detalles
- Antes: "Costo promedio" y "Costo total de la diferencia" como columnas del listado de detalles.
- Después: se agregan "Código"/"Ítem" y "Tipo de existencia", y los dos costos se describen como parte del reporte de costos exportable.
- Clasificación: INCORRECTO
- Evidencia: `inventory_audits/show.html.erb:47-81` (columnas código, ítem, cantidades, observada, diferencia); costos en `inventory_audits/show.xls.erb:33-55` (reporte XLS habilitado en `show.html.erb:214-216`).
- Confianza: alta

### Cambio 3 — El tipo de existencia se elige al crear o editar
- Antes: "Al visualizar los detalles de la auditoría, puede alternar entre: Usar stock disponible / Usar stock físico".
- Después: "Al crear o editar la auditoría, el campo 'Tipo de existencia' permite elegir entre Disponible y Físico".
- Clasificación: INCORRECTO
- Evidencia: `inventory_audits/_form.html.erb:27-35` (radios `t("ExistenceType")`, `t('Physical')`, `t('Available')`); `show.html.erb:29-31` solo muestra el valor.
- Confianza: alta

### Cambio 4 — "Actualizar cantidades del sistema" es condicional
- Antes: se describía como siempre disponible en los detalles.
- Después: se aclara que solo aparece si alguna cantidad ya no coincide y no hay envíos generados.
- Clasificación: CONDICIONAL
- Evidencia: `inventory_audits/show.html.erb:222`; cálculo de diferencias en `inventory_audits_controller.rb:31-37`.
- Confianza: alta

### Cambio 5 — "Reemplazar con Excel" se abre desde el detalle
- Antes: "Buscar la auditoría… seleccionar 'Reemplazar con Excel'".
- Después: "Abrir la auditoría… seleccionar 'Reemplazar con Excel'", con el formato de columnas requerido.
- Clasificación: INCORRECTO
- Evidencia: `inventory_audits/show.html.erb:212`; `replace_inventary_audits_with_excel_form.html.erb:11-26` (primera fila con nombres, `code`/`ean13` + `quantity`).
- Confianza: alta

### Cambio 6 — El botón del formulario dice "Importar item"
- Antes: "Presione 'Reemplazar'."
- Después: "Presione 'Importar item'."
- Clasificación: INCORRECTO
- Evidencia: `replace_inventary_audits_with_excel_form.html.erb:61` (`helpers.submit.import` con `activerecord.models.item`), `config/locales/es-DO.yml:181,278`.
- Confianza: alta

### Cambio 7 — Condiciones de "Generar envíos"
- Antes: paso incondicional.
- Después: se aclara que aparece con diferencias y sin envíos vigentes, y que solo ajusta productos de tipo normal.
- Clasificación: CONDICIONAL
- Evidencia: `inventory_audits/show.html.erb:218`; `inventory_audits_controller.rb:824-827` (`product_type == 1`).
- Confianza: alta

### Cambio 8 — "Crear asiento contable" está en las acciones, no en la tabla de envíos
- Antes: "En la sección de envíos generados, seleccione 'Crear asiento contable'."
- Después: "Seleccione 'Crear asiento contable'."
- Clasificación: INCORRECTO
- Evidencia: `inventory_audits/show.html.erb:224`.
- Confianza: media (ubicación verificada; el literal de la clave no es verificable en Redis)

### Pendiente
- Literales de los botones "Actualizar cantidades del sistema" (`FixSystemQuantities`), "Generar envíos" (`GenerateDifferenceBookings`), "Crear asiento contable" (`CreateEntryForGeneratedShipment`) y "Desasociar envíos devueltos" (`DisassociateReturnedShipments`) — solo verificables por clave semántica; se conserva el texto del documento.
- Literal "Reemplazar con Excel" (`ReplaceInventaryAudits`) — igual, se conserva.
- El documento cita "Configuración de Inventarios" para los asientos; no se auditó ese documento por no pertenecer al lote.

## Notas del lote
- `git -C ../baculo status --short` reporta `M db/structure.sql`; es una modificación preexistente (802 líneas de diff) y no fue producida por este lote: no se ejecutó ningún comando de escritura sobre `../baculo`.
- No se borraron imágenes ni `<figcaption>`; no se hicieron builds ni commits.
