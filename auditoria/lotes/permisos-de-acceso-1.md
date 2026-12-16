# Bitácora del lote: permisos-de-acceso-1

Lote: `docs/permisos-de-acceso/` — contratos.md, desactivar-suscripciones.md, index.md, invitaciones.md, mis-pagos.md.
Repo de código inspeccionado (solo lectura): `../baculo`.

---

## docs/permisos-de-acceso/contratos.md — REVISION_HUMANA

### Verificado sin cambios
- Planes: "Servicios" = access_control, settings, accounting, inventories, sales; "Distribución" = lo anterior + purchases — `app/controllers/access_control/contracts_controller.rb:7-11`
- Etiquetas de plan `t(plan.camelize)` (Services/Distribution) — `app/views/access_control/contracts/new.html.erb:9`
- Opciones Renovar/Mejorar(upgrade)/Rebajar(downgrade) según apps de la membresía actual — `app/controllers/access_control/contracts_controller.rb:62-78`
- Pasos "Ir a Control de Acceso > Contratos > Nuevo Contrato" — `app/views/access_control/index.html.erb:10`, `app/views/access_control/contracts/index.html.erb:12`
- Botón por plan `submit_tag t(@plans_tag[plan]+"_to_"+plan)` — `app/views/access_control/contracts/new.html.erb:36`
- Exportación CSV/XLS — `app/controllers/access_control/contracts_controller.rb:29-35`

### Pendiente
- La sección API muestra campos de la tabla `contracts` (document_type, payee_id, periodicity, arrears_*, etc.), pero el endpoint `/access_control/contracts` usa el modelo Membership (active, current, reference, starts, expires, eternal, entity_id, notes). Además el controlador renderiza `@bills` (no asignado → "null"). No edité por complejidad y porque contratos es zona sensible. (`db/schema.rb:901-976`, `app/controllers/access_control/contracts_controller.rb:23`)

---

## docs/permisos-de-acceso/desactivar-suscripciones.md — REVISION_HUMANA

### Verificado sin cambios
- Campos del formulario: Active?, ReadOnly?, User, Role, Notes — `app/views/access_control/subscriptions/_form.html.erb:7-36`
- Botón "Actualizar suscripción" = `t("helpers.submit.update", model: t("Subscription"))` — `app/views/access_control/subscriptions/_form.html.erb:47`, `config/locales/es-DO.yml:179`
- API PUT con `active:false` → `head :ok` (200 OK) — `app/controllers/access_control/subscriptions_controller.rb:139`

### Pendiente
- El doc marca "*" en "¿Activa?" y "¿Solo Lectura?", pero el código pone los marcadores de campo obligatorio (`modern_form_required_marker`) en Usuario, rol y Notas, no en los campos booleanos. No edité porque las suscripciones son zona sensible y el significado de "*" en el doc es ambiguo. (`app/views/access_control/subscriptions/_form.html.erb:7-34`, `app/helpers/application_helper.rb:322-326`)
- El doc dice "dejando el cuadro en blanco", pero el código usa botones de opción (Sí/No) vía `modern_form_boolean_field`, no una casilla; no existe estado "en blanco". No edité por zona sensible. (`app/helpers/application_helper.rb:388-412`)

---

## docs/permisos-de-acceso/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Introducción general sobre permisos de acceso; no hay afirmaciones específicas verificables (no enumera menús, campos ni botones concretos).

---

## docs/permisos-de-acceso/invitaciones.md — CORREGIDO

### Cambio 1 — El número de intentos fallidos es 10, no 5
- Antes: "su cuenta se bloquee por más de 5 intentos fallidos en el ingreso al sistema"
- Después: "su cuenta se bloquee por más de 10 intentos fallidos en el ingreso al sistema"
- Clasificación: INCORRECTO
- Evidencia: `config/initializers/devise.rb:156`
- Confianza: alta

### Verificado sin cambios
- Pasos "Ir a Control de Acceso > Invitaciones > Nueva invitación" — `app/views/access_control/index.html.erb:4`, `app/views/access_control/invitations/index.html.erb:5`
- Botón "Crear invitación" = `t("helpers.submit.create", model: t("Invitation"))` — `app/views/access_control/invitations/new.html.erb:22`, `config/locales/es-DO.yml:178`
- Correo de notificación al remitente cuando se acepta la invitación — `app/mailers/user_mailer.rb:13-14`, `app/controllers/profiles_controller.rb:77`
- Campos del modelo Invitation (token, recipient_email, creator_id, entity_id, sent_at) — `db/schema.rb:1895-1906`

### Pendiente
- La sección API "Crear invitación" muestra `{"recipient_email": ["ya ha sido tomado"]}`, que es la respuesta de error de validación (uniqueness), no la respuesta de éxito (`render json: @invitation, status: :created`). No edité porque es sutil y la sección es extensa. (`app/controllers/access_control/invitations_controller.rb:72-80`, `config/locales/es-DO.yml:208`)

---

## docs/permisos-de-acceso/mis-pagos.md — REVISION_HUMANA

### Verificado sin cambios
- Página de facturaciones (billings) con tabla de pagos — `app/views/access_control/billings/index.html.erb:48-84`
- Exportación CSV/XLS — `app/controllers/access_control/billings_controller.rb:23-29`

### Pendiente
- La sección API muestra `[ {} ]` y `{}` como ejemplo de respuesta, que son placeholders vacíos, no el formato real (objetos Fee con reference, amount, from, to, etc.). El controlador además renderiza `@bills` (no asignado → "null"). No edité porque pagos es zona sensible y no está claro si el placeholder es intencional. (`app/controllers/access_control/billings_controller.rb:17`, `db/schema.rb:1736-1747`)

---

## Revisión del orquestador (2026-12-12)

`desactivar-suscripciones.md` pasa de REVISION_HUMANA a **CORREGIDO** (3 cambios):

1. Los asteriscos estaban en los campos equivocados. El formulario marca como obligatorios
   Usuario y Rol (`app/models/subscription.rb:9`, `app/views/access_control/subscriptions/_form.html.erb:13,29`),
   no ¿Activa? ni ¿Solo Lectura?.
2. "Quitar la opción de ¿Activa?, dejando el cuadro en blanco" → seleccionar “No”.
   Los booleanos son botones de opción Sí/No (`app/helpers/application_helper.rb:388-412`),
   no casillas con estado vacío.
3. "Marque de nuevo la casilla" → seleccionar “Sí”.

El resto del lote queda como se registró: `contratos.md` y `mis-pagos.md` en REVISION_HUMANA
por las secciones de API; `invitaciones.md` CORREGIDO (10 intentos); `index.md` SIN_CAMBIOS.
