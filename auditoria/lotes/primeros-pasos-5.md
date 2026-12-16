# Lote primeros-pasos-5

## docs/primeros-pasos/items.md — CORREGIDO

### Verificado sin cambios
- Navegación "Configuraciones > Ítems" y alta "Nuevo Ítem" — `app/views/settings/index.html.erb:11`, `app/views/settings/items/index.html.erb:13`, `app/helpers/application_helper.rb:248-250`.
- Casilla "Almacenable", tipos de producto (3), peso en libras y volumen en metros cúbicos — `app/views/settings/items/_form.html.erb:179-191`, `:280`, `:291`, `app/models/item.rb:6`.
- Único campo obligatorio: nombre — `app/models/item.rb:68`, `config/environments/production.rb:113` (belongs_to opcionales).
- Punto de reorden se resalta en rojo al bajar la existencia — `app/views/inventories/stocks/_item.html.erb:2`.
- Nube de etiquetas del listado y endpoints `tag_cloud`/`datatables` — `app/views/settings/items/index.html.erb:20-22`, `config/routes.rb:283-286`.
- "Crear Ítem" y formularios asociados al ítem — `app/views/settings/items/_form.html.erb:470-473`, `app/views/settings/items/show.html.erb:405-412`, `app/controllers/settings/items_controller.rb:96-99`.

### Cambios
1. Viñeta "Proyectos" del formulario — eliminada. OBSOLETO. `app/views/settings/items/_form.html.erb:1-475` (no existe campo), `app/controllers/settings/items_controller.rb:525-584` (no se permite `project_id`), `app/models/item.rb:15-56` (sin asociación). Confianza: alta.
2. "formatos pre-definidos de Excel" → "plantilla de Excel (.xlsx) o CSV". DESACTUALIZADO. `app/views/settings/data_imports/_form.html.erb:24-25`. Confianza: alta.
3. Botón final "Importar Ítems" → "Importar". DESACTUALIZADO. `app/views/settings/data_imports/edit_data.html.erb:132`. Confianza: media-alta (literal en Redis).
4. "Importar Ítems con Precios de Venta": se ajustó la introducción y el paso 3 "Seleccionar 'Importar Ítems con Precios de Venta'" → "Seleccionar 'Importar'". DESACTUALIZADO. `app/views/settings/items/index.html.erb:14` (el único botón Importar preselecciona `items_with_prices`), `git show 087dbf341`. Confianza: alta.
5. Sección "Verificación de Ítems Faltantes en Importación" — eliminada (solo queda su API). OBSOLETO. `app/views/settings/items/index.html.erb:12-18` (acciones actuales), `git show 087dbf341` (botón `ImportItemsCheck` retirado), `app/views/settings/item_import_checks/new.html.erb:6` (página sin enlace de entrada). Confianza: alta.
6. Exportar "CSV, XLS o JSON" → "CSV o Excel (XLS)". INCORRECTO. `app/views/settings/items/index.html.erb:16-17`. Confianza: alta.
7. Columnas exportadas: se quitó "precios" y se aclaró que las etiquetas van en Excel. INCORRECTO. `app/controllers/settings/items_controller.rb:74` (CSV sin etiquetas ni precios), `app/views/settings/items/export.xls.erb:20-66` (XLS con etiquetas y marca). Confianza: alta.
8. Payload "Crear ítem": `"reference"` → `"description"`. INCORRECTO. `app/controllers/settings/items_controller.rb:525-584` (no se permite `reference`). Confianza: alta.
9. JSON de ejemplo de "Obtener información del ítem": se quitó `gemma_q4f16_embedding`. INCORRECTO. `app/controllers/settings/items_controller.rb:113-120`. Confianza: alta.
10. "Actualizar ítem" devuelve `204 No Content` (se eliminó el JSON de ejemplo). INCORRECTO. `app/controllers/settings/items_controller.rb:207`. Confianza: alta.
11. "Actualizar imágenes" devuelve `204 No Content` (se eliminó `{"errors": []}`). INCORRECTO. `app/controllers/settings/items_controller.rb:239`. Confianza: alta.
12. "Exportar ítems" devuelve un CSV (se eliminó el JSON de ejemplo). INCORRECTO. `app/controllers/settings/items_controller.rb:70-75`. Confianza: alta.
13. "Crear importación de ítems": respuesta `{}` → `201 Created` / `422`. DESACTUALIZADO. `app/controllers/settings/item_imports_controller.rb:24-30`. Confianza: alta.
14. "Crear importación con precios y existencias": respuesta `{}` → `201 Created` / `422`. DESACTUALIZADO. `app/controllers/settings/item_stock_price_imports_controller.rb:24-32`. Confianza: alta.
15. "Crear verificación de ítems faltantes": respuesta `{}` → solo responde HTML. INCORRECTO. `app/controllers/settings/item_import_checks_controller.rb:8`, `:29-37`. Confianza: media-alta.
16. "Crear ítems faltantes detectados": `{"errors": []}` → `201` con ítems o `422` con errores. INCORRECTO. `app/controllers/settings/item_import_checks_controller.rb:61-74`. Confianza: alta.

### Pendiente
- Figcaption de `items-5.jpg` apunta a `/settings/items/item_imports/new`; el botón "Importar" abre hoy el formulario de importaciones de datos (`app/views/settings/items/index.html.erb:14`). La página antigua sigue existiendo pero sin enlace; no se toca la imagen.
- "Las entradas de texto permitidas ... están especificadas en la imagen de abajo" y "el único campo obligatorio para importar ítems es el nombre": la guía de tipos de la captura corresponde a la pantalla antigua de importación de ítems; se conserva por no poder verificar la captura ni las columnas obligatorias del flujo nuevo (`app/views/settings/data_imports/_form.html.erb:1-43`).
- Los ejemplos de API de importación envían `"file": "archivo.xlsx"` como cadena; los controladores esperan un archivo multipart (`app/controllers/settings/item_imports_controller.rb:21`). No se modificó el ejemplo por ser ilustrativo.
- El JSON de ejemplo de "Obtener información del ítem" no muestra `item_attributes` ni `submissions`, que la respuesta real agrega (`app/controllers/settings/items_controller.rb:107-120`); se conserva como "similar".
- `update_item_variations` no devuelve errores de validación: los `ActiveRecord::Rollback` internos se absorben y la respuesta sigue siendo 200 (`app/controllers/settings/items_controller.rb:285-356`). Es un comportamiento del código, no del documento.

## docs/primeros-pasos/variaciones-de-items.md — CORREGIDO

### Verificado sin cambios
- Botón "Editar Variaciones" en el detalle del ítem (y para el hijo, apunta al maestro) — `app/views/settings/items/show.html.erb:448-451`.
- Editor en tabla, "Nuevo Atributo" y "Actualizar Variaciones" — `app/views/settings/items/edit_item_variations.html.erb:1`, `:20`, `:76`.
- Abrir variaciones desde un hijo redirige al maestro — `app/controllers/settings/items_controller.rb:259-266`.
- El maestro propaga sus claves a los hijos — `app/models/item.rb:356-369`.
- "Mostrar todos los ítems al editar variaciones" en Configuraciones — `app/views/settings/settings_settings/new.html.erb:63`, `app/models/item.rb:340`.
- Quitar una variación la desvincula sin borrar el ítem — `app/assets/javascripts/settings/items.js:290-328`, `app/controllers/settings/items_controller.rb:301-315`.

### Cambios
1. "por ejemplo en el listado o en el punto de venta" → "por ejemplo en el punto de venta". INCORRECTO. `app/views/pos/shipments/_item.html.erb:1` (usa el color); el listado de ítems no muestra color (`app/views/settings/items/index.html.erb:24-38`, `app/views/settings/items/_show.json.jbuilder:1-16`). Confianza: alta.
2. "ítems con código o nombre similar" → "ítems activos con código o nombre similar". INCOMPLETO. `app/models/item.rb:337-353` (filtra `active: true`). Confianza: alta.
3. "Esta sección se muestra cuando existen ítems similares..." → el selector de "Ítem Maestro" aparece con ítems similares y la tabla de atributos con hijos o maestro. CONDICIONAL. `app/views/settings/items/_form.html.erb:87-108`, `:154-163`. Confianza: alta.
4. Respuesta de la API `{"status": "ok"}` → `200 OK` con el ítem y sus atributos; `404` si el ítem no existe. INCORRECTO. `app/controllers/settings/items_controller.rb:375-391`, `:395-405`. Confianza: alta.

### Pendiente
- La lista de "ítems similares" solo aparece si hay candidatos; el documento no lo condiciona (`app/views/settings/items/edit_item_variations.html.erb:60-70`).
- El endpoint acepta `_destroy` en los atributos, pero el documento no lo menciona (`app/controllers/settings/items_controller.rb:587-602`); no se documentó para no ampliar el alcance.
