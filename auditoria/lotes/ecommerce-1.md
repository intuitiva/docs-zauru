# Lote e-commerce-1

Documentos: 6. Código inspeccionado: `app/controllers/ecommerce`, `app/views/ecommerce`, `app/models/ecommerce_request.rb`, `app/models/woocommerce_items_sync.rb`, `app/models/shipment.rb`, `config/routes.rb:1221-1234`, `db/schema.rb` (tablas `ecommerce_requests`, `woocommerce_items_syncs`), `test/models/ecommerce_request_find_existing_client_test.rb`.

## docs/e-commerce/index.md — CORREGIDO

### Verificado sin cambios
- "Zauru recibe pedidos a través de su API de e-commerce y los transforma en órdenes de venta" — `app/models/ecommerce_request.rb:233-235`, `:262-675`
- "Generación de envíos entre bodegas … Registro del pago asociado (si se envía)" — `app/models/ecommerce_request.rb:381-491`, `:625-661`
- "Items y paquetes configurados como e-commerce" — `app/controllers/ecommerce/ecommerce_requests_controller.rb:276`, `:340`
- "Códigos (incluyendo EAN13), imágenes (hasta 5), unidad de medida, peso y garantía, categorías, etiquetas y proveedor" — `app/controllers/ecommerce/ecommerce_requests_controller.rb:288-304`, `:316-330`
- Enlaces de la sección "Estructura de la documentación" — los 10 archivos existen en `docs/e-commerce/`

### Cambio 1 — La búsqueda del cliente no es solo por nombre
- Antes: "Creación o búsqueda del cliente por nombre exacto"
- Después: "Creación o búsqueda del cliente por nombre exacto y, cuando se envía, por NIT"
- Clasificación: INCOMPLETO
- Evidencia: `app/models/ecommerce_request.rb:239-254` (nombre obligatorio + `tin` manda sobre `personal_identification_number`), `app/models/ecommerce_request.rb:29` (`tin` requerido en el esquema), `test/models/ecommerce_request_find_existing_client_test.rb:10-26`, `:28-43`
- Confianza: alta

### Cambio 2 — Las existencias no vienen desglosadas por bodega
- Antes: "Existencias disponibles por bodega"
- Después: "Existencias disponibles en las bodegas habilitadas para e-commerce"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/ecommerce_requests_controller.rb:210` (agencias e-commerce), `:250-260` (un solo valor `stock` por item, sin desglose)
- Confianza: alta

### Pendiente
- "…un propagador de pedidos que traduce los pedidos de WooCommerce al formato de Zauru" — el sincronizador de catálogo se invoca por URL externa (`app/models/woocommerce_items_sync.rb:71`, credencial `woocommerce_item_syncher`) y no hay código de propagación de pedidos en `app/`; la integración vive fuera del repo. Conservado.

## docs/e-commerce/api-obtener-credenciales-por-url.md — SIN_CAMBIOS

### Verificado sin cambios
- Autenticación propia con `auth_token` y exclusión del token estándar — `app/controllers/ecommerce/ecommerce_requests_controller.rb:9`, `:70-73`
- `ECOMMERCE_AUTH_TOKEN` como valor esperado — `app/controllers/ecommerce/ecommerce_requests_controller.rb:71`
- "Se busca una variable `ecommerce_production_url`" para ambos parámetros (producción y pruebas) — `app/controllers/ecommerce/ecommerce_requests_controller.rb:74-78`
- Entidad → `ecommerce_requests_user_id` → `email` y `authentication_token` — `app/controllers/ecommerce/ecommerce_requests_controller.rb:80-87`
- Error `{"error": "User not found"}` con 404 — `app/controllers/ecommerce/ecommerce_requests_controller.rb:91-97`
- URL del endpoint — `config/routes.rb:1227`

## docs/e-commerce/configuracion-avanzada-del-modulo-de-e-commerce.md — CORREGIDO

### Verificado sin cambios
- Pantalla `/ecommerce/ecommerce_settings/new` — `config/routes.rb:1224`, `app/views/ecommerce/ecommerce_settings/new.html.erb:3`
- Métodos de pago/plazos activos; agencias no virtuales, activas, bodega y e-commerce; vendedores activos; usuarios activos con suscripción y permiso `ecommerce_requests` — `app/controllers/ecommerce/ecommerce_settings_controller.rb:12-25`
- Booleanos guardados como `"1"`/`"0"` y registro del `creator` — `app/controllers/ecommerce/ecommerce_settings_controller.rb:111-156`, `:117`
- Variables `ecommerce_production_url` y `ecommerce_tests_url` — `app/controllers/ecommerce/ecommerce_settings_controller.rb:38-39`, `:158-188`
- "Sin endpoints JSON para la configuración" — `config/routes.rb:1224` (`only: [:new, :create]`) y `app/controllers/ecommerce/ecommerce_settings_controller.rb:207-209`

### Cambio 1 — El método de pago es un valor por omisión
- Antes: "El método de pago que se asignará automáticamente al pago…"
- Después: "…siempre que el pedido no indique un método de pago propio"
- Clasificación: CONDICIONAL
- Evidencia: `app/models/ecommerce_request.rb:627-633`
- Confianza: alta

### Cambio 2 — "Forzar que los pedidos requieran envío" actúa sobre la orden, no bloquea su creación
- Antes: "todos los pedidos … requerirán que se generen envíos entre bodegas antes de poder crear la orden de venta"
- Después: "todas las órdenes de venta generadas … quedarán marcadas como que requieren envío, aunque la bodega de origen y la de destino sean la misma"
- Clasificación: INCORRECTO
- Evidencia: `app/models/ecommerce_request.rb:593`, `:603` (solo asigna `needs_delivery`), `app/views/sales/orders/_form.html.erb:282` (misma marca "NeedsDelivery")
- Confianza: alta

### Cambio 3 — Falta el tercer interruptor de la pantalla
- Antes: (sin sección)
- Después: sección "Entregar automáticamente los envíos de abastecimiento" (`ecommerce_auto_deliver_stock_shipments`)
- Clasificación: INCOMPLETO
- Evidencia: `app/views/ecommerce/ecommerce_settings/new.html.erb:46`, `app/controllers/ecommerce/ecommerce_settings_controller.rb:35`, `:127-140`, `app/models/ecommerce_request.rb:322`, `:428-430`, `app/models/shipment.rb:583-598`
- Confianza: alta

## docs/e-commerce/configuracion-de-woocommerce-para-conectarlo-con-zauru.md — SIN_CAMBIOS

### Verificado sin cambios
- Paso del NIT: Zauru exige `tin` en el bloque `client` del API de e-commerce — `app/models/ecommerce_request.rb:29`, `:34-37`
- Unidad de medida sincronizada: Zauru expone `measurement_unit` — `app/controllers/ecommerce/ecommerce_requests_controller.rb:301`, `:327`
- Clave de API REST de WooCommerce (`ck_`/`cs_`) con permiso lectura/escritura — `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:34`, `:45`

### Pendiente
- Comportamiento de los plugins de WordPress (flexible-checkout-fields, woocommerce-unit-of-measure, WP Mail SMTP) — no verificable en `../baculo`; conservado.

## docs/e-commerce/creacion-de-orden-o-pedido-con-el-api.md — CORREGIDO

### Verificado sin cambios
- Bloques `client` (obligatorio) y `order` (obligatorio) — `app/models/ecommerce_request.rb:25`, `:29`, `:69`
- `raw_params` y `original_request` como parámetros aceptados — `app/controllers/ecommerce/ecommerce_requests_controller.rb:474-476`
- Detección de duplicados por `id` de la solicitud original y mensaje "Request with ID N already exists" con 422 — `app/models/ecommerce_request.rb:18-19`, `:220-230`, `app/controllers/ecommerce/ecommerce_requests_controller.rb:154-157`
- Campos de la respuesta (`zid`, `entity_id`, `user_id`, `completed`, `completed_at`, `invoices_count`, `shipments_count`, `raw_errors`, `original_request`, `original_request_id`) — `db/schema.rb:1428-1447`
- Creación responde 201 con la solicitud — `app/controllers/ecommerce/ecommerce_requests_controller.rb:151-153`

### Cambio 1 — `reference` es obligatorio si se envía el bloque de pago
- Antes: "el pago (__opcional__)"
- Después: "…(__opcional__; si lo incluye, el campo `reference` es obligatorio)"
- Clasificación: INCOMPLETO
- Evidencia: `app/models/ecommerce_request.rb:134-136`
- Confianza: alta

### Cambio 2 — Los valores sin comillas no son solo dos
- Antes: "solo hay 2 campos que no están dentro de dobles comillas … y son item_id y quantity"
- Después: "los valores numéricos van sin dobles comillas (`item_id`, `quantity`, `unit_price` y `extra_discount`)"
- Clasificación: INCORRECTO
- Evidencia: `app/models/ecommerce_request.rb:82-100`, `:111-113`; el propio ejemplo del documento envía `unit_price` y `extra_discount` sin comillas
- Confianza: alta

### Cambio 3 — Actualizar una solicitud no devuelve el JSON de la solicitud
- Antes: "Esto devolverá un JSON similar a este: { … }"
- Después: "…código de estado HTTP `204 No Content` (sin cuerpo) … `422 Unprocessable Entity` si los datos no son válidos"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/ecommerce_requests_controller.rb:163-175` (`head :no_content` en `:169`)
- Confianza: alta

## docs/e-commerce/gestion-de-sincronizaciones-woocommerce.md — CORREGIDO

### Verificado sin cambios
- Ruta y columnas del listado (activo, URL, frecuencia, agencia, fechas) — `config/routes.rb:1231`, `app/views/ecommerce/woocommerce_items_syncs/index.html.erb:10-17`
- `creator_id` y `updater_id` al crear/editar — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:57-58`, `:77`
- Editar/eliminar/activar — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:75-101`, `app/models/woocommerce_items_sync.rb:32`
- "Usuario autorizado" limitado a la operación `get_items_for_ecommerce`, activos con suscripción activa — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:153-158`, `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:8`
- Listas de precios activas, etiqueta y agencia — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:160`, `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:75`, `:86`
- Mensajes de éxito y alerta al forzar sincronización — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:108-114`
- Eliminar responde 204 — `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:99`

### Cambio 1 — Imágenes a publicar es un número, no NONE/ONE_IMAGE
- Antes: "Imágenes a publicar (`images_to_publish`): NONE o ONE_IMAGE"
- Después: "cantidad de imágenes … (`0` = ninguna; de `1` a `5` = se publica la imagen principal)"
- Clasificación: INCORRECTO
- Evidencia: `app/views/ecommerce/woocommerce_items_syncs/_form.html.erb:63` (select 0..5), `db/schema.rb:4654` (integer), `app/models/woocommerce_items_sync.rb:59`
- Confianza: alta

### Cambio 2 — Ejemplo de creación con valor inválido
- Antes: `-d "woocommerce_items_sync[images_to_publish]=ONE_IMAGE"`
- Después: `-d "woocommerce_items_sync[images_to_publish]=1"`
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb:4654`, `app/models/woocommerce_items_sync.rb:59`
- Confianza: alta

### Cambio 3 — Forzar sincronización no devuelve `{"status":"ok"}`
- Antes: `{"status": "ok"}`
- Después: "204 No Content (sin cuerpo) … si falla, `422` con `{"error":"Sync failed"}`"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:110`, `:113`
- Confianza: alta

### Cambio 4 — Actualizar una sincronización no devuelve el JSON de la sincronización
- Antes: "Esto devolverá un JSON similar a este: { … }"
- Después: "204 No Content (sin cuerpo) … 422 si los datos no son válidos"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:80-87` (`head :no_content` en `:82`)
- Confianza: alta

### Cambio 5 — `new.json` no devuelve una sincronización existente
- Antes: JSON con `id: 12`, `site_url`, credenciales, etc.
- Después: "JSON con la configuración nueva y vacía (sin datos de conexión)"
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:33-40`
- Confianza: alta

### Cambio 6 — Nombre de método interno en el texto
- Antes: "Esto ejecuta el método `synchronize_woocommerce` inmediatamente."
- Después: "Esto lanza la sincronización de inmediato."
- Clasificación: DESACTUALIZADO (texto interno, no interfaz)
- Evidencia: `app/controllers/ecommerce/woocommerce_items_syncs_controller.rb:105`
- Confianza: alta

### Pendiente
- Destino real de la sincronización: el envío se hace a un servicio externo (credencial `woocommerce_item_syncher`) — `app/models/woocommerce_items_sync.rb:35-40`, `:71`; no verificable dentro del repo. Conservado el texto funcional.
