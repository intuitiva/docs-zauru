# Cambios funcionales de la auditoría

Registro consolidado de correcciones y eliminaciones, con su evidencia.
Los lotes de `auditoria/lotes/` conservan el registro de la revisión inicial.

## Leyenda

- **CORRECTO** — el código confirma el contenido; sin cambios.
- **INCORRECTO** — el código contradice el contenido; corregido.
- **DESACTUALIZADO** — la implementación cambió; actualizado.
- **INCOMPLETO** — faltaba un paso indispensable; completado.
- **CONDICIONAL** — depende de permisos/configuración; aclarado.
- **OBSOLETO** — funcionalidad retirada; eliminado.
- **DUPLICADO** — contenido equivalente; consolidado.

---

## Revalidación documental — 2026-12-13

Se contrastó el inventario con los archivos actuales, incluidos los cambios locales.
La lista vigente de hallazgos abiertos está en [PENDIENTES.md](PENDIENTES.md).

### Páginas eliminadas

| Página retirada | Evidencia documental |
|---|---|
| `docs/reportes-de-compras/ordenes-de-compra-por-comprador-por-mes.md` | Se eliminó también la entrada de `docs/reportes-de-compras/grupo-compras.md`. |
| `docs/reportes-de-inventarios/movimientos-con-serial-o-lote-diferente.md` | Se retiraron la entrada en `docs/reportes-de-inventarios/grupo-auditoria-del-sistema.md` y su mención en `docs/reportes-de-inventarios/index.md`. |
| `docs/reportes-de-nominas/destajos-sin-partida-contable.md` | El grupo de auditoría conserva una sola página para las partidas faltantes de destajos: `docs/reportes-de-nominas/partidas-faltantes-en-destajos.md`. |
| `docs/reportes-de-nominas/nominas-sin-partida-contable.md` | Se retiró la entrada del grupo de auditoría y el índice dejó de presentar ese reporte como parte del grupo. |
| `docs/reportes-de-ventas/montos-de-facturas-en-aging-detallado.md` | El grupo de pagos y cuentas por cobrar conserva `docs/reportes-de-ventas/pagos-pendientes-detallados-de-clientes.md`. |
| `docs/reportes-de-ventas/reporte-de-cheques.md` | Se retiraron los enlaces del grupo de pagos y cuentas por cobrar y de `docs/ventas/index.md`. |
| `docs/reportes-de-ventas/subtotales-en-aging-detallado.md` | Se retiró la entrada del grupo de pagos y cuentas por cobrar. |

Los siete archivos faltan del árbol actual; sus rutas ya no aparecen en el contenido
publicado del repositorio. El build de Docusaurus pasó.

El [grupo de auditoría de inventarios](../docs/reportes-de-inventarios/grupo-auditoria-del-sistema.md)
quedó sin tutoriales y fuera del índice; se cerró el hallazgo sobre la entrada retirada.

En ventas, `docs/reportes-de-ventas/registro-de-clientes-entre-meses.md` ya describe
el historial de documentos, pagos y saldo de un cliente. Se cerró la corrección del
tutorial que dejó pendiente la bitácora `reportes-ventas-4.md`; el resumen del índice
sigue pendiente de actualización.

El commit `f59fdd1` actualizó los flujos de importación. Entre los cambios constatados,
`docs/inventarios/inventarios-existencia.md` separa la carga del catálogo de la carga
de existencias por bodega y muestra un ejemplo multipart para subir un archivo.
`docs/primeros-pasos/beneficiarios.md` indica que el límite de crédito es opcional y
ya no describe reglas de tipos para la plantilla anterior. `docs/primeros-pasos/empleados.md`
explica que **Importar** abre **Importaciones de Datos** con **Crear Empleados**.

Los ejemplos de detalle, alta y actualización de `docs/primeros-pasos/formatos-impresion.md`
ahora usan un objeto `image` con `url`, valores numéricos y fechas ISO 8601, como
indicaba la evidencia registrada en `lotes/primeros-pasos-2b.md`. Se cerró la corrección
de serialización; la selección de grupos sigue pendiente.

---

## Lote `primeros-pasos-1` — 2026-12-12

### `docs/primeros-pasos/agencias.md` — CORREGIDO (3 cambios)

1. **Se eliminó "Fábrica" de las responsabilidades de la agencia** — INCORRECTO.
   El formulario solo ofrece Bodega, Punto de Venta, Taller, Cotización y E-commerce;
   no existe casilla de fábrica. Evidencia: `app/views/settings/agencies/_form.html.erb:182-196`,
   `app/controllers/settings/agencies_controller.rb:143-169`.
2. **Eliminar agencia por API devuelve `200 OK`, no `204 No Content`** — INCORRECTO.
   Evidencia: `app/controllers/settings/agencies_controller.rb:137` (`head :ok`).
   El 204 sí aplica a categorías de agencia (`agency_categories_controller.rb:104`).
3. **Se agregó el campo "Supervisor" al formulario de categoría de agencia** — INCOMPLETO.
   Evidencia: `app/views/settings/agency_categories/_form.html.erb:13-24`,
   `app/models/agency_category.rb:6` (opcional).

### `docs/primeros-pasos/beneficiarios.md` — REVISION_HUMANA

Sin cambios. 5 afirmaciones no verificables con certeza (orden de campos, "Tipo de
contribuyente", casillas Cliente/Proveedor, obligatorios de importación, tipos de
campo de la plantilla). Detalle en `PENDIENTES.md`.

### `docs/primeros-pasos/categorias-de-beneficiarios.md`, `categorias-de-empleados.md`, `categorizar-items.md` — SIN_CAMBIOS

Navegación, formularios, validaciones de modelo, endpoints y códigos de borrado
coinciden con el código.

---

## Lote `reportes-de-ventas` — 2026-12-12 (101 documentos)

Auditoría completa del módulo. Detalle con evidencia `archivo:línea` en
`auditoria/lotes/reportes-ventas-{1..12}.md`.

| Resultado | Documentos |
|---|---:|
| CORREGIDO | 57 |
| SIN_CAMBIOS | 39 |
| REVISION_HUMANA | 5 |

### Correcciones destacadas

- **Filtros y columnas**: muchos reportes documentaban filtros inexistentes o
  omitían los reales (agencia, punto de venta, vendedor, etiqueta, rango de fechas).
  Evidencia: `app/controllers/sales/reports_controller.rb` y las vistas de
  `app/views/sales/reports/`.
- **`categoria-de-item-por-cliente`**, **`cierre-diario-de-items`**,
  **`cierre-diario-resumido`**, **`clientes-mensuales-por-vendedor`**,
  **`costos-de-items-en-facturas-en-una-fecha`**: filtros corregidos.
- **`items-no-entregados-*`**: listan órdenes pendientes de pago, no envíos.
- **`items-ordenados-*`**: giran alrededor de un ítem/paquete, no del historial del cliente.
- **`items-por-cliente`** no exporta a Excel.
- **`ventas-mensuales-por-vendedor-resumen`**: `sellers` en la API no acepta IDs
  separados por coma (`reports_controller.rb:3968-3969`).
- **`documentos-emitidos-por-cliente`**, **`estado-de-cuenta-del-cliente`**,
  **`exportar-respuestas-certificadas`**, **`detalle-de-ventas-con-pagos`**:
  columnas/cálculos corregidos.
- **`mis-clientes`** queda en REVISION_HUMANA: la acción existe pero está vacía y no
  hay ruta, vista ni menú (`reports_controller.rb:388-389`).
- **`reporte-de-cheques`**, **`subtotales-en-aging-detallado`**,
  **`montos-de-facturas-en-aging-detallado`**, **`item-por-cliente-con-alcance-de-factura`**:
  no tienen entrada de menú; el contenido parece duplicar otros reportes.

---

## Lote `compras-1..3` — 2026-12-12

- **`cargos-pagados`**, **`configuracion-de-variables`**, **`metodos-de-pago`**:
  navegación y filtros corregidos, campos faltantes y respuesta de API.
- **`ordenes-de-compra-cerradas`**: el botón "Reabrir Orden de Compra" ya no existe
  en la interfaz; solo el endpoint.
- **`consolidar-varias-ordenes-de-compra`**: en el consolidado no se elige orden.
- **`devolver-orden-de-compra-recibida`**, **`crear-ordenes-de-compra`**:
  pasos y estados corregidos.
- **`costo-real-de-la-orden-de-compra`**, **`costos-totales-consolidados...`**,
  **`index`**: sin cambios.

---

## Lote `contabilidad-1..3` — 2026-12-12

- **`beneficiarios`** y **`centro-de-costos`**: campos/flujo corregidos.
- **`cierre-mensual-del-estado-de-resultados`**: el cierre "definitivo" y el
  "temporal" son el mismo flujo único (2 rutas de formulario + 1 de proceso; la
  partida se crea al instante y los saldos quedan en cola).
- **`conciliacion-bancaria`**, **`configuraciones`**,
  **`contabilidad-presupuestos-mensuales`**: filtros y pasos corregidos.

---

## Lote `primeros-pasos-6` — 2026-12-12

### `docs/primeros-pasos/proyectos.md` — CORREGIDO (6 cambios)

- Duplicar una categoría también duplica sus proyectos.
- La categoría de proyecto es **opcional** ("puede pertenecer").
- Concordancias de género ("el proyecto", "Activo").
- `update` de etiquetas/proyectos responde `204 No Content`
  (`app/controllers/settings/tags_controller.rb:101`).

### `docs/primeros-pasos/reportes-entregables.md` — CORREGIDO (8 cambios)

- **Repetición mensual: días 1–28** (`app/models/deliverable_report.rb:25`).
- **Solo se permite una frecuencia** de repetición (`:30,76-80`).
- **Zoom: 80, 90, 100, 110 o 120 %** (`app/views/settings/deliverable_reports/_form.html.erb:94`).
- **Tamaños de página**: Carta, Oficio, A4 o B5.
- **El envío inmediato no está en todos los reportes** — CONDICIONAL.
- `update` responde `200` sin cuerpo (`deliverable_reports_controller.rb:82`).
- El envío de prueba devuelve `{notice}` con el mensaje de éxito o error.

---

## Lote `webapps-2` — 2026-12-12

### `docs/webapps/tablas-dinamicas-webapp-tables.md` — CORREGIDO (10 cambios)

- Las respuestas JSON de filas/tablas se ajustaron a los controladores reales.
- **`tables` se referencia por nombre, no por ID** — INCORRECTO.
- Varias respuestas marcadas como `204` son `200` con cuerpo.

### `docs/webapps/variables-webapp.md` — CORREGIDO (2 cambios)

- El valor de la variable no es obligatorio.
- Respuestas JSON ajustadas al controlador.

### `docs/webapps/sincronizacion-de-aplicaciones.md` — CORREGIDO (8 cambios)

- `sync_now` devuelve **`202`** en JSON — INCORRECTO.
- Se ajustaron rutas, parámetros y respuestas de AppSyncs.

---

## Lote `primeros-pasos-5` — 2026-12-12

### `docs/primeros-pasos/items.md` — CORREGIDO (16 cambios)

- **No existe campo "Proyectos"** en el formulario de ítem — INCORRECTO.
- **La importación acepta XLSX o CSV**; el botón se llama "Importar" y lleva a la
  importación con precios (`app/views/settings/items/index.html.erb:12-13`).
- **Se eliminó "Verificar Ítems Faltantes"** como paso de menú: el controlador
  `Settings::ItemImportChecksController` existe, pero **ninguna vista enlaza a él**;
  no es accesible desde la interfaz.
- **La exportación es CSV o XLS, no JSON** (`index.html.erb:14-15`).
- **`update` y `update_images` responden `204 No Content`**, no el ítem ni `{errors: []}`
  (`app/controllers/settings/items_controller.rb:207,239`).
- Se eliminaron ejemplos JSON duplicados y campos inexistentes (`gemma_q4f16_embedding`).
- En la API de creación, `reference` → `description`.

### `docs/primeros-pasos/variaciones-de-items.md` — CORREGIDO (4 cambios)

- La lista solo muestra **ítems activos**.
- El selector de "Ítem Maestro" y la tabla de atributos tienen condiciones distintas.
- `update_item_variations` devuelve `200` con el maestro y `item_attributes`, o `404`.

## Lote `reportes-ventas-1` — 2026-12-12

- `categoria-de-item-por-cliente.md` — CORREGIDO: filtros reales del reporte.
- `cierre-diario-de-items.md` — CORREGIDO: filtro por punto de venta.
- Otros 6 documentos — SIN_CAMBIOS (coinciden con el controlador).

## Lote `reportes-ventas-2` — 2026-12-12

- `cierre-diario-resumido.md`, `clientes-mensuales-por-vendedor.md`,
  `costos-de-items-en-facturas-en-una-fecha.md` — CORREGIDOS (filtros/columnas).
- Otros 5 — SIN_CAMBIOS.

---

## Lote `crm-1` — 2026-12-12

### `docs/crm/cotizaciones.md` — CORREGIDO (6 cambios)

1. **El parámetro de fecha es `date_raw`**, no `date` — INCORRECTO
   (`app/models/quote.rb:13`, `:86`).
2. **`update_payee` devuelve `{"status":"ok"}`**, no el beneficiario completo — INCORRECTO
   (`app/controllers/crm/quotes_controller.rb:956`).
3. **El endpoint de agencias devuelve `status: 500`** cuando ninguna cumple, con el detalle
   por agencia (`quotes_controller.rb:520`).
4. **Las monedas no se filtran por activas** — INCORRECTO: el endpoint devuelve
   `Currency.all` (`quotes_controller.rb:546-551`).
5. **Se reemplazaron las muestras de error por las respuestas reales**: `quote_html` +
   `error`, y `status: 5` + `message` (`quotes_controller.rb:729,871`).
6. **La orden de venta no es una factura no pagada** — INCORRECTO.

### `docs/crm/index.md` — SIN_CAMBIOS

---

## Lote `webapps-1` — 2026-12-12

### `docs/webapps/estructura-de-documentos.md` — CORREGIDO (3 cambios)

1. **`payee_id` no es obligatorio en facturas, envíos y transacciones** — INCORRECTO.
   El esquema se genera desde las columnas (`required: !column.null`,
   `app/controllers/apps/documents_structures_controller.rb:165-166`) y `invoices.payee_id`
   es nullable (`db/schema.rb:1990`).
2. **En Casos el campo es `client_id`**, no `payee_id` — INCORRECTO.
   Evidencia: `db/schema.rb:575` (`client_id`, `null: false`).
3. Corrección ortográfica de títulos ("Órdenes").

### `docs/webapps/incrustar-webapps.md` — CORREGIDO (3 cambios)

- Se añadió el contenido del formulario (nombre y campo "Código").
- **El paso de permisos aplica solo a usuarios no administradores** — CONDICIONAL,
  verificado en `apps/webapps_permissions`.
- Ortografía.

### `docs/webapps/index.md` — CORREGIDO (2 cambios)

- "webapps_dbs" → **Tablas dinámicas (WebApp Tables)**.
- Correcciones ortográficas.

### `docs/webapps/graphql.md` — SIN_CAMBIOS

---

## Lote `ventas-2/resto` — 2026-12-12

### `docs/ventas/configuraciones/descuentos.md` — CORREGIDO (7 cambios)

1. **Objetivos del descuento mal enumerados** — INCORRECTO: son ítems, paquetes,
   categorías de ítems y términos de pago (radio `applicable_target`,
   `app/views/sales/discounts/_form.html.erb:17-27`).
2. **"Aplicable a" es excluyente**, no "ítem, término o ambos".
3. **Faltaba el campo obligatorio de agencias** — INCOMPLETO
   (`agency_ids`, múltiple y `required: true`, `_form.html.erb:28-37`).
4. **`invoice_details_or_invoices` no es un campo del formulario**: lo determina
   la opción "Aplicable a".
5. **Filtro por categoría de cliente**: sin categoría seleccionada aplica a clientes
   sin categoría (`_form.html.erb:43-49`, hint de la vista).
6. **La asignación de ítems/paquetes es obligatoria al crear**, no un paso posterior.
7. **No hay eliminación desde la interfaz**: `Discount#destroyable?` devuelve `false`
   (`app/models/discount.rb:66-68`); el borrado solo existe por API, con
   `restrict_with_error` si hay facturas, detalles o casos (`discount.rb:20-22`).

### `docs/ventas/configuraciones/metodos-de-pago.md` — CORREGIDO (3 cambios)

1. **El rótulo de `printable_entry` es "Generar impresión"** — INCORRECTO
   (`app/views/sales/payment_methods/_form.html.erb:12`, `t("GeneratePrint")`).
2. **"Evitar mostrar cambio" limita el monto al saldo**, no solo oculta el cambio
   (`app/models/payment.rb:225-230`).
3. **La opción "Destruirlo" es condicional** — INCOMPLETO.

### `docs/ventas/configuraciones/index.md` — CORREGIDO (1 cambio)

El resumen de Descuentos hablaba de "categorías de clientes" como objetivo; son
categorías de ítems, con filtro opcional por categoría de cliente.

---

## Lote `ventas-3` — 2026-12-12

Los cinco documentos siguientes tienen su registro de cambios en esta sección.
`auditoria/lotes/ventas-3.md` contiene la bitácora de los demás documentos del lote.

### `docs/ventas/configuraciones/operaciones-de-gateway.md` — CORREGIDO (2)

La lista muestra ID, tipo, estado, gateway, cliente, pago, monto, fecha y hora; no
muestra tarjeta ni mensaje de error (esos aparecen en el detalle).
Evidencia: `app/views/sales/gateway_operation_intents/index.html.erb:29-38`.

### `docs/ventas/configuraciones/otras-configuraciones.md` — CORREGIDO (3)

- Validación de costo vs precio **impide** facturar, no solo alerta.
- Ajuste de secuencia aplica a El Salvador, Costa Rica y República Dominicana.
- Prorrateo de descuentos de línea solo en Guatemala.

### `docs/ventas/configuraciones/tarjetas-de-regalo.md` — CORREGIDO (6)

- La lista de tipos no muestra moneda; sí ítem asociado y stock.
- El canje es un **descuento** en la factura/orden, no un método de pago
  (`t('RedeemGiftCard')`, `app/views/sales/orders/_form.html.erb:186-211`).
- La consulta de saldo ocurre al canjear, no en una pantalla de lookup.
- Se corrigieron las respuestas de la API (`204` al eliminar, JSON real en detalle).

### `docs/ventas/configuraciones/terminos-de-pago.md` — CORREGIDO (2)

- Los "asientos extra" son un **número de divisiones 0–9**, no JSON.
- Eliminar solo se ofrece si no tiene categorías de clientes ni facturas.

### `docs/ventas/consolidad-ordenes.md` — CORREGIDO (10)

- Se entra por **Ventas > Órdenes > Consolidar Órdenes**, no por un menú propio
  (`app/views/sales/orders/index.html.erb:7`).
- El primer campo es **Agencia** (`sales_consolidates/new.html.erb:9-11`).
- Existe la casilla "Consolidar detalles de la orden" y un selector de ítem único
  (`new.html.erb:84-89`).
- No existe listado de consolidaciones con "Verificar"; se consulta desde la orden.
- Desconsolidar **anula** la factura (`app/models/sales_consolidate.rb:18-30`).

---

## Lote `primeros-pasos-4` — 2026-12-12

### `docs/primeros-pasos/formularios.md` — CORREGIDO (2 cambios)

1. **El acceso a versiones no es un botón "Versiones" del listado** — DESACTUALIZADO.
   En el listado se hace clic en el número de versión (solo aparece si `version > 1`,
   `app/views/settings/forms/index.html.erb:28`), o se abre el formulario y se usa el
   botón "Versiones" (`app/views/settings/forms/show.html.erb:118`).
2. **No existe un enlace "Ver" por versión** — INCORRECTO. La tabla solo ofrece
   "Hacer versión actual" (`app/views/settings/forms/versions.html.erb:44`).

### `docs/primeros-pasos/importaciones-de-datos.md` — CORREGIDO (7 cambios)

1. **Formatos aceptados**: Excel XLSX o CSV, no XLS (`accept: '.xlsx,.csv'`,
   `app/views/settings/data_imports/_form.html.erb:24`).
2. **Se añadieron tres tipos de importación** (incidentes, paquetes con precios y
   actualizar paquetes) — INCOMPLETO (`app/models/data_import.rb:3-19`).
3. **El padre no se elige en esta pantalla**: la importación se inicia desde el documento
   (`app/views/settings/data_imports/_form.html.erb:46`).
4. **El botón es "Crear importación de datos"**, no "Crear Data import"
   (`activerecord.models.data_import` = "importación de datos").
5. **El mapeo se guarda al seleccionarlo**, no con un botón "Actualizar Data import"
   (`app/assets/javascripts/settings/data_imports.js:425-444`).
6. **Los botones son "Validar" e "Importar"** y operan sobre las filas pendientes
   (`app/views/settings/data_imports/edit_data.html.erb:131-132`).
7. **Las respuestas JSON de la API son `{updated}`, `{valid, update}`, `{deleted}`,
   `{imported, updated, object}`**, no `{"status":"ok"}`
   (`app/controllers/settings/data_imports_controller.rb:346,356,397,410,458`).

---

## Lote `ventas-2` — 2026-12-12

### `docs/ventas/configuraciones/listados-de-precios.md` — CORREGIDO (2 cambios)

1. **La exclusividad es un botón de opción Cliente/Agencia, no una casilla** — INCORRECTO.
   Evidencia: `app/views/sales/price_lists/_form.html.erb:7` (`:as => :radio`,
   `[[t("Client"), true], [t("Agency"), false]]`).
2. **La vista de edición muestra categorías de clientes o agencias según la exclusividad** —
   INCOMPLETO. Evidencia: `app/views/sales/price_lists/_form.html.erb:9-10`.

### `docs/ventas/configuraciones/configuraciones-de-gateway.md` — CORREGIDO (3 cambios)

1. **El certificado acepta `.p12` y `.pfx`**, no `.pem`/`.crt` — INCORRECTO.
   Evidencia: `app/views/sales/gateway_configs/_form.html.erb:133` (`accept: ".p12,.pfx"`).
2. **Faltaba el campo "CVV requerido"** — INCOMPLETO.
   Evidencia: `app/views/sales/gateway_configs/_form.html.erb:60-66` (`require_cvv`, Sí/No).
3. **Eliminar configuración devuelve `204 No Content`**, no un JSON `{}` — INCORRECTO.
   Evidencia: `app/controllers/sales/gateway_configs_controller.rb:106` (`head :no_content`).

---

## Lote `permisos-de-acceso-1` — 2026-12-12

### `docs/permisos-de-acceso/invitaciones.md` — CORREGIDO (1 cambio)

**El bloqueo es por 10 intentos fallidos, no 5.** Evidencia:
`config/initializers/devise.rb:156` (`config.maximum_attempts = 10`).

### `docs/permisos-de-acceso/desactivar-suscripciones.md` — CORREGIDO (3 cambios)

1. **Asteriscos de obligatorio en campos equivocados** — INCORRECTO. Son obligatorios
   Usuario y Rol (`app/models/subscription.rb:9`), no ¿Activa? ni ¿Solo Lectura?.
2. **"Dejar el cuadro en blanco"** — INCORRECTO. Los booleanos son botones Sí/No
   (`app/helpers/application_helper.rb:388-412`); hay que seleccionar “No”.
3. **"Marque de nuevo la casilla"** — INCORRECTO. Se selecciona “Sí”.

### `contratos.md`, `mis-pagos.md` — REVISION_HUMANA

Secciones de API con ejemplos que no coinciden con el modelo/serialización
(`contracts` vs `Membership`, `@bills` sin asignar, placeholders vacíos). Se conservan
por ser zona sensible y requerir reescritura de bloques completos.

### `index.md` — SIN_CAMBIOS

Introducción general sin afirmaciones verificables.

---

## Lote `primeros-pasos-2b` — 2026-12-12

### `docs/primeros-pasos/formatos-impresion.md` — REVISION_HUMANA (2 correcciones aplicadas)

- **El mensaje tras editar los datos decía "la plantilla fue creada"** — INCORRECTO.
  `update_data` muestra `t("SuccessfullyUpdated")`
  (`app/controllers/settings/print_templates_controller.rb:202-203`).
- **Eliminar plantilla devuelve `200 OK`, no `204 No Content`** — INCORRECTO.
  Evidencia: `app/controllers/settings/print_templates_controller.rb:145` (`head :ok`).
- **Pendiente**: los ejemplos JSON de detalle/crear/actualizar muestran `image` como
  cadena y números como texto, mientras la serialización real devuelve `{"url": ...}` y
  números. Requiere reescribir tres bloques de ~30 líneas; se deja para revisión.

### `docs/primeros-pasos/importaciones-de-datos.md` — CORREGIDO (1 cambio)

Se añadieron tres tipos de importación que faltaban: "Crear Incidentes", "Crear Paquetes
con Precios" y "Actualizar Paquetes". Evidencia: `app/models/data_import.rb:3-19`.

---

## Lote `ventas-1` — 2026-12-12

### `docs/ventas/cobros-sin-confirmar.md` — CORREGIDO (2 cambios)

1. **El paso 3 apuntaba a "Nueva Factura"**, que crea una factura (`unpaid_invoices#new`),
   no un pago provisional. Lo correcto es el ícono de cobro sin confirmar por factura
   (`payments#new_unconfirmed`, `t("ChargeUnconfirmed")`).
   Evidencia: `app/views/sales/unpaid_invoices/_invoice.json.jbuilder:14`.
2. **"Imprimir Recibo Provisional" no es un botón.** Los enlaces son "Imprimir como
   {plantilla}" (`app/helpers/application_helper.rb`, `action_print_link`). Instrucción
   reescrita por función.

### `anular-una-factura-o-recibo.md`, `clientes.md`, `cobrar-facturas.md`, `cobrar-mas-de-lo-que-dice-la-factura.md` — SIN_CAMBIOS

Verificados navegación, formularios, lógica de sobre-cobro y endpoints. Dos supuestos
hallazgos («Crear Pago» y «Crear beneficiario» no existirían) eran falsos positivos:
Formtastic genera esos rótulos desde el modelo (`config/locales/es-DO.yml:276,401-403`).

---

## Lote `primeros-pasos-3` — 2026-12-12

### `index.md`, `numeracion-automatica.md`, `tipos-de-cambio.md` — SIN_CAMBIOS

Navegación, formularios, restricciones, códigos de borrado, exportaciones y endpoints
coinciden con el código. Quedan dudas de redacción en el ejemplo de restricciones de
numeración y en la descripción de la tasa vigente; detalle en `PENDIENTES.md`.

---

## Lote `primeros-pasos-2a` — 2026-12-12

### `docs/primeros-pasos/configuraciones-entidad.md` — CORREGIDO (2 cambios)

1. **Faltaban dos formatos de fecha** — INCOMPLETO. Se agregaron `AAAA-MM-DD` y
   `AAAAMMDD`. Evidencia: `app/models/settings/form_submission.rb:164-169`.
2. **La sección de valores booleanos describía cuatro formatos inexistentes** — INCORRECTO.
   El código define tres salidas: `true/false`, `verdadero/falso`, `S/N`.
   Evidencia: `app/models/settings/form_submission.rb:171-175`, uso en `:986-993`.

### `docs/primeros-pasos/empleados.md` — CORREGIDO (1 cambio)

La lista de columnas exportadas omitía estado y fecha de creación y agrupaba las tres
tarifas por hora en una. Evidencia: `app/controllers/settings/employees_controller.rb:88`.

### `docs/primeros-pasos/etiquetas.md` — SIN_CAMBIOS

Navegación, formularios, jerarquía y endpoints coinciden con `app/views/settings/tags`
y `app/models/tag_category.rb`.

---

## Lote `configuraciones-de-mi-usuario-2` — 2026-12-12

### `docs/configuraciones-de-mi-usuario/se-bloqueo-mi-cuenta.md` — CORREGIDO (3 cambios)

1. **El campo del formulario es correo electrónico, no "usuario"** — INCORRECTO.
   Evidencia: `app/views/devise/unlocks/new.html.erb:8` (`f.input :email, :label => t("Email")`).
2. **Los rótulos "Desbloquear mi cuenta" no corresponden a los botones de la interfaz** — INCORRECTO.
   El enlace de ingreso usa `NoUnlockInstructions?` (`devise/_links.erb:17-18`) y el botón de
   envío usa `ResendUnlockInstructions` (`devise/unlocks/new.html.erb:10`); `UnlockMyAccount`
   solo aparece en el correo (`mailer/unlock_instructions.html.erb:8`). Se reescribieron los
   pasos por función, sin citar rótulos no verificados.
3. **Faltaba el desbloqueo automático** — INCOMPLETO. `unlock_strategy = :both` y
   `unlock_in = 1.hour` (`config/initializers/devise.rb:152,159`).

---

## Lote `configuraciones-de-mi-usuario-1` — 2026-12-12

### `docs/configuraciones-de-mi-usuario/index.md` — CORREGIDO (revisión del orquestador)

Las dos llamadas `PATCH` (`/profile.json`, `/company.json`) responden `200 OK` sin
cuerpo (`head :ok`), no un JSON `{}` como mostraba el documento.
Evidencia: `app/controllers/profiles_controller.rb:111`, `app/controllers/companies_controller.rb:123`.

### `docs/configuraciones-de-mi-usuario/cambiar-de-entidad-empresa.md` — CORREGIDO (revisión del orquestador)

"navegar entre todas las empresas inscritas en el sistema" → "las empresas a las
que tiene acceso". El selector solo lista membresías `current: true, active: true`
(y, para no administradores, con suscripción activa).
Evidencia: `app/controllers/companies_controller.rb:36-43`.

### `docs/configuraciones-de-mi-usuario/ingresar-a-zauru.md` — CORREGIDO (1 errata)

"nevegador" → "navegador". Sin impacto funcional.

### `cambiar-mi-contrasena.md`, `olvide-mi-contrasena.md` — SIN_CAMBIOS

Flujos de perfil y recuperación verificados. Las etiquetas exactas provienen de un
backend de traducciones en BD/Redis (`config/initializers/i18n_backend.rb:71`), por
lo que no se pudieron confrontar en YAML.

---

---

# Cierre de módulos de la auditoría inicial (resumen)

Detalle con evidencia `archivo:línea` en la bitácora indicada.

| Módulo | Docs corregidos | Bitácoras | Hallazgos principales |
|---|---:|---|---|
| inventarios | 15 | `inventarios-1..3.md` | Entregas, reemplazo de ítems, reservaciones (lotes/series), tránsitos, existencias, auditoría de inventario, paquetes y traslados |
| contabilidad | 23 | `contabilidad-1..6.md` | Beneficiarios, centros de costo, cierre mensual, conciliación, presupuestos, cuentas contables, importaciones, IVA, partidas y las 10 transacciones |
| nominas | 16 | `nominas-1..3.md` | Configuraciones, puestos, beneficios/deducciones, métodos de pago, incidentes, contratos de trabajo, destajos y corridas |
| casos-de-soporte | 15 | `casos-soporte-1..2.md` | Crear/cerrar/eliminar caso, bitácora, series, correo, facturación, impresión, rentabilidad |
| punto-de-venta | 11 | `pos-1..2.md` | Factura, orden, cobro, reserva, compra, recepción, envíos, traslados y casos |
| ventas | 24 | `ventas-1..4.md` y este registro | Cobros, notas de crédito, anticipos, precios sugeridos, facturas electrónicas, tarjetas |
| reportes-de-contabilidad | 27 | `reportes-contabilidad-1..6.md` | Balances, libros, gastos por proyecto/etiqueta, aging y conciliaciones |
| reportes-de-nominas | 18 | `reportes-nominas-1..2.md` | Destajos, corridas, incidencias, conciliaciones, salarios y contratos |
| reportes-de-inventarios | 10 | `reportes-inventarios-1..2.md` | Balances de bodega, costos de envíos, producción, punto de reorden y movimientos |
| reportes-de-puntos-de-venta | 4 | `reportes-pdv-1..2.md` | Cierres diarios, productos y facturas |
| reportes-de-ventas | 57 | `reportes-ventas-1..12.md` | 101 documentos; filtros, columnas y cálculos |
| primeros-pasos | 9 | `primeros-pasos*.md` | Agencias, entidad, empleados, etiquetas, ítems, variaciones, proyectos, entregables |
| compras | 17 | `compras-1..4.md` | Órdenes, cargos, consolidados, recepción, devolución, requisiciones y proveedores |
| permisos-de-acceso | 6 | `permisos-de-acceso-1..2.md` | API de permisos reescrita, registros de acceso retirados, roles y suscripciones |
| webapps | 6 | `webapps-1..2.md` | Estructuras de documentos, tablas dinámicas, variables y AppSyncs |
| e-commerce | 9 | `ecommerce-1..2.md` | API de pedidos, credenciales, sincronización y órdenes |
| crm | 1 | `crm-1.md` | API de cotizaciones (`date_raw`, agencias, monedas, update_payee) |
| contratos | 5 | `contratos-1.md` | Configuración, conceptos, preliminares, activos y cerrados |
| reportes-de-contratos | 4 | `reportes-contratos-1.md` | Generación pendiente, cierre, vencimiento y consolidado |
| reportes-de-produccion | 5 | `reportes-produccion-1.md` | Consolidados, eficiencia, finalizadas y terminados |
| produccion | 10 | `produccion-1.md` | Listas de materiales, lotes y órdenes de producción/trabajo |
| contabilizacion-de-proyectos | 5 | `contab-proyectos-1.md` | Crear, subproyectos, adjuntar gasto/factura y presupuestos |
| reportes-de-casos-de-soporte | 2 | `reportes-casos-1.md` | Cierre diario y por hora |
| configuraciones-de-mi-usuario | 4 | `configuraciones-de-mi-usuario-1..2.md` | Entidad, contraseña, bloqueo y API |
| reportes-de-compras | 26 | `reportes-compras-1..4.md` | Costos, compras, kardex, órdenes y saldos de proveedores |
