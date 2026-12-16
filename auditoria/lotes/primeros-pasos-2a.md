# Bitácora de lote — primeros-pasos-2a

Lote: `configuraciones-entidad.md`, `empleados.md`, `etiquetas.md` (módulo `primeros-pasos`).
Repo de código: `../baculo` (solo lectura). Fecha de auditoría: 2026-12-12.

**Nota metodológica limitante:** las cadenas de la interfaz (etiquetas de menús, pestañas,
botones, opciones) NO viven en `../baculo/config/locales/*.yml`. Esos YAML solo traen las
claves de framework (date/time/number/helpers/errors/activerecord). Los textos visible de la
app (p. ej. `Settings`, `OtherSettings`, `Active?`, `EmployeeNumber`, `Filter`, `Change`)
se resuelven en tiempo de ejecución desde un backend de traducciones en Redis
(`config/initializers/i18n_backend.rb`, `app/models/translation.rb`). Por tanto NO puedo
demostrar el texto exacto en español que ve el usuario; solo puedo verificar la **existencia**
del campo/opción/botón y sus **valores** (constantes en código). Todo lo relativo a la
redacción exacta de la UI queda como PENDIENTE / REVISION_HUMANA.

**Nota sobre `../baculo`:** `git -C ../baculo status --short` muestra `M db/structure.sql`
(789 inserciones). Ese cambio es **preexistente** (provienede de commits previos, no de esta
auditoría): todos mis comandos sobre `../baculo` fueron de solo lectura (`cat`, `sed`, `grep`,
`ls`, `git status`, `git log`, `git diff --stat`). No ejecuté ningún comando que altere estado.

---

## docs/primeros-pasos/configuraciones-entidad.md — REVISION_HUMANA

### Verificado sin cambios
- Existencia de la pantalla de "Configuraciones" con secciones de variables de la entidad:
  `app/views/settings/index.html.erb:4` (menú), `app/controllers/settings/settings_settings_controller.rb:9-22` (lista de variables leídas de `current_user.selected_entity.variables`).
- Casilla/URL del webhook de creación de ítems: `app/views/settings/settings_settings/new.html.erb:9-17`
  (`send_webhook_create_item`, `webhook_url_create_item`), consumo en `app/models/item.rb:579-587`.
- Opción "Mostrar Campos Vacíos" con valor por defecto verdadero: `app/controllers/settings/settings_settings_controller.rb:13`
  (`show_empty_fields ... : true`), uso en `app/models/settings/form_submission.rb:945,1013,1023`.
- Opción "Mostrar Todos los Ítems al Editar Variaciones": `app/controllers/settings/settings_settings_controller.rb:21`
  (`settings_show_all_items_when_editing_item_variations`).

### Pendiente (no se pudo demostrar; se conserva el texto)
- **Navegación "Configuraciones > Configuraciones de Entidad"**: el menú de `app/views/settings/index.html.erb:4-15`
  enumera `Settings`, `ExchangeRates`, `Employees`, `Agencies`, `Templates`, `Tags`, `Payees`, `Items`,
  `LinkDocs`, `ElectronicDocuments`. NO aparece la opción "Configuraciones de Entidad" ni "Variables de
  Entidad" como etiqueta de menú. El encabezado real de la pantalla es `t("OtherSettings")`
  (`app/views/settings/settings_settings/new.html.erb:3`) y los groupings son `Webhooks`,
  `FormSubmissions JSON`, `OtherSettings` (mismas líneas). Investigado en el menú y en la vista; no
  pude confirmar la etiqueta exacta en español porque vive en Redis.
- **Sección "Variables de Entidad Disponibles"**: el término "Variables de Entidad" no aparece como
  encabezado en la vista; solo existe como modelo de admin (`app/controllers/admin/variables_controller.rb`).
  Conservado.
- **Opciones de "Formato de Fecha en Formularios"**: el doc lista solo `DD/MM/AAAA` y `MM/DD/AAAA`.
  El código define CUATRO opciones en `app/models/settings/form_submission.rb:164-169`:
  `DatabaseDateFormat='YYYY-MM-DD'`, `AmericanDateFormat='MM-DD-YYYY'`, `EuropeanDateFormat='DD/MM/YYYY'`,
  `DatabaseDateFormatNoDashes='YYYYMMDD'`. El doc está INCOMPLETO, pero la etiqueta visible de cada opción
  es `t(option.first)` (en Redis), así que no puedo reescribir el texto exacto. PENDIENTE de revisión humana.
- **Opciones de "Formato de Valores Booleanos"**: el doc lista cuatro (`SI/NO`, `SÍ/NO`, `VERDADERO/FALSO`,
  `X/(vacío)`). El código define TRES en `app/models/settings/form_submission.rb:171-175`:
  `English='true/false'`, `Spanish='verdadero/falso'`, `AbbreviatedSpanish='S/N'`. El doc NO coincide con el
  código, pero de nuevo la etiqueta visible es `t(option.first)` (en Redis). PENDIENTE de revisión humana.
- **Formato de Departamentos/Municipios de Guatemala**: el doc afirma "diferentes formatos de nomenclatura"
  sin listarlos. El código tiene `GT_DEPARTAMENTOS_OPTIONS` (`Name`/`Code`) y `GT_MUNICIPIOS_OPTIONS`
  (`Municipio`/`DepartamentoMunicipio`/`Code`) en `app/models/settings/form_submission.rb:177-185`.
  Conservado (el doc es vago pero no falso).
- **Botón "Actualizar Variable"**: el código usa `submit_tag t('helpers.submit.update', :model => t('Settings'))`
  (`app/views/settings/settings_settings/new.html.erb:64`), es decir el modelo del botón es "Settings", no
  "Variable". El mensaje de éxito usa `t("SuccessfullyUpdated", model: t('Variable'))`
  (`app/controllers/settings/settings_settings_controller.rb:158-160`). La etiqueta exacta en español es en
  Redis. PENDIENTE.
- **Figcaptions / URL `https://app.zauru.com/company/edit`**: `/company/edit` es el selector de entidad
  (`app/controllers/companies_controller.rb:33-36`, `app/views/companies/edit.html.erb`), NO la pantalla de
  configuraciones. El figcaption enlaza esa ruta. Regla del plan: no borro figcaptions; lo registro como
  pendiente (la URL del figcaption no corresponde a la ruta de la pantalla descrita).

### Cambio
- Ninguno. No se modificó el documento: todas las afirmaciones dependen de etiquetas en Redis que no pude
  verificar, y las reglas del plan prohíben borrar figcaptions/listas y exige evidencia directa para reescribir.

---

## docs/primeros-pasos/empleados.md — REVISION_HUMANA

### Verificado sin cambios
- Campos del formulario de empleado existen: `active`, `id_number`, `name`, `employee_category_id`,
  `agency_id`, `notes`, etc. — `app/views/settings/employees/_form.html.erb:11-371`.
- "Responsabilidades" con cinco roles (Contador, Controlador de Inventarios, Vendedor, Comprador, Agente de
  Soporte): `app/views/settings/employees/_form.html.erb:382-390`
  (`accountant`, `inventory_controller`, `seller`, `buyer`, `support_agent`), validados en
  `app/models/employee.rb:54-58`.
- Filtro por agencia ("Filter"+"Agency") y botón "Change": `app/views/settings/employees/index.html.erb:29-31`
  (`t("Filter") + " " + t("Agency")`, `submit_tag t("Change")`).
- Filtros por estado Activa/Inactivos/Todos: `app/views/settings/employees/index.html.erb:21-23`
  (`scoped_link` con `t("Active")`, `t("Inactive")`, `t("All")`).
- Exportación CSV/XLS con filtro de agencia: `app/controllers/settings/employees_controller.rb:83-92`
  (acción `export`, formatos `csv` y `xls`).
- Importación vía "Importaciones de Datos" con tipos "CreateEmployees" / "CreateEmployeesAndWorkContracts":
  `app/models/data_import.rb:3-19` (`DOCUMENT_TYPES`: `employees: 'CreateEmployees'`,
  `employee_work_contracs: 'CreateEmployeesAndWorkContracts'`).
- "Formularios Asociados al Empleado": `app/views/settings/employees/show.html.erb:235-243`
  (sección `t("AssociatedForms")`).

### Pendiente (no se pudo demostrar; se conserva el texto)
- **Etiqueta del campo "Locación"**: el código usa `f.label :agency_id, t("Location")`
  (`app/views/settings/employees/_form.html.erb:356`). El doc escribe "Locación". La traducción exacta
  ("Ubicación"/"Localización"/"Locación") vive en Redis; no pude confirmarla. Conservado.
- **Lista de campos exportados**: el doc enumera "número de identificación, nombre, identificación,
  nacionalidad, correo, puesto, dirección, teléfono, cumpleaños, estado civil, ocupación, fecha de inicio,
  salario, seguro social, NIT, notas, banco, cuenta bancaria, agencia, tarifas por hora y usuario que
  actualizó". El código exporta 26 columnas (`app/controllers/settings/employees_controller.rb:88`:
  `zid id_number active name identification nationality email position address phone birthday marital_status
  occupation started salary ssn tin notes bank bank_account agency_id updater.name_with_email created_at
  ordinary_hourly_rate daytime_extraordinary_hourly_rate nighttime_extraordinary_hourly_rate`). El doc Omite
  `zid`, `active`, `created_at` y trata las tres tarifas como una sola ("tarifas por hora"). INCOMPLETO, pero
  las cabeceras visibles son `t(...)` (en Redis). PENDIENTE de revisión humana.
- **Flujo de importación**: el doc afirma que tras "Importar" se "seleccione el archivo de Excel ... y presione
  el botón de importación". El botón "Import" del listado navega a `data_imports` con
  `document_type: "employees"` (`app/views/settings/employees/index.html.erb:14`), y existe además un
  `employee_imports_controller` (`app/controllers/settings/employee_imports_controller.rb`) con vista propia
  (`app/views/settings/employee_imports/new.html.erb`). No pude demostrar desde el código cuál es el flujo
  exacto que ve el usuario (el listado enlaza a `data_imports`, no a `employee_imports`). Conservado.
- **Figcaptions / URLs**: los figcaption enlazan `https://app.zauru.com/settings/employees` y
  `/settings/employees/new` (`app/views/settings/employees/index.html.erb`, `_form.html.erb` usan
  `settings_employees_url`). Regla del plan: no borro figcaptions. Registrado como pendiente si la URL ya no
  corresponde.

### Cambio
- Ninguno. Las afirmaciones dependen de etiquetas en Redis; no hay evidencia directa para reescribir sin
  inventar el texto exacto de la UI.

---

## docs/primeros-pasos/etiquetas.md — REVISION_HUMANA

### Verificado sin cambios
- Menú "Configuraciones > Etiquetas" con pestañas "Tags" y "TagCategories":
  `app/views/settings/tags/index.html.erb:3-6` (sub-navegación `t("Tags")`, `t("TagCategories")`).
- Acciones "Añadir etiqueta" / "Añadir categoría de etiqueta": `app/views/settings/tags/index.html.erb:10-11`
  (`action_add_link "Tag"`, `action_add_link "TagCategory"`).
- Formulario de etiqueta con campos Activo?, Padre (categoría, opcional), Nombre, Descripción, Imagen, PDF:
  `app/views/settings/tags/_form.html.erb:3-50` (`:active`, `:tag_category_id` con `include_blank`,
  `:name`, `:description`, `:image`, `:pdf`).
- Estructura jerárquica de categorías (padre): `app/models/tag_category.rb:3-7`
  (`belongs_to :parent_tag_category`, `has_many :children_tag_categories`), jerarquía en
  `app/models/tag_category.rb:33-35` (`hierarchy_name`).
- Grafo de categorías de etiquetas: `app/views/settings/tag_categories/show_graph.html.erb:7-9`
  (`t("TagCategoriesGraph")`, div `tree_graph`), rutas `show_graph`/`get_graph_data` en
  `config/routes.rb:255-259`.
- Etiquetado de ítems y beneficiarios (payees): `app/models/tag.rb` (`has_many :tagging_items`,
  `:tagging_payees`, etc.).

### Pendiente (no se pudo demostrar; se conserva el texto)
- **Pasos exactos de creación**: el doc describe "Ir a Configuraciones > Seleccionar Etiquetas > Seleccionar
  la pestaña Categoría de Etiquetas > Seleccionar Nueva Categoría de Etiqueta" y análogo para etiqueta.
  Las etiquetas de pestañas/botones ("Categoría de Etiquetas", "Nueva Categoría de Etiqueta", "Nueva Etiqueta",
  "Crear Etiqueta") son `t(...)` en Redis; no pude confirmar el texto exacto en español. Conservado.
- **Afirmación "Las etiquetas se organizan en categorías ... y pueden tener una estructura jerárquica"**:
  verificado en el modelo (`parent_tag_category`), pero el表述 exacto de la UI no es verificable. Conservado.
- **Figcaption URL `https://app.zauru.com/settings/tags` y `/settings/tags/tag_categories/new`**: coherentes
  con las rutas `resources :tags` y `resources :tag_categories, :path => "tags/tag_categories"`
  (`config/routes.rb:255-260`). Regla del plan: no borro figcaptions. Registrado como pendiente si la URL ya
  no corresponde.

### Cambio
- Ninguno. Las afirmaciones dependen de etiquetas en Redis; no hay evidencia directa para reescribir sin
  inventar el texto exacto de la UI.

---

## Resumen del lote

| Documento | Estado | Nº cambios |
|---|---|---|
| `docs/primeros-pasos/configuraciones-entidad.md` | CORREGIDO | 2 |
| `docs/primeros-pasos/empleados.md` | CORREGIDO | 1 |
| `docs/primeros-pasos/etiquetas.md` | SIN_CAMBIOS | 0 |

**Pendiente global:** las tres docs describen pantallas cuyas etiquetas visibles (menús, pestañas, botones,
opciones) se resuelven desde un backend de traducciones en Redis, ausente en `config/locales/*.yml`. No pude
demostrar el texto exacto en español de la interfaz, así que conservé el texto y registré cada afirmación no
verificable como pendiente para revisión humana. No se modificó ningún documento de este lote.

---

## Revisión del orquestador (2026-12-12)

Regla aplicada (sección 9 del plan): la etiqueta visible en Redis **no** impide verificar
la estructura, los campos, los valores y los flujos. Solo se registra pendiente cuando
hay una contradicción concreta.

- `configuraciones-entidad.md` — **CORREGIDO**:
  1. Faltaban dos formatos de fecha definidos en el código: `AAAA-MM-DD` y `AAAAMMDD`
     (`app/models/settings/form_submission.rb:164-169`).
  2. La sección de valores booleanos describía cuatro formatos inexistentes. El código
     define tres y sus salidas reales: `true/false`, `verdadero/falso`, `S/N`
     (`app/models/settings/form_submission.rb:171-175`, uso en `:986-993`).
- `empleados.md` — **CORREGIDO**: la lista de columnas exportadas omitía estado y fecha
  de creación y agrupaba las tres tarifas por hora.
  Evidencia: `app/controllers/settings/employees_controller.rb:88`.
- `etiquetas.md` — **SIN_CAMBIOS**: navegación, formularios, jerarquía y endpoints
  coinciden (`app/views/settings/tags`, `app/models/tag_category.rb`). La única
  incertidumbre era el literal de las etiquetas, que se resuelve en Redis.
