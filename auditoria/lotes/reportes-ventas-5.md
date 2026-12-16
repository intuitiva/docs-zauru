# Lote reportes-ventas-5 (8 índices de grupo)

> Solo lectura en `../baculo`. Menú común verificado en `app/views/layouts/sales/_reports.html.erb` y rutas en `config/routes.rb:764-861`.
> Los ocho documentos son índices (`unlisted: true`) de una sola frase por reporte; se verificó que cada enlace resuelva a un documento existente y que cada resumen coincida con el reporte real.
> Rótulos: no verificables en YAML (traducciones en Redis, PLAN §9); se validó la clave de la vista y su semántica.
> Enlaces: los 70 destinos de los ocho archivos existen en `docs/reportes-de-ventas/` y ningún reporte del directorio queda huérfano de grupo.

## docs/reportes-de-ventas/grupo-contribuciones.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > Contribuciones: clientes e ítems — `app/views/layouts/sales/_reports.html.erb:105-111`; rutas `config/routes.rb:774`, `:780`.
- "porcentaje con el que cada ítem/cliente contribuye al total": ambas vistas son de contribución — `app/views/sales/reports/items_contribution_to_sales.html.erb:1`, `app/views/sales/reports/customers_contribution_to_sales.html.erb:1`.
- Enlaces a `contribucion-de-items-a-las-ventas` y `contribucion-de-clientes-a-las-ventas`: ambos archivos existen y sus títulos coinciden con el texto del enlace.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-documentos.md — SIN_CAMBIOS

### Verificado sin cambios
- Grupo "Documentos" del menú con 11 reportes — `app/views/layouts/sales/_reports.html.erb:113-128`; las 10 entradas del índice existen como acción y ruta (`config/routes.rb:764-861`).
- "Detalle de Almacenamiento... línea por línea" y "Consolidado... notas de crédito e impuestos": vistas `app/views/sales/reports/electronic_invoice_details_storage.html.erb:1`, `app/views/sales/reports/electronic_invoices_consolidated_storage.html.erb:1`.
- "Detalle de Ventas con Costos" / "Ventas con Costos (Resumen)": columnas de costo y margen en `app/views/sales/reports/sales_details_with_costs.html.erb:72-77` y `app/views/sales/reports/sales_with_costs.html.erb:70-76`.
- Nota: `sales_details_with_payments` (Detalle de Ventas con Pagos) está en el grupo Pagos de este índice, no aquí; no contradice al menú ni al documento.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-inventario-de-proveedores.md — SIN_CAMBIOS

### Verificado sin cambios
- "Consumo promedio mensual... meses de inventario": `app/controllers/inventories/reports_controller.rb:486-527`, columnas `AverageConsumption` y `StockAvailableFor` en `app/views/inventories/reports/vendor_inventory_consumption.html.erb:57-58`.
- "Existencias de los productos de cada proveedor": `app/controllers/inventories/reports_controller.rb:535-549`, columnas de existencias en `app/views/inventories/reports/vendor_stocks.html.erb:39-45`.
- Ambos reportes pertenecen a Inventarios > Reportes (el documento de existencias lo dice en `docs/reportes-de-ventas/reportes-ventas-existencias-de-items-de-un-proveedor.md:11-12`); se conserva el índice bajo Ventas porque agrupa la temática de proveedores.

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-items.md — CORREGIDO

### Verificado sin cambios
- 19 entradas; todas las rutas existen en `config/routes.rb:764-861`, y las claves del menú Ítems coinciden (`app/views/layouts/sales/_reports.html.erb:13-35`).
- "Ventas por... cantidades, costos, márgenes y entregas pendientes": encabezados reales `app/views/sales/reports/monthly_items.html.erb:90-102` y `app/views/sales/reports/undelivered_items_orders.html.erb:30-43`.
- "Ítem Mensual ... por vendedor y punto de venta": una columna por vendedor y filtro de punto de venta — `app/views/sales/reports/monthly_item.html.erb:41-59`.
- "Ítem Semanal ... ítem o paquete": el selector alterna ítem/paquete y hay columnas por semana — `app/views/sales/reports/weekly_item.html.erb:37-53`.

### Cambio 1 — La tabla no tiene columna de contribución
- Antes: "Muestra cantidades, precios, costos, márgenes y contribución de cada ítem y paquete del mes."
- Después: "Muestra cantidades, precios, costos y márgenes de cada ítem y paquete del mes."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/monthly_items.html.erb:90-102` (categoría, código, ítem, proveedor, unidad, cantidad, volumen, precios, costo, margen y ventas; sin porcentaje de contribución); `:118-140` no agrega columna de contribución.
- Confianza: alta

### Cambio 2 — El reporte consolidado es de productos fabricables de órdenes abiertas
- Antes: "Resume los ítems de las órdenes de venta que se consolidaron en una entrega o factura."
- Después: "Resume, por punto de venta, los productos fabricables de las órdenes de venta no facturadas, con la cantidad requerida, las existencias disponibles y lo que falta para cubrirlas."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:7170-7171` (solo facturas `issued: false`, es decir órdenes), `:7192`, `:7205` (solo ítems `manufacturable`), `:7229-7245` (requerido, disponible y faltante); columnas `app/views/sales/reports/consolidated_items_from_orders.html.erb:21-29`; clave del menú `ConsolidatedManufacturableProductsFromOpenOrders` en `app/views/layouts/sales/_reports.html.erb:33`.
- Confianza: alta

### Pendiente
- "Ítem por Proveedor Mensual: ... según las ventas del mes": el filtro es un rango de fechas con valor por defecto de 7 días (`app/controllers/sales/reports_controller.rb:2553-2554`), no un mes fijo. Se conserva la mención al mes porque el nombre del reporte es mensual y un mes es un rango válido; el documento del reporte repite la misma frase.
- "Ítem por Cliente con Alcance de Factura": no existe acción, ruta ni vista con ese nombre, y el parámetro `invoice_scope` no aparece en `app/` ni `config/` (búsqueda sobre `../baculo/app` y `../baculo/config`); el reporte real `item_by_client` no separa contado/crédito (`app/views/sales/reports/item_by_client.html.erb:4-41`). El documento enlazado es de otro lote; se conserva el enlace hasta que ese documento se resuelva.
- "Ventas Mensuales de Ítems" (`docs/reportes-de-ventas/ventas-mensuales-de-items.md:7`) repite la afirmación de "contribución" que aquí se corrigió; pertenece a otro lote.

## docs/reportes-de-ventas/grupo-pagos-y-cuentas-por-cobrar.md — CORREGIDO

### Verificado sin cambios
- 22 entradas; todas resuelven a documento existente y a acción de `config/routes.rb:764-861`; claves del grupo Pagos en `app/views/layouts/sales/_reports.html.erb:54-81`.
- "Pagos Pendientes de un Cliente ... seguimiento de sus anticipos": facturas pendientes y pedidos con anticipo — `app/controllers/sales/reports_controller.rb:2475-2476`, `:2493`.
- "Balance Detallado ... montos, vencimientos y saldos": `app/views/sales/reports/detailed_clients_unpaid_payments.html.erb:89-118` (verificado en el lote 1).
- "Métodos de Pago por Cobrador en Fecha": filtros y columnas — `app/views/sales/reports/payment_methods_by_charger_in_date.html.erb:7-20`, `:61-68` (clave `PaymentMethodByChargerInDate`, menú `:79`).

### Cambio 1 — Los pagos se filtran por rango, no por mes cerrado
- Antes: "Agrupa por vendedor los pagos recibidos en el mes."
- Después: "Agrupa por vendedor los pagos recibidos en el rango de fechas elegido."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/seller_monthly_payments.html.erb:7-26` (fecha inicial, fecha final, vendedor); `app/controllers/sales/reports_controller.rb:4175-4176` (por defecto, últimos 7 días).
- Confianza: alta

### Cambio 2 — El aging no usa tramos fijos de 30 días
- Antes: "Segmenta los saldos pendientes por antigüedad: 0-30, 31-60, 61-90 y más de 90 días."
- Después: "Segmenta los saldos pendientes por antigüedad en tramos configurables alrededor de la fecha de hoy (por defecto, tramos de 15 días)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:1862-1864` (`between_days` por defecto 15, `segments` por defecto 7), `:1881-1886` (tramos calculados simétricos respecto de hoy); filtros `app/views/sales/reports/clients_unpaid_payments.html.erb:6-12`.
- Confianza: alta

### Cambio 3 — Detalle de Ventas con Pagos no muestra el estado de la factura
- Antes: "Cruza cada venta con sus pagos y muestra el estado de cada factura."
- Después: "Cruza cada venta con sus ítems y los métodos de pago asociados a cada factura."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/sales_details_with_payments.erb:61-72` (fecha, cliente, categoría, código, ítem, proveedor, término de pago, método de pago, cantidad y total; sin estado, pagado ni saldo).
- Confianza: alta

### Pendiente
- "Reporte de Cheques": no hay acción ni ruta en `config/routes.rb:764-861` ni entrada en el menú de Pagos (`app/views/layouts/sales/_reports.html.erb:54-81`); tampoco existe modelo de cheques en `app/models`. El documento enlazado es de otro lote; se conserva el enlace y se anota.
- "Montos de Facturas en Aging Detallado" y "Subtotales en Aging Detallado": no existen como acción, ruta ni entrada de menú (misma búsqueda); sus documentos enlazados no citan URL de captura. Se conservan por no haber certeza de que sean reportes retirados.

## docs/reportes-de-ventas/grupo-paquetes.md — SIN_CAMBIOS

### Verificado sin cambios
- "Paquete Mensual ... por vendedor": columnas mes, una por vendedor y total — `app/views/sales/reports/monthly_bundle.html.erb:49-53`; ruta `config/routes.rb:775`.
- "Paquetes Vendidos entre Fechas": selector de paquete y rango de fechas — `app/views/sales/reports/bundle_sales_between_dates.html.erb:3-22`; ruta `config/routes.rb:842`.
- "Detalle de Facturas de Bundle Dinámico": filtros de fecha y columnas con bundle padre — `app/views/sales/reports/category_bundle_invoice_details.html.erb:3-19`, `:39-46`.
- "Bundles de Categoría Vendidos por Ítem": `app/views/sales/reports/sold_category_bundles_by_selected_item.html.erb:1` (clave `SoldCategoryBundlesBySelectedItem`, menú `:50`).

### Pendiente
- "Paquetes Vendidos entre Fechas" aparece en el menú bajo Auditoría del sistema (`app/views/layouts/sales/_reports.html.erb:143`), no en Bundles; el índice lo agrupa por temática. No se mueve porque el índice no afirma una ruta de menú.

## docs/reportes-de-ventas/grupo-puntos-de-venta.md — SIN_CAMBIOS

### Verificado sin cambios
- Grupo Puntos de venta del menú (9 reportes) — `app/views/layouts/sales/_reports.html.erb:83-96`.
- "Cierre Diario ... facturas, pagos y anulaciones": tablas Sales y Payments y bloque de facturas anuladas — `app/views/sales/reports/daily_close.html.erb:183`, `:286`.
- "Cierre Diario Consolidado ... notas de crédito": columnas `CreditNotes` y `Payments` — `app/views/sales/reports/consolidated_daily_close.html.erb:83-86`.
- "Cierre por Hora" y "Cierre Diario Resumido": verificados en el lote 2; "Cierre Diario de Ítems" en el lote 1.
- "Órdenes Diarias/Mensuales por Punto de Venta": listado de órdenes con columna de estado y filtro de punto de venta — `app/views/sales/reports/daily_orders_by_agency.html.erb:7-43`, `monthly_orders_by_agency.html.erb:7-45`.

### Pendiente
- "Cierre por Producto Diario: ... los clientes y los pagos recibidos": no hay reporte con ese nombre en el menú (`app/views/layouts/sales/_reports.html.erb:83-96`) ni acción en `config/routes.rb:764-861`; el documento enlazado apunta a `sales/reports/daily_item_close`, que no incluye pagos (`app/views/sales/reports/daily_item_close.html.erb:28-155`). No se puede identificar el reporte descrito; se conserva la entrada.

## docs/reportes-de-ventas/grupo-transportistas.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Ventas > Reportes > Transportistas con una sola entrada — `app/views/layouts/sales/_reports.html.erb:98-103`; ruta `config/routes.rb:787`.
- "Facturas u órdenes ... con su fecha de entrega": el filtro es la fecha de entrega y el tipo de documento permite facturas, órdenes o ambas — `app/views/sales/reports/invoices_by_shipper.html.erb:7-47`; filtrado `app/controllers/sales/reports_controller.rb:1121-1148`.
- Columna de transportista y datos del envío — `app/views/sales/reports/invoices_by_shipper.html.erb:77-86`.

### Pendiente
- La clave del menú es `InvoicesByDay` (`app/views/layouts/sales/_reports.html.erb:101`) mientras la vista usa `InvoicesByShipper` (`app/views/sales/reports/invoices_by_shipper.html.erb:1`); inconsistencia de la aplicación, no del documento.

## Cierre del lote

- Documentos: 8. Cambios: 5 en 2 documentos. Estados: 2 `CORREGIDO`, 6 `SIN_CAMBIOS`.
- Sin modificaciones en `../baculo`; no se tocaron imágenes, figcaption ni front matter. `git -C ../baculo status --short` muestra `M db/structure.sql` con fecha previa al inicio de este lote (11 dic 19:13); no fue producido por estas lecturas.
