---
title: "Tareas del implementador para conectar WooCommerce y Zauru"
sidebar_label: "Tareas del implementador para conectar WooCommerce y Zauru"
sidebar_position: 9
---

Si le toca a usted dejar conectada una tienda WooCommerce con Zauru, aquí está la lista completa de tareas en el orden en que conviene hacerlas: primero se prepara la tienda y el sincronizador de items, y después el webhook que trae los pedidos de regreso a Zauru. Siga los pasos tal como aparecen y, al final, el catálogo y los pedidos viajarán solos entre ambos sistemas.

## Sincronizador de items

### Habilitar el API REST en WooCommerce

Lo primero que hay que hacer es crear una clave de API para poder enviar información de Zauru en WooCommerce. Para crearlo hay que entrar acá:

![entrar a crear API](/img/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru-1.png)

Luego de ingresar al formulario de "crear clave de API" hay que llenarlo:

![crear API](/img/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru-2.png)

Al crear la clave hay que guardar la clave (un texto como ck_392929303a0d300w) y el secreto (un texto como cs_985577a039b422eed292) porque lo vamos a utilizar luego.

### Configuración del sincronizador de items de Zauru a WooCommerce

Para que la tienda en linea tenga los mismos items que Zauru, con imagen, código, existencias actualizadas, unidad de medida, peso, volumen y precios; utilizamos un software adicional que orquesta la sincronización entre Zauru y WooCommerce. Este software necesita los siguientes parámetros:

1. "URL del sitio de wordpress con woocommerce" (`site_url`): el URL del sitio
2. "REST API key generado" (`rest_api_key`): la clave del API que obtuvimos en el paso anterior (empieza con ck_)
3. "REST API secret generado" (`rest_api_secret`): el secreto del API que obtuvimos en el paso anterior (empieza con cs_)
4. **Usuario de la API** (`api_user_id`): usuario con permisos para la operación `get_items_for_ecommerce` de e-commerce. Su correo identifica la conexión entre Zauru y WooCommerce.
5. El token del usuario que utilizaremos para comunicarnos entre Zauru y WooCommerce. (Se obtiene del usuario de API seleccionado en el paso anterior.)
6. "¿Activa?" (`active`): permite activar o desactivar esta configuración de sincronización sin necesidad de eliminarla.
7. **Calendarizar publicación periódica** (`publish_schedule`): puede ser "Cada hora" (`HOURLY`), "Cada día a las 3AM" (`DAILY_3AM`), "Cada día a las 8AM" (`DAILY_8AM`), "Cada mes, 1er día del mes 6AM" (`MONTHLY_FIRST_6AM`), "Cada domingo a las 9PM" (`EVERY_SUNDAY_9PM`) o "Cada Lunes a las 7AM" (`EVERY_MONDAY_7AM`). El horario corresponde a la zona de Centroamérica (UTC−6).
8. "El ID de la categoría de Woocommerce la cual va a ser la categoría padre de las categorías de Zauru" (`existing_wc_parent_category_for_zauru_categories`): luego de crear la categoría en woocommerce se necesita el ID de la misma para registrarla acá (al ingresar a la categoría se puede ver en el URL)
9. "El ID de la categoría de Woocommerce la cual va a ser la categoría padre de los proyectos de Zauru" (`existing_wc_parent_category_for_zauru_tags`): luego de crear la categoría en woocommerce se necesita el ID de la misma para registrarla acá (al ingresar a la categoría se puede ver en el URL)
10. "El ID de la categoría de Woocommerce la cual va a ser la categoría padre de los proveedores de Zauru" (`existing_wc_parent_category_for_zauru_vendors`): luego de crear la categoría en woocommerce se necesita el ID de la misma para registrarla acá (al ingresar a la categoría se puede ver en el URL)
11. "Que las notas de las categorías de items se conviertan en una categoría padre para la categoría" (`zcategories_notes_as_wc_parent_categories`): si se activa, las notas de categoría de Zauru se tratan como categorías padre en lugar de como notas.
12. "Actualizaciones de categorías simultáneas por cada llamada al API" (`category_updates_per_api_call`): WooCommerce permite actualizar un máximo de 100 en 100, el problema es que a veces el servidor donde está WooCommerce no es tan rápido, por lo que muere en el intento de sincronizar los 100 en un solo batch, la recomendación es bajar este número para que si pasen las categorías.
13. "Actualizaciones de productos normales simultáneas por cada llamada al API" (`product_updates_per_api_call`): WooCommerce permite actualizar un máximo de 100 en 100, el problema es que a veces el servidor donde está WooCommerce no es tan rápido, por lo que muere en el intento de sincronizar los 100 en un solo batch, la recomendación es bajar este número para que si pasen los productos.
14. "Atributos de productos en Woocommerce  a utilizar en el nombre del item de Zauru" (`product_attributes_for_items_with_code_with_attribute_separator`): si en la tienda se van a utilizar productos variables (ver la documentación de woocommerce sobre [productos variables](https://docs.woocommerce.com/document/variable-product/ "Variable Product")) hay que crearlos primero en la woocommerce y luego especificarlos acá, separados por una coma y sin espacios.
15. "Separador en el código del item para identificar el SKU padre en Productos Variables" (`attribute_separator_in_item_code_to_identify_product_variations`): si en la tienda se van a utilizar productos variables, los items de zauru deben de tener un formato en los códigos y un formato en el nombre para que el sincronizador los pueda identificar y sincronizar con WooCommerce. Este separador que uno escoge es un solo caracter que agrupa todos los productos variables basados en la primera parte del código (antes de este separador)
16. **Imágenes a publicar** (`images_to_publish`): con 0 no se sincronizan imágenes (`NONE`); con un valor de 1 a 5 se sincroniza la imagen del producto (`ONE_IMAGE`).
17. "Imágenes en HD" (`hd_images`): si se activa, las imágenes se envían en alta definición (HD) a WooCommerce.
18. **Usar código del proveedor** (`use_vendor_code_instead_of_item_code`): si se activa, el SKU sincronizado usa el código del proveedor (`vendor_code`).
19. "Listado de Precios" (`price_list_id`): permite especificar una lista de precios específica para usar en la sincronización, en lugar de la lista de precios de la agencia predeterminada. Se selecciona de las listas de precios activas de la entidad.
20. **Forzar la publicación de un proyecto** (`tag_id`): si se selecciona un proyecto, solo se sincronizan los artículos y paquetes asignados a ese proyecto.
21. "Forzar la publicación de solo 1 agencia" (`agency_id`): si se especifica un ID de agencia, las existencias se tomarán únicamente de esa agencia en lugar de todas las agencias con e-commerce habilitado.
22. "URL de Webhook al anular" (`webhook_url_when_voiding`): URL a la que Zauru enviará una notificación cada vez que se anule una solicitud de e-commerce.


## Publicación de pedidos de WooCommerce a Zauru

### Habilitar un webhook en WooCommerce

La segunda parte de la implementación consiste en decirle a WooCommerce como mandar la información a Zauru, para eso utilizamos los [webhooks](https://docs.woocommerce.com/document/webhooks/).

Para crear el webhook hay que entrar acá:
![nuevo webhook](/img/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru-3.png)

Los datos que hay que ingresar son los siguientes:

![crear webhook](/img/e-commerce/tareas-del-implementador-para-conectar-woocommerce-con-zauru-4.png)


### Configuración del conector de pedidos de WooCommerce a Zauru

Para el envío de pedidos de WooCommerce a Zauru utilizamos un software adicional que recibe los pedidos en "lenguaje WooCommerce" y los traduce a "lenguaje Zauru" para que queden registrados correctamente. Este software necesita los siguientes parámetros:
1. __woocommerce URL:__ el URL del sitio
2. __woocommerce webhook secret:__ el parámetro "Secreto" que llenamos al crear el webhook y que le colocamos "tienda_en_linea_zauru"
3. __woocommerce valid topic:__ el parámetro "Tema" que llenamos al crear el webhook y que le colocamos "Crear Pedido"
4. __zauru user email:__ el correo del usuario que utilizaremos para comunicarnos entre Zauru y WooCommerce
5. __zauru user token:__ el token del usuario que utilizaremos para comunicarnos entre Zauru y WooCommerce
6. __zauru host:__ el URL de Zauru (se puede usar el URL del servidor de pruebas)

Con la clave de API, el sincronizador y el webhook configurados, la integración queda completa: los productos fluyen de Zauru hacia WooCommerce y los pedidos regresan solos como solicitudes de e-commerce. Antes de dar el trabajo por terminado, conviene hacer una compra de prueba y verificar que la orden de venta se genere sin errores.
