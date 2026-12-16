# Lote reportes-ventas-6 (8 documentos)

> Solo lectura en `../baculo`. Navegación común: pestaña Ventas `app/views/layouts/_navigation.erb:109` (enlace Reportes a `sales/reports`); grupos del menú en `app/views/layouts/sales/_reports.html.erb:1-145`; rutas del namespace en `config/routes.rb:764-859`.
> Rótulos literales no verificables (traducciones en Redis, `PLAN.md` §9): se validó la clave usada en la vista y su semántica.
> Nota: `../baculo` ya presentaba `M db/structure.sql` (mtime 11-dic 19:13, anterior a esta sesión); no se ejecutó nada que lo modifique.

## docs/reportes-de-ventas/grupo-vendedores.md — CORREGIDO

### Verificado sin cambios
- Enlaces a los 7 reportes: todos los archivos destino existen en `docs/reportes-de-ventas/`.
- "Clientes Mensuales del Vendedor": el reporte suma facturas por cliente y vendedor y muestra facturado/pendiente — `app/views/sales/reports/seller_monthly_clients.html.erb:79-95`.
- "Ventas Mensuales por Vendedor y Categoría/Término de Pago/Tipo de Ítem": reportes reales en el menú — `app/views/layouts/sales/_reports.html.erb:4-6`.
- "Comisiones de Vendedores por Proveedor": tabla con `VendorTotal` y total, con filtro de proveedor — `app/views/sales/reports/seller_invoices_by_vendor.html.erb:24-27`, `:98-99`.

### Cambio 1 — "(Resumen)" no es un reporte sin detalle
- Antes: "Muestra los totales de ventas del mes por vendedor, sin detalle."
- Después: "Detalla las facturas y notas de crédito del mes por vendedor, con los totales de servicios, productos e IVA."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/seller_monthly_sales.html.erb:85-113` (tabla "Details" con una fila por factura/nota de crédito), `:37-76` y `:156-165` (totales de servicios, productos, IVA).
- Confianza: alta

### Cambio 2 — Mis Facturas no muestra conteos
- Antes: "…con totales, cantidad de facturas e ítems."
- Después: "…con el monto total facturado en el mes y el detalle de cada factura."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/my_invoices.html.erb:18-31` (solo mes, vendedor y `Amount`), `:39-50` (columnas factura/fecha/cliente/referencia/memo/total/saldo); los conteos se calculan pero no se muestran — `app/controllers/sales/reports_controller.rb:408-409`.
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Los 12 grupos enlazados existen como archivos y sus descripciones coinciden con la introducción de cada grupo — `docs/reportes-de-ventas/grupo-*.md:7`.
- Objetivo y tono del párrafo inicial: no afirma funciones concretas.
- Las rutas de Reportes de Ventas existen para todos los reportes agrupados — `config/routes.rb:764-859`.

### Pendiente
- El índice agrupa por temas de documentación ("Clientes", "Inventario de proveedores") que no son encabezados del menú real (`app/views/layouts/sales/_reports.html.erb:1-145`); no afirma que sean grupos del menú. Se conserva.

## docs/reportes-de-ventas/item-mensual.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ítem Mensual" — `app/views/layouts/sales/_reports.html.erb:18`, ruta `config/routes.rb:772`.
- Reporte = cantidades por mes y vendedor, con fila por mes, columna por vendedor y totales — `app/views/sales/reports/monthly_item.html.erb:54-88`.
- Filtros reales: mes/año desde y hasta, punto de venta (con opción "Todos") e ítem — `app/views/sales/reports/monthly_item.html.erb:7-22`; el punto de venta no es columna, es filtro — `app/controllers/sales/reports_controller.rb:438-442`.
- Sin exportación (solo HTML) — `app/controllers/sales/reports_controller.rb:466-468`.

### Cambio 1 — El desglose es por mes y vendedor, no por punto de venta
- Antes: "…desglosadas por vendedor y punto de venta."
- Después: "…mes a mes y por vendedor, con el punto de venta que seleccione."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/monthly_item.html.erb:57-62`, `app/controllers/sales/reports_controller.rb:448-461`.
- Confianza: alta

### Cambio 2 — Faltaba el rango de meses y el punto de venta
- Antes: "4. Seleccionar el ítem y el mes a consultar."
- Después: "4. Seleccionar el ítem, el punto de venta y el rango de meses (desde y hasta)."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/monthly_item.html.erb:7-22`.
- Confianza: alta

## docs/reportes-de-ventas/item-por-cliente-con-alcance-de-factura.md — REVISION_HUMANA

### Verificado sin cambios
- El documento describe un reporte "Ítem por Cliente" con filtro `invoice_scope` de contado/crédito y un ítem de menú propio.
- No existe `invoice_scope` en la aplicación: `grep -rn "invoice_scope" app lib config test` sin resultados.
- No hay acción ni vista distinta: solo `item_by_client` — `config/routes.rb:771`, `app/views/layouts/sales/_reports.html.erb:16`, `app/views/sales/reports/item_by_client.html.erb:1`.
- El reporte real "Ítem por Cliente" no filtra por contado/crédito: sus filtros son mes/año, vendedor, punto de venta, ítem/paquete y cliente — `app/views/sales/reports/item_by_client.html.erb:6-35`; consulta sin condición de forma de pago — `app/controllers/sales/reports_controller.rb:8125-8145`.
- No se edita ni se borra: el único enlace entrante está en un documento de otro lote (`docs/reportes-de-ventas/grupo-items.md:25`) y borrarlo dejaría un enlace roto.

### Pendiente
- Decidir si el documento se elimina (duplicado de `item-por-cliente.md` y sin funcionalidad demostrable) y, en ese caso, retirar antes su viñeta de `docs/reportes-de-ventas/grupo-items.md:25` (fuera de este lote). Se conserva por regla "en caso de duda, no borres".

## docs/reportes-de-ventas/item-por-cliente.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ítem por Cliente" — `app/views/layouts/sales/_reports.html.erb:16`, ruta `config/routes.rb:771`.
- Una fila por factura con vendedor, punto de venta, cantidad y montos — `app/views/sales/reports/item_by_client.html.erb:81-97`, `:101-117`.
- Exportación real a Excel — `app/views/sales/reports/item_by_client.html.erb:70-76`, `app/controllers/sales/reports_controller.rb:759-762`.

### Cambio 1 — No hay columna de precio unitario; son montos
- Antes: "…con desglose por factura, vendedor, punto de venta, cantidades y precios."
- Después: "…con desglose por factura, vendedor, punto de venta, cantidades y montos."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/item_by_client.html.erb:93-96` (`Quantity`, `InvoiceAmount`, `ItemAmount`, `ItemAmountWithoutVat`; sin precio unitario).
- Confianza: alta

### Cambio 2 — Faltaban los demás filtros y que admite paquetes
- Antes: "4. Seleccionar el ítem a consultar."
- Después: "4. Seleccionar el ítem o paquete y, si lo necesita, acotar por rango de meses, vendedor, punto de venta o cliente."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/item_by_client.html.erb:6-35`, `app/controllers/sales/reports_controller.rb:688-720`.
- Confianza: alta

### Pendiente
- La tabla incluye además referencia, término de pago, fecha de pago y el monto sin IVA (`item_by_client.html.erb:86-96`); el documento resume columnas y no las enumera. Se conserva.

## docs/reportes-de-ventas/item-por-termino-de-pago-y-punto-de-venta.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ítem por Término de Pago y Punto de Venta" — `app/views/layouts/sales/_reports.html.erb:32`, ruta `config/routes.rb:767`.
- Matriz de cantidades y montos con término de pago en filas y punto de venta en columnas, con totales — `app/views/sales/reports/item_by_payment_term_and_agency.html.erb:78-119`.
- Casillas de IVA y notas de crédito — `app/views/sales/reports/item_by_payment_term_and_agency.html.erb:20-29`; descuento de notas de crédito en el cálculo — `app/controllers/sales/reports_controller.rb:157-173`.
- Exportación real a Excel — `app/views/sales/reports/item_by_payment_term_and_agency.html.erb:37-48`.

### Cambio 1 — Faltaba el rango de fechas y el ítem
- Antes: (solo pasos 1-3)
- Después: se agrega "4. Elegir el rango de fechas y el ítem a consultar."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/item_by_payment_term_and_agency.html.erb:6-19` (fechas y ítem obligatorios).
- Confianza: alta

## docs/reportes-de-ventas/item-semanal.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > "Ítem Semanal" — `app/views/layouts/sales/_reports.html.erb:19`, ruta `config/routes.rb:773`; URL de la captura `/sales/reports/weekly_item` correcta.
- Permite ítem o paquete y rango de meses — `app/views/sales/reports/weekly_item.html.erb:6-19`, `app/controllers/sales/reports_controller.rb:485-506`.
- Tabla semanal con cantidad facturada, no facturada y total — `app/views/sales/reports/weekly_item.html.erb:49-54`.
- Sin exportación (solo HTML) y el documento no promete ninguna — `app/controllers/sales/reports_controller.rb:529-531`.

### Pendiente
- El documento habla solo de "cantidades vendidas"; la tabla separa facturado/no facturado (`weekly_item.html.erb:51-52`, `reports_controller.rb:516-526`) y agrega promedio (`:73-76`). Es un resumen, no una afirmación falsa. Se conserva.

## docs/reportes-de-ventas/items-activos-vendidos-con-clientes.md — CORREGIDO

### Verificado sin cambios
- Menú Ventas > Reportes > "Ítems Activos Vendidos con Clientes" — `app/views/layouts/sales/_reports.html.erb:29`, ruta `config/routes.rb:830`; URL de la captura correcta.
- Filtra solo ítems y paquetes activos — `app/controllers/sales/reports_controller.rb:4789-4790`, `:4825`.
- Formatos de fecha `YYYY-MM-DD` y `DD/MM/YYYY` — `app/controllers/sales/reports_controller.rb:4740-4754`.
- Endpoint JSON y campos del ejemplo — `app/controllers/sales/reports_controller.rb:4853-4878`.
- Exportaciones reales: Excel y CSV ("solo ítems") — `app/views/sales/reports/sold_active_items_with_clients.html.erb:25-28`, `app/controllers/sales/reports_controller.rb:4829-4852`.

### Cambio 1 — Faltaban los filtros de fecha y punto de venta
- Antes: (solo pasos 1-3)
- Después: se agrega "4. Elegir el rango de fechas y el punto de venta."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/sold_active_items_with_clients.html.erb:6-17` (fechas obligatorias y punto de venta sin opción vacía).
- Confianza: alta

### Cambio 2 — El punto de venta no es opcional
- Antes: "…opcionalmente filtrado por punto de venta con `point_of_sale_id`."
- Después: "…filtrado por punto de venta con `point_of_sale_id`; si se omite, se usa el primer punto de venta activo."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:4761-4766` (toma el primer punto de venta si no hay parámetro válido), `app/views/sales/reports/sold_active_items_with_clients.html.erb:16` (`include_blank => false`).
- Confianza: alta

### Cambio 3 — Faltaban campos en la respuesta JSON
- Antes: el ejemplo no menciona todos los campos devueltos.
- Después: se agrega "Además de los campos del ejemplo, cada registro incluye `invoice_zid`, `invoice_reference`, `line_discount` y `seller_name`."
- Clasificación: INCOMPLETO
- Evidencia: `app/controllers/sales/reports_controller.rb:4856-4875`.
- Confianza: alta

### Pendiente
- La consulta incluye facturas no anuladas sin exigir `issued` (`reports_controller.rb:4824`), por lo que también aparecen órdenes; el documento dice "vendidos" (nombre del propio reporte) y muestra la columna `OrderNumber`. Se conserva.
