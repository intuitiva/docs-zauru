# Lote reportes-ventas-4

## docs/reportes-de-ventas/facturas-con-envios-anulados.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Auditoría del sistema > Facturas con Envíos Anulados — `app/views/layouts/sales/_reports.html.erb:130-135`
- Rutas `sales/reports/invoices_with_voided_shipment` y `POST gen_invoices_with_voided_shipment` — `config/routes.rb:785,855`
- Columnas del listado (ID, pedido, factura, referencia, fecha, punto de venta, cliente, total, saldo, estado) — `app/views/sales/reports/invoices_with_voided_shipment.html.erb:10-23`
- Endpoints y campos del JSON (`i,z,o,in,d,a,pn,t,du,p`) — `app/controllers/sales/reports_controller.rb:3474-3486`, `app/models/invoice.rb:792-805`
- Autenticación por `X-User-Email`/`X-User-Token` — `app/controllers/sales/reports_controller.rb:25-27`

### Cambio 1 — El reporte exige que todos los envíos estén anulados o devueltos
- Antes: "…las facturas cuyos envíos fueron anulados…"
- Después: "…cuyos envíos fueron anulados o devueltos en su totalidad…"
- Clasificación: CONDICIONAL
- Evidencia: `app/models/invoice.rb:783-790` (solo facturas donde todos los envíos están anulados o todos devueltos)
- Confianza: alta

### Cambio 2 — Faltaba el botón que genera el listado
- Antes: los pasos terminaban en "Seleccionar 'Facturas con Envíos Anulados'."
- Después: se agrega "Hacer clic en 'Verificar' para generar el listado."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/invoices_with_voided_shipment.html.erb:4` (enlace `gen_invoices_with_voided_shipment`, rótulo `t('Verify')`)
- Confianza: alta

### Cambio 3 — El estado del proceso en curso es 0, no 1
- Antes: "Mientras el proceso se ejecuta, `status` es 1 y `percentage` va avanzando…"
- Después: "Mientras el proceso se ejecuta, `status` es 0 y `percentage` es 0…"
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:252-253` (valores por defecto 0), `app/controllers/sales/reports_controller.rb:3539-3541`, `app/models/invoice.rb:807-809` (solo al terminar se pone 2/100)
- Confianza: alta

### Pendiente
- La vista usa la tabla `id="invoices_without_shipment"` para este reporte (`…/invoices_with_voided_shipment.html.erb:10`); el JavaScript la resuelve por ese mismo id (`app/assets/javascripts/sales/reports.js.coffee:585-587`). Es interno y funciona; no afecta al documento.

## docs/reportes-de-ventas/facturas-mensuales-por-item.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Ítems > Facturas Mensuales por Ítem — `app/views/layouts/sales/_reports.html.erb:13-26`
- Ruta `sales/reports/monthly_invoices_by_item` — `config/routes.rb:817`
- Columnas del detalle (ID, factura, referencia, fecha, cliente, ítems, total) — `app/views/sales/reports/monthly_invoices_by_item.html.erb:53-63`
- Exportación a Excel — `…/monthly_invoices_by_item.html.erb:46`

### Cambio 1 — El reporte es de un ítem, no de todos, y tiene más filtros
- Antes: "…cuánto facturó cada producto… las facturas mensuales agrupadas por ítem." / "4. Seleccionar el mes y año."
- Después: "…cuánto facturó un producto… las facturas del mes que incluyen ese ítem, con la cantidad vendida y el monto facturado." / "4. Seleccionar el mes y año, el ítem y el tipo de fecha (creación o emisión)."
- Clasificación: INCORRECTO + INCOMPLETO
- Evidencia: `app/views/sales/reports/monthly_invoices_by_item.html.erb:6-18` (selectores de mes, año, ítem y tipo de fecha), `app/controllers/sales/reports_controller.rb:4069-4075` (un solo ítem, con valor por defecto), `:4117-4121` (filtro por `item_id`)
- Confianza: alta

### Cambio 2 — La comparación es de un producto
- Antes: "…comparar el desempeño de cada producto de un mes a otro…"
- Después: "…comparar el desempeño de un producto de un mes a otro…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:4071-4075`, `:4117-4121`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/facturas-por-transportista.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Transportistas — `app/views/layouts/sales/_reports.html.erb:98-102`
- Ruta `sales/reports/invoices_by_shipper` — `config/routes.rb:787`
- Filtro por fecha de entrega (`invoices.delivery_date`) — `app/controllers/sales/reports_controller.rb:1145`
- Detalle por envío con cliente, teléfono, dirección e ítems — `app/views/sales/reports/invoices_by_shipper.html.erb:74-123`
- Exportación a Excel — `app/views/sales/reports/invoices_by_shipper.html.erb:64-66`

### Cambio 1 — Faltaban el tipo de documento y el carácter opcional del transportista
- Antes: "4. Seleccionar el transportista y la fecha de entrega."
- Después: "4. Seleccionar el transportista (o "Todos"), la fecha de entrega y el tipo de documento: facturas, órdenes o ambos."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/invoices_by_shipper.html.erb:10` (selector con opción `t("All")`), `:28-40` (facturas, órdenes o ambos), `app/controllers/sales/reports_controller.rb:1135-1149`
- Confianza: alta

### Pendiente
- El menú rotula este reporte con la clave `InvoicesByDay` (`app/views/layouts/sales/_reports.html.erb:101`) y la vista con `InvoicesByShipper` (`…/invoices_by_shipper.html.erb:1`). El documento usa "Facturas por Transportista", que coincide con la página; no se pudo confirmar el literal del menú (traducciones en Redis).
- La etiqueta del filtro de fecha es `t("IssueDate")` (`…/invoices_by_shipper.html.erb:16`) aunque filtra por fecha de entrega (`app/controllers/sales/reports_controller.rb:1145`) y el resumen muestra `DeliveryDate` (`:55`). El documento dice "fecha de entrega", que es el comportamiento real.

## docs/reportes-de-ventas/facturas-sin-asiento-contable-de-ventas.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Auditoría del sistema > Facturas sin Asiento Contable de Ventas — `app/views/layouts/sales/_reports.html.erb:136`
- Rutas `sales/reports/invoices_without_sales_entry` y `POST gen_invoices_without_sales_entry` — `config/routes.rb:786,853`
- Columnas del listado y campos del JSON — `app/views/sales/reports/invoices_without_sales_entry.html.erb:10-23`, `app/models/invoice.rb:613-626`
- Criterio: facturas emitidas y no anuladas sin asiento de ingreso — `app/models/invoice.rb:605-611`

### Cambio 1 — El reporte no regenera asientos
- Antes: "…detecta las facturas que no generaron su asiento contable de ventas y le permite regenerarlos para dejar la contabilidad al día."
- Después: "…detecta las facturas que no generaron su asiento contable de ventas, para que pueda revisarlas y corregir la contabilidad."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/invoices_without_sales_entry.html.erb:3-6` (solo enlace "Verificar"), `app/models/invoice.rb:600-631` (solo consulta y arma el listado), `config/routes.rb:853-856` (no hay acción de regeneración)
- Confianza: alta

### Cambio 2 — Faltaba el botón que genera el listado
- Antes: los pasos terminaban en "Seleccionar 'Facturas sin Asiento Contable de Ventas'."
- Después: se agrega "Hacer clic en 'Verificar' para generar el listado."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/invoices_without_sales_entry.html.erb:4` (rótulo `t('Verify')`)
- Confianza: alta

### Cambio 3 — El estado del proceso en curso es 0, no 1
- Antes: "Mientras el proceso se ejecuta, `status` es 1 y `percentage` va avanzando…"
- Después: "Mientras el proceso se ejecuta, `status` es 0 y `percentage` es 0…"
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:252-253`, `app/controllers/sales/reports_controller.rb:3539-3541`, `app/models/invoice.rb:628-630`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/facturas-sin-envio.md — CORREGIDO

### Verificado sin cambios
- Navegación Ventas > Reportes > Auditoría del sistema > Facturas Sin Envío — `app/views/layouts/sales/_reports.html.erb:133`
- Rutas `sales/reports/invoices_without_shipment` y `POST gen_invoices_without_shipment` — `config/routes.rb:784,854`
- Columnas del listado — `app/views/sales/reports/invoices_without_shipment.html.erb:10-23`
- Endpoints y campos del JSON — `app/controllers/sales/reports_controller.rb:3452-3464`, `app/models/invoice.rb:663-676`

### Cambio 1 — El alcance excluye facturas sin ítems de inventario ni combos
- Antes: "…le muestra las facturas que no tienen envíos asociados…"
- Después: "…le muestra las facturas emitidas que incluyen ítems con inventario o combos y que no tienen envíos asociados…"
- Clasificación: INCOMPLETO
- Evidencia: `app/models/invoice.rb:647-661` (emitidas, no anuladas, desde 2013-02-14, con ítem `stockable` o bundle)
- Confianza: alta

### Cambio 2 — Faltaba el botón que genera el listado
- Antes: los pasos terminaban en "Seleccionar 'Facturas sin Envío'."
- Después: se agrega "Hacer clic en 'Verificar' para generar el listado."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/reports/invoices_without_shipment.html.erb:4` (rótulo `t('Verify')`)
- Confianza: alta

### Cambio 3 — El estado del proceso en curso es 0, no 1
- Antes: "Mientras el proceso se ejecuta, `status` es 1 y `percentage` va avanzando…"
- Después: "Mientras el proceso se ejecuta, `status` es 0 y `percentage` es 0…"
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:252-253`, `app/controllers/sales/reports_controller.rb:3539-3541`, `app/models/invoice.rb:678-680`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-auditoria-del-sistema.md — CORREGIDO

### Verificado sin cambios
- Los seis enlaces del grupo apuntan a documentos existentes en `docs/reportes-de-ventas/`
- "Costos de Ítems en Facturas en una Fecha" es un rango desde mes/año y cantidad de meses — `app/views/sales/reports/invoices_items_cost_in_date.html.erb:6-15`
- "Variación entre Facturas y Envíos" compara cantidades esperadas y reales por ítem — `app/views/sales/reports/variation_between_invoices_and_shipments.html.erb:40-53`
- "Números de Factura Duplicados" — `app/views/sales/reports/duplicated_invoice_numbers.html.erb:1`, `config/routes.rb:841`

### Cambio 1 — Facturas con Envíos Anulados exige que todos los envíos lo estén
- Antes: "Lista las facturas cuyos envíos fueron anulados."
- Después: "Lista las facturas con todos sus envíos anulados o devueltos."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/invoice.rb:783-790`
- Confianza: alta

### Cambio 2 — El reporte de asientos no los regenera
- Antes: "Detecta las facturas que no generaron su asiento contable de ventas y permite regenerarlos."
- Después: "Detecta las facturas que no generaron su asiento contable de ventas."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/reports/invoices_without_sales_entry.html.erb:3-6`, `config/routes.rb:853-856`
- Confianza: alta

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-categorias-de-items.md — SIN_CAMBIOS

### Verificado sin cambios
- Grupo del menú "Categorías de ítems" con exactamente estos dos reportes — `app/views/layouts/sales/_reports.html.erb:37-43`
- "Ventas Mensuales por Vendedor y Categoría de Ítem": matriz vendedor × categoría — `app/views/sales/reports/monthly_sales_by_seller_and_item_category.html.erb:61-70`
- "Categoría de Ítem por Cliente": facturas con cliente, categorías y montos — `app/views/sales/reports/item_category_by_client.html.erb:75-104`
- Rutas `monthly_sales_by_seller_and_item_category` e `item_category_by_client` — `config/routes.rb:818,821`

### Pendiente
- Ninguno.

## docs/reportes-de-ventas/grupo-clientes.md — CORREGIDO

### Verificado sin cambios
- "Estado de Cuenta del Cliente" muestra facturas, pagos y saldos (inicial y final) — `app/views/sales/reports/client_balance_statement.html.erb:75-81,87,146`

### Cambio 1 — El registro entre meses es un detalle por cliente, no una comparación de altas y bajas
- Antes: "Compara dos meses y muestra clientes nuevos, mantenidos y perdidos."
- Después: "Detalla, para un cliente y un período de meses, sus facturas, pagos y saldos."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:7653-7703` (filtros cliente/mes/meses; facturas, pagos y saldos), `app/views/sales/reports/record_of_clients_between_months.html.erb:3-24`
- Confianza: alta

### Cambio 2 — El estado de cuenta no incluye notas de crédito
- Antes: "Muestra facturas, pagos, notas de crédito y saldos de un cliente."
- Después: "Muestra facturas, pagos y saldos de un cliente."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/sales/reports_controller.rb:3661-3695` (solo facturas/órdenes y pagos), `app/views/sales/reports/client_balance_statement.html.erb:75-96`
- Confianza: alta

### Cambio 3 — "Mis Clientes" no existe en la aplicación
- Antes: viñeta "**[Mis Clientes](…/mis-clientes)**: Reúne los clientes asignados al vendedor…"
- Después: se elimina la viñeta y se ajusta la introducción del grupo a "Estado de cuenta y registro de facturas, pagos y saldos de cada cliente."
- Clasificación: OBSOLETO
- Evidencia: `app/controllers/sales/reports_controller.rb:388-389` (acción vacía, sin vista), `config/routes.rb:764-834` (no hay ruta `my_clients`; el comodín está comentado en `:1552`), sin entrada en `app/views/layouts/sales/_reports.html.erb`
- Confianza: alta

### Pendiente
- `docs/reportes-de-ventas/mis-clientes.md` documenta ese reporte inexistente y `docs/ventas/index.md:67` lo enlaza; quedan fuera de este lote. Requiere borrado o reescritura por su auditor.
- `docs/reportes-de-ventas/registro-de-clientes-entre-meses.md:7,14,23` describe una comparación de clientes nuevos/perdidos y "dos meses"; el reporte real es un detalle por cliente con mes inicial y cantidad de meses. Fuera de este lote.
