# Lote webapps-1

Documentos: `docs/webapps/index.md`, `incrustar-webapps.md`, `graphql.md`, `estructura-de-documentos.md`.

Nota: `git -C ../baculo status --short` muestra `M db/structure.sql`; no proviene de este lote (solo lecturas). No se tocó.

## docs/webapps/index.md — CORREGIDO

### Verificado sin cambios
- Módulo Webapps y menú: `app/views/layouts/_navigation.erb:239-244`, `config/routes.rb:1239,1252`.
- "Variables para Webapps (una variable con un valor)": `config/routes.rb:1279`, `app/views/apps/index.html.erb:8`.
- Enlaces a Netlify/Netlify Functions/identidad: contenido externo, no verificable en código; se conserva.

### Cambio 1 — El nombre "webapps_dbs" no existe
- Antes: "...: webapp_vars y webapps_dbs".
- Después: "...: webapp_vars y las Tablas dinámicas (WebApp Tables)".
- Clasificación: OBSOLETO
- Evidencia: `config/routes.rb:1253-1265` (solo `webapp_tables`), `app/views/apps/index.html.erb:9` (`t('Tables')`), `app/views/apps/webapp_tables/index.html.erb:1`; `rg "webapps_dbs"` sin resultados en `../baculo`.
- Confianza: alta

### Cambio 2 — Corrección ortográfica
- Antes/después: "a traves"→"a través", "un sin fin"→"un sinfín", "teconlogías"→"tecnologías", "orquestrar"→"orquestar", "de como crear"→"de cómo crear", "serverles"→"serverless", "provedores"→"proveedores".
- Clasificación: INCORRECTO
- Evidencia: ortografía; no altera el sentido ni las afirmaciones funcionales.
- Confianza: alta

### Pendiente
- "Todas las llamadas GET ... no tienen restricción CORS ... pero todas las llamadas POST, PUT y DELETE si tienen CORS habilitado por lo que hay que hacer estas llamadas desde una función serverless lambda" — `config/initializers/cors.rb:10,13` permite `origins '*'` con `options,get,post,patch,put`, lo que contradice la necesidad de una lambda para POST/PUT (DELETE no está listado). La redacción es ambigua y el consejo tiene implicación de seguridad: se conserva y se deja a revisión humana.
- "utilizar tableau (el módulo de análisis)" — `tableau` solo aparece en comentarios de `db/structure.sql:4400`; existe el namespace `analysis` (`config/routes.rb:1122-1132`). No se pudo determinar si "tableau" es el nombre del módulo o una herramienta externa; se conserva.

## docs/webapps/incrustar-webapps.md — CORREGIDO

### Verificado sin cambios
- "Nueva Webapp": `app/views/apps/webapps/index.html.erb:4` (`action_add_link "Webapp"` → `app/helpers/application_helper.rb:249`, clave `NewWebapp`); título `app/views/apps/webapps/new.html.erb:1`.
- URLs de las 4 capturas: `/apps/webapps` (`config/routes.rb:1252`), `/apps/webapps/new` (idem), `/apps/webapps_permissions/:id/edit` (`config/routes.rb:1269`), `/apps/webapps/:id` (idem).
- El campo `code` se guarda y se renderiza como HTML de la webapp: `app/views/apps/webapps/_form.html.erb:14-21`, `app/views/apps/webapps/show.html.erb:6`, `app/controllers/apps/webapps_controller.rb:44-52,74`.

### Cambio 1 — Falta indicar dónde se pega el código de incrustación
- Antes: "Luego presionamos "Nueva Webapp" y registramos la información."
- Después: "...: escribimos el nombre y pegamos el código de incrustación en el campo "Código"."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/apps/webapps/_form.html.erb:4,14,24` (campos Nombre, Código, Notas), `app/views/apps/webapps/show.html.erb:6`.
- Confianza: alta

### Cambio 2 — El paso de permisos solo aplica a usuarios no administradores
- Antes: "Al guardar tenemos que hacer un último paso y es darnos permisos para que nos aparezca en el listado de webapps"
- Después: "Si su usuario no es administrador, al guardar hace falta un último paso: entrar a WebApps > Permisos, marcar la casilla de la webapp para su rol y presionar "Actualizar", para que aparezca en el listado de webapps"
- Clasificación: CONDICIONAL / INCOMPLETO
- Evidencia: `app/controllers/apps/webapps_controller.rb:14-21,81-83` (admin ve todas; otros roles filtran por `webapps_permissions`); `app/views/apps/index.html.erb:4` (`Permisos`); `app/views/apps/webapps_permissions/edit.html.erb:24,34` (casilla por rol y botón `t("Update")`).
- Confianza: alta

### Cambio 3 — Ortografía
- Antes/después: "accesar"→"acceder".
- Clasificación: INCORRECTO
- Evidencia: ortografía.
- Confianza: alta

## docs/webapps/graphql.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú WebApps > GraphQL: `app/views/layouts/_navigation.erb:239,244`, `app/views/apps/index.html.erb:6`.
- Token de 5 días: `app/controllers/apps/graphql_controller.rb:46` (`+ 5 * 24 * 60 * 60`).
- Contenido mostrado (token, expiración, URL): `app/views/apps/graphql/index.html.erb:9,17,25`.
- Endpoint `GET /apps/graphql.json`: `config/routes.rb:1267-1268`, acción `token` en `app/controllers/apps/graphql_controller.rb:23-33`.
- JSON del ejemplo (`status`, `message`, `token`, `expires`, `expiresMsg`, `graphqlUrl`): `app/controllers/apps/graphql_controller.rb:26-33`; formato de `expiresMsg`: línea 52.
- Encabezado `Authorization: Bearer` contra el endpoint GraphQL: servidor externo (Hasura, `ENV['GRAPHQL_URL']`, `app/controllers/apps/graphql_controller.rb:44`); no verificable en este repositorio, se conserva.

### Pendiente
- Ninguno.

## docs/webapps/estructura-de-documentos.md — CORREGIDO

### Verificado sin cambios
- Listado de tipos (Contratos, Órdenes de compra, Facturas, Envíos, Transacciones, Casos): `app/views/apps/documents_structures/index.html.erb:4-9`; rutas `config/routes.rb:1270-1277`.
- Endpoints `.json` por tipo: `config/routes.rb:1271-1276`.
- Salida `{type, required, default}`: `app/controllers/apps/documents_structures_controller.rb:17,43,74,104,138,166` (`required: !column.null`).
- Ejemplo de Contratos coincide con el esquema: `db/schema.rb` tabla `contracts` (`reference`, `taxable` default true null false, `payee_id` null false, `infinite` default false null false).
- Ejemplo de Órdenes de compra (`payee_id` obligatorio): `db/schema.rb` tabla `purchase_orders`.

### Cambio 1 — `payee_id` no es obligatorio en Facturas, Envíos y Transacciones
- Antes: `"payee_id": { "required": true, ... }` en los tres ejemplos.
- Después: `"required": false`.
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb` `invoices.payee_id` (bigint sin `null: false`), `shipments.payee_id`, `entries.payee_id`; `app/controllers/apps/documents_structures_controller.rb:74,104,138`.
- Confianza: alta

### Cambio 2 — El ejemplo de Casos muestra un campo inexistente
- Antes: `"payee_id": { "type": "integer", "required": true, "default": null }`.
- Después: `"client_id": { "type": "integer", "required": true, "default": null }`.
- Clasificación: INCORRECTO
- Evidencia: `db/schema.rb` tabla `cases` no tiene `payee_id` y sí `client_id` (null false); en `app/models/case.rb` `payee_id` solo aparece como clave de hashes (líneas 444, 500, 521), no como columna; `app/controllers/apps/documents_structures_controller.rb:163-166`.
- Confianza: alta

### Cambio 3 — Título
- Antes: "### Ordenes de Compra"; Después: "### Órdenes de Compra".
- Clasificación: INCORRECTO (ortografía)
- Evidencia: `app/views/apps/documents_structures/index.html.erb:5` (`t('PurchaseOrders')`).
- Confianza: alta

### Pendiente
- Ninguno.
