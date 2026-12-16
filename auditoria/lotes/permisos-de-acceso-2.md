# Bitácora del lote: permisos-de-acceso-2

Lote: `docs/permisos-de-acceso/` — permisos.md, registros-de-acceso.md, roles.md, suscripciones.md.
Código inspeccionado (solo lectura): `../baculo`. `../baculo` no fue modificado (el único cambio en su árbol, `db/structure.sql`, es anterior a esta sesión: 11-dic 19:13).

---

## docs/permisos-de-acceso/permisos.md — CORREGIDO

### Cambios

1. Paso 3 nuevo (pestaña de la aplicación) + nota de que filas = permisos y columnas = roles.
   - Clasificación: INCOMPLETO
   - Evidencia: `app/views/access_control/permissions/index.html.erb:3-8`, `:24-42`; app por omisión `app/controllers/access_control/permissions_controller.rb:18`
   - Confianza: alta

2. "Términos de Pago": New/Edit/Destroy decían "Método de Pago".
   - Clasificación: INCORRECTO (copiar/pegar)
   - Evidencia: `db/seeds.rb:1206-1212` (controller `payment_terms`); mismo doc Index/Show
   - Confianza: alta

3. API "Obtener permisos": era un arreglo de registros `Permission`; ahora documenta el objeto real (`application`, `roles`, `operations`, `permissions` por rol, `permission_edit`) y el `?id=` como id de aplicación.
   - Clasificación: DESACTUALIZADO
   - Evidencia: `app/controllers/access_control/permissions_controller.rb:29`, `:63-75`, `:18`
   - Confianza: alta

4. API "Actualizar permisos": el PATCH documentado (`permissions: {"op,rol":"1"}`) se rechaza; el cuerpo real es `role_id` + `operation_ids`.
   - Clasificación: INCORRECTO
   - Evidencia: `app/controllers/access_control/permissions_controller.rb:45-58`, `:126-171`, `:249-256`, `:305-307`
   - Confianza: alta

### Verificado sin cambios
- Menú "Control de Accesos" > "Permisos" — `app/views/access_control/index.html.erb:7`
- Botón "Actualizar" = `submit_tag t("Update")` — `app/views/access_control/permissions/index.html.erb:75`
- Mensaje de éxito "espere…" tras guardar — `app/controllers/access_control/permissions_controller.rb:203` (clave `SuccessfullyUpdatedWait`, modelo `Permissions`) y refresco diferido `:202`
- Acciones de la lista existen (index/show/new/edit/destroy/print/voided/export) — `db/seeds.rb:1412-1421`, `:1573-1578`, `:1646-1651`; `payments_controller.rb:262,345` con `config/routes.rb:731-734`

### Pendiente
- "más de 600 permisos distintos" — NO_VERIFICABLE: las operaciones viven en la base (`Operation`), no en el repo; `db/seeds.rb` crea 445 y no es exhaustivo (p. ej. faltan las de `payments`). Se conserva.
- Los literales de la interfaz (pestaña "Ventas", "Actualizar") provienen de Redis; solo se validó la clave (`t(aa.route.camelize)`, `t("Update")`).

---

## docs/permisos-de-acceso/registros-de-acceso.md — CORREGIDO

### Cambios

1. Se retiró la afirmación de que cada clic queda registrado y se conservan 48 horas; ahora indica que no hay movimientos que consultar.
   - Clasificación: INCORRECTO
   - Evidencia: `app/controllers/access_control/access_logs_controller.rb:63` (`@access_logs = []`), `:74-77`; `app/views/access_control/access_logs/index.html.erb:53-61`
   - Confianza: alta

2. Se eliminaron los pasos 3 y 4 ("Seleccionar el usuario" / "Cambiar Usuario" para seleccionarlo): el selector de usuario está desactivado.
   - Clasificación: OBSOLETO
   - Evidencia: `app/views/access_control/access_logs/index.html.erb:29` (`... if false`); sólo queda el botón “Cambiar Usuario” `:33`
   - Confianza: alta

3. Se eliminaron los pasos de fechas y "Se desplegarán todos los movimientos": el controlador no lee fechas ni usuario (todo el filtrado está comentado) y el listado siempre está vacío.
   - Clasificación: OBSOLETO
   - Evidencia: `app/controllers/access_control/access_logs_controller.rb:7-63`
   - Confianza: alta

4. API: el listado devuelve `[]` y el detalle `404` (antes `[{}]` y `{}`).
   - Clasificación: DESACTUALIZADO
   - Evidencia: `app/controllers/access_control/access_logs_controller.rb:67`, `:73-77`
   - Confianza: alta

### Verificado sin cambios
- Menú "Control de Acceso" > "Registros de Acceso" — `app/views/access_control/index.html.erb:8`, `app/views/layouts/_navigation.erb:28`
- Etiquetas "Desde"/"Hasta", botón "Filtrar por fecha" — `app/views/access_control/access_logs/index.html.erb:13-20`
- Rutas de la API — `config/routes.rb:204`
- Capturas y `<figcaption>` conservadas.

### Pendiente
- La función está retirada pero la opción sigue en el menú (página vacía). Recomendación para revisión humana: retirar el enlace del menú o el documento completo cuando se confirme que la funcionalidad no volverá.

---

## docs/permisos-de-acceso/roles.md — CORREGIDO

### Cambios

1. Se agregó la nota de las opciones de CRM en el formulario.
   - Clasificación: INCOMPLETO / CONDICIONAL
   - Evidencia: `app/views/access_control/roles/_form.html.erb:23-27`; `app/controllers/access_control/roles_controller.rb:21-22`
   - Confianza: alta

2. DELETE devuelve `200 OK`, no `204 No Content`.
   - Clasificación: INCORRECTO
   - Evidencia: `app/controllers/access_control/roles_controller.rb:150` (`head :ok`)
   - Confianza: alta

### Verificado sin cambios
- Botón "Nuevo Rol" — `app/views/access_control/roles/index.html.erb:4`, `app/helpers/application_helper.rb:249`
- Campos Nombre y Descripción — `app/views/access_control/roles/_form.html.erb:4`, `:14`
- Botón "Crear Rol" = `t("helpers.submit.create", model: t("Role"))` — `_form.html.erb:35`, `config/locales/es-DO.yml:401`
- Mensaje de éxito y regreso al listado — `app/controllers/access_control/roles_controller.rb:81`, `app/views/access_control/roles/index.html.erb:24`
- Ejemplo JSON (id, name, description, entity_id, timestamps, crm_*) — `app/models/role.rb:38-50`

### Pendiente
- La respuesta real de roles incluye además `operation_ids` (`app/models/role.rb:50-51`); los ejemplos no lo muestran. No se editó: el doc dice "similar".

---

## docs/permisos-de-acceso/suscripciones.md — CORREGIDO

### Cambios

1. "Se le puede asignar un rol a los usuarios hasta que el usuario haya aceptado la invitación" → sólo a quienes ya la aceptaron.
   - Clasificación: INCORRECTO
   - Evidencia: `app/controllers/access_control/subscriptions_controller.rb:177-184`; `app/models/invitation.rb:19-21`
   - Confianza: alta

2. "solo se debe seleccionar el usuario y el rol" → se agregaron los campos que también trae el formulario.
   - Clasificación: INCOMPLETO
   - Evidencia: `app/views/access_control/subscriptions/_form.html.erb:7-41`; defaults `db/schema.rb:4278-4279`
   - Confianza: alta

3. DELETE devuelve `200 OK`, no `204 No Content`.
   - Clasificación: INCORRECTO
   - Evidencia: `app/controllers/access_control/subscriptions_controller.rb:158` (`head :ok`)
   - Confianza: alta

### Verificado sin cambios
- La suscripción crea/actualiza el empleado del usuario — `app/models/subscription.rb:16`, `:78-91`
- Vínculo Rol + invitación aceptada — `app/controllers/access_control/subscriptions_controller.rb:108`, `:186-194`
- "desactivar desde esta misma sección" — `app/models/subscription.rb:33-36`, `app/views/access_control/subscriptions/index.html.erb:44`
- Listado filtrado por estado (`?scope=inactives`) — `app/controllers/access_control/subscriptions_controller.rb:17`, `:24-28`
- Exportación `export.csv` — `config/routes.rb:200-202`, `app/controllers/access_control/subscriptions_controller.rb:45-50`

### Pendiente
- "Eliminar suscripción": `Subscription#destroyable?` es `false` y `before_destroy` aborta (`app/models/subscription.rb:33-36`, `:63-69`); el endpoint responde `200` pero no borra y la interfaz no ofrece borrar (`app/views/access_control/subscriptions/index.html.erb:45`). No se editó la sección: requiere decisión de producto (¿se elimina la sección o se corrige el endpoint?).
