# Bitácora del lote `configuraciones-de-mi-usuario-1`

Auditoría de 5 documentos contra el código de `../baculo` (solo lectura).
Formato según sección 6 de `auditoria/PLAN.md`.

---

## docs/configuraciones-de-mi-usuario/cambiar-de-entidad-empresa.md — SIN_CAMBIOS

### Verificado sin cambios

- "no necesita cerrar sesión para pasar de una a otra": cambiar de entidad no requiere cerrar sesión; el selector vive en la barra superior y se renderiza para el usuario autenticado: `app/views/layouts/application.html.erb:96-132` (bloque `@current_user` con `#user_toolbar`), `app/views/layouts/_entity_toolbar.erb:1-7`.
- "En la parte superior derecha de la pantalla puede navegar entre todas las empresas": el toolbar de entidad se renderiza dentro de `#user_toolbar`, en la cabecera (parte superior derecha): `app/views/layouts/application.html.erb:109-132`.
- El botón/opción "Cambiar entidad" existe y enlaza a la página de selección de empresa: `app/views/layouts/_entity_toolbar.erb:3` (`link_to ... t("ChangeEntity") ... edit_company_path`), mostrado solo si `@amount_available_entities > 1` (`app/views/layouts/_entity_toolbar.erb:3`, `app/controllers/application_controller.rb:344-356`).
- "Seleccionamos la empresa a la que deseamos ingresar": en `/company/edit` hay una tabla de membresías con botones de opción por empresa y un botón de envío: `app/views/companies/edit.html.erb:3-31` (`radio_button_tag "selected_entity_id"` por membresía, `submit_tag t("Change")`).
- "queda trabajando en la empresa que eligió": tras guardar la selección, el controlador actualiza `selected_entity_id` y redirige al perfil con la advertencia de entidad seleccionada: `app/controllers/companies_controller.rb:100-123` (`current_user.update_column("selected_entity_id", ...)`, `redirect_to profile_path, notice: t("EntitySelected")`).
- "puede cambiarse de nuevo en cualquier momento desde la misma opción en la parte superior derecha": el toolbar de entidad permanece en la cabecera en cada página: `app/views/layouts/application.html.erb:118-131`.
- figcaption `https://app.zauru.com/company/edit`: coincide con la ruta singular `resource :company, :only => [:show, :edit, :update]` (`config/routes.rb:79`), que genera `/company/edit`.

### Pendiente

- "navegar entre todas las empresas inscritas en el sistema": el selector solo muestra empresas con membresía `current: true, active: true` del usuario (`app/controllers/companies_controller.rb:36-43`), no "todas las empresas inscritas". La redacción es ambigua; se conservó el texto porque la frase anterior ("Si su usuario tiene acceso a varias empresas") ya acota el alcance.

---

## docs/configuraciones-de-mi-usuario/cambiar-mi-contrasena.md — SIN_CAMBIOS

### Verificado sin cambios

- "Presionar el botón de 'Editar perfil'" (recuadro `/profile`): en `/profile` hay un botón "Editar perfil" que lleva a la edición del perfil: `app/views/profiles/show.html.erb:46-48` (`link_to ... t('EditProfile'), {:controller => "profiles", :action => "edit"}`), ruta `resource :profile` (`config/routes.rb:71-74`).
- "Presionar el botón de 'Cambiar contraseña'" (recuadro `/profile/edit`): en `/profile/edit` hay un enlace "Cambiar contraseña" que lleva al formulario de cambio de contraseña: `app/views/profiles/edit.html.erb:87` (`link_to ... t("ChangePassword"), edit_password_profile_path`), ruta `get :edit_password` (`config/routes.rb:72`).
- "Colocar antigua contraseña / Nueva contraseña / Confirmar nueva contraseña" (recuadro `/profile/edit_password`): el formulario tiene los tres campos: `app/views/profiles/edit_password.html.erb:6` (`f.label :old_password, t("OldPassword")`), `:15` (`f.label :password, t("NewPassword")`), `:22` (`f.label :password_confirmation, t("ConfirmNewPassword")`); ruta `patch :update_password` (`config/routes.rb:73`).
- "su nueva contraseña queda activa para el próximo ingreso": tras validar la contraseña anterior y que la nueva coincida con la confirmación, el controlador asigna la nueva contraseña, la guarda y vuelve a iniciar sesión con ella: `app/controllers/profiles_controller.rb:126-146` (`current_user.valid_password?(params[:profile][:old_password])`, `current_user.password = params[:profile][:password]`, `sign_in current_user, :bypass => true`, `redirect_to edit_profile_path, notice: t('PasswordUpdated')`).
- "Zauru tiene un proceso para restablecerla": existe el flujo de recuperación de contraseña: `app/views/devise/passwords/new.html.erb` (formulario de correo), `app/views/devise/passwords/edit.html.erb` (formulario de nueva contraseña), `app/views/devise/_links.erb:9-11` (enlace "Olvidé mi contraseña"), configuración `:recoverable` con `reset_password_keys = [:email]` y ventana de 6 horas (`config/initializers/devise.rb:161-166`).

### Pendiente

- Los textos exactos de las etiquetas ("antigua contraseña", "Nueva contraseña", "Confirmar nueva contraseña", "Editar perfil", "Cambiar contraseña") no se pudieron verificar en los archivos YAML de traducciones, porque las cadenas de la interfaz se resuelven desde un backend de traducciones en base de datos/Redis (`config/initializers/i18n_backend.rb:71`, `I18n::Backend::Chain` con `CachedKeyValueStore`); solo se verificó que las claves (`OldPassword`, `NewPassword`, `ConfirmNewPassword`, `EditProfile`, `ChangePassword`) existen y se usan en las vistas citadas.

---

## docs/configuraciones-de-mi-usuario/index.md — SIN_CAMBIOS

### Verificado sin cambios

- "Obtener perfil del usuario actual" (`GET /profile.json`): el controlador responde JSON con `profile` y `memberships`: `app/controllers/profiles_controller.rb:23-26` (`format.json { render json: {profile: @profile, memberships: @memberships.as_json(:include => [:entity])} }`), ruta `resource :profile` (`config/routes.rb:71`).
- "Actualizar perfil del usuario" (`PATCH /profile.json`): el controlador actualiza el perfil y responde `head :ok`: `app/controllers/profiles_controller.rb:105-117` (`format.json { head :ok }`), parámetros permitidos `name, mobile_phone, address, birthday, gender, time_zone, language` (`app/controllers/profiles_controller.rb:163-173`).
- "Obtener datos de la empresa" (`GET /company.json`): el controlador responde JSON con la entidad: `app/controllers/companies_controller.rb:12-20` (`format.json { render json: @entity }`), ruta `resource :company` (`config/routes.rb:79`).
- "Cambiar entidad seleccionada" (`PATCH /company.json` con `selected_entity_id`): el controlador valida y actualiza la entidad seleccionada y responde `head :ok`: `app/controllers/companies_controller.rb:90-133` (`params[:selected_entity_id]`, `format.json { head :ok }`).
- Autenticación por encabezados `X-User-Email` / `X-User-Token`: el modelo de usuario usa `acts_as_token_authenticatable` (`app/models/user.rb:4`, gem `simple_token_authentication` en `Gemfile:12`), y el propio código de la app usa esos encabezados para llamadas autenticadas (`app/models/deliverable_report/pdf_mailing.rb:61-62`, `app/models/case.rb:551-552`).

### Pendiente

- La respuesta de los `PATCH` se muestra en el doc como un bloque ```json { } ```. En el código, ambos `PATCH` responden `head :ok` (HTTP 200 con cuerpo vacío), no un objeto JSON `{}`: `app/controllers/profiles_controller.rb:111` y `app/controllers/companies_controller.rb:123`. Se conservó el texto porque el doc lo presenta como "un JSON similar a este" (aproximación), pero la respuesta real es un cuerpo vacío; queda para revisión humana.
- La frase introductoria "Estas tareas son:" (`docs/.../index.md:9`) queda sin lista de tareas: en el documento se salta directamente al encabezado "## API". Se conservó el texto; es un asunto de estructura, no verificable contra el código.

---

## docs/configuraciones-de-mi-usuario/ingresar-a-zauru.md — CORREGIDO

### Verificado sin cambios

- "Para accesar a Zauru escribimos en el URL de nuestro navegador": la página de ingreso es la sesión de Devise, `app/views/devise/sessions/new.html.erb:5` (formulario `session_path`), ruta `get '/login', :to => "devise/sessions#new"` (`config/routes.rb:28`).
- "Colocamos nuestro usuario" / "Colocamos nuestra contraseña": el formulario de ingreso tiene campos de correo y contraseña: `app/views/devise/sessions/new.html.erb:10-15` (`f.label :email, t("Email")`, `f.label :password, t("Password")`).
- "El sistema va a cambiar el URL para redirigirlos a nuestro autorizador de oAuth": la raíz no autenticada redirige a `/users/auth/zauru`, y el proveedor OmniAuth "zauru" se configura contra el autorizador externo: `config/routes.rb:19-25` (`root :to => redirect('/users/auth/zauru?locale=es')`), `config/initializers/devise.rb:214` (`config.omniauth :zauru, ...`), enlace "Sign in with id.zauru.com" (`app/views/devise/_links.erb:21-24`).
- "El CRM va a redirigir al mismo autorizador": el enlace al CRM apunta a una URL externa configurable (`ENV['ZAURU_CRM_URL']`), `app/views/layouts/_navigation.erb:252`.

### Cambio 1 — Corrección ortográfica "nevegador" → "navegador"

- Antes: "> Si se desea agregar como sitio favorito del nevegador a Zauru, entrar al perfil (app.zauru.com) y hasta ese momento guardar el favorito"
- Después: "> Si se desea agregar como sitio favorito del navegador a Zauru, entrar al perfil (app.zauru.com) y hasta ese momento guardar el favorito"
- Clasificación: INCORRECTO (errata; "nevegador" no existe, la palabra correcta es "navegador").
- Evidencia: corrección ortográfica; no hay evidencia de código que la respalde porque es un error tipográfico, no una afirmación de la interfaz.
- Confianza: alta

### Confirmado (2026-12-15, revisión humana)

Las dos afirmaciones sobre el autorizador externo se verificaron contra el código del
autorizador (`../cirio-oauth`, servicio de `id.zauru.com`) y el usuario las confirmó.
Se conservó el texto.

- "Es necesario que se ingrese a app.zauru.com y no a id.zauru.com porque el autorizador no va a saber a donde redirigir cuando los autorice": confirmado. El autorizador solo conoce el destino de retorno a partir del parámetro `redirect_uri` de la petición de autorización y lo valida contra la tabla `clientredirects`: `oauth2.js:354-362` (`SELECT * FROM clientredirects WHERE client_id = $1` + `utils.resolveAuthorizedRedirect`), `utils.js:67-102` (solo devuelve una URL si coincide con una registrada), migración `20151102101201-create-clientredirects.js` (`redirect_url` es la clave primaria). Si se entra directo a `id.zauru.com` sin `client_id`/`redirect_uri` no hay destino registrado; tras iniciar sesión, `site.js:106-112` redirige a `returnTo` o a `/account`, nunca al ERP.
- "Si ya están dentro del sistema en el ERP no es necesario salirse y volver a entrar ya que la sesión se mantiene": confirmado. El autorizador mantiene sesión propia en la cookie `authorization.sid` (dominio `id.zauru.com`, store en Redis, `maxAge` 48 h): `app.js:91-104`, `config/index.js:46`. `site.js:70-71` (`exports.loginForm` usa `login.ensureNotLoggedIn()`, «Logged in, return to index») y `oauth2.js:333-334` (`exports.authorization = [login.ensureLoggedIn(), ...]`): si ya hay sesión activa en `id.zauru.com`, el autorizador la reconoce y no pide credenciales de nuevo, así que el CRM reutiliza el mismo usuario y contraseña (SSO).

---

## docs/configuraciones-de-mi-usuario/olvide-mi-contrasena.md — SIN_CAMBIOS

### Verificado sin cambios

- "Zauru tiene un camino sencillo para volver a entrar sin depender de nadie": existe el flujo de recuperación de contraseña de Devise, `config/initializers/devise.rb:161-166` (`config.reset_password_keys = [:email]`, `config.reset_password_within = 6.hours`), formulario en `app/views/devise/passwords/new.html.erb:6-10` (campo de correo + botón `t("SendResetPasswordInstructions")`).
- "Ingresar a: Olvide mi contraseña": el enlace de recuperación "Olvidé mi contraseña" existe en el formulario de ingreso, `app/views/devise/_links.erb:9-11` (`link_to t("ForgotPassword?"), new_password_path(...)`), mostrado solo si `controller_name != 'passwords'` (`app/views/devise/_links.erb:9`).
- "Nos llegará un correo en el cual debemos ingresar nuestra nueva contraseña": el correo de instrucciones de reinicio contiene un enlace para cambiar la contraseña, `app/views/devise/mailer/reset_password_instructions.html.erb:1-16` (enlace `t("EditPassword")` a `edit_password_url`), asunto "Instrucciones de reinicio de contraseña" (`config/locales/devise.es-DO.yml` clave `mailer.reset_password_instructions.subject`).
- "Listo podemos seguir trabajando en zauru": tras cambiar la contraseña desde el enlace del correo, el controlador de Devise actualiza la contraseña y vuelve a iniciar sesión, `app/views/devise/passwords/edit.html.erb:5-12` (formulario `password_path` con `reset_password_token`), mensajes `devise.passwords.updated` (`config/locales/devise.es-DO.yml`).

### Pendiente

- Las líneas "Ingresar a: Olvide mi contraseña / Ingresar a: Usuario / Reiniciar mi contraseña" son ambiguas: solo se pudo verificar la existencia del enlace de recuperación ("Olvidé mi contraseña", `app/views/devise/_links.erb:9-11`) y del formulario de reinicio (`app/views/devise/passwords/new.html.erb`, `app/views/devise/passwords/edit.html.erb`); no se encontró en el código un enlace, campo o botón rotulado exactamente "Usuario" ni "Reiniciar mi contraseña" (las etiquetas provienen de un backend de traducciones en base de datos/Redis, `config/initializers/i18n_backend.rb:71`). Se conservó el texto; queda para revisión humana.

---

## Resumen del lote

| Documento | Estado | Cambios |
|---|---|---|
| cambiar-de-entidad-empresa.md | SIN_CAMBIOS | 0 |
| cambiar-mi-contrasena.md | SIN_CAMBIOS | 0 |
| index.md | SIN_CAMBIOS | 0 |
| ingresar-a-zauru.md | CORREGIDO | 1 |
| olvide-mi-contrasena.md | SIN_CAMBIOS | 0 |

---

## Revisión del orquestador (2026-12-12)

- `index.md` — **CORREGIDO**: las dos llamadas `PATCH` responden `head :ok` (HTTP 200 sin cuerpo), no `{}`. Evidencia: `app/controllers/profiles_controller.rb:111`, `app/controllers/companies_controller.rb:123`.
- `cambiar-de-entidad-empresa.md` — **CORREGIDO**: "todas las empresas inscritas en el sistema" → "las empresas a las que tiene acceso". Evidencia: `app/controllers/companies_controller.rb:36-43` (solo membresías `current: true, active: true`; los no administradores requieren suscripción activa).
