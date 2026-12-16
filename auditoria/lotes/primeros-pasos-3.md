# Bitácora del lote `primeros-pasos-3`

Auditoría de 3 documentos contra el código de `../baculo` (solo lectura).
Formato según sección 6 de `auditoria/PLAN.md`.

---

## docs/primeros-pasos/index.md — SIN_CAMBIOS

### Verificado sin cambios

- La página es una introducción general de la sección "Configuraciones Generales" y enumera los módulos de configuración: "agencias, empleados, beneficiarios, ítems, plantillas y más". Todos existen como secciones de `app/views/settings/`: `agencies/`, `employees/`, `payees/`, `items/`, `document_automatic_numbers/` (plantillas), etc. (`app/views/settings/` listado del directorio).
- La navegación "Configuraciones" (icono de llave) enlaza a `settings#index` y las subsecciones: `app/views/layouts/_navigation.erb:35-50` (`application_navigation_link_to ... {:controller => "/settings"}`, `t('ExchangeRates')`, `t('Employees')`, `t('Agencies')`, `t('Templates')`, `t('Payees')`, `t('Items')`).
- El front matter (`title`, `sidebar_label`, `sidebar_position: 0`) y el `_category_.json` (`"id": "primeros-pasos/index"`) son consistentes con la estructura del módulo; no se modifican.

### Pendiente

- Ninguna afirmación estructural falsa detectada. El texto es descriptivo/general y coincide con la estructura de la sección de configuración.

---

## docs/primeros-pasos/numeracion-automatica.md — SIN_CAMBIOS

### Verificado sin cambios

- Navegación "Configuraciones" > "Plantillas" y botón "Nuevo Número Automático de Documento": `app/views/settings/document_automatic_numbers/index.html.erb:1` (`t "Templates"`), `:9` (`t("DocumentAutomaticNumbers")`), `:12` (`action_add_link "DocumentAutomaticNumber", "document_automatic_numbers"`).
- El formulario de creación tiene los campos descritos: selección de documento (`model_for_doc_number`, `app/views/settings/document_automatic_numbers/_form.html.erb:11-19`), campo (`field_for_doc_number`, `:22-32`), parte fija (`fixed_doc_number`, `:35-42`), parte variable (`variable_doc_number`, `:45-52`), dígitos (`variable_doc_number_digits`, `:55-62`), casilla "¿Parte fija del lado izquierdo?" (`fixed_doc_number_left`, `:64`).
- "Si remueve el cheque de esta casilla, la parte fija del documento saldrá del lado derecho": la lógica de concatenación invierte el orden cuando `fixed_doc_number_left` es falso: `app/models/document_automatic_number.rb:249-253` (`if fixed_doc_number_left then fixed + variable else variable + fixed`).
- Botón "Crear número automático del documento": `app/views/settings/document_automatic_numbers/_form.html.erb:186` (`f.submit t('helpers.submit.create', model: t('activerecord.models.document_automatic_number'))`).
- Mensaje de éxito al crear: `app/controllers/settings/document_automatic_numbers_controller.rb:147` (`notice: t("SuccessfullyCreated", :model => t('DocumentAutomaticNumber'))`).
- Las opciones de campo existen por modelo: `invoices` tiene `order_number` e `invoice_number` (`db/schema.rb:1962-1963`); `payments` tiene `id_number` y `draft_number` (`db/schema.rb:2480,2501`). El listado de campos disponibles se construye desde los atributos del modelo: `app/models/document_automatic_number.rb:225-231` (`available_numerable_fields_in_model`).
- Mecanismo de restricciones (selección + botón "Agregar Restricción" + tabla Campo/Valor): `app/views/settings/document_automatic_numbers/_form.html.erb:113-168`; el controlador procesa `AddConstraint` en `app/controllers/settings/document_automatic_numbers_controller.rb:131-137,186-191`.
- Las restricciones "Agencia" (`agency_id`), "Sujeto a Impuestos" (`taxable`, booleano) y "Vendedor" (`seller_id`) existen como columnas de `invoices`: `db/schema.rb` (tabla `invoices`: `t.boolean "taxable"`, `t.bigint "agency_id"`, `t.bigint "seller_id"`).
- La numeración se incrementa: `app/models/document_automatic_number.rb:243-254` (`next_doc_number`), y "la siguiente numeración automática será este numero + 1" es consistente con el incremento (`:246`, `increment(:variable_doc_number)`).
- Los endpoints de la API descritos (listado, detalle, crear, actualizar, eliminar) existen como acciones del controlador con `format.json`: `app/controllers/settings/document_automatic_numbers_controller.rb` (index/show/new/edit/create/update/destroy), rutas en `config/routes.rb:245` (`resources :document_automatic_numbers, :path => "templates/document_automatic_numbers"`).
- "Eliminar ... retorna un codigo HTTP `204 No Content`": `app/controllers/settings/document_automatic_numbers_controller.rb:218` (`format.json { head :no_content }`).
- Las URLs de los figcaption (`/settings/templates/document_automatic_numbers` y `.../new`) corresponden a la ruta declarada en `config/routes.rb:245`.

### Pendiente

- "En el campo deberá colocar id_number en todos los documentos a excepción de cuando el documento sea factura o pago": investigué en `app/views/settings/document_automatic_numbers/_form.html.erb:22-32` y `app/models/document_automatic_number.rb:225-231`; el campo es un selector (`field_for_doc_number`) cuyas opciones dependen del modelo, y no se pudo confirmar que `id_number` sea la opción obligatoria/por defecto para todos los modelos salvo factura y pago, por lo que se conserva el texto y se registra para revisión humana.
- "el cliente sea el Cliente A" (última restricción del ejemplo): investigué en `db/schema.rb` (tabla `invoices`) y en `app/controllers/settings/document_automatic_numbers_controller.rb:84,116,170`; el listado de restricciones se arma desde los atributos `_id` del modelo, y `invoices` no tiene columna `customer_id`, por lo que no se pudo confirmar que "Cliente" sea una restricción disponible para facturas; se conserva el texto y se registra para revisión humana.
- "Se debe marcar el recuadro de 'Valor' para que esta restricción sea valida": investigué en `app/views/settings/document_automatic_numbers/_form.html.erb:129-162`; la columna "Valor" (`t("Value")`) muestra un checkbox (para restricciones booleanas) o un selector (para restricciones `_id`), y no se pudo confirmar de forma unívoca la afirmación de que siempre debe "marcarse el recuadro de 'Valor'", por lo que se conserva el texto y se registra para revisión humana.

---

## docs/primeros-pasos/tipos-de-cambio.md — SIN_CAMBIOS

### Verificado sin cambios

- Navegación "Configuraciones" > "Tipos de Cambio" y botón "Nuevo Tipo de Cambio": `app/views/settings/exchange_rates/index.html.erb:1` (`t('ExchangeRates')`), `:4` (`action_add_link "ExchangeRate", "exchange_rates"`); encabezado del formulario "Nuevo Tipo de Cambio": `app/views/settings/exchange_rates/new.html.erb:1` (`t("NewExchangeRate")`).
- Campo "Fecha del tipo de cambio": `app/views/settings/exchange_rates/new.html.erb:6-13` (campo `date` con `t("Date")`).
- Fila de conversión (moneda izquierda = relación = moneda derecha): `app/views/settings/exchange_rates/new.html.erb:15-29` (selección `currency_id`, campo `exchange`, selección `currency_exchange_id`); el formato "1 [moneda] = [tasa] [moneda]" se muestra en `app/views/settings/exchange_rates/index.html.erb:22`.
- Campo "Fuente" (`source`): `app/views/settings/exchange_rates/new.html.erb:31-39` (campo `source` con `t("Source")`).
- Botón "Crear tipo de cambio": `app/views/settings/exchange_rates/new.html.erb:46` (`f.submit t('helpers.submit.create', model: t('activerecord.models.exchange_rate'))`).
- Mensaje de éxito al crear: `app/controllers/settings/exchange_rates_controller.rb:77` (`notice: t("SuccessfullyCreated", :model => t('ExchangeRate'))`).
- "se utilizara el tipo de cambio más reciente para calcular la conversión": la tasa vigente se obtiene ordenando por fecha descendente: `app/models/exchange_rate.rb:27-33` (`last_exchange`, `order("date DESC, id DESC")`), usado en flujos de venta/cobro (p. ej. `app/controllers/pos/sale_orders_controller.rb:980`, `app/models/invoice_detail.rb:287`).
- Exportación CSV y XLS: `app/controllers/settings/exchange_rates_controller.rb:31-39` (acción `export`, columnas `date currency.name_with_code exchange currency_exchange.name_with_code source user.name_with_email created_at`), enlaces en `app/views/settings/exchange_rates/index.html.erb:5-6` (`exportcsv_link`, `exportxls_link`), plantilla XLS en `app/views/settings/exchange_rates/export.xls.erb`.
- "Los datos exportados incluyen: fecha, moneda de origen, tipo de cambio, moneda de destino, fuente, usuario que creó y fecha de creación": coincide con las columnas del `generate_csv` en `app/controllers/settings/exchange_rates_controller.rb:36`.
- Los endpoints de la API descritos (listado, crear, exportar, detalle) existen como acciones del controlador con `format.json`: `app/controllers/settings/exchange_rates_controller.rb` (index/create/export/show), rutas en `config/routes.rb:220-222` (`resources :exchange_rates, :except => [:edit, :update, :destroy]`, con `get :export, :on => :collection`).
- Las URLs de los figcaption (`/settings/exchange_rates` y `.../new`) corresponden a la ruta declarada en `config/routes.rb:220`.

### Pendiente

- "En esta opción deberá colocar del lado izquierdo la moneda local = Tipo de cambio de la moneda extranjera": investigué en `app/views/settings/exchange_rates/new.html.erb:15-29`; el formulario presenta dos selectores de moneda (`currency_id` a la izquierda, `currency_exchange_id` a la derecha) y un campo de tasa entre ambos, y no se pudo confirmar que el selector izquierdo esté etiquetado o restringido como "moneda local" (la etiqueta del grupo es `t("ExchangeRate")`, no "moneda local"), por lo que se conserva el texto y se registra para revisión humana.
- La descripción de la conversión ("se utilizara el tipo de cambio más reciente") es consistente con `last_exchange`, pero existen también métodos que usan la tasa vigente en una fecha determinada (`app/models/exchange_rate.rb:103-152`, `general_exchange_up_to_date`, `exchanges_in_date_to_multiply`); no se pudo determinar de forma unívoca qué método usa cada flujo de facturación/cobro, por lo que se conserva el texto y se registra para revisión humana.