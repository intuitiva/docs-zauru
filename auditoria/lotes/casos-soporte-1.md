# Lote casos-de-soporte (1)

Auditoría de 8 documentos contra `../baculo` (solo lectura). Fecha: 2026-12-12.

Nota: `../baculo` ya tenía `db/structure.sql` modificado antes de este lote (mtime 2026-12-11 19:13); no se tocó ningún archivo de la aplicación.

## docs/casos-de-soporte/casos-abiertos.md — CORREGIDO

### Verificado sin cambios
- Navegación Soporte > Casos Abiertos — `app/views/support/index.html.erb:6`, `config/routes.rb:1017-1020`
- Columnas del listado — `app/views/support/cases/index.html.erb:28-35`, `app/views/support/cases/_show.json.jbuilder:2-12`
- Filtro por responsable solo con casos abiertos asignados — `app/controllers/support/cases_controller.rb:43-46`
- Filtro por fechas Desde/Hasta — `app/views/support/cases/index.html.erb:6-16`, `cases_controller.rb:80-101`
- Acciones Verificar/Editar/Cerrar Caso — `_show.json.jbuilder:10-11`
- API datatables (campos zid, cn, ref, dte, srl, sym, res, cli, ra, ra2) — `_show.json.jbuilder:2-12`
- `length`, `order[0][column]`, `order[0][dir]`, `search[value]` — `cases_controller.rb:951-966`

### Cambio 1 — Faltaba la columna Número de Caso y la fecha es de recepción
- Antes: "Referencia / Fecha de creacion"
- Después: "Numero de Caso / Referencia / Fecha de recepcion"
- Clasificación: INCOMPLETO + INCORRECTO
- Evidencia: `app/views/support/cases/index.html.erb:29-31` (CaseNumber, ReceptionDate), `_show.json.jbuilder:3,5`
- Confianza: alta

### Cambio 2 — La nube de etiquetas no está en una barra lateral y el tamaño no indica cantidad
- Antes: "En la barra lateral izquierda… El tamano de la etiqueta indica la cantidad de casos asociados."
- Después: "En el panel desplegable Etiquetas, sobre el listado… Junto a cada etiqueta aparece entre parentesis la cantidad de casos asociados."
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/cases/index.html.erb:23`, `app/views/shared/_tag_cloud_lazy_shell.html.erb:9-27`, `app/helpers/application_helper.rb:215-218` (conteo en el texto), `app/assets/stylesheets/scaffolds.css.scss:3101-3106` (sin flotación lateral)
- Confianza: alta

### Cambio 3 — Eliminar no exige que el caso no tenga facturas emitidas
- Antes: "Borra el caso (solo si no tiene facturas emitidas)."
- Después: "Borra el caso y anula las facturas que aun no se han emitido."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:187-189` (`destroyable?` siempre true), `app/controllers/support/cases_controller.rb:463-468` (anula facturas no emitidas y no bloquea)
- Confianza: alta

### Pendiente
- "Busqueda por ID de Caso … en el campo de busqueda general" — `Case.search_filter` busca por `id_number`, `reference`, `symptom`, nombre/email/NIT del cliente (`app/models/case.rb:91-103`), no por `zid`. No se pudo determinar si el doc llama "ID" a `zid` o a `id_number`; se conserva.
- Parametros API `From` / `To` — el controlador lee `params[t("From")]` / `params[t("To")]` (`cases_controller.rb:85,89`); el literal efectivo depende de la traducción en Redis (PLAN §9). Se conserva.
- "Verificar" (icono de ojo) — el enlace usa `details_link`, cuyo título es `t("Details")` (`app/helpers/application_helper.rb:228-230`). Convención usada en todo el manual; no se edita en este lote.

## docs/casos-de-soporte/casos-bitacora.md — CORREGIDO

### Verificado sin cambios
- Campos Fecha, Bitacora, Imagen, PDF y Delegados — `app/views/support/shared/_show.html.erb:294-325`, `app/controllers/support/cases_controller.rb:686-699`
- Botón de envío "Crear Bitacora" — `shared/_show.html.erb:307`, `t("CreateLog")`
- Entradas en orden cronológico con fecha, texto, imagen y PDF — `shared/_show.html.erb:270-291`
- Bitácora disponible solo para entidades 301 y 436 — `app/controllers/support/cases_controller.rb:136-139`
- API `POST /support/cases/:id/create_log.json` — `config/routes.rb:1027`, `cases_controller.rb:476-494`
- Delegados generan tareas para los usuarios elegidos — `app/models/case_log.rb:19-45`

### Cambio 1 — La respuesta de create_log es el caso, no `{"errors": []}`
- Antes (en los dos ejemplos): bloque JSON `{"errors": []}`
- Después: "La respuesta devuelve el caso actualizado en formato JSON."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/support/cases_controller.rb:488` (`render json: cse`); errores solo en fallo, `cases_controller.rb:491`
- Confianza: alta

### Pendiente
- "Verificar" (ojo) — título real del enlace `t("Details")` (`app/helpers/application_helper.rb:228-230`).

## docs/casos-de-soporte/casos-casos-cerrados.md — CORREGIDO

### Verificado sin cambios
- Navegación Soporte > Casos Cerrados — `app/views/support/index.html.erb:7`, `config/routes.rb:1031`
- Columnas del listado — `app/views/support/closed_cases/index.html.erb:24-33`, `closed_cases/_show.json.jbuilder:2-11`
- Filtro por responsable solo con casos cerrados asignados — `app/controllers/support/closed_cases_controller.rb:36-39`
- Filtro por fechas sobre `date` — `closed_cases_controller.rb:73-94`
- API datatables y columnas ordenables — `closed_cases_controller.rb:208-211`
- Detalle y API JSON equivalentes al caso abierto — `closed_cases_controller.rb:111-156`

### Cambio 1 — Columnas reales del listado
- Antes: "las mismas columnas que los casos abiertos: ID, Referencia, Fecha de creacion…"
- Después: "las siguientes columnas: ID, Numero de Caso, Referencia, Fecha de recepcion, Fecha de cierre…"
- Clasificación: INCORRECTO + INCOMPLETO
- Evidencia: `app/views/support/closed_cases/index.html.erb:24-33`; `closed_cases/_show.json.jbuilder:3,6`
- Confianza: alta

### Cambio 2 — El filtro de fechas usa la fecha de recepción
- Antes: "filtrar por la fecha de creacion del caso"
- Después: "filtrar por la fecha de recepcion del caso"
- Clasificación: INCORRECTO
- Evidencia: `closed_cases_controller.rb:87-94` (`where(date: …)`), `index.html.erb:27`
- Confianza: alta

### Cambio 3 — Ubicación de la nube de etiquetas
- Antes: "en la barra lateral"
- Después: "del panel Etiquetas, sobre el listado"
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/closed_cases/index.html.erb:19`, `shared/_tag_cloud_lazy_shell.html.erb:9-27`
- Confianza: alta

### Cambio 4 — Los casos cerrados no tienen acción Eliminar
- Antes: bullet "Eliminar (icono de basurero): Borra el caso cerrado…"
- Después: solo queda "Verificar"
- Clasificación: OBSOLETO
- Evidencia: `closed_cases/_show.json.jbuilder:11` (solo `details_link`), `config/routes.rb:1031` (solo index/show), no existe destroy en `closed_cases_controller.rb`
- Confianza: alta

### Cambio 5 — El detalle de un caso cerrado no muestra la bitácora
- Antes: "…facturas, ordenes de compra, bitacora y formularios."
- Después: "…facturas, ordenes de compra y formularios."
- Clasificación: INCORRECTO
- Evidencia: `shared/_show.html.erb:252` (todo el bloque de bitácora depende de `@new_case_log`), `closed_cases_controller.rb:111-129` (no asigna `@new_case_log`; solo `cases_controller.rb:137-139`)
- Confianza: alta

### Pendiente
- "Busqueda por ID de Caso" — igual que en casos abiertos: `search_filter` no consulta `zid` (`app/models/case.rb:91-103`).

## docs/casos-de-soporte/casos-cerrar-un-caso.md — CORREGIDO

### Verificado sin cambios
- Navegación Soporte > Casos Abiertos > botón Cerrar Caso — `app/views/support/cases/index.html.erb:25`, `_show.json.jbuilder:11`, `shared/_show.html.erb:500`
- `closed_at` y `closer_id` al cerrar — `app/models/case.rb:196-200`
- Mensaje de éxito y redirección a Casos Cerrados — `app/controllers/support/cases_controller.rb:498-509`
- Endpoint `GET /support/cases/:id/close.json` y forma del error — `config/routes.rb:1024`, `cases_controller.rb:504-507`

### Cambio 1 — Al cerrar se emiten las facturas pendientes
- Antes: "Si las facturas del caso aun no han sido emitidas, permanecen en estado no emitido."
- Después: "Las facturas del caso que aun no se han emitido se emiten automaticamente al cerrarlo."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:83` (`before_update :issue_invoice, if closed`), `case.rb:534-542`, `app/models/invoice.rb:1387-1395`
- Confianza: media-alta (la emisión efectiva depende de las validaciones de la factura y del envío FEL; ver pendiente)

### Cambio 2 — Consecuencia de cerrar: facturas emitidas
- Antes: "Si el caso dejó facturas sin emitir, el siguiente paso natural es facturarlas y cobrarlas; de lo contrario…"
- Después: "Las facturas del caso quedan emitidas y, si tienen saldo, pendientes de cobro; el caso queda archivado…"
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:534-542`
- Confianza: media-alta

### Pendiente
- `issue_invoice` solo guarda si `o.valid? && o.valid_fel_submission_intent?` (`case.rb:540`); en ese caso la factura quedaría sin emitir. Revisar con negocio si se documenta la excepción.

## docs/casos-de-soporte/casos-clientes-con-series.md — CORREGIDO

### Verificado sin cambios
- Menú Clientes con #s de Serie — `app/views/layouts/_navigation.erb:136`, `config/routes.rb:1019`
- Listado con nombre, categoría y cantidad de series — `app/views/support/clients_with_serials/index.html.erb:22-35`, `clients_with_serials_controller.rb:19-38`
- Detalle con datos del cliente, series y formularios — `clients_with_serials/show.html.erb:3-165`, `clients_with_serials_controller.rb:44-92`
- Cantidad de casos por número de serie y enlace a casos atendidos — `app/views/support/clients_with_serials/show.html.erb:202-213`
- API JSON con cliente, categoría, series y envíos — `clients_with_serials_controller.rb:87-91`

### Cambio 1 — Faltaban columnas del listado
- Antes: solo nombre, categoría y cantidad de series
- Después: se añade "El listado tambien muestra el ID, el codigo, la referencia, el estado, el NIT, la direccion, el telefono y el correo del cliente."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/support/clients_with_serials/index.html.erb:5-18`
- Confianza: alta

### Cambio 2 — El enlace del número de serie no crea un caso
- Antes: "Crear un nuevo caso … haciendo click en el enlace del numero de serie."
- Después: "Ver el detalle del numero de serie en Inventario… Ver los casos atendidos… haciendo click en la cantidad de veces atendido."
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/clients_with_serials/show.html.erb:209-213` (enlaces a `inventories/serials#show` y `serials_attended#show`); `app/views/inventories/serials/show.html.erb:63-66` no ofrece crear caso
- Confianza: alta

### Cambio 3 — Flujo recomendado corregido
- Antes: "Hace click sobre el numero de serie para crear un caso… pre-seleccionados."
- Después: "Con el numero de serie identificado, abre Casos Abiertos y crea un caso nuevo; selecciona el cliente y escribe el numero de serie."
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/clients_with_serials/show.html.erb:209`, `app/views/support/cases/_form.html.erb:22-26`
- Confianza: alta

### Pendiente
- "Verificar" (ojo) — el enlace es `details_link` con título `t("Details")`.

## docs/casos-de-soporte/casos-configuraciones.md — CORREGIDO

### Verificado sin cambios
- Ruta del módulo y formulario de configuración — `config/routes.rb:1021`, `app/views/support/support_settings/new.html.erb:9`
- Webhooks crear/actualizar/cerrar con su URL — `support_settings/new.html.erb:16-44`, `support_settings_controller.rb:11-18, 47-141`
- Remitente Zauru/Ninguno — `support_settings_controller.rb:23-25`, `new.html.erb:54-58`
- CC al responsable — `app/models/case/pdf_mailing.rb:54-56, 106`
- Asunto, saludo y cuerpo — `pdf_mailing.rb:59-66, 96-98`
- Guardado y aviso de éxito — `support_settings_controller.rb:274-276`

### Cambio 1 — Ruta incorrecta
- Antes: `/support/support_settings/new`
- Después: `/support/settings/support_settings/new`
- Clasificación: INCORRECTO
- Evidencia: `config/routes.rb:1021` (`path: "settings/support_settings"`), figcaption del propio doc
- Confianza: alta

### Cambio 2 — Fallback del Reply-To
- Antes: "Si se deja vacio, se usa la direccion del remitente."
- Después: "…se usa la direccion del responsable del caso o, si el responsable no tiene correo, `info@zauru.com`."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case/pdf_mailing.rb:44-51`
- Confianza: alta

### Cambio 3 — CC y BCC admiten una sola dirección
- Antes: "Direcciones … (separadas por comas)"
- Después: "Direccion de correo adicional…" / "Direccion de correo que recibira copia oculta…"
- Clasificación: INCORRECTO
- Evidencia: `pdf_mailing.rb:72-77` (valida con `EMAIL_REGEX` una sola dirección), `new.html.erb:93-105` (`email_field_tag`)
- Confianza: alta

### Pendiente
- "Puede usar variables del sistema que seran reemplazadas" (Asunto y Cuerpo) — `pdf_mailing.rb:59-66` pasa el texto tal cual a `PdfDeliveryJob`/Cirio-Mailer; el reemplazo, si existe, ocurre fuera del repositorio. No verificable.

## docs/casos-de-soporte/casos-crear-un-caso.md — CORREGIDO

### Verificado sin cambios
- Navegación Nuevo Caso y botón "Crear Caso" — `app/views/support/index.html.erb:6`, `cases/index.html.erb:20`, `_form.html.erb:391`
- Campos referencia, fecha, fecha esperada de cierre, método de contacto, cliente, término de pago, síntoma, responsable, vendedor, punto de soporte, etiquetas, memo — `_form.html.erb:14-138, 362-388`
- Responsable solo con empleados agentes de soporte activos — `cases_controller.rb:223, 722`
- Punto de soporte solo agencias taller activas — `cases_controller.rb:235`
- Detalles con ítems, series/lotes, referencias y botones +, +2, +5 — `_form.html.erb:163-283`
- Horas ordinarias, extras diurnas y nocturnas — `_form.html.erb:324-359`
- Edición con diagnóstico, solución, reembolso, reemplazo, imagen y "Actualizar Caso" — `_form.html.erb:140-158, 363-391`
- APIs new/create/update/show — `config/routes.rb:1020-1029`, `cases_controller.rb:189-333, 349-458`

### Cambio 1 — El número de serie es autocompletado
- Antes: "Para que le aparezcan los numeros de serie disponibles, primero debe seleccionar el cliente y luego refrescar la pantalla."
- Después: "…escribalo aqui: mientras escribe apareceran las coincidencias disponibles."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/support/cases/_form.html.erb:22-26` (texto con `autocomplete_source`), `app/controllers/inventories/serials_controller.rb:120-123` (búsqueda global de series de clientes)
- Confianza: alta

### Cambio 2 — Condición real de la factura automática
- Antes: "Si el caso no es ni garantia ni cortesia, se generara una factura automatica al crear el caso."
- Después: "Si el caso tiene suministros o un monto distinto de cero, se generara una factura automatica…; en garantia o cortesia la factura se genera con descuento del 100%."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:434-435` (factura si hay ítems con stock, servicios con costo o total ≠ 0), `case.rb:313-315` (garantía/cortesía = 100% de descuento)
- Confianza: alta (doble verificación: `build_order` + `set_extra_discount`)

### Cambio 3 — La prioridad es la misma casilla que "crítico"
- Antes: "Si el caso es critico, marque la casilla correspondiente…"
- Después: "Si el caso es critico, seleccione la prioridad alta…"
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/cases/_form.html.erb:92-99` (radios `critical` rotulados Priority/High/Low)
- Confianza: alta

### Cambio 4 — No existe un campo de prioridad aparte
- Antes: "Coloque la prioridad del caso, esto solo servira de referencia."
- Después: "La prioridad del caso (alta o baja) solo sirve de referencia."
- Clasificación: DUPLICADO
- Evidencia: `_form.html.erb:92-99`; no hay columna `priority` en `cases` (`db/schema.rb`, tabla `cases`)
- Confianza: alta

### Cambio 5 — El contrato no se elige en el listado
- Antes: "Si el caso esta relacionado a un contrato, seleccionelo del listado."
- Después: "Si el caso se abre desde un contrato, quedara asociado automaticamente a ese contrato."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/support/cases_controller.rb:196-197, 319`, `app/views/contracts/shared/_show.html.erb:871`, `_form.html.erb:2` (solo `hidden_field :contract_id`)
- Confianza: alta

### Cambio 6 — Contrato: se toma del origen, no del formulario
- Antes: "Si el cliente tiene un contrato activo, puede asociar el caso a dicho contrato."
- Después: "la asociacion se toma del contrato desde el que se crea el caso; el formulario del caso no incluye un selector de contrato."
- Clasificación: DUPLICADO / INCORRECTO
- Evidencia: `_form.html.erb:2`, `cases_controller.rb:196-197`
- Confianza: alta

### Pendiente
- "Los terminos disponibles dependen de la categoria del cliente seleccionado" — en `new` se listan los términos con `applicable_to_uncategorized_payees` (`cases_controller.rb:206`); el filtro por categoría aparece en `prefill`, que corre en edición o al refrescar (`cases_controller.rb:709-714`). Se conserva por ser cierto tras refrescar.
- "Puede usar variables del sistema" en el correo (ver configuraciones).

## docs/casos-de-soporte/casos-detalles-del-caso.md — CORREGIDO

### Verificado sin cambios
- Acceso por Verificar o por el ID — `app/views/support/cases/_show.json.jbuilder:2,10`
- Datos generales: ID, número de caso, referencia, fechas, cliente, responsable, garantía/cortesía, síntoma, diagnóstico, solución, reembolso/reemplazo — `app/views/support/shared/_show.html.erb:17-107, 404-455`
- Suministros con cantidad, precio unitario, serie/lote y referencia — `shared/_show.html.erb:159-225`
- Horas por agente en tres categorías — `shared/_show.html.erb:227-249`
- Facturas y órdenes de compra asociadas — `shared/_show.html.erb:333-402`
- Formularios y envíos — `shared/_show.html.erb:457-472`
- API JSON con cliente, facturas, órdenes, etiquetas, horas, suministros y submissions — `app/controllers/support/cases_controller.rb:162-183`

### Cambio 1 — La fecha mostrada es de recepción
- Antes: "**Fecha** de creacion"
- Después: "**Fecha** de recepcion"
- Clasificación: INCORRECTO
- Evidencia: `shared/_show.html.erb:47-48` (`t "ReceptionDate"`)
- Confianza: alta

### Cambio 2 — La tabla de suministros no muestra el EAN13
- Antes: "(con codigo y EAN13)"
- Después: "(con codigo)"
- Clasificación: INCORRECTO
- Evidencia: `shared/_show.html.erb:163-196` (columnas Item, Description, SerialOrLot, UnitPrice, Quantity, Price, Reference; solo código y nombre)
- Confianza: alta

### Cambio 3 — La bitácora es condicional
- Antes: "Registro cronologico de las actividades…"
- Después: "Si su entidad utiliza la bitacora tradicional, encontrara un registro cronologico…"
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/support/cases_controller.rb:136-139`, `shared/_show.html.erb:252`
- Confianza: alta

### Cambio 4 — Las plantillas de impresión están en los botones de acción
- Antes: "En la parte superior de la pagina…"
- Después: "En los botones de accion, al final de la pagina…"
- Clasificación: INCORRECTO
- Evidencia: `shared/_show.html.erb:490-498` (última `ul.actions`), `app/assets/stylesheets/scaffolds.css.scss:663-668` (sin posicionamiento superior)
- Confianza: media-alta

### Pendiente
- "Estado: Abierto o Cerrado" — no hay campo "Estado" como tal; se muestra en la tabla Workflow (`shared/_show.html.erb:404-455`). Se conserva por ser equivalente.
- "Verificar" (ojo) — título real `t("Details")`.
