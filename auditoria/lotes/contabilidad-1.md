# Lote contabilidad-1

## docs/contabilidad/beneficiarios.md — CORREGIDO

### Verificado sin cambios
- Filtros "Todos / Clientes / Proveedores / Clientes y Proveedores" y nube de etiquetas: `app/views/accounting/payees/index.html.erb:7-16`, `app/controllers/accounting/payees_controller.rb:29-35`, `app/models/payee.rb:76-77`.
- Búsqueda por nombre, referencia, NIT, dirección, teléfono, correo y categoría: `app/controllers/accounting/payees_controller.rb:59-64`, `app/models/payee.rb:203-215,280-305`.
- Campos descritos (NIT, moneda, etiquetas, término de pago solo con "Es cliente", datos fiscales SV, contactos, imagen/PDF/notas): `app/views/accounting/payees/_form.html.erb:41-75,104,116-129,136-204,211-297,303-331`, `app/views/shared/_payee_additional_information.html.erb:3-26`.
- "Número de beneficiario" automático: `app/controllers/accounting/payees_controller.rb:130-137`, `app/views/accounting/payees/_form.html.erb:9-12`.
- Detalle con transacciones y formularios personalizados: `app/controllers/accounting/payees_controller.rb:94-115`, `app/views/accounting/payees/show.html.erb:84-97,127-161`.
- API (listado, datatables, detalle, nuevo, edición, crear, actualizar; sin borrado): `config/routes.rb:369-372`, `app/controllers/accounting/payees_controller.rb:42-45,49-89,117-124,157-160,191-279`.

### Cambio 1 — Ubicación: la ciudad y el distrito no están visibles de entrada
- Antes: (lista de campos de ubicación sin mención del orden)
- Después: "La ciudad aparece después de seleccionar el estado o departamento, y el distrito después de elegir la ciudad (si tiene distritos registrados)."
- Clasificación: INCOMPLETO
- Evidencia: `app/views/shared/_payee_location.html.erb:6-9,26-61`, `app/assets/javascripts/payee_location.js:245-269`, `app/controllers/accounting/payees_controller.rb:150-154`
- Confianza: alta

### Pendiente
- "Obtener el formulario de nuevo beneficiario" y "de edición" con salida JSON de un beneficiario persistido: `new` devuelve el registro sin guardar (`app/controllers/accounting/payees_controller.rb:157-160`) y `edit` renderiza una variable no asignada (`:185-188`). No se reescribieron los bloques JSON; requiere decisión editorial.
- "marcar" para Es proveedor / Es cliente / Exento / Pequeño contribuyente / Gran contribuyente / Es extranjero: son pares de botones "Sí/No", no casillas (`app/helpers/application_helper.rb:388-403`, usado en `app/views/accounting/payees/_form.html.erb:41,60,201-204,260`). Se conserva por consistencia con `primeros-pasos/beneficiarios.md` (REVISION_HUMANA).

## docs/contabilidad/centro-de-costos.md — CORREGIDO

### Verificado sin cambios
- Categorías y centros de costo: rutas `config/routes.rb:362-363`, listados `app/views/accounting/cost_center_categories/index.html.erb:14-44`, `app/views/accounting/cost_centers/index.html.erb:14-44`.
- Campos (activo, nombre obligatorio, código, categoría, descripción): `app/views/accounting/cost_center_categories/_form.html.erb:3-30`, `app/views/accounting/cost_centers/_form.html.erb:3-37`.
- Búsqueda por código, nombre, descripción y categoría: `app/assets/javascripts/accounting/cost_centers.js:8-22`, `app/assets/javascripts/accounting/cost_center_categories.js:8-22`, `app/assets/javascripts/datatables_registry.js:11-28`, `app/controllers/accounting/cost_centers_controller.rb:25-29`.
- Asignación en partidas contables: `app/views/accounting/entries/_form.html.erb:99-103,168-173`.
- Prioridad de asignación automática en ventas y compras: `app/views/accounting/accounting_settings/new.html.erb:48-61`, `app/models/invoice.rb:2243-2245`, `app/models/purchase_order.rb:1200-1202`.
- Reportes filtrados por centro de costo: `config/routes.rb:428-429`.

### Cambio 1 — No toda categoría se puede eliminar
- Antes: "puede editar o eliminar cualquier categoria existente"
- Después: "puede editar cualquier categoria existente y eliminar las que no tengan centros de costo asociados"
- Clasificación: INCORRECTO
- Evidencia: `app/models/accounting/cost_center_category.rb:15-17` (`destroyable?`), `app/views/accounting/cost_center_categories/index.html.erb:39` (solo muestra eliminar si es destruible), `app/controllers/accounting/cost_center_categories_controller.rb:85-93`
- Confianza: alta

### Pendiente
- "Controlar presupuestos por centro de costo": los presupuestos se arman por cuenta, grupo de cuentas o etiqueta y no tienen dimensión de centro de costo (`db/schema.rb:421-459`). Se conserva porque la afirmación es genérica y podría referirse a un control manual con reportes.

## docs/contabilidad/cierre-mensual-del-estado-de-resultados.md — CORREGIDO

### Verificado sin cambios
- Botones de cierre en Cuentas: `app/views/accounting/accounts/index.html.erb:10-11`.
- Formulario mensual (mes, año, cuenta, "Generar"): `app/views/accounting/accounts/automatic_monthly_close.html.erb:18-39`.
- Formulario anual (año, cuenta, "Generar"): `app/views/accounting/accounts/automatic_annual_close.html.erb:18-38`.
- Cálculo mensual (día 1 al último del mes) y anual (1 de enero a 31 de diciembre): `app/controllers/accounting/accounts_controller.rb:536-559`, `app/models/entry.rb:548-587`.
- Redirección a la partida de cierre: `app/controllers/accounting/accounts_controller.rb:577-580`.
- Fecha de cierre contable ("closed until date") que impide editar/borrar movimientos anteriores: `app/views/accounting/accounting_settings/new.html.erb:41-46`, `app/models/entry.rb:151-160,649-663`.

### Cambio 1 — Solo existe un flujo de cierre mensual y uno anual
- Antes: secciones "Cierre mensual definitivo", "Cierre mensual temporal", "Cierre anual definitivo" y "Cierre anual temporal" (cuatro procedimientos).
- Después: una sección "Cierre mensual" y una "Cierre anual"; dentro de la mensual se explica que la partida se crea de inmediato y los saldos se calculan en segundo plano.
- Clasificación: OBSOLETO / INCORRECTO
- Evidencia: `config/routes.rb:377-379` (solo dos formularios GET y un proceso PATCH), `app/views/accounting/accounts/index.html.erb:10-11` (dos botones), `app/controllers/accounting/accounts_controller.rb:549-580,597-608` (`Cierre Mensual/Anal Temporal`), `app/models/entry.rb:548-587` (el proceso recalcula en cola)
- Confianza: alta

### Cambio 2 — Orden de los campos del formulario mensual
- Antes: 1) botón, 2) cuenta destino, 3) mes y año
- Después: 1) botón, 2) mes y año, 3) cuenta destino, 4) "Generar"
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/accounting/accounts/automatic_monthly_close.html.erb:20-38`
- Confianza: alta

### Cambio 3 — La cuenta de capital no viene preseleccionada
- Antes: "puede establecer una cuenta de capital por defecto para los cierres. Esta cuenta sera la que aparezca preseleccionada al generar cualquier cierre."
- Después: la configuración existe, pero la cuenta destino se elige en el formulario de cierre.
- Clasificación: INCORRECTO
- Evidencia: `app/views/accounting/accounting_settings/new.html.erb:35-40` (ajuste "EquityResults"), `app/views/accounting/accounts/automatic_monthly_close.html.erb:31` y `automatic_annual_close.html.erb:30` (select sin opción seleccionada), `app/controllers/accounting/accounts_controller.rb:525,601` (solo cuentas tipo capital activas)
- Confianza: alta

### Cambio 4 — Se retiró el nombre interno del proceso de la sección de API
- Antes: "... El proceso de generacion del cierre (`automatic_monthly_close_process`) solo responde HTML ..."
- Después: "... La generacion del cierre solo responde HTML desde la interfaz web ..."
- Clasificación: CORRECTO (forma)
- Evidencia: `config/routes.rb:379`, `app/controllers/accounting/accounts_controller.rb:560-594` (el proceso solo responde `format.html`)
- Confianza: alta

### Notas
- Navegación: los cierres están en Contabilidad > Cuentas (`app/views/accounting/accounts/index.html.erb:10-11`), no en una pantalla aparte.
- Al iniciar el trabajo, `git -C ../baculo status --short` ya reportaba `M db/structure.sql`; no se modificó nada en `../baculo`.
