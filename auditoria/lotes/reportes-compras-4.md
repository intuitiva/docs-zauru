# Lote reportes-de-compras (4) — proveedores: saldos pendientes

Fuentes: `../baculo/app/views/purchases/reports/*`, `../baculo/app/controllers/purchases/reports_controller.rb`,
`../baculo/config/routes.rb`, `../baculo/app/views/layouts/purchases/_reports.html.erb`.
`../baculo/db/structure.sql` ya aparecía modificado en `git status` antes de este lote; no se tocó nada en `../baculo`.

## docs/reportes-de-compras/proveedores-saldos-pendientes-de-pago.md — CORREGIDO

### Verificado sin cambios
- Menú "Compras > Reportes > Proveedores - Saldos Pendientes de Pago" — `config/routes.rb:968`, `app/views/layouts/purchases/_reports.html.erb:46`
- "Agrupa los saldos por proveedor y por moneda" — `app/views/purchases/reports/vendors_unpaid_payments.html.erb:95-121` (fila por proveedor, montos por moneda); totales por moneda en `:37-58`
- "Exportable a XLS" — `app/views/purchases/reports/vendors_unpaid_payments.html.erb:70`, `app/controllers/purchases/reports_controller.rb:546-550`

### Cambio 1 — Los periodos de vencimiento no son fijos (1-30, 31-60… 120)
- Antes: "…separa sus cuentas por pagar en periodos de vencimiento —corriente, de 1 a 30 días, de 31 a 60, y así hasta más de 120 días—…"
- Después: "…separa sus cuentas por pagar en periodos de vencimiento —desde los ya vencidos hasta los que todavía no vencen— y usted elige cuántos periodos quiere y cuántos días abarca cada uno…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/purchases/reports/vendors_unpaid_payments.html.erb:10` y `:19` (selects de segmentos y días); `app/controllers/purchases/reports_controller.rb:427-428` (por omisión 15 días por segmento y 7 segmentos, no 30/120); `:439-443` (los segmentos se construyen hacia atrás y hacia adelante)
- Confianza: alta

### Cambio 2 — No muestra "total de compras, cargos y pagos"
- Antes: "Agrupa los saldos por proveedor y por moneda, mostrando el total de compras, cargos y pagos realizados. Exportable a XLS."
- Después: "Desde el formulario puede elegir cuántos periodos mostrar y cuántos días abarca cada uno. Agrupa los saldos por proveedor y por moneda, mostrando el saldo pendiente de cada periodo y el total por proveedor. Exportable a XLS."
- Clasificación: INCORRECTO + INCOMPLETO (faltaban los dos filtros del formulario)
- Evidencia: `app/controllers/purchases/reports_controller.rb:449-475` y `:546-556` (solo suma `due` de órdenes de compra y cargos, no hay importes de pagos ni de compras totales); vista `:60-121` (columna Total = saldo)
- Confianza: alta

### Pendiente
- El literal visible de los rótulos de segmentos/días no es verificable en el repositorio (I18n lee de Redis, `config/initializers/i18n_backend.rb:71`); en el documento se describen como "periodos"/"días" sin citar el rótulo exacto.

## docs/reportes-de-compras/proveedores-saldos-pendientes-detallado.md — CORREGIDO

### Verificado sin cambios
- Menú "Compras > Reportes > Proveedores - Saldos Pendientes Detallado" — `config/routes.rb:969`, `app/views/layouts/purchases/_reports.html.erb:48`
- "cada orden de compra y cada cargo individual con su saldo pendiente" — `app/views/purchases/reports/detailed_vendors_unpaid_payments.html.erb:116` (OC / Cargo), `:117-123` (número de documento), `:129` (saldo)
- Figcaption `/purchases/reports/detailed_vendors_unpaid_payments` — `config/routes.rb:969`
- "Permite filtrar por categoría de proveedor" — `app/views/purchases/reports/detailed_vendors_unpaid_payments.html.erb:23-27`

### Cambio 1 — Faltaban los periodos y la exportación
- Antes: "Permite filtrar por categoria de proveedor."
- Después: "Permite filtrar por categoría de proveedor y ajustar la cantidad de periodos y los días que abarca cada uno. Exportable a XLS."
- Clasificación: INCOMPLETO (además, "categoria" sin tilde)
- Evidencia: `app/views/purchases/reports/detailed_vendors_unpaid_payments.html.erb:10` y `:18` (selects de periodos y días), `:87` (enlace de exportación); `app/controllers/purchases/reports_controller.rb:777-790` (formato xls)
- Confianza: alta

## docs/reportes-de-compras/proveedores-saldos-pendientes-a-una-fecha.md — CORREGIDO

### Verificado sin cambios
- Menú "Compras > Reportes > Proveedores - Saldos Pendientes a una Fecha" — `config/routes.rb:1007`, `app/views/layouts/purchases/_reports.html.erb:47`
- Paso "Seleccionar la fecha de referencia" — `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:7-11` (campo de fecha) y `app/controllers/purchases/reports_controller.rb:803-811` (la fecha no puede ser futura: se limita a hoy)
- Figcaption `/purchases/reports/vendors_unpaid_payments_in_date` — `config/routes.rb:1007`
- Filtro por agencia — `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:29-35`

### Cambio 1 — El reporte no incluye saldos que aún no vencían
- Antes: "…este reporte calcula los saldos pendientes con sus periodos de vencimiento a la fecha que usted elija."
- Después: "…este reporte calcula los saldos que ya estaban vencidos a la fecha que usted elija y los agrupa por periodos de vencimiento."
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/purchases/reports_controller.rb:837-856` (los segmentos de hoy y de vencimiento futuro quedan en `nil`, solo se consultan los negativos); vista `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:105-112` y `:123-127` (solo columnas `s < 0`)
- Confianza: alta

### Cambio 2 — Misma causa: la fotografía es de lo vencido
- Antes: "…podrá ver sus cuentas por pagar tal como estaban ese día…"
- Después: "…podrá ver sus cuentas por pagar ya vencidas ese día, con la antigüedad de cada saldo…"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/reports_controller.rb:837-856`, `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:105-112`
- Confianza: alta

### Cambio 3 — El filtro visible se llama "comprador" y lista proveedores
- Antes: "Permite filtrar por agencia y por proveedor."
- Después: "Permite filtrar por agencia y por comprador (el selector lista los proveedores con saldos pendientes), además de la cantidad de periodos y los días que abarca cada uno."
- Clasificación: INCOMPLETO (faltaban periodos/días; se conserva la idea de proveedor)
- Evidencia: `app/views/purchases/reports/vendors_unpaid_payments_in_date.html.erb:39-43` (rótulo `Purchaser`, opciones desde `@purchasers`), `:15-27` (periodos y días), `app/controllers/purchases/reports_controller.rb:818` (`@purchasers` = `payees`)
- Confianza: media (ver pendiente)

### Pendiente
- Filtro "Proveedor/Comprador": el selector se llena con proveedores (`app/controllers/purchases/reports_controller.rb:818`) pero la consulta filtra por `purchase_orders.purchaser_id` (`db/migrate/20250205182201_add_sp_for_unpaid_vendor_payment_in_date.rb:41`). Documentación y código no permiten afirmar qué filtra realmente; se documentó el rótulo visible y el contenido del selector. Revisión humana recomendada.
- El literal español del rótulo `Purchaser` y de los segmentos no es verificable (I18n en Redis, `config/initializers/i18n_backend.rb:71`).
