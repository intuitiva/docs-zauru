# Lote reportes-ventas-7

> Nota: `git -C ../baculo status --short` reporta `M db/structure.sql`; no proviene de este lote (solo lecturas y búsquedas en `../baculo`).

## docs/reportes-de-ventas/items-consolidados-de-ordenes.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems del grupo Items — `app/views/layouts/sales/_reports.html.erb:33`
- Ruta `sales/reports/consolidated_items_from_orders` (GET) — `config/routes.rb:765`
- Columnas: punto de venta, código, nombre, una por fecha, total, existencia disponible y faltante — `app/views/sales/reports/consolidated_items_from_orders.html.erb:21-29`
- Solo ítems fabricables, de órdenes sin facturar (`issued: false`), con filtro por punto de venta — `app/controllers/sales/reports_controller.rb:7166-7175`
- Existencia y faltante por ítem y punto de venta — `app/controllers/sales/reports_controller.rb:7226-7247`
- Sin exportación: solo `format.html` — `app/controllers/sales/reports_controller.rb:7251-7253`

### Cambio 1 — El reporte no consolida entregas ni facturas
- Antes: "Cuando varias órdenes de venta se consolidan en una sola entrega o factura… Presenta los ítems consolidados de las órdenes que fueron consolidadas… qué se acordó enviar y a quién."
- Después: "Presenta, por punto de venta, las cantidades requeridas de cada ítem… el total requerido, la existencia disponible y la cantidad que falta para cubrirlo."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:7170-7175`, `:7192`, `:7226-7247`
- Confianza: alta

### Cambio 2 — Falta el filtro de punto de venta
- Antes: los pasos terminaban en "Seleccionar 'Ítems Consolidados de Órdenes'."
- Después: se agrega "Seleccionar el punto de venta (opcional)."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/consolidated_items_from_orders.html.erb:4-14`
- Confianza: alta

### Cambio 3 — La frase final prometía validar una consolidación
- Antes: "Con esta vista podrá confirmar que la consolidación quedó completa antes de entregar o facturar…"
- Después: "Con esta vista podrá anticipar la producción y las compras…"
- Clasificación: INCORRECTO
- Evidencia: misma vista, `app/controllers/sales/reports_controller.rb:7226-7247`
- Confianza: alta

### Pendiente
- El paso 3 conserva "Ítems Consolidados de Órdenes", pero el menú usa la clave `ConsolidatedManufacturableProductsFromOpenOrders` (`_reports.html.erb:33`) y la vista la misma (`consolidated_items_from_orders.html.erb:1`). El literal vive en Redis; no se pudo confirmar que coincida con el título del documento. Revisión humana.

## docs/reportes-de-ventas/items-mensuales-de-proveedores-por-vendedor.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems Mensuales de Proveedores por Vendedor — `app/views/layouts/sales/_reports.html.erb:24`
- Ruta `sales/reports/monthly_vendor_items_by_seller` — `config/routes.rb:805`
- Filtros: fecha inicial y final, vendedor, punto de venta, etiqueta, notas de crédito, proveedor, cliente y categorías de cliente — `app/views/sales/reports/monthly_vendor_items_by_seller.html.erb:6-47`
- Columnas de cantidad, sueltos, cantidad en paquetes, paquetes, precio público, precio promedio, costo promedio, margen promedio y total de ventas — `.../monthly_vendor_items_by_seller.html.erb:114-124`
- Rango por defecto de 7 días — `app/controllers/sales/reports_controller.rb:2849-2850`
- Exportación a Excel — `.../monthly_vendor_items_by_seller.html.erb:101`

### Cambio 1 — No hay desglose mensual ni por vendedor
- Antes: "Si quiere ver mes a mes qué productos de cada proveedor vende cada uno de sus vendedores… con la venta separada por vendedor."
- Después: "…acotarlas a un vendedor… agrega filtros por vendedor, punto de venta, etiqueta, cliente y categoría de cliente."
- Clasificación: INCORRECTO
- Evidencia: `.../monthly_vendor_items_by_seller.html.erb:6-13` (solo rango de fechas), `:16` (vendedor es un filtro), `:114-124` (sin columna de mes ni de vendedor)
- Confianza: alta

### Cambio 2 — Faltaba indicar el rango de fechas y los filtros
- Antes: los pasos terminaban en "Seleccionar 'Ítems Mensuales de Proveedores por Vendedor'."
- Después: se agrega "Indicar el rango de fechas y, si lo desea, el vendedor, el proveedor y el punto de venta."
- Clasificación: INCOMPLETO
- Evidencia: `.../monthly_vendor_items_by_seller.html.erb:6-40`
- Confianza: alta

### Cambio 3 — La frase final afirmaba comparar vendedores
- Antes: "…podrá reconocer qué vendedores mueven mejor cada línea…"
- Después: "…podrá reconocer cómo se comporta cada línea de un proveedor entre sus vendedores…"
- Clasificación: INCORRECTO
- Evidencia: `.../monthly_vendor_items_by_seller.html.erb:114-124` (no hay columnas por vendedor)
- Confianza: media

### Pendiente
- A pesar del nombre "Mensuales", el reporte no agrupa por mes: usa un rango de fechas (`reports_controller.rb:2849-2850`). Se conserva el título del documento; revisión humana sobre si el rótulo de la app también dice "Mensuales".

## docs/reportes-de-ventas/items-mensuales-pagados.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Pagos > Ítems Mensuales Pagados — `app/views/layouts/sales/_reports.html.erb:72`
- Ruta `sales/reports/monthly_items_paid` — `config/routes.rb:777`
- Filtros de mes, año y cantidad de meses — `app/views/sales/reports/monthly_items_paid.html.erb:6-14`
- Solo facturas pagadas (`paid: true`), emitidas y no anuladas — `app/controllers/sales/reports_controller.rb:3792-3798`
- Resumen de ventas, costos y utilidad bruta — `.../monthly_items_paid.html.erb:40-51`
- Columnas: código, ítem o paquete, cantidad, precio promedio, costo promedio, margen promedio y total — `.../monthly_items_paid.html.erb:66-73`

### Cambio 1 — El reporte no desglosa mes a mes
- Antes: "…los ítems de las facturas que ya fueron pagadas, con un análisis mes a mes…"
- Después: "…los ítems y paquetes de las facturas que ya fueron pagadas, para el mes y la cantidad de meses que usted elija, con su costo y su margen…"
- Clasificación: INCORRECTO
- Evidencia: `.../monthly_items_paid.html.erb:27-39` (filas de mes sin datos), `:77-99` (una sola tabla agregada para todo el rango), `reports_controller.rb:3787-3790`
- Confianza: alta

### Cambio 2 — Faltaba seleccionar mes, año y cantidad de meses
- Antes: los pasos terminaban en "Seleccionar 'Ítems Mensuales Pagados'."
- Después: se agrega "Seleccionar el mes, el año y la cantidad de meses."
- Clasificación: INCOMPLETO
- Evidencia: `.../monthly_items_paid.html.erb:6-14`
- Confianza: alta

### Pendiente
- La exportación a Excel está comentada en la vista (`.../monthly_items_paid.html.erb:55-57`); el documento no la promete, así que no se agrega. Revisión técnica.

## docs/reportes-de-ventas/items-no-entregados-de-envios.md — CORREGIDO

### Verificado sin cambios
- El resultado muestra las órdenes seleccionadas y los ítems consolidados con código, cantidad, nombre, piezas, precio unitario, precio, peso y volumen — `app/views/sales/reports/undelivered_items_shipments.html.erb:1-8`, `:40-48`
- Totales de cantidad, piezas, peso, volumen y precio — `.../undelivered_items_shipments.html.erb:129-144`, `:148-165`
- Solo incluye ítems y paquetes de las órdenes enviadas en el formulario — `app/controllers/sales/reports_controller.rb:4577-4596`

### Cambio 1 — No es una entrada de menú ni un reporte de envíos
- Antes: pasos "Seleccionar 'Ítems No Entregados de Envíos'".
- Después: pasos "Seleccionar 'Ítems No Entregados'", "Marcar las órdenes" y "Hacer click en el botón que calcula los ítems no entregados".
- Clasificación: INCORRECTO
- Evidencia: `config/routes.rb:825` (solo POST), `app/views/layouts/sales/_reports.html.erb:27` (única entrada de menú, apunta a `undelivered_items_orders`), `app/views/sales/reports/undelivered_items_orders.html.erb:28`, `:50`, `:71`
- Confianza: alta

### Cambio 2 — La descripción hablaba de ítems de envíos
- Antes: "Muestra los ítems de los envíos que aún no han sido entregados…"
- Después: "Muestra los ítems consolidados de las órdenes que usted marque en el reporte de ítems no entregados, con las cantidades, los precios, el peso y el volumen totales…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/undelivered_items_shipments.html.erb:40-48`, `app/controllers/sales/reports_controller.rb:4577-4596`
- Confianza: alta

### Pendiente
- El botón usa la clave `CalculateUndeliveredItems` (`undelivered_items_orders.html.erb:71`); el literal está en Redis y no se pudo citar, por eso el paso lo describe sin comillas. Revisión humana.
- El encabezado de la página repite la clave `UndeliveredItems` (`undelivered_items_shipments.html.erb:1`), igual que el reporte anterior; posible rótulo duplicado en la app.

## docs/reportes-de-ventas/items-no-entregados-de-ordenes.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems No Entregados — `app/views/layouts/sales/_reports.html.erb:27`
- Ruta `sales/reports/undelivered_items_orders` (GET) — `config/routes.rb:824`
- Columnas: ID, número de orden, referencia, fecha, punto de venta, cliente, término de pago, ítems, fecha de entrega, total y saldo — `app/views/sales/reports/undelivered_items_orders.html.erb:32-43`
- Alcances Todas / Contado / Crédito y nube de etiquetas — `.../undelivered_items_orders.html.erb:3-26`
- Formulario que envía las órdenes marcadas al cálculo de ítems — `.../undelivered_items_orders.html.erb:28`, `:50`, `:71`

### Cambio 1 — La lista es de órdenes pendientes de pago, no de ítems
- Antes: "Muestra los ítems de las órdenes de venta que todavía no han sido entregados…"
- Después: "Lista las órdenes de venta que siguen pendientes de pago, con la cantidad de ítems de cada una, y le permite calcular los ítems consolidados de las que seleccione."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:4541` (`paid: false`, `voided: false`), `app/views/sales/reports/undelivered_items_orders.html.erb:40`, `:58`
- Confianza: alta

### Cambio 2 — Faltaban los filtros y el paso para calcular los ítems
- Antes: los pasos terminaban en "Seleccionar 'Ítems No Entregados de Órdenes'."
- Después: se agregan los filtros opcionales (tipo de pago o etiqueta) y el paso de marcar órdenes y calcular los ítems no entregados.
- Clasificación: INCOMPLETO
- Evidencia: `.../undelivered_items_orders.html.erb:3-26`, `:28`, `:50`
- Confianza: alta

### Pendiente
- El documento y `items-no-entregados-de-envios.md` describen las dos pantallas del mismo flujo; se mantienen separados por sus URLs/títulos. Revisión humana sobre si conviene consolidarlos.
- El paso 3 conserva "Ítems No Entregados de Órdenes", mientras el menú usa la clave `UndeliveredItems` (`_reports.html.erb:27`); el literal está en Redis.

## docs/reportes-de-ventas/items-ordenados-diariamente-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems Ordenados Diariamente por Cliente — `app/views/layouts/sales/_reports.html.erb:22`
- Ruta `sales/reports/daily_ordered_items_by_client` — `config/routes.rb:789`
- Columnas: ID, número de orden, número de factura, referencia, fecha de creación, cliente, pagado el, ítems y total — `app/views/sales/reports/daily_ordered_items_by_client.html.erb:55-65`
- Solo órdenes creadas en el día consultado y que contienen el ítem o paquete — `app/controllers/sales/reports_controller.rb:1183-1187`, `:8485-8512`

### Cambio 1 — El reporte se centra en un ítem o paquete, no en el historial del cliente
- Antes: "Si un cliente le pide ver su historial de pedidos día por día…"
- Después: "Si necesita saber qué clientes ordenaron un ítem o paquete en un día específico…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/daily_ordered_items_by_client.html.erb:10-13` (selector obligatorio de ítem o paquete), `app/controllers/sales/reports_controller.rb:8486-8488`
- Confianza: alta

### Cambio 2 — Faltaban la fecha y el ítem; el cliente es opcional
- Antes: "4. Seleccionar el cliente."
- Después: "4. Seleccionar la fecha y el ítem o paquete." / "5. Opcionalmente, seleccionar el cliente."
- Clasificación: INCOMPLETO
- Evidencia: `.../daily_ordered_items_by_client.html.erb:6-21` (`include_blank` en el cliente)
- Confianza: alta

### Cambio 3 — La frase final describía hábitos de compra
- Antes: "…podrá notar qué días le compra cada cliente…"
- Después: "…podrá identificar en qué órdenes del día se pidió cada producto…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:1183-1187`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/items-ordenados-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems Ordenados por Cliente — `app/views/layouts/sales/_reports.html.erb:21`
- Ruta `sales/reports/ordered_items_by_client` — `config/routes.rb:788`
- Filtros de mes y año, ítem o paquete y cliente — `app/views/sales/reports/ordered_items_by_client.html.erb:6-22`
- Columnas: ID, número de orden, número de factura, referencia, fecha de creación, cliente, pagado el, ítems y total — `.../ordered_items_by_client.html.erb:56-66`
- Solo órdenes del mes que contienen el ítem o paquete; cliente opcional — `app/controllers/sales/reports_controller.rb:1165-1169`, `:8508`

### Cambio 1 — No es el historial de compras de un cliente
- Antes: "Muestra los ítems y paquetes que un cliente específico ha ordenado, organizados por mes…"
- Después: "Muestra, para el ítem o paquete y el mes que usted elija, las órdenes en las que aparece…; si además selecciona un cliente, acota la lista a ese cliente."
- Clasificación: INCORRECTO
- Evidencia: `.../ordered_items_by_client.html.erb:11-13` (ítem o paquete obligatorio), `app/controllers/sales/reports_controller.rb:8485-8492`, `:8508`
- Confianza: alta

### Cambio 2 — Faltaban el mes y el ítem; el cliente es opcional
- Antes: "4. Seleccionar el cliente."
- Después: "4. Seleccionar el mes y el año." / "5. Seleccionar el ítem o paquete." / "6. Opcionalmente, seleccionar el cliente."
- Clasificación: INCOMPLETO
- Evidencia: `.../ordered_items_by_client.html.erb:6-21`
- Confianza: alta

### Cambio 3 — La frase final hablaba de visitas con el historial del cliente
- Antes: "Con este historial mensual podrá preparar mejor cada visita: sabe qué le ha comprado, cuánto y con qué frecuencia."
- Después: "Con este historial podrá revisar cuánto se ha pedido de un producto en el mes y con qué frecuencia…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:8485-8512`
- Confianza: alta

### Pendiente
- El rótulo del menú usa la clave `OrderedByClient` y la vista `OrderedItemByClient` (`_reports.html.erb:21`, `ordered_items_by_client.html.erb:1`), que en singular describen mejor el reporte. El literal está en Redis; se conserva el paso 3.

## docs/reportes-de-ventas/items-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems por Cliente — `app/views/layouts/sales/_reports.html.erb:17`
- Ruta `sales/reports/items_by_client` — `config/routes.rb:770`
- Filtros de fecha inicial, fecha final y cliente — `app/views/sales/reports/items_by_client.html.erb:6-24`
- Columnas: código, ítem o paquete y cantidad — `.../items_by_client.html.erb:49-71`
- Rango por defecto de 7 días — `app/controllers/sales/reports_controller.rb:603-604`
- Respuesta JSON con `items`, `items_data`, `bundles` y `bundles_data` — `app/controllers/sales/reports_controller.rb:664`
- Formatos de fecha `YYYY-MM-DD` y `DD/MM/YYYY` — `app/controllers/sales/reports_controller.rb:606-620`

### Cambio 1 — El reporte no tiene exportación a Excel
- Antes: "…y puede exportarse a Excel para compartirlo o archivarlo."
- Después: se elimina la mención; se agrega que incluye ítems y paquetes.
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/items_by_client.html.erb:44-74` (sin botón de exportación); no existe `app/views/sales/reports/items_by_client.xls.erb`
- Confianza: alta

### Pendiente
- El controlador declara `format.xls` con `render_to_string` (`app/controllers/sales/reports_controller.rb:665`) pero no hay plantilla `.xls.erb`; además la variable `xls_filename` no se define en esa acción. Se registra como revisión técnica.
