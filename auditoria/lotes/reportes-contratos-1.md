# Lote reportes-de-contratos (5 reportes)

Código revisado (solo lectura): `app/controllers/contracts/reports_controller.rb`,
`app/views/contracts/reports/*`, `app/views/layouts/contracts/_reports.html.erb`,
`config/routes.rb`, `app/models/contract.rb`, `app/models/invoice.rb`,
`app/models/case.rb`, `app/models/purchase_order.rb`.
Nota: `../baculo` ya tenía `M db/structure.sql` antes de este lote; no lo modifiqué.

## docs/reportes-de-contratos/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Cuatro reportes y enlaces — `config/routes.rb:1163-1168`, `app/views/contracts/reports/index.html.erb:1-4`; los 4 archivos destino existen.
- Descripción de cada reporte (generación pendiente, consolidado, por vencer, cierre) — `reports_controller.rb:12-70`, `:72-111`, `:113-138`, `:140-159`.
- Navegación global "Contratos > Reportes" — `app/views/layouts/_navigation.erb:188`, `app/views/contracts/index.html.erb:8`.
- El orden de la lista no coincide con el sidebar (1º consolidado vs 1º generación pendiente) — `_reports.html.erb:4-7`; diferencia de orden, no de contenido: se conserva.

## docs/reportes-de-contratos/contratos-con-generacion-pendiente.md — CORREGIDO

### Verificado sin cambios
- Columnas ID, Beneficiario, Referencia, Cuota Esperada, Cuota Actual, Cuotas Generadas — `contracts_with_pending_generation.html.erb:29-34`.
- Filtro Tipo de Documento — `contracts_with_pending_generation.html.erb:6-8`.
- Lógica de huecos/duplicados y comparación esperada vs efectiva — `reports_controller.rb:34-61`.
- API `doc_type` 1..4 y campos del JSON — `reports_controller.rb:13-15`, `contracts_with_pending_generation.json.jbuilder:3-14`, `app/models/contract.rb:5`.

### Cambio 1 — "Cuota Actual" no es necesariamente la última generada
- Antes: "Cuota Actual (la última generada)."
- Después: "Cuota Actual (la cuota efectiva actual)."
- Clasificación: INCORRECTO
- Evidencia: `reports_controller.rb:45-48` (máximo entre `current_fee`, `start_fee` y la recurrencia generada máxima, limitado a `fees`)
- Confianza: alta

## docs/reportes-de-contratos/contratos-pendientes-de-cierre.md — CORREGIDO

### Verificado sin cambios
- Columnas Número, Beneficiario, ID, Referencia, Fecha de Inicio, Total de Cuotas, Cuota Actual, Periodicidad, Fecha Esperada de Cierre — `contracts_overdue_for_closing.html.erb:31-39`.
- Regla: `current_fee >= fees` y fecha de próxima cuota ya pasada — `reports_controller.rb:150,154`, `app/models/contract.rb:1128-1133`.
- Filtro Tipo de Documento — `reports_controller.rb:141-151`, vista `:6-8`.

### Cambio 1 — El enlace del sidebar no se llama "Contratos Pendientes de Cierre"
- Antes: `3. Seleccionar "Contratos Pendientes de Cierre".`
- Después: `3. Seleccionar "Contracts overdue for automatic close" (contratos vencidos para cierre automático).`
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/contracts/_reports.html.erb:7` (rótulo literal en inglés), `contracts_overdue_for_closing.html.erb:1`
- Confianza: alta

### Cambio 2 — Nombres internos en lugar de nombres de la interfaz
- Antes: "…la cuota actual (`current_fee`) es mayor o igual al total de cuotas configuradas (`fees`) y cuya fecha de próxima cuota ya pasó."
- Después: "…la cuota actual es mayor o igual al total de cuotas configuradas y cuya fecha de próxima cuota ya pasó o es hoy."
- Clasificación: INCORRECTO
- Evidencia: `app/models/contract.rb:1128-1133` (`next_date <= as_of` incluye el día de hoy)
- Confianza: alta

### Pendiente
- El rótulo del enlace y el `<h2>` de este reporte están en inglés fijo (sin clave de traducción) — `_reports.html.erb:7`, `contracts_overdue_for_closing.html.erb:1`. Es un defecto de la aplicación, no del documento; el título del doc se conserva.

## docs/reportes-de-contratos/contratos-por-vencer.md — CORREGIDO

### Verificado sin cambios
- Columnas Número, Beneficiario, ID, Referencia, Fecha de Inicio, Total de Cuotas, Cuota Actual, Periodicidad, Fecha de Finalización — `contracts_to_expire.html.erb:32-41`.
- Nota de contratos infinitos — `reports_controller.rb:130` (`infinite: false`).
- Filtro de fecha con valor por defecto fin de mes — `reports_controller.rb:114`, `contracts_to_expire.html.erb:8`.
- Enlace del sidebar — `_reports.html.erb:6`.

### Cambio 1 — Fechas pasadas se sustituyen por el fin de mes actual
- Antes: "**Filtro disponible:** fecha hasta la cual buscar (por defecto fin del mes actual)."
- Después: "**Filtro disponible:** fecha hasta la cual buscar (por defecto, fin del mes actual). Si elige una fecha anterior a hoy, el reporte usa el fin del mes actual."
- Clasificación: INCOMPLETO
- Evidencia: `reports_controller.rb:124-127`
- Confianza: alta

## docs/reportes-de-contratos/estado-consolidado-de-contratos-activos.md — CORREGIDO

### Verificado sin cambios
- Columnas ID, Beneficiario, Referencia, Total de Cuotas, Cuota Actual, Monto Total, No Generadas y su monto — `consolidated_active_contract_status.html.erb:42-49`.
- Filtros Tipo de Documento e Incluir Contratos Cerrados — `consolidated_active_contract_status.html.erb:6-15`, `reports_controller.rb:73-92`.
- Exportación a Excel — `consolidated_active_contract_status.html.erb:35-37`, `reports_controller.rb:106-110`.
- API: `doc_type`, `include_closed`, `currency_prefix`, `workflow_columns`, `contracts` — `consolidated_active_contract_status.json.jbuilder:3-53`.

### Cambio 1 — Los estados enumerados no existen
- Antes: "Cantidad y monto de documentos en cada estado de flujo de trabajo (Borrador, Ordenado, Autorizado, Pagado, etc.)."
- Después: "Cantidad y monto de los documentos generados, en columnas por estado del flujo de trabajo del tipo elegido (por ejemplo, Ordenes, Facturas Impagas, Facturas Pagadas y Anuladas cuando el tipo de documento es Orden)."
- Clasificación: INCORRECTO
- Evidencia: `app/models/invoice.rb:39-44`, `app/models/case.rb:10-14`, `app/models/purchase_order.rb:18-23`, `consolidated_active_contract_status.html.erb:50-53`; "Autorizado" no aparece en ningún flujo
- Confianza: alta

### Cambio 2 — JSON de ejemplo con `not_generated` nulo
- Antes: `"not_generated": null,` (contrato con `fees: 6`, `current_fee: 6`)
- Después: `"not_generated": 0,`
- Clasificación: INCORRECTO
- Evidencia: `consolidated_active_contract_status.json.jbuilder:33` (`fees ? fees - current_fee : nil`)
- Confianza: alta

### Pendiente
- "Monto Total del contrato" corresponde a la suma de monto generado más monto pendiente calculado, no a un total teórico predefinido — `consolidated_active_contract_status.html.erb:58-59,67`, `app/models/contract.rb:871-913`. Descripción genérica aceptable; se conserva.
