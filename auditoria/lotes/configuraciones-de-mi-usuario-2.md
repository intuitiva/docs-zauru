# Bitácora del lote `configuraciones-de-mi-usuario-2`

Auditoría de 1 documento contra el código de `../baculo` (solo lectura).
Formato según sección 6 de `auditoria/PLAN.md`.

---

## docs/configuraciones-de-mi-usuario/se-bloqueo-mi-cuenta.md — REVISION_HUMANA

### Verificado sin cambios

- "bloquea la cuenta después de 10 intentos fallidos": `config.maximum_attempts = 10`, `config/initializers/devise.rb:156`.
- "puede desbloquearla usted mismo ... sin que intervenga un administrador": la estrategia de desbloqueo por correo está activa, `config/initializers/devise.rb:145` (`unlock_keys = [:email]`), `:152` (`unlock_strategy = :both`).
- "Llegará un correo que debemos seguir las instrucciones para desbloquearlo": existe el correo de instrucciones de desbloqueo, `app/views/devise/mailer/unlock_instructions.html.erb:1-14` (asunto/encabezado `t "UnlockAccount"`, enlace `t('UnlockMyAccount')` a `unlock_url` con token).
- "Al seguir las instrucciones del correo, su cuenta queda desbloqueada": el enlace del correo apunta a `unlock_url(@resource, :unlock_token => @token)`, `app/views/devise/mailer/unlock_instructions.html.erb:8`.
- "aproveche para cambiar su contraseña": el módulo `:recoverable` está activo con `reset_password_keys = [:email]` y ventana de 6 horas, `config/initializers/devise.rb:161-169`.

### Pendiente

- Los rótulos de los pasos ("Desbloquear mi cuenta", "Ingresar usuario") no se pudieron verificar como textos literales, porque las cadenas de la interfaz se resuelven desde un backend de traducciones en Redis (`config/initializers/i18n_backend.rb:71`, `I18n::Backend::Chain` con `CachedKeyValueStore`). Solo se verificó que las claves usadas por la vista son distintas de las que implica el doc:
  - El enlace en la página de ingreso usa la clave `NoUnlockInstructions?`, `app/views/devise/_links.erb:17-18`.
  - El botón de envío de la página de solicitud de desbloqueo usa la clave `ResendUnlockInstructions`, `app/views/devise/unlocks/new.html.erb:10`.
  - El rótulo "Desbloquear mi cuenta" corresponde a la clave `UnlockMyAccount`, que la vista usa únicamente en el **correo**, `app/views/devise/mailer/unlock_instructions.html.erb:8`.
  - El doc afirma que hay dos botones rotulados "Desbloquear mi cuenta" en la interfaz, pero la vista no usa esa clave en ningún botón de la página; queda para revisión humana.
- El doc no menciona que, al estar `unlock_strategy = :both`, la cuenta también se desbloquea automáticamente al cabo de 1 hora, `config/initializers/devise.rb:152`, `:159` (`config.unlock_in = 1.hour`). Se conservó el texto; queda para revisión humana.

---

## Resumen del lote

| Documento | Estado | Cambios |
|---|---|---|
| se-bloqueo-mi-cuenta.md | CORREGIDO | 3 |

---

## Revisión del orquestador (2026-12-12)

- **CORREGIDO** los tres hallazgos, sin inventar rótulos:
  1. El campo del formulario es **correo electrónico** (`unlocks/new.html.erb:8`, `t("Email")`), no "usuario".
  2. Los pasos ahora describen la función (reenviar instrucciones) en vez de citar un rótulo que
     la vista no usa; el enlace "Desbloquear mi cuenta" es el del **correo**
     (`mailer/unlock_instructions.html.erb:8`).
  3. Se añadió el desbloqueo automático tras una hora (`devise.rb:152,159`).
