# Bitácora del lote `ventas-2` — gateway

Documento: `docs/ventas/configuraciones/configuraciones-de-gateway.md`.
Verificación realizada por el orquestador (el subagente aplicó los cambios pero no llegó a
escribir su bitácora).

## docs/ventas/configuraciones/configuraciones-de-gateway.md — CORREGIDO

### Cambio 1 — Extensiones de certificado

- Antes: "archivo .pem o .crt".
- Después: "archivo .p12 o .pfx".
- Clasificación: INCORRECTO.
- Evidencia: `app/views/sales/gateway_configs/_form.html.erb:133`
  (`f.file_field :certificate, accept: ".p12,.pfx,application/x-pkcs12"`).
- Confianza: alta.

### Cambio 2 — Campo "CVV requerido"

- Antes: la lista de campos terminaba en "Predeterminado".
- Después: se añade "l. CVV requerido".
- Clasificación: INCOMPLETO.
- Evidencia: `app/views/sales/gateway_configs/_form.html.erb:60-66`
  (fieldset `RequireCVV`, botones Sí/No sobre `require_cvv`).
- Confianza: alta.

### Cambio 3 — Código de respuesta al eliminar

- Antes: "Esto devolverá un JSON similar a este: `{}`".
- Después: "En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).".
- Clasificación: INCORRECTO.
- Evidencia: `app/controllers/sales/gateway_configs_controller.rb:106` (`format.json { head :no_content }`).
- Confianza: alta.

### Pendiente

- Ninguno adicional. El resto de campos y endpoints coincide con
  `app/views/sales/gateway_configs/_form.html.erb` y `app/controllers/sales/gateway_configs_controller.rb`.
