# Bitácora del lote `primeros-pasos`

Auditoría de 5 documentos contra el código de `../baculo` (solo lectura).
Formato según sección 6 de `auditoria/PLAN.md`.

---

## docs/primeros-pasos/agencias.md — CORREGIDO

### Verificado sin cambios

- Navegación "Configuraciones" > "Agencias" y pestañas "Agencias" / "Agency Categories": `app/views/settings/agencies/index.html.erb:3-6`, `app/views/settings/agency_categories/index.html.erb:3-6`.
- Campo "Activo" (recuadro "Active?"): `app/views/settings/agencies/_form.html.erb:3` (`modern_form_boolean_field f, :active, legend: t("Active?")`).
- El nombre es obligatorio: `app/models/agency.rb:37` (`validates_presence_of :name, :updater_id, :entity_id`).
- Los 5 tipos de bodega virtual (Producción, Proveedor, Cliente, Perdido, Descartado): `app/models/agency.rb:3` (`VIRTUAL_TYPES = { 1 =>"Production", 2 => "Vendor", 3 => "Client", 4 => "Lost", 5 => "Discarded" }`), renderizados como botones de opción en `app/views/settings/agencies/_form.html.erb:55-63`.
- Campo "Empleado" (encargado de la agencia): `app/views/settings/agencies/_form.html.erb:66-74`.
- Campo "Contacto": `app/views/settings/agencies/_form.html.erb:88-96`.
- La dirección (línea 1) es obligatoria: `app/models/agency.rb:38` (`validates_presence_of :address_line_1, if: Proc.new { |a| !a.virtual }`).
- Campo "Teléfono": `app/views/settings/agencies/_form.html.erb:162-170`.
- El campo EAN-13 ("Branch") para lector de código de barras: `app/views/settings/agencies/_form.html.erb:27-36` (etiqueta `t("Branch")` sobre el atributo `ean13`).
- Casillas de responsabilidades (Bodega, Punto de Venta, Taller) y de Cotización (Quote) y E-commerce: `app/views/settings/agencies/_form.html.erb:182-196`.
- Campo de categoría de agencia (selección de categoría previamente creada): `app/views/settings/agencies/_form.html.erb:38-46`.
- Campo "Ciudad": `app/views/settings/agencies/_form.html.erb:98-106` (texto `city_name`) y selección `city_id` cuando no hay distritos (`:129-139`).
- Campo "Distrito": `app/views/settings/agencies/_form.html.erb:108-117`.
- Campo "Centro de costo": `app/views/settings/agencies/_form.html.erb:76-86`.
- Campo "Barrio/colonia" (`NeighborhoodCode`): `app/views/settings/agencies/_form.html.erb:119-127`.
- Campo del servicio de almacenamiento externo ("FiscalName" / `external_storage_service_name`): `app/views/settings/agencies/_form.html.erb:16-25`.
- Botón "Crear Agencia": `app/views/settings/agencies/_form.html.erb:204` (`f.submit t('helpers.submit.create', model: t('activerecord.models.agency'))`).
- Mensaje de éxito al crear: `app/controllers/settings/agencies_controller.rb:104` (`notice: t("SuccessfullyCreated", ...)`).
- Sección "Formularios Asociados a la Agencia": `app/controllers/settings/agencies_controller.rb:44-58` (consulta de `Form` con `document_type = 'agency'`), `app/views/settings/agencies/show.html.erb` (fieldset "AssociatedForms").
- Exportación CSV/XLS de agencias: `app/controllers/settings/agencies_controller.rb:31-38` (columnas `active name virtual virtual_type warehouse workshop point_of_sale factory contact city_name address_line_1 address_line_2 phone notes updater.name_with_email created_at`), plantilla XLS en `app/views/settings/agencies/export.xls.erb`.
- Crear/actualizar/eliminar categoría de agencia (API): `app/controllers/settings/agency_categories_controller.rb` (index/show/new/edit/create/update/destroy con `format.json`), rutas en `config/routes.rb:241` (`resources :agency_categories, :path => "agencies/agency_categories"`).
- Eliminar categoría de agencia retorna `204 No Content`: `app/controllers/settings/agency_categories_controller.rb:104` (`format.json { head :no_content }`).
- Exportar agencias vía API (`/settings/agencies/export.csv`): `app/controllers/settings/agencies_controller.rb:31-38`, `config/routes.rb:242-243`.

### Cambio 1 — Se elimina "Fábrica" de la lista de responsabilidades
- Antes: "- Fábrica: Una agencia donde produce su producto." (como cuarta responsabilidad seleccionable en el recuadro "j").
- Después: (línea eliminada; la lista queda con Bodega, Punto de Venta y Taller).
- Clasificación: INCORRECTO
- Evidencia: `app/views/settings/agencies/_form.html.erb:182-196` (el fieldset "Responsibilities" solo tiene 5 casillas: `warehouse`, `point_of_sale`, `workshop`, `quote`, `ecommerce`; no existe casilla de fábrica). `app/controllers/settings/agencies_controller.rb:143-169` (`agency_params` no permite `:factory`).
- Confianza: alta

### Cambio 2 — El código de estado de "Eliminar agencia" es 200, no 204
- Antes: "En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo)." (sección "Eliminar agencia").
- Después: "En caso de exito, retorna un codigo HTTP `200 OK` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/settings/agencies_controller.rb:137` (`format.json { head :ok }`, es decir HTTP 200). Comparar con `app/controllers/settings/agency_categories_controller.rb:104` (`head :no_content`, 204), que sí corresponde a la sección de categorías.
- Confianza: alta

### Cambio 3 — Se agrega el campo "Supervisor" del formulario de categoría de agencia
- Antes: la lista de opciones del formulario de categoría de agencia solo mencionaba nombre y descripción (notas).
- Después: se inserta "Puede seleccionar un empleado como supervisor de la Categoría." como opción 2 y se renumera.
- Clasificación: INCOMPLETO
- Evidencia: `app/views/settings/agency_categories/_form.html.erb:13-24` (campo `employee_id` con etiqueta `t('Supervisor')`, selección de empleado), `app/models/agency_category.rb:6` (`belongs_to :employee, optional: true`, por lo que es opcional).
- Confianza: alta

### Pendiente

- "Una bodega de tipo virtual es una bodega que no registra existencias pero sí registra movimientos de inventario" (afirmación c): es una regla de negocio sobre el comportamiento de las bodegas virtuales; investigué en `app/models/agency.rb` (solo define `VIRTUAL_TYPES` y atributos, sin lógica de existencias) y en `app/views/settings/agencies/_form.html.erb`; no se pudo confirmar porque la regla se aplica en la lógica de inventario/movimientos, fuera de los archivos de este módulo.
- "Este campo puede servir para escoger la agencia con lector de código de barras" (afirmación i, campo EAN-13/"Branch"): investigué en `app/views/settings/agencies/_form.html.erb:27-36` (el campo existe y se etiqueta "Branch"); no se pudo confirmar porque el comportamiento de lector de códigos de barras depende de la configuración del escáner y no hay lógica en el controlador/vista que lo demuestre.
- La lista de campos del formulario de agencia (a–r) no sigue el orden visual del formulario actual (el formulario muestra primero Activo, Nombre, FiscalName, Branch, Categoría, etc.); investigué en `app/views/settings/agencies/_form.html.erb`; no se pudo confirmar si el documento describe una versión anterior de la interfaz, por lo que se conservó el texto y se registra para revisión humana.
- La sección "Exportar Agencias" describe las columnas exportadas de forma agrupada ("responsabilidades (bodega, punto de venta, taller, fábrica)"); el CSV real exporta columnas separadas `warehouse`, `workshop`, `point_of_sale`, `factory` (`app/controllers/settings/agencies_controller.rb:34`); se conservó el texto por ser una descripción general, registrado para revisión humana.

---

## docs/primeros-pasos/beneficiarios.md — REVISION_HUMANA

La [revalidación](../CAMBIOS.md) cerró las observaciones sobre la importación.
Los hallazgos vigentes del formulario se mantienen en [PENDIENTES.md](../PENDIENTES.md).

### Verificado sin cambios

- Navegación "Configuraciones" > "Beneficiarios" y botón "Nuevo Beneficiario": `app/views/settings/payees/index.html.erb:3-6` (sub-navegación "Payees" / "PayeeCategories"), `app/views/settings/payees/index.html.erb:10-16` (acciones "Agregar", "Exportar a CSV", "Exportar a Excel", "Importar", "Actualización por lotes").
- Un beneficiario puede ser proveedor, cliente o ambos: `app/models/payee.rb:50-51` (`validates_inclusion_of :vendor, :buyer`), casillas "Client" (`buyer`) y "Provider" (`vendor`) en `app/views/settings/payees/_form.html.erb:41,59`.
- Los campos del formulario existen: Nombre (`name`), Referencia (`reference`), Categoría de Beneficiario (`payee_category_id`), NIT (`tin`), Moneda (`currency_id`), Dirección (`address_line_1`), Dirección (Línea 2) (`address_line_2`), Dirección de Entrega (`delivery_address`), Página Web (`web`), Teléfono (`phone`), Correo Electrónico (`email`), Límite de Crédito (Monto) (`credit_limit`), Facturas (`invoices_in_credit_limit`), Término de pago vencido (`payment_delay_in_credit_limit`), Contacto/Contacto 2 (`contact`, `contact2` y sus teléfono/correo), Notas (`notes`), Vendedor Exclusivo (`employee_id`): `app/views/settings/payees/_form.html.erb` (campos completos).
- "Nombre" es obligatorio: `app/models/payee.rb:47` (`validates_presence_of :updater_id, :zid, :name, :currency_id, :entity_id`).
- Importar beneficiarios con plantilla: `app/views/settings/payees/import.html.erb` (instrucciones, enlace a plantilla, campo de archivo, botón "Importar"), `app/controllers/settings/payees_controller.rb` (acción `import`/`import_process`).
- Filtrar beneficiarios por tipo (Todos, Clientes, Proveedores, Clientes y Proveedores) y nube de etiquetas: `app/views/settings/payees/index.html.erb:22-28` (enlaces de filtro), `app/controllers/settings/payees_controller.rb:20-38` (lógica de filtrado por `scope`).
- Exportar beneficiarios (CSV/Excel) y que la exportación respeta el filtro de etiquetas: `app/controllers/settings/payees_controller.rb:244-257` (acción `export`, con filtrado por `@tag`).
- Sincronizar con CRM: `app/controllers/settings/payees_controller.rb:396-412` (acción `sync_payee_to_crm`), ruta `config/routes.rb:276` (`get :sync_payee_to_crm, :on => :member`).
- Buscar por NIT o CUI con servicio externo: `app/controllers/settings/payees_controller.rb:100-146` (acciones `search_payee`, `search_payee_name`, `get_payee`), rutas en `config/routes.rb:267-274`.
- Eliminar beneficiario retorna `204 No Content`: `app/controllers/settings/payees_controller.rb:385` (`format.json { head :no_content }`).
- Los endpoints de la API descritos (listado, datatables, crear, editar, detalles, eliminar, exportar, nube de etiquetas, búsqueda por NIT/CUI, autocompletar, sincronizar con CRM, importar) existen como acciones del controlador: `app/controllers/settings/payees_controller.rb`, rutas en `config/routes.rb:262-278`.

### Pendiente

- "Estos son los campos del nuevo beneficiario, en el orden del formulario" (sección "Campos del formulario"): el documento lista 23 campos en un orden que no coincide con el formulario real (el formulario muestra primero "Activo", "Número de identificación", luego Nombre, Referencia, Cliente, Proveedor, Categoría, Vendedor Exclusivo, y luego los fieldsets Fiscal, Ubicación, Comunicación, Límite de crédito, Contactos e "Información adicional"); investigué en `app/views/settings/payees/_form.html.erb`; no se pudo confirmar si el documento describe una versión anterior de la interfaz, por lo que se conservó el texto y se registra para revisión humana.
- "Tipo de contribuyente: Pequeño Contribuyente, Gran Contribuyente o Exento" (sección "Campos adicionales"): el formulario real no tiene un único campo "Tipo de contribuyente" con tres opciones, sino tres casillas booleanas independientes ("Exempt", "SmallTaxpayer", "GreatContributor") en el fieldset "Fiscal" (`app/views/settings/payees/_form.html.erb:239-241`); se conservó el texto y se registra para revisión humana.
- "Las casillas 'Proveedor' y 'Cliente' se marcan al crear el beneficiario": el formulario usa botones de opción Yes/No (no casillas de verificación) para "Client" y "Provider" (`app/views/settings/agencies/_form.html.erb` compara; para beneficiarios ver `app/views/settings/payees/_form.html.erb:41,59`, `modern_form_boolean_field`); se conservó el texto y se registra para revisión humana.
- "los obligatorios son 'Nombre', 'Moneda' y 'Límite de crédito'" (sección "Importar beneficiarios"): el modelo exige presencia de `name` y `currency_id`, pero `credit_limit` admite valores en blanco (`app/models/payee.rb:47,58`); no se pudo confirmar si la plantilla de importación marca "Límite de crédito" como obligatorio, por lo que se conserva el texto y se registra para revisión humana.
- Reglas de tipos de campo de la plantilla de importación (Booleano, Número entero, Número con decimales, Texto, Cadena de texto máximo 256): investigué en `app/views/settings/payees/import.html.erb` y `app/controllers/settings/payees_controller.rb`; no se pudo confirmar porque las reglas de la plantilla se aplican en la lógica de importación (modelo `DataImport`), fuera de los archivos abiertos.

---

## docs/primeros-pasos/categorias-de-beneficiarios.md — SIN_CAMBIOS

### Verificado sin cambios

- Navegación "Configuraciones" > "Beneficiarios" > pestaña "Categorías de Beneficiarios": `app/views/settings/payees/index.html.erb:3-6` (sub-navegación "Payees" / "PayeeCategories"), `app/views/settings/payee_categories/index.html.erb:3-6`.
- Botón "Nueva Categoría de Beneficiario": `app/views/settings/payee_categories/index.html.erb:10-12` (`action_add_link "PayeeCategory", "payee_categories"`).
- Campos del formulario de categoría de beneficiario: Nombre (obligatorio, destacado), Tipo (cliente o proveedor, botones de opción sobre el atributo `vendor`), Notas: `app/views/settings/payee_categories/_form.html.erb:3-33` (campo `name` con `t('Name')`, fieldset "Type" con `t('Client')`/`t('Provider')` sobre `vendor`, campo `notes` con `t('Notes')`).
- El modelo exige presencia de nombre y unicidad por entidad: `app/models/payee_category.rb:19-20` (`validates_presence_of :updater_id, :entity_id, :name`, `validates_uniqueness_of :name, scope: [:entity_id, :vendor]`).
- "Asignar una categoría a un beneficiario": el formulario de beneficiario tiene el campo "Categoría de Beneficiario" (`payee_category_id`): `app/views/settings/payees/_form.html.erb:96-105`; el botón de actualización del beneficiario es `t('helpers.submit.update', model: t('Payee'))` (`app/views/settings/payees/_form.html.erb:333`).
- Eliminar categoría de beneficiario retorna `204 No Content`: `app/controllers/settings/payee_categories_controller.rb:110` (`format.json { head :no_content }`).
- Los endpoints de la API descritos (listado, detalle, crear, actualizar, eliminar) existen como acciones del controlador: `app/controllers/settings/payee_categories_controller.rb`, rutas en `config/routes.rb:261` (`resources :payee_categories, :path => "payees/payee_categories"`).
- Las categorías pueden vincularse a listados de precios (afirmación de la introducción): `app/models/payee_category.rb:8` (`belongs_to :price_list, counter_cache: true`).

---

## docs/primeros-pasos/categorias-de-empleados.md — SIN_CAMBIOS

### Verificado sin cambios

- Navegación "Configuraciones" > "Empleados" > pestaña "Categorías de empleado": `app/views/settings/employee_categories/index.html.erb:3-6` (sub-navegación "Employees" / "EmployeeCategories"), `app/views/settings/employee_categories/index.html.erb` (enlaces de filtro y tabla).
- Botón "Nueva categoría de empleado": `app/views/settings/employee_categories/index.html.erb:10-12` (`action_add_link "EmployeeCategory", "employee_categories"`).
- Campos del formulario de categoría de empleado: Nombre y Notas (en la sección "Información Adicional"): `app/views/settings/employee_categories/_form.html.erb` (`f.input :name, :label => t("Name")`, fieldset agrupado "AdditionalInformation" con `f.input :notes, :label => t("Notes")`).
- El modelo exige presencia de nombre y unicidad por entidad: `app/models/employee_category.rb:9-10` (`validates_presence_of :updater_id, :entity_id, :name, :zid`, `validates_uniqueness_of :name, scope: :entity_id`).
- "Asigne la categoría a un empleado desde el campo Categoría de Empleado de su formulario": el formulario de empleado tiene el campo `employee_category_id` con etiqueta `t('EmployeeCategory')`: `app/views/settings/employees/_form.html.erb:11-15` (el documento enlaza a [Empleados](../../docs/primeros-pasos/empleados.md)).
- Eliminar categoría de empleado retorna `204 No Content`: `app/controllers/settings/employee_categories_controller.rb:100` (`format.json { head :no_content }`).
- Los endpoints de la API descritos (listado, crear, detalle, actualizar, eliminar) existen como acciones del controlador: `app/controllers/settings/employee_categories_controller.rb`, rutas en `config/routes.rb:224` (`resources :employee_categories, :path => "employees/employee_categories"`).

---

## docs/primeros-pasos/categorizar-items.md — SIN_CAMBIOS

### Verificado sin cambios

- Navegación "Configuraciones" > "Ítems" con pestañas "Ítems" / "Categoría de Ítems" / "Súper Categoría de Ítems" / "Marcas": `app/views/settings/item_categories/index.html.erb:3-6`, `app/views/settings/item_super_categories/index.html.erb:3-6`, `app/views/settings/brands/index.html.erb:3-6`.
- Botón "+ Nueva Categoría de Ítems": `app/views/settings/item_categories/index.html.erb:10-12` (`action_add_link "ItemCategory", "item_categories"`).
- Campos del formulario de categoría de ítems: Nombre (obligatorio, destacado), Notas (en "Información Adicional", opcional): `app/views/settings/item_categories/_form.html.erb` (campo `name` con `t('Name')`, sección "AdditionalInformation" con `notes` e `image`).
- El modelo de categoría de ítems exige presencia de nombre y unicidad por entidad: `app/models/item_category.rb:19-20` (`validates_presence_of :updater_id, :entity_id, :name, :zid`, `validates_uniqueness_of :name, scope: :entity_id`).
- "Asignar la categoría al ítem": el formulario de ítem tiene el campo `item_category_id` con etiqueta `t('ItemCategory')`: `app/views/settings/items/_form.html.erb:49-59`.
- Campos del formulario de súper categoría: Nombre (obligatorio, destacado), Descripción (en "Información Adicional", opcional), Color: `app/views/settings/item_super_categories/_form.html.erb` (campo `name`, fieldset "AdditionalInformation" con `description` e `image`, campo `color` con `t('Color')`).
- El modelo de súper categoría exige presencia del nombre: `app/models/item_super_category.rb:16` (`validates_presence_of :creator, :zid, :name, :entity_id`).
- Campos del formulario de marca: Nombre (obligatorio, destacado), Descripción (en "Información Adicional", opcional), Color: `app/views/settings/brands/_form.html.erb` (campo `name`, fieldset "AdditionalInformation" con `description` e `image`, campo `color`).
- El modelo de marca exige presencia del nombre: `app/models/brand.rb:10` (`validates_presence_of :creator, :zid, :name, :entity_id`).
- "Puede elegir un color (funcional en el módulo de P.D.V)": los formularios de súper categoría y marca tienen campo `color` (`f.color_field :color`), `app/views/settings/item_super_categories/_form.html.erb:16-24`, `app/views/settings/brands/_form.html.erb:16-24`.
- Eliminar categoría de ítem / súper categoría / marca retorna `204 No Content`: `app/controllers/settings/item_categories_controller.rb:123`, `app/controllers/settings/item_super_categories_controller.rb:102`, `app/controllers/settings/brands_controller.rb:95` (todos con `format.json { head :no_content }`).
- Los endpoints de la API descritos (listado, crear, detalle, actualizar, eliminar de categorías, súper categorías y marcas) existen como acciones de los controladores: `app/controllers/settings/item_categories_controller.rb`, `app/controllers/settings/item_super_categories_controller.rb`, `app/controllers/settings/brands_controller.rb`, rutas en `config/routes.rb:279-281`.

### Pendiente

- El formulario de categoría de ítems también muestra los campos "Activo" (`active`, con mensaje de desactivación), "Color" y "Súper Categoría de Ítems" (`item_super_category_id`), que el documento no menciona en los pasos de creación (`app/views/settings/item_categories/_form.html.erb:3-36`); se conservó el texto por ser una descripción general de los pasos, registrado para revisión humana.
