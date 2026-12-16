# Lote contratos-1 (7 documentos de Contratos)

Código leído: `app/views/contracts/**`, `app/controllers/contracts/*`,
`app/models/contract.rb`, `config/routes.rb`. Solo lectura en `../baculo`.

Nota: `git -C ../baculo status --short` reporta ` M db/structure.sql` con fecha
del 11-dic 19:13, anterior a esta sesión; no fue modificado por este lote.

## docs/contratos/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú de 5 secciones (Configuración, Preliminares, Activos, Cerrados, Reportes) — `app/views/contracts/index.html.erb:4-8`
- 4 reportes mencionados — `config/routes.rb:1164-1167`
- Tipos de documento generables (orden, factura, caso, orden de compra) — `app/models/contract.rb:5`

## docs/contratos/configuracion-de-contratos.md — CORREGIDO

### Verificado sin cambios
- Acceso desde el menú de Contratos — `app/views/contracts/index.html.erb:4`
- Las 3 opciones de referencia extra y su orden — `app/controllers/contracts/contracts_settings_controller.rb:17-21`
- Mora deshabilitada sin item/término configurado — `app/controllers/contracts/active_contracts_controller.rb:464-467`
- Item de mora limitado a servicios — `contracts_settings_controller.rb:14`, `app/views/contracts/contracts_settings/new.html.erb:11`

### Cambio 1 — La mora genera una orden de venta, no una factura
- Antes: "le generará una orden de venta o una factura por ese cargo. Este parámetro define el item (producto o servicio)"
- Después: "le generará una orden de venta por ese cargo. Este parámetro define el servicio"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/contracts/active_contracts_controller.rb:540-564` (construye y graba una orden, redirige a `sales_order_url`), `contracts_settings_controller.rb:14` (solo servicios)
- Confianza: alta

### Cambio 2 — Referencia extra incluye cuota y total, y la fecha es la de la cuota
- Antes: "Solo se incluye el número de cuota… Se incluye la fecha de generación"
- Después: "número de cuota y total de cuotas (3/12)… la fecha que corresponde a la cuota" + nota de periodicidad > 1 y semanas
- Clasificación: INCORRECTO / CONDICIONAL
- Evidencia: `app/models/contract.rb:1000-1039`
- Confianza: alta

### Cambio 3 — Botón de guardado
- Antes: `"Guardar" (Update)`
- Después: `"Actualizar Configuración" (Update)`
- Clasificación: INCORRECTO
- Evidencia: `app/views/contracts/contracts_settings/new.html.erb:36` (`helpers.submit.update` con modelo `Settings`), `config/locales/es-DO.yml:177-179`
- Confianza: media-alta (literal de Redis)

## docs/contratos/conceptos-de-contratos.md — CORREGIDO

### Verificado sin cambios
- Fórmula de fecha de cuota — `app/models/contract.rb:437`
- "Detalle de cuotas": finito = todas, infinito = 10 — `app/controllers/contracts/draft_contracts_controller.rb:99`
- Columnas del detalle de cuotas — `app/views/contracts/draft_contracts/contract_details_in_time.html.erb:38-51`
- Columnas de documentos asociados (entradas, envíos, facturas, OC, casos) — `app/views/contracts/shared/_show.html.erb:577-797`
- Botón del detalle disponible en preliminares y activos — `_show.html.erb:872`

### Cambio 1 — Moras detalladas afectan la cantidad, no el número de líneas
- Antes: "puede aparecer una sola linea por todas las cuotas vencidas… o una linea por cada cuota vencida"
- Después: "cada cuota vencida se factura con una cantidad igual al número de períodos de mora… o con cantidad 1 y el total"
- Clasificación: INCORRECTO
- Evidencia: `active_contracts_controller.rb:486-492` y `507-513`, `app/views/contracts/shared/_form.html.erb:267`
- Confianza: alta (dos fuentes)

### Pendiente
- Lista de documentos a asociar (5) omite "Nueva Orden de Compra", que sí existe como botón — `_show.html.erb:870`. No se corrige: la lista puede describir los recuadros numerados de la captura.
- "Las transacciones asociadas… solo aplican cuando el contrato genera FACTURAS. No aplican para órdenes de venta" — el flujo de órdenes también crea transacciones desde "Entradas del Contrato" (`contract.rb:490-524`); solo las entradas extra del término de pago son exclusivas de facturas (`contract.rb:560-562`). Ambigüedad no resuelta: se conserva.

## docs/contratos/formulas-de-contratos.md — SIN_CAMBIOS

### Verificado sin cambios
- Cuatro tipos de fórmula = los cuatro filtros usados al cargar el formulario — `app/controllers/contracts/draft_contracts_controller.rb:418-421`
- Referencias cruzadas a los puntos 4, 5, 9, 10 y 11 de "Recurrencias" coinciden con la numeración del doc de conceptos.

### Pendiente
- Nombres y disponibilidad de las "fórmulas básicas" y de las fórmulas de mora viven en base de datos (tabla `contract_formulas`); no son verificables en el repositorio. El ejemplo PMT (Q10,000, 1%, 12 meses → 888.49) es aritméticamente correcto.

## docs/contratos/contratos-preliminares.md — CORREGIDO

### Verificado sin cambios
- Rutas de capturas (`/contracts/draft_contracts`, `/:id`) — `config/routes.rb:1140-1143`
- Botones Preview, Refresh, + Item, + Entry, + Split, + Cuenta — `_form.html.erb:375, 437, 472, 615, 637, 702`
- Activación: `running`, `running_since`, `runner_id` — `draft_contracts_controller.rb:306-317`
- Endpoints de la API — `config/routes.rb:1140-1143`

### Cambio 1 — Enlace roto (falta paréntesis de cierre)
- Clasificación: INCORRECTO (formato)
- Evidencia: línea 24 original sin `)`.

### Cambio 2 — "Información de Entradas" no es exclusiva de facturas
- Antes: "(solo para Facturas no Pagadas)"
- Después: "(cuando el término de pago tiene entradas extra)"
- Clasificación: CONDICIONAL
- Evidencia: `_form.html.erb:482`

### Cambio 3 — Pago automático requiere pasarela activa
- Antes: "8. Información de Pago Automático"
- Después: añade "(solo para Órdenes y Facturas, si la entidad tiene pasarelas de pago activas)"
- Clasificación: CONDICIONAL
- Evidencia: `_form.html.erb:643`, `draft_contracts_controller.rb:466`

### Cambio 4 — El enlace a CRM no es un campo del formulario
- Antes: "Enlace a CRM externo"
- Después: "Enlace a la cotización de CRM (cuando el contrato proviene de una cotización)"
- Clasificación: INCORRECTO
- Evidencia: `_form.html.erb:673-695` (solo imagen, PDF y memo); `_show.html.erb:37-42` (solo se muestra)

### Cambio 5 — Un preliminar no muestra documentos generados
- Antes: "Documentos generados (si ya se generaron cuotas)"
- Después: (eliminado)
- Clasificación: OBSOLETO
- Evidencia: `_show.html.erb:495`

## docs/contratos/contratos-activos.md — CORREGIDO

### Verificado sin cambios
- Columnas del listado (13) — `app/views/contracts/active_contracts/index.html.erb:20-36`
- Botón de Contratos Anulados — `index.html.erb:4`
- Formulario de generación (2 campos) y tabla previa — `generate_documents_form.html.erb:24-86`
- Botones Imprimir/Descargar PDF, Moras Actuales, Estado del Contrato — `_show.html.erb:849-856`
- Endpoints de la API — `config/routes.rb:1144-1157`
- Anulación sin documentos generados — `app/models/contract.rb:338-340`; enlace condicionado en `_show.html.erb:846`

### Cambio 1 — Cuentas contables de la tabla previa son de órdenes de compra
- Antes: "cuentas contables (para contratos de factura)… Se puede elegir desde qué cuota empezar"
- Después: "(para contratos de orden de compra)… La fila marcada indica cuántas cuotas se generan"
- Clasificación: INCORRECTO
- Evidencia: `draft_contracts_controller.rb:436` y `_form.html.erb:385`; `app/assets/javascripts/contracts/active_contracts.js` (`$("#documents").val(documentNumber)`)
- Confianza: alta

### Cambio 2 — No existe una sección "Documentos Consolidados"
- Antes: "la sección 'Documentos Consolidados'… una sección adicional con estos documentos"
- Después: el documento consolidado aparece una sola vez en la tabla de documentos y abarca las cuotas que agrupa
- Clasificación: INCORRECTO
- Evidencia: `_show.html.erb:495-543` (rowspan), `app/models/contract.rb:1043-1093`
- Confianza: alta

### Cambio 3 — "Estado del Contrato": campos condicionales y columnas reales
- Antes: "Cuota Actual, Total de Cuotas, Tasa de Interés, Monto Total, Anticipo" y "montos por item o cuenta"
- Después: los cuatro últimos solo si el contrato no es indefinido; la tabla muestra número, fecha, monto y estado
- Clasificación: CONDICIONAL / INCORRECTO
- Evidencia: `app/views/contracts/active_contracts/contract_status.html.erb:65-82, 86-122`

### Cambio 4 — Tabla de moras: períodos, no días, y falta el saldo vencido
- Antes: "Días de atraso (períodos de mora aplicables)"
- Después: dos viñetas: "Saldo vencido del documento" y "Períodos de mora aplicables"
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `show_current_arrears.html.erb:145-155` (columnas Due, OverduePeriods)
- Confianza: alta

### Cambio 5 — Pago automático requiere pasarela activa
- Clasificación: CONDICIONAL
- Evidencia: `_form.html.erb:643`

### Pendiente
- "Zauru revisa diariamente a las 3AM (-6:00 UTM)": la tarea existe (`lib/tasks/scheduler.rake:339-340`) pero la hora depende de un programador externo al repositorio; no verificable. Se conserva.

## docs/contratos/contratos-cerrados.md — CORREGIDO

### Verificado sin cambios
- Rutas (`/contracts/closed_contracts`) y columnas del listado — `config/routes.rb:1158-1162`, `app/views/contracts/closed_contracts/index.html.erb:18-28`
- Re-abrir devuelve a preliminar — `app/controllers/contracts/closed_contracts_controller.rb:123-131`, `app/models/contract.rb:1151-1162`
- Endpoints de la API — `config/routes.rb:1158-1162`

### Cambio 1 — No hay descarga de PDF en contratos cerrados
- Antes: "También se puede descargar como PDF."
- Después: (eliminado)
- Clasificación: OBSOLETO
- Evidencia: `config/routes.rb:1158-1162` (sin `download_pdf`), `_show.html.erb:858-864` (solo enlaces de impresión)
- Confianza: alta
