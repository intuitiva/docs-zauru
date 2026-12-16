# Lote e-commerce-2 (5 documentos)

Código revisado (solo lectura): `app/controllers/ecommerce/*`, `app/models/ecommerce_request.rb`,
`app/models/woocommerce_items_sync.rb`, `app/views/ecommerce/*`, `config/routes.rb`, `lib/tasks/scheduler.rake`.

Nota: en el árbol de trabajo ya había cambios de otros lotes (`configuracion-avanzada-del-modulo-de-e-commerce.md`,
`creacion-de-orden-o-pedido-con-el-api.md`, `gestion-de-sincronizaciones-woocommerce.md`, `index.md`) y
`../baculo/db/structure.sql` aparece modificado sin intervención de este lote. No se tocaron.

## docs/e-commerce/integracion-con-woocommerce.md — CORREGIDO

### Verificado sin cambios
- "sincronizador ... cada hora, diario, semanal o mensual" — `app/models/woocommerce_items_sync.rb:28`, `lib/tasks/scheduler.rake:1703-1716`
- Enlaces a `tareas-del-implementador...#sincronizador-de-items` y `/e-commerce/gestion-de-sincronizaciones-woocommerce` — el archivo y el encabezado existen (`docs/e-commerce/gestion-de-sincronizaciones-woocommerce.md:1`, `docs/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru.md:9`)
- `use_vendor_code_instead_of_item_code`, `zcategories_notes_as_wc_parent_categories`, `tag_id`, `agency_id`, `price_list_id` — `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:84-92,96,176-197`
- "hasta 5 imágenes por producto (`photo` a `photo5`)" — `app/controllers/ecommerce/ecommerce_requests_controller.rb:294-298`
- "solicitudes de e-commerce" como destino de los pedidos — `config/routes.rb:1225`, `app/controllers/ecommerce/ecommerce_requests_controller.rb:146-159`

### Cambio 1 — El webhook de anulaciones lo envía Zauru, no WooCommerce
- Antes: "webhook para cuando un producto es anulado o eliminado en WooCommerce ... permitiendo que Zauru reciba notificaciones"
- Después: webhook que Zauru llama cuando se anula una solicitud de e-commerce, con los datos de la solicitud original
- Clasificación: INCORRECTO
- Evidencia: `app/models/ecommerce_request.rb:21,727-739` (envía POST a `webhook_url_when_voiding` con `original_request`), `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:193` (clave `WhenRequestIsVoidedSendWebhook`)
- Confianza: alta

### Pendiente
- Parámetros y efectos del sincronizador externo (mapeo de nombre/descripción/precio/nota, borrado en WooCommerce de productos ausentes, "¿Gestión de Inventario?", EAN13, unidad de medida, jerarquía de categorías, reglas de productos variables): viven en un servicio fuera del repositorio (`app/models/woocommerce_items_sync.rb:35,71`); no verificable aquí.
- "Se puede elegir entre ... (`NONE`), ... (`ONE_IMAGE`), o sincronizar imágenes en alta definición": el formulario expone un número de 0 a 5 y el servicio solo recibe `NONE`/`ONE_IMAGE` (`_form.html.erb:63`, `woocommerce_items_sync.rb:59`). Se conserva por ser descripción de efecto.

## docs/e-commerce/preparacion-de-zauru-para-conectarlo-a-cualquier-tienda-en-linea.md — CORREGIDO

### Verificado sin cambios
- "Habilitar el módulo" y costos: comercial, no verificable en código; se conserva.
- Items con atributo de e-commerce — `app/controllers/ecommerce/ecommerce_requests_controller.rb:276-277,340`
- Bodegas con responsabilidad de e-commerce para consolidar el pedido — `app/models/ecommerce_request.rb:383-384`, `ecommerce_requests_controller.rb:210`
- Figcaption `/ecommerce/ecommerce_settings/new` — existe (`config/routes.rb:1224`, `app/views/ecommerce/ecommerce_settings/new.html.erb`)
- Campos 1-9 de configuración (método de pago, plazo, bodega, vendedor, forzar envío, pagos sin confirmar, usuario, URL producción y pruebas) — `app/views/ecommerce/ecommerce_settings/new.html.erb:10-76`

### Cambio 1 — Falta el campo de entrega automática de envíos
- Antes: la lista de campos terminaba en "URL de pruebas".
- Después: se agrega "10. Entregar automáticamente los envíos de abastecimiento".
- Clasificación: INCOMPLETO
- Evidencia: `app/views/ecommerce/ecommerce_settings/new.html.erb:46` (`ecommerce_auto_deliver_stock_shipments`), `app/models/ecommerce_request.rb:322,428-430`
- Confianza: alta

### Pendiente
- "Este usuario debe tener TODOS los permisos disponibles del módulo de e-commerce": no verificable; depende de cómo se definan los roles por operación (`config/locales` va por Redis).

## docs/e-commerce/recepcion-de-solicitudes-de-e-commerce-pedidos.md — CORREGIDO

### Verificado sin cambios
- Filtros `scope=all|issued|pending` con `pending` por defecto — `app/controllers/ecommerce/ecommerce_requests_controller.rb:17-27`
- Vista de anuladas (`voided: true`) — `ecommerce_requests_controller.rb:100-108`, `app/views/ecommerce/ecommerce_requests/index.html.erb:4`
- Detalle con `raw_params`, `raw_errors`, envíos, facturas, fecha de creación y estado completado — `app/views/ecommerce/ecommerce_requests/show.html.erb:13-31,37-114,116-145`
- Crear registra `user_id`; editar solo antes de procesar (`completed` falso e `invoices_count` 0) — `ecommerce_requests_controller.rb:147-148`, `index.html.erb:43-45`, `_form.html.erb:1-11`
- `DELETE` responde `204 No Content` — `ecommerce_requests_controller.rb:183-190`
- Duplicados por `original_request_id` (campo `id` del JSON) — `app/models/ecommerce_request.rb:18-19,220-230`

### Cambio 1 — El campo del usuario que anula es `voider_id`
- Antes: "se registra el usuario que realizó la anulación (`voided_by`)"
- Después: "(`voider_id`)"
- Clasificación: INCORRECTO
- Evidencia: `app/models/ecommerce_request.rb:12,715`, `ecommerce_requests_controller.rb:183`
- Confianza: alta

### Cambio 2 — El cliente se busca por nombre y TIN
- Antes: "Crear o encontrar el cliente basado en el Nombre EXACTO"
- Después: "por el Nombre EXACTO y, cuando el pedido incluya TIN, por ese TIN"
- Clasificación: INCOMPLETO
- Evidencia: `app/models/ecommerce_request.rb:239-254,501-520`
- Confianza: alta

### Cambio 3 — El botón se llama "Procesar"
- Antes: acción "Generar movimientos, orden de venta y pagos"
- Después: botón **Procesar** (`generate_movements_order_and_payments`)
- Clasificación: INCORRECTO
- Evidencia: `app/views/ecommerce/ecommerce_requests/show.html.erb:150-153` (clave `Process`), `config/routes.rb:1228`
- Confianza: media-alta (literal en Redis; la clave es `Process`)

### Pendiente
- El filtro por defecto (`scope=pending`) hace `joins(:invoices)`, por lo que una solicitud fallida sin facturas no aparece en "Pendientes" sino solo en "Todas" (`ecommerce_requests_controller.rb:23-24`). El texto dice que las no procesadas se ven ahí; se conserva y se requiere revisión humana (¿comportamiento intencional?).
- La pestaña se rotula con la clave `NotIssued` (`index.html.erb:11`) mientras el documento la llama "Pendientes"; el literal está en Redis y no se puede confirmar.

## docs/e-commerce/solicitar-los-items-disponibles-con-el-api.md — CORREGIDO

### Verificado sin cambios
- Endpoint `get_items_for_ecommerce.json` y parámetros `force_agency`, `force_tag`, `force_price_list`, `force_vendor_code` — `app/controllers/ecommerce/ecommerce_requests_controller.rb:205-238`, `config/routes.rb:1226`
- Estructura y campos de items (`code`, `ean13`, `price`, `price_note`, `stock`, `photo`..`photo5`, `pdf`, `measurement_unit`, `weight`, `vendor`, `tags`) — `ecommerce_requests_controller.rb:283-308`
- Clave `""` para items sin categoría y formato `"Nombre ** Nota"` — `ecommerce_requests_controller.rb:283,437`
- Paquetes con ID `b-` (método `bid`), `measurement_unit: "paquete"`, peso sumado y garantía mínima — `ecommerce_requests_controller.rb:411-433,399-400`
- Caché de precios de paquetes de 3 horas con clave por entidad, lista de precios, conteo y última actualización — `ecommerce_requests_controller.rb:351-366`

### Cambio 1 — La existencia del paquete es mínimo por agencia y máximo entre agencias
- Antes: "mínimo ... entre todas las agencias e-commerce"; "si solo contiene servicios ... es infinita"
- Después: mínimo por agencia y, entre agencias, el mayor de esos mínimos; para paquetes de solo servicios la existencia se devuelve vacía (`null`)
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/ecommerce_requests_controller.rb:380-391,421,448`
- Confianza: alta

### Cambio 2 — El ejemplo no tenía un paquete
- Antes: "hay 2 items y 1 paquete ... El paquete está en CATEGORIA2"
- Después: se describe solo lo que muestra el JSON (2 items, `""` y `CATEGORIA1`) y se indica cómo aparecen los paquetes
- Clasificación: INCORRECTO (el JSON de ejemplo no contiene categoría "CATEGORIA2" ni paquete)
- Evidencia: mismo bloque de ejemplo, líneas 124-189 del documento
- Confianza: alta

### Cambio 3 — `months_warranty` se devuelve como entero
- Antes: `"months_warranty": 0.5`
- Después: `"months_warranty": 0`
- Clasificación: INCORRECTO
- Evidencia: `ecommerce_requests_controller.rb:300,321` (`to_i`), estructura del documento declara `<integer>`
- Confianza: media-alta

### Pendiente
- La caché de precios de paquetes se escribe con `force: true` (`ecommerce_requests_controller.rb:359`), lo que en Rails regenera el valor en cada llamada; la afirmación de que "las consultas frecuentes responden rápido" queda en duda. Revisión humana.
- Condiciones exactas de existencia en la función SQL `sellable_items_by_entity_agency_currency_price_list_curr_items` (`ecommerce_requests_controller.rb:250`): fuera de alcance.

## docs/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru.md — CORREGIDO

### Verificado sin cambios
- Usuario del API limitado a quienes tienen la operación `get_items_for_ecommerce` — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:149-158`
- Campos `active`, `site_url`, `rest_api_key`, `rest_api_secret`, `api_user_id`, categorías padre, batcheos, atributos/separador, `hd_images`, `price_list_id`, `tag_id`, `agency_id` — `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:3-195`, `woocommerce_items_syncs_controller.rb:123-147`
- Rutas de sincronizaciones y `force_sync` — `config/routes.rb:1231-1233`

### Cambio 1 — Frecuencias reales del sincronizador
- Antes: mensual "el 1 ... a las 8AM (MONTHLY)", domingo 8AM (EVERY_SUNDAY), lunes 8AM (EVERY_MONDAY)
- Después: `MONTHLY_FIRST_6AM` (día 1, 6AM), `EVERY_SUNDAY_9PM` (domingo 9PM), `EVERY_MONDAY_7AM` (lunes 7AM)
- Clasificación: INCORRECTO
- Evidencia: `app/models/woocommerce_items_sync.rb:28`, `lib/tasks/scheduler.rake:1703-1716`
- Confianza: alta

### Cambio 2 — `images_to_publish` es un número de 0 a 5
- Antes: "actualmente hay 2 opciones, o no se sincronizan ... (NONE) o ... (ONE_IMAGE)"
- Después: se elige cuántas imágenes se sincronizan (0 a 5); 0 = `NONE`, 1 a 5 = `ONE_IMAGE`
- Clasificación: INCORRECTO
- Evidencia: `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:63`, `app/models/woocommerce_items_sync.rb:59`
- Confianza: alta

### Cambio 3 — Dirección del webhook de anulaciones
- Antes: "URL del webhook que se llamará cuando se anule un producto en WooCommerce"
- Después: Zauru envía la notificación cuando se anula una solicitud de e-commerce
- Clasificación: INCORRECTO
- Evidencia: `app/models/ecommerce_request.rb:21,727-739`, `_form.html.erb:193`
- Confianza: alta

### Cambio 4 — Dirección del conector de pedidos
- Antes: "Para el envío de pedidos de Zauru a WooCommerce"
- Después: "de WooCommerce a Zauru"
- Clasificación: INCORRECTO
- Evidencia: encabezado "Publicación de pedidos de WooCommerce a Zauru" y descripción del mismo párrafo ("recibe los pedidos en lenguaje WooCommerce y los traduce a lenguaje Zauru"); `app/controllers/ecommerce/ecommerce_requests_controller.rb:146-159`
- Confianza: alta

### Pendiente
- "zauru user token" se lista como parámetro pero no es un campo del formulario; Zauru lo toma de `api_user.authentication_token` (`app/models/woocommerce_items_sync.rb:52`). Se conserva.
- Parámetros del webhook de WooCommerce (secreto "tienda_en_linea_zauru", tema "Crear Pedido") y del conector externo: fuera del repositorio, no verificable.
- "volumen" entre los datos sincronizados: no hay evidencia en el repositorio (el sincronizador es externo); se conserva.
