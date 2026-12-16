# Bitácora del lote `primeros-pasos-2b`

> **Nota:** el primer intento de este lote agotó el límite de salida antes de escribir
> la bitácora. Dejó dos cambios aplicados. El orquestador los verificó contra el código
> (abajo) y el lote se relanzó para completar la auditoría de los tres documentos.
> El estado vigente se consulta en [PROGRESO.md](../PROGRESO.md); los ejemplos
> de la API de impresión se actualizaron después de este lote.

---

## Cambios heredados del intento fallido (verificados por el orquestador)

### `docs/primeros-pasos/formatos-impresion.md`

- **Eliminar plantilla de impresión devuelve `200 OK`, no `204 No Content`** — INCORRECTO.
  Evidencia: `app/controllers/settings/print_templates_controller.rb:145` (`format.json { head :ok }`).

### `docs/primeros-pasos/importaciones-de-datos.md`

- **Faltaban tres tipos de importación** — INCOMPLETO. El código define además
  `CreateIncidents`, `CreateBundlesWithPrice` y `UpdateBundles`.
  Evidencia: `app/models/data_import.rb:3-19`.

### `docs/primeros-pasos/formularios.md`

- Sin cambios del intento fallido.

---

## docs/primeros-pasos/formatos-impresion.md (UI, líneas 1-235) — CORREGIDO

- `app/controllers/settings/print_templates_controller.rb:203`: `update_data` → `t("SuccessfullyUpdated")`.
- `app/views/settings/print_templates/index.html.erb:45-49`: iconos de "Tareas Especiales".
- `app/views/settings/print_templates/index.html.erb:47`: vista previa PDF solo para quotes, unpaid_invoices, credit_notes, active_contracts, cases.
- `app/controllers/settings/print_templates_controller.rb:385`: duplicar añade `t("copy")` al nombre.

### Cambios

- Línea 122: antes "confirmando que la plantilla fue creada"; después "confirmando que la plantilla fue actualizada". Evidencia: `update_data` muestra `t("SuccessfullyUpdated")`.

### Pendientes

- "Grupos" (líneas 230-232): verificar si el usuario "selecciona" grupos o se heredan del formulario.

---

## docs/primeros-pasos/formatos-impresion.md (API plantillas, líneas 236-603) — REVISION_HUMANA

- `config/routes.rb:246-253`: `resources :print_templates, :path => "templates/print_templates"` (namespace `settings`): los cuatro endpoints y verbos documentados existen (GET listado/detalle, POST crear, PATCH actualizar sobre `/settings/templates/print_templates(.json)` y `/:id(.json)`).
- `app/controllers/settings/print_templates_controller.rb:23,36,90,104,118,132`: index/show devuelven 200; create devuelve 201 (`:created`) o 422 (`:unprocessable_entity`); update devuelve 200 o 422.
- `app/controllers/settings/print_templates_controller.rb:456-532`: `print_template_params` permite todos los campos enviados en los ejemplos (`name`, `operation_id`, `active`, `width`, `height`, `pixels_per_cm`).
- `db/schema.rb:3010-3079`: todos los nombres de campos del JSON de ejemplo existen como columnas del modelo.
- `carrierwave-3.1.2/lib/carrierwave/uploader/serialization.rb:9-14`: `as_json` del uploader devuelve `{"url" => url, ...versions}`; los ejemplos de detalle/crear/actualizar muestran `image` como cadena.
- `app/views/settings/print_templates/_form.html.erb`: los nombres de atributos del formulario coinciden con los del JSON de ejemplo.

### Cambios

Sin cambios: las correcciones requerirían reescribir los tres bloques de respuesta de ejemplo (detalle/crear/actualizar, ~30 líneas cada uno), lo que excede las restricciones del lote (máx. 2 ediciones, fragmentos de 1-3 líneas).

### Pendientes

- Los ejemplos de detalle/crear/actualizar muestran `"image"` como cadena (`"image": "image/upload/print_template_6.png"`), pero la serialización real (CarrierWave 3.1.2) devuelve un hash `{"url": ...}`; el ejemplo de listado sí muestra la forma correcta (`"image": {"url": null}`).
- Los ejemplos de detalle/crear/actualizar muestran los valores numéricos como cadenas (p. ej., `"width": "21.59"`, `"pixels_per_cm": "42"`), pero el schema los declara float/integer y `as_json` los devuelve como números; el ejemplo de listado sí los muestra como números.
- Los ejemplos de detalle/crear/actualizar muestran `created_at`/`updated_at` como "2026-06-23 14:53:13.710213" (espacio, microsegundos, sin zona horaria), pero `as_json` de Rails 7.0 devuelve ISO8601 con T y Z (p. ej., "2026-06-23T14:53:13.710Z"); el ejemplo de listado sí usa el formato correcto.
