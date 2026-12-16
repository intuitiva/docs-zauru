# Lote casos-de-soporte (2)

## docs/casos-de-soporte/casos-eliminar-un-caso.md — CORREGIDO

### Verificado sin cambios
- "Ir a Soporte > Casos Abiertos" y borrado desde el listado — `app/views/support/cases/_show.json.jbuilder:10`
- Anulación de facturas no emitidas/no anuladas — `app/controllers/support/cases_controller.rb:463-468`
- Órdenes de compra no se anulan (solo se borra la unión) — `app/models/case.rb:49-50`
- Confirmación antes de borrar — `app/helpers/application_helper.rb:236-237` (`:data => {:confirm => t('sure?')}`)

### Cambio 1 — No hay restricción a casos abiertos
- Antes: "Solo se pueden eliminar casos **abiertos** (no cerrados)."
- Después: "Puede eliminar un caso en cualquier estado, abierto o cerrado: el icono de eliminar aparece en el listado de Casos Abiertos y en la pagina de detalle del caso."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:187-189` (`destroyable?` siempre `true`), `app/controllers/support/cases_controller.rb:463-468` (sin condición de estado), `app/views/support/shared/_show.html.erb:490-494` (detalle de caso cerrado también pinta el botón)
- Confianza: alta

### Cambio 2 — Facturas emitidas: recomendación, no requisito
- Antes: "debera anularlas manualmente antes de eliminar el caso."
- Después: "conviene anularlas manualmente antes de eliminar el caso para que no queden facturas emitidas sin caso."
- Clasificación: CONDICIONAL
- Evidencia: `app/controllers/support/cases_controller.rb:465-468` (solo anula `issued: false`; el caso se destruye siempre), `app/models/case.rb:47`
- Confianza: alta

### Cambio 3 — El caso se elimina siempre
- Antes: "Si las facturas asociadas fueron anuladas exitosamente, el caso se eliminara y aparecera un mensaje de exito."
- Después: "El sistema anula las facturas no emitidas asociadas, elimina el caso y le mostrara un mensaje de exito."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/support/cases_controller.rb:465-473`
- Confianza: alta

### Pendiente
- Literal del mensaje de confirmación ("Esta seguro de destruirlo?") — la vista usa `t('sure?')` (`app/helpers/application_helper.rb:237`, `app/views/support/shared/_show.html.erb:10`); el literal vive en Redis y no es verificable.

## docs/casos-de-soporte/casos-enviar-por-correo.md — CORREGIDO

### Verificado sin cambios
- Botón "Enviar Correo" en el detalle del caso — `app/views/support/shared/_show.html.erb:503-505`
- Configuraciones de correo listadas (remitente, reply-to, CC responsable, asunto, cuerpo, saludo, CC y BCC) — `app/views/support/support_settings/new.html.erb:52-105`, `app/controllers/support/support_settings_controller.rb:24-36`
- Acción `send_email` y aviso de éxito — `app/controllers/support/cases_controller.rb:589-593`

### Cambio 1 — El botón es condicional
- Antes: (paso 4 sin condición)
- Después: nota "El boton **"Enviar Correo"** solo aparece cuando el remitente configurado es **Zauru** y el cliente tiene un correo electronico valido registrado en su ficha."
- Clasificación: CONDICIONAL
- Evidencia: `app/views/support/shared/_show.html.erb:503-505`, `app/models/case/pdf_mailing.rb:18-20`
- Confianza: alta

### Cambio 2 — También se envía solo al crear el caso
- Antes: "El sistema enviara automaticamente un correo ... utilizando la plantilla de correo configurada."
- Después: se añade "Con el remitente en **Zauru**, este mismo correo se envia de forma automatica cada vez que se crea un caso."
- Clasificación: INCOMPLETO
- Evidencia: `app/models/case.rb:85` (`after_create :send_create_webhook, :send_mail`), `app/models/case.rb:203-207`
- Confianza: alta

## docs/casos-de-soporte/casos-facturar-un-caso.md — CORREGIDO

### Verificado sin cambios
- Pasos Soporte > Casos Abiertos > Nuevo Caso — `app/views/support/cases/index.html.erb:19-21`
- "Verificar" y facturas asociadas en el detalle — `app/views/support/shared/_show.html.erb:333-366`
- Detalle de facturas en la API — `app/controllers/support/cases_controller.rb:160-184`

### Cambio 1 — La factura se crea al guardar y se emite al cerrar
- Antes: "tiene que colocar si el caso es por garantía o cortesía, esto hara que al mismo tiempo que se crea el caso, se emita una factura a nombre del cliente..."
- Después: "Al guardarlo, el sistema crea automaticamente una factura asociada ... esa factura queda como pedido y se emite cuando se cierra el caso. Si marca el caso como garantía o cortesía, el total del caso y de la factura queda en cero."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:83-84` (`before_create :build_order`, `before_update :issue_invoice, if: closed == true`), `app/models/case.rb:534-542` (`issue_invoice`), `app/models/case.rb:312-316` (garantía/cortesía = 100% descuento)
- Confianza: alta

### Cambio 2 — Descripción de la API
- Antes: "Crea el caso y emite automaticamente la factura ... Las banderas `warranty` y `courtesy` controlan si el caso se factura."
- Después: "Crea el caso y genera automaticamente la factura ...; la factura se emite al cerrar el caso. Las banderas `warranty` y `courtesy` controlan si el caso se cobra: con garantía o cortesía el total del caso queda en cero."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:429-453`, `app/models/case.rb:312-316`, `app/models/case.rb:331-357`
- Confianza: alta

### Pendiente
- Ejemplo de "Crear un caso facturable" con `"courtesy": "1"` y total 250: contradice `app/models/case.rb:312-316` (cortesía deja el total en cero). Se conserva el ejemplo; requiere revisión humana.

## docs/casos-de-soporte/casos-imprimir-y-descargar.md — CORREGIDO

### Verificado sin cambios
- Rutas `print` y `download_pdf` con `print_template` — `config/routes.rb:1026-1027`, `app/controllers/support/cases_controller.rb:512-519`, `583-587`
- Filtros de plantillas (agencia, responsable, creador, estado) — `app/controllers/support/cases_controller.rb:122-135`
- Vista previa en HTML y PDF generado — `app/views/support/cases/print.html.erb:1-8`, `app/controllers/support/cases_controller.rb:586`

### Cambio 1 — No hay listado desplegable; hay un botón por plantilla
- Antes: paso 4 "seleccione una **plantilla de impresion** del listado desplegable"; paso 5 "Haga click sobre **"Imprimir"**".
- Después: paso 4 describe los botones **"Imprimir como <plantilla>"** y **"Descargar PDF como <plantilla>"**; paso 5 indica pulsar "Imprimir como ..." para abrir la vista previa.
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/shared/_show.html.erb:495-498`, `app/helpers/application_helper.rb:520-533`
- Confianza: alta

### Cambio 2 — Descarga PDF
- Antes: "seleccione la opcion **"Descargar PDF"**".
- Después: "haga click sobre **"Descargar PDF como <plantilla>"**".
- Clasificación: INCORRECTO
- Evidencia: `app/helpers/application_helper.rb:532-534`
- Confianza: alta

## docs/casos-de-soporte/casos-metodos-de-contacto.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú Soporte > Métodos de Contacto y ruta `/support/contact_methods` — `app/views/support/index.html.erb:5`, `config/routes.rb:1020`
- Columnas Nombre, Descripción y acciones Verificar/Editar/Eliminar — `app/views/support/contact_methods/index.html.erb:9-25`
- Campos Nombre y Descripción, botones Crear/Actualizar — `app/views/support/contact_methods/_form.html.erb:4-30`
- "Solo se puede eliminar si no está en uso" — `app/models/contact_method.rb:3-11`
- API CRUD (`index`, `new`, `create`, `show`, `edit`, `update`, `destroy`) — `config/routes.rb:1020`, `app/controllers/support/contact_methods_controller.rb:11-100`

## docs/casos-de-soporte/casos-numeros-de-serie-atendidos.md — CORREGIDO

### Verificado sin cambios
- Listado en `/support/serials_attended` con columnas Número de Serie, Nombre, Item, Descripción y Veces Atendido — `app/views/support/serials_attended/index.html.erb:9-16`, `app/views/support/serials_attended/_serials_attended.json.jbuilder:2-6`, `app/assets/javascripts/support/serials_attended.js:52-59`
- Fórmulas de costo de horas y total de órdenes de compra — `app/controllers/support/serials_attended_controller.rb:62-75`
- Creación de serie en bodega de cliente con envío desde bodega de proveedor y entrega automática — `app/controllers/support/serials_attended_controller.rb:105-122`
- Campos del formulario (Nombre, Producto, Descripción, ID interno, Cliente) — `app/views/support/serials_attended/new.html.erb:8-61`

### Cambio 1 — No existe columna "Orden"
- Antes: viñeta "- **Orden** asociada" en el listado.
- Después: eliminada.
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/serials_attended/index.html.erb:9-16`, `app/assets/javascripts/support/serials_attended.js:52-59`
- Confianza: alta

### Cambio 2 — El detalle es una sola tabla de casos con columnas de costo
- Antes: cuatro secciones "Casos Asociados", "Costo de Suministros por Caso", "Costo de Horas de Agentes por Caso", "Total de Ordenes de Compra por Caso".
- Después: una introducción y tres viñetas (Costo de Suministros, Costo de Horas, Total de Ordenes de Compra) dentro de la tabla de casos.
- Clasificación: INCORRECTO / INCOMPLETO
- Evidencia: `app/views/support/serials_attended/show.html.erb:53-101`, `app/controllers/support/serials_attended_controller.rb:55-75`
- Confianza: alta

### Cambio 3 — Filtro de números de serie
- Antes: "Solo le apareceran los numeros de serie que ese cliente haya comprado."
- Después: "El buscador le muestra los numeros de serie que ya fueron vendidos y se encuentran en la bodega de los clientes."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/inventories/serials_controller.rb:120-124` (filtra por agencia virtual de clientes, sin filtrar por cliente), `app/models/serial.rb:49-62`, `app/views/support/cases/_form.html.erb:22-26`
- Confianza: media-alta

### Pendiente
- Rótulo "Nuevo Numero de Serie": la vista usa `action_add_link "ClientSerial"` y `t("NewClientSerial")` (`app/views/support/serials_attended/index.html.erb:4`, `app/views/support/serials_attended/new.html.erb:1`); literal en Redis, no verificable.

## docs/casos-de-soporte/casos-rentabilidad.md — CORREGIDO

### Verificado sin cambios
- Acceso desde el detalle del caso y ruta `/support/cases/1/profit` — `config/routes.rb:1028`, `app/views/support/shared/_show.html.erb:506`
- Ingresos solo de facturas emitidas y no anuladas, con notas de crédito restadas y prorrateo entre casos — `app/controllers/support/cases_controller.rb:524`, `545-551`, `573-577`
- Suministros desde el detalle de factura descontando lo comprado por órdenes de compra — `app/controllers/support/cases_controller.rb:552-570`
- Compras solo recibidas y no anuladas, con costo prorrateado sin descuentos ni IVA — `app/controllers/support/cases_controller.rb:525`, `532-543`

### Cambio 1 — La columna de cantidad no es "despachada"
- Antes: "- Cantidad despachada"
- Después: "- Cantidad"
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/cases/profit.html.erb:184`, `197` (usa `booked_quantity`)
- Confianza: alta

### Cambio 2 — Faltaban las horas de agentes y el resumen
- Antes: solo Ingresos, Suministros y Órdenes de Compra.
- Después: se añaden "### Horas de Agentes" y "### Resumen" (margen en monto y porcentaje).
- Clasificación: INCOMPLETO
- Evidencia: `app/views/support/cases/profit.html.erb:213-276`, `278-307`
- Confianza: alta

## docs/casos-de-soporte/index.md — CORREGIDO

### Verificado sin cambios
- Los 15 enlaces apuntan a documentos existentes en `docs/casos-de-soporte/`
- Descripciones de casos abiertos/cerrados y sus filtros — `app/views/support/cases/index.html.erb:6-17`, `app/views/support/closed_cases/index.html.erb:6-17`
- Cierre con fecha y responsable automáticos — `app/models/case.rb:195-199`
- Módulos y rutas del menú de Soporte — `app/views/support/index.html.erb:4-9`, `config/routes.rb:1016-1043`

### Cambio 1 — Horas del caso
- Antes: "suministros y horas estimadas."
- Después: "suministros y horas de trabajo de los agentes."
- Clasificación: INCORRECTO
- Evidencia: `app/views/support/cases/_form.html.erb:325-354` (sección "WorkedHours" con horas ordinarias/extraordinarias)
- Confianza: alta

### Cambio 2 — Facturación
- Antes: "Emision automatica de factura al crear el caso cuando este no es por garantia ni cortesia."
- Después: "Creacion automatica de la factura del caso al registrarlo, con emision al cerrar el caso; los casos por garantia o cortesia no se cobran."
- Clasificación: INCORRECTO
- Evidencia: `app/models/case.rb:83-84`, `429-453`, `534-542`, `312-316`
- Confianza: alta

### Cambio 3 — Costos del análisis de rentabilidad
- Antes: "costos (ordenes de compra)".
- Después: "costos (suministros, ordenes de compra y horas de agentes)".
- Clasificación: INCOMPLETO
- Evidencia: `app/views/support/cases/profit.html.erb:141`, `176`, `213`
- Confianza: alta
