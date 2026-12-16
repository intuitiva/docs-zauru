# Lote reportes-de-inventarios-1

Documentos: 10 reportes cortos de inventarios. Código revisado: `app/views/inventories/reports`,
`app/controllers/inventories/reports_controller.rb`, `app/views/layouts/inventories/_reports.html.erb`,
`config/routes.rb` (namespace `inventories`). `../baculo` sin modificaciones.

## docs/reportes-de-inventarios/balance-de-bodega-mensual-por-categoria-de-producto.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta `monthly_warehouse_balance_by_category` existe — `config/routes.rb:618`; menú "Balances de bodega" — `app/views/layouts/inventories/_reports.html.erb:16`.
- Filtros: categoría y bodega requeridos, mes y año — `app/views/inventories/reports/monthly_warehouse_balance_by_category.html.erb:6-36`; bodega obligatoria (default primera) — `app/controllers/inventories/reports_controller.rb:437`.
- "Mes y año" son dos selectores (`month`/`year`), comportamiento equivalente al descrito — `monthly_warehouse_balance_by_category.html.erb:22-36`.
- Botón "Cambiar" — `monthly_warehouse_balance_by_category.html.erb:39`.
- Exportación XLS real — `monthly_warehouse_balance_by_category.html.erb:64`, `app/controllers/inventories/reports_controller.rb:482`.
- El doc no enumera columnas; no hay afirmación que corregir.

## docs/reportes-de-inventarios/balance-de-bodega-mensual-por-proveedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta y menú — `config/routes.rb:617`, `_reports.html.erb:15`.
- Filtros proveedor, bodega y mes/año; bodega admite "Todas" (`prompt`) — `monthly_warehouse_balance_by_vendor.html.erb:6-36`.
- Proveedor requerido (default primer proveedor con ítems activos) — `app/controllers/inventories/reports_controller.rb:349-352`.
- Balance inicial/entrada/salida/final por ítem — `monthly_warehouse_balance_by_vendor.html.erb:69-93`, cálculo `reports_controller.rb:362-406`.
- Exportación XLS — `monthly_warehouse_balance_by_vendor.html.erb:64`, `reports_controller.rb:410`.

## docs/reportes-de-inventarios/balances-mensuales-en-bodega.md — CORREGIDO

### Verificado sin cambios
- Ruta y menú — `config/routes.rb:613`, `_reports.html.erb:14`.
- Filtros mes/año, bodega (específica o todas) y tipo de stock — `monthly_warehouse_balance.html.erb:5-34`.
- Semántica del tipo de stock (disponible vs físico = available + outgoing) — `app/controllers/inventories/reports_controller.rb:1021-1022,1077`.
- Exportación XLS — `monthly_warehouse_balance.html.erb:63`, `reports_controller.rb:283`.

### Cambio 1 — "Egresos no entregados" no es una columna del reporte
- Antes: "…saldo inicial, ingresos, egresos, egresos no entregados y saldo final…" / columnas "…ingresos, egresos, egresos no entregados, saldo final".
- Después: se quita como columna y se explica que, con stock disponible, los egresos incluyen los no entregados.
- Clasificación: INCORRECTO
- Evidencia: `monthly_warehouse_balance.html.erb:68-77` (columnas reales: código, producto, categoría, unidad de volumen, saldo inicial, ingresos, egresos, saldo final); `monthly_warehouse_balance.html.erb:83` (egresos absorben los no entregados si `stock_type == 0`); export con las mismas columnas `monthly_warehouse_balance.xls.erb:30-33`.
- Confianza: alta

### Cambio 2 — Faltaban columnas código y unidad de volumen
- Antes: columnas "producto, categoria, saldo inicial…".
- Después: "codigo, producto, categoria, unidad de volumen, saldo inicial, ingresos, egresos, saldo final".
- Clasificación: INCOMPLETO
- Evidencia: `monthly_warehouse_balance.html.erb:69-76`.

## docs/reportes-de-inventarios/consumo-del-inventario-del-proveedor.md — SIN_CAMBIOS

### Verificado sin cambios
- Ruta y menú bajo la sección de existencias — `config/routes.rb:619`, `_reports.html.erb:33-37`.
- Filtros meses (1..12) y proveedor con "Todas" — `vendor_inventory_consumption.html.erb:6-19`.
- Columnas: código, producto, categoría, saldo inicial, ingresos, egresos, saldo final, consumo promedio, meses de stock — `vendor_inventory_consumption.html.erb:50-58`; export con las mismas — `vendor_inventory_consumption.xls.erb:30-31`.
- Cálculos: promedio = egresos / meses exactos (incluye fracción del mes en curso) y meses restantes = saldo final / promedio — `reports_controller.rb:489,519-527`.
- Exportación XLS — `vendor_inventory_consumption.html.erb:44`.
- Pendiente menor no accionable: el promedio divide entre meses exactos (con fracción), el doc dice "meses analizados"; el resultado mostrado se redondea a un decimal — `vendor_inventory_consumption.html.erb:73`.

## docs/reportes-de-inventarios/costos-de-envios-por-bodega-y-fecha.md — CORREGIDO

### Verificado sin cambios
- Ruta y menú ("Ítems") — `config/routes.rb:625`, `_reports.html.erb:27`.
- Exportación XLS real — `shipments_cost_by_agency_and_date.html.erb:80-89`, `app/views/inventories/reports/shipments_cost_by_agency_and_date.xls.erb:20`.
- Costo = suma de cantidad por costo promedio a la fecha del movimiento, con respaldo en el costo promedio del ítem — `reports_controller.rb:1358-1369,1405-1425`.

### Cambio 1 — Botón "Generar reporte" no existe; el formulario usa "Cambiar"
- Antes: `4. Presionar "Generar reporte".`
- Después: `4. Presionar "Cambiar".`
- Clasificación: INCORRECTO
- Evidencia: `shipments_cost_by_agency_and_date.html.erb:47` (`submit_tag t("Change")`).
- Confianza: media-alta (el literal de la clave `Change` se resuelve en Redis; la vista no tiene otro botón de generación).

### Cambio 2 — El filtro de destino son bodegas virtuales de cliente, no bodegas físicas
- Antes: "**Cliente (bodega destino)**: … Se muestran las bodegas no virtuales que no son almacen."
- Después: "**Bodega destino**: bodega del cliente… Solo se listan las bodegas virtuales de tipo cliente y se puede consultar **Todas**."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:801,809-810` (`virtual: true, virtual_type: Client`); `shipments_cost_by_agency_and_date.html.erb:15-18` (etiqueta "DestinationAgency" y opción "All").
- Confianza: alta

### Cambio 3 — El rango de fechas filtra por fecha de creación del envío, no de entrega
- Antes: "**Rango de fechas**: periodo de fechas de entrega."
- Después: "**Desde** y **Hasta**: rango de fechas del envío. El reporte filtra por la fecha de creación del envío."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:820,842` (`where(created_at: @from_date..@to_date)`); columnas separadas "CreatedAt" y "DeliveredAt" — `shipments_cost_by_agency_and_date.html.erb:97-99`.
- Confianza: alta

### Cambio 4 — Columnas del reporte distintas a las descritas
- Antes: "referencia del envio, fecha de entrega, descripcion, cantidad, costo unitario, costo total, precio unitario, precio total".
- Después: "referencia, número de reserva, fecha de creación, fecha de entrega, entrega planificada, costo, precio, identificación fiscal del proveedor y proveedor".
- Clasificación: INCORRECTO
- Evidencia: `shipments_cost_by_agency_and_date.html.erb:94-104`; export idéntico `shipments_cost_by_agency_and_date.xls.erb:38-46`. El costo y el precio son totales por envío, no unitarios: `reports_controller.rb:1364-1379`.
- Confianza: alta

### Cambio 5 — El precio sugerido no depende de la bodega destino
- Antes: "El precio de venta se obtiene del precio sugerido del item para la bodega destino."
- Después: precio sugerido del producto (lista de precios general) vigente a la fecha de creación; sin precio, cero.
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:1360,1370-1374,1428-1441` (filtra `price_list_id: nil`; sin dimensión de bodega); `app/models/suggested_price.rb:6-11` (asociaciones sin agencia).
- Confianza: alta

## docs/reportes-de-inventarios/detalle-de-envios-desde-produccion.md — CORREGIDO

### Verificado sin cambios
- Ruta y menú (sección "Producción") — `config/routes.rb:622`, `_reports.html.erb:6`.
- Filtros mes y año — `monthly_shipment_details_from_production.html.erb:5-20`.
- Envíos con bodega origen = Producción, entregados y no anulados — `reports_controller.rb:606-608`.
- Exportación XLS con las mismas columnas — `monthly_shipment_details_from_production.xls.erb:33-42`.

### Cambio 1 — Botón "Cambiar"
- Antes: `4. Presionar "Generar reporte".` / Después: `4. Presionar "Cambiar".`
- Clasificación: INCORRECTO
- Evidencia: `monthly_shipment_details_from_production.html.erb:23` (`submit_tag t("Change")`).
- Confianza: media-alta (literal de `Change` en Redis).

### Cambio 2 — Faltaban columnas en la enumeración
- Antes: "producto, cantidad, fecha de entrega, proveedor, bodega destino, empleado que reservo, referencia del envio".
- Después: se agregan ID, número de reserva, referencia del envío, requiere transporte, código del producto y referencia del movimiento.
- Clasificación: INCOMPLETO
- Evidencia: `monthly_shipment_details_from_production.html.erb:47-58`.
- Confianza: alta

## docs/reportes-de-inventarios/detalle-de-envios-hacia-produccion.md — CORREGIDO

### Verificado sin cambios
- Ruta y menú — `config/routes.rb:623`, `_reports.html.erb:7`.
- Filtros mes y año — `monthly_shipment_details_to_production.html.erb:5-20`.
- Envíos con bodega destino = Producción, entregados y no anulados — `reports_controller.rb:633-635`.
- Exportación XLS — `monthly_shipment_details_to_production.html.erb:41`.

### Cambio 1 — Botón "Cambiar"
- Antes: `4. Presionar "Generar reporte".` / Después: `4. Presionar "Cambiar".`
- Clasificación: INCORRECTO
- Evidencia: `monthly_shipment_details_to_production.html.erb:23`.
- Confianza: media-alta (literal de `Change` en Redis).

### Cambio 2 — Faltaban columnas en la enumeración
- Antes: "producto, cantidad, fecha de entrega, proveedor, bodega origen, empleado que reservo, referencia del envio".
- Después: se agregan ID, número de reserva, referencia del envío, requiere transporte, código del producto y referencia del movimiento.
- Clasificación: INCOMPLETO
- Evidencia: `monthly_shipment_details_to_production.html.erb:47-58`.
- Confianza: alta

### Pendiente
- La columna rotulada "AgencyFrom" (bodega origen) imprime `shipment.agency_to` — `monthly_shipment_details_to_production.html.erb:53,71`. El doc describe "bodega origen" y coincide con el rótulo; la inconsistencia es de la aplicación. No se edita el doc.

## docs/reportes-de-inventarios/existencias-de-items-de-un-proveedor.md — CORREGIDO

### Verificado sin cambios
- Ruta y menú bajo existencias — `config/routes.rb:620`, `_reports.html.erb:33-37`.
- Filtro único proveedor requerido — `vendor_stocks.html.erb:6-11`; default primer proveedor con ítems activos — `reports_controller.rb:536-540`.
- Exportación XLS — `vendor_stocks.html.erb:32`.

### Cambio 1 — Columnas reales del reporte
- Antes: "producto, categoria, disponible, entrante, saliente".
- Después: "codigo, EAN13, producto, disponible, saliente, entrante, faltante para el punto de re orden".
- Clasificación: INCORRECTO
- Evidencia: doble fuente — `vendor_stocks.html.erb:39-46` y `vendor_stocks.xls.erb:45-52`; valores `[available, incoming, outgoing]` en `reports_controller.rb:544-549`.
- Confianza: alta

## docs/reportes-de-inventarios/grupo-auditoria-del-sistema.md — REVISION_HUMANA

### Verificado sin cambios
- El documento índice y su enlace interno son consistentes — `docs/reportes-de-inventarios/index.md:15`.

### Pendiente
- El reporte "Movimientos con serial o lote diferente" no tiene ruta, acción ni entrada de menú: no aparece en `config/routes.rb:597-636`, no existe `list_unmatched_movements_with_different_serial_or_lot_number` en `reports_controller.rb` (solo `fix_unmatched_lot:76`, `list_unmatched_lots_with_stocks:194`, `list_unmatched_serials_with_stocks:150`), y el menú de auditoría lista otros tres reportes — `app/views/layouts/inventories/_reports.html.erb:43-53`.
- Existe una vista huérfana `app/views/inventories/reports/list_unmatched_movements_with_different_serial_or_lot_number.html.erb:1-41` que reutiliza el título de lotes (`t("ListUnmatchedLotsWithStocks")`) y la variable `@list`, sin controlador que la alimente.
- No se elimina el grupo porque `index.md:15` lo enlaza (fuera de este lote) y porque los rótulos del menú se resuelven en Redis: no se puede descartar que alguno de los tres reportes de auditoría se muestre con ese nombre.

## docs/reportes-de-inventarios/grupo-balances-de-bodega.md — SIN_CAMBIOS

### Verificado sin cambios
- Los tres reportes enlazados existen con ruta y menú — `config/routes.rb:613,617,618`, `_reports.html.erb:14-16`.
- Enlaces del índice coherentes — `docs/reportes-de-inventarios/index.md:12`.
- Descripción del grupo acorde a los reportes (entradas, salidas, saldo por proveedor y categoría).

## Resumen del lote

- Documentos revisados: 10.
- CORREGIDO: 5. REVISION_HUMANA: 1. SIN_CAMBIOS: 4.
- Cambios aplicados: 12 (balances 2, costos de envíos 5, detalle desde 2, detalle hacia 2, existencias 1).
- `../baculo` sin cambios por este lote. `git -C ../baculo status --short` muestra ` M db/structure.sql` con fecha 11 dic 19:13, anterior a esta sesión y ajeno a este trabajo (no se ejecutó ningún comando del proyecto Rails).
