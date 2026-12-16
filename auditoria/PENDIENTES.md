# Pendientes de la auditoría

Lista activa revalidada el 2026-12-13 contra el manual y sus recursos locales.
Las correcciones confirmadas en la documentación se registran en [CAMBIOS.md](CAMBIOS.md).
Los hallazgos que requieren verificar la aplicación conservan su evidencia histórica.

## Hallazgos por documento

| Documento | Afirmación | Investigación realizada | Motivo | Revisión necesaria |
|---|---|---|---|---|
| `primeros-pasos/agencias.md` | La bodega virtual no registra existencias pero sí movimientos | `app/models/agency.rb`, `app/views/settings/agencies/_form.html.erb` | La regla se aplica en la lógica de inventario, fuera de los archivos del módulo | Confirmar con el módulo de inventarios |
| `primeros-pasos/agencias.md` | El campo EAN-13 sirve para lector de código de barras | `_form.html.erb:27-36` | El campo existe ("Branch"), pero su uso con escáner no está en el código de la vista | Confirmar uso operativo |
| `primeros-pasos/agencias.md` | Orden de los campos a–r del formulario | `_form.html.erb` | El orden del documento no coincide con la vista actual; podría describir una versión anterior | Revisar capturas y actualizar el orden |
| `primeros-pasos/agencias.md` | Exportación agrupa "responsabilidades (bodega, punto de venta, taller, fábrica)" | `agencies_controller.rb:30-34` | El CSV exporta columnas separadas e incluye `factory`, que no es marcable en el formulario | Verificar origen del atributo `factory` |
| `primeros-pasos/beneficiarios.md` | "Campos en el orden del formulario" | `app/views/settings/payees/_form.html.erb` | El orden documentado no coincide con el formulario actual | Revisar capturas y reordenar |
| `primeros-pasos/beneficiarios.md` | "Tipo de contribuyente: Pequeño/Gran Contribuyente/Exento" | `_form.html.erb:239-241` | Son tres casillas independientes, no un campo con tres opciones | Confirmar redacción deseada |
| `primeros-pasos/beneficiarios.md` | "Casillas Proveedor y Cliente" | `_form.html.erb:41,59` | La UI usa botones Sí/No (`modern_form_boolean_field`) | Ajustar término "casilla" |
| `primeros-pasos/categorizar-items.md` | El formulario de categoría muestra Activo, Color y Súper Categoría, no mencionados en los pasos | `item_categories/_form.html.erb:3-36` | Omisión de campos opcionales; no invalida el procedimiento | Valorar si se documentan |
| `configuraciones-de-mi-usuario/cambiar-mi-contrasena.md` | Rótulos "antigua contraseña", "Nueva contraseña", "Confirmar nueva contraseña" | `profiles/edit_password.html.erb:6,15,22` | Las cadenas de UI viven en Redis, no en el repo; las claves existen | Confirmar rótulos en la app en ejecución |
| `configuraciones-de-mi-usuario/olvide-mi-contrasena.md` | "Ingresar a: Usuario / Reiniciar mi contraseña" | `devise/_links.erb:9-11`, `devise/passwords/new.html.erb` | No se encontró enlace rotulado exactamente así; las claves se resuelven en Redis | Confirmar texto real del formulario |
| `configuraciones-de-mi-usuario/index.md` | "Estas tareas son:" sin lista a continuación | lectura del documento | Defecto de estructura, no verificable contra el código | Decidir si se elimina la frase o se añade la lista |
| `primeros-pasos/configuraciones-entidad.md` | El menú tendría "Configuraciones de Entidad" / "Variables de Entidad" | `app/views/settings/index.html.erb:4-15`, `settings/settings_settings/new.html.erb:3` | El menú real lista `Settings`, `ExchangeRates`, `Employees`…; el encabezado es `t("OtherSettings")`. Los literales viven en Redis | Confirmar el nombre visible del menú |
| `primeros-pasos/configuraciones-entidad.md` | El figcaption enlaza `https://app.zauru.com/company/edit` | `config/routes.rb:79`, `companies_controller.rb:33-36` | Esa ruta es el selector de entidad, no la pantalla de configuraciones | Corregir la URL de la captura |
| `primeros-pasos/empleados.md` | El campo se llama "Locación" | `settings/employees/_form.html.erb:356` | La vista usa `t("Location")`; el literal en español se resuelve en Redis | Confirmar rótulo visible |
| `primeros-pasos/formatos-impresion.md` | Selección de «Grupos» | Bitácora [`primeros-pasos-2b.md`](lotes/primeros-pasos-2b.md) | No está claro si el usuario selecciona los grupos o si se heredan del formulario | Confirmar en la interfaz y precisar el paso |
| `primeros-pasos/numeracion-automatica.md` | "Colocar `id_number` en todos los documentos salvo factura y pago" | `document_automatic_numbers/_form.html.erb:22-32`, `document_automatic_number.rb:225-231` | El campo es un selector cuyas opciones dependen del modelo; no hay valor por defecto documentado | Confirmar la instrucción con el equipo |
| `primeros-pasos/numeracion-automatica.md` | Restricción "Cliente" para facturas | `db/schema.rb` (tabla `invoices`), `document_automatic_numbers_controller.rb:84,116,170` | `invoices` no tiene `customer_id`; las restricciones se arman con atributos `_id` | Confirmar cómo se restringe por cliente |
| `primeros-pasos/numeracion-automatica.md` | "Marcar el recuadro de Valor" para validar la restricción | `_form.html.erb:129-162` | La columna Valor muestra checkbox o selector según el tipo | Precisar la instrucción |
| `primeros-pasos/tipos-de-cambio.md` | El selector izquierdo es la "moneda local" | `exchange_rates/new.html.erb:15-29` | La etiqueta del grupo es `t("ExchangeRate")`; no hay restricción de moneda local en la vista | Confirmar rótulo y comportamiento |
| `primeros-pasos/tipos-de-cambio.md` | "Se usará el tipo de cambio más reciente" | `exchange_rate.rb:27-33`, `:103-152` | Hay varios métodos (último y por fecha); no se determinó cuál usa cada flujo | Confirmar por flujo |
| `ventas/anular-una-factura-o-recibo.md` | El paso dice "Verificar" (el ojo) | `application_helper.rb:228-230` | La vista usa `t("Details")`; el paréntesis identifica el ícono | Confirmar rótulo visible |
| `ventas/cobrar-facturas.md` | Sección "Cobro Consolidado de Facturas" | lectura del documento | Solo tiene encabezado e introducción, sin pasos | Completar o eliminar la sección |
| `ventas/cobrar-mas-de-lo-que-dice-la-factura.md` | Sección "Devolver el pago adicional" | lectura del documento | Solo introducción y capturas, sin pasos en texto | Completar los pasos |
| `permisos-de-acceso/contratos.md` | Respuestas JSON y eliminación de contratos | Ejemplos vigentes y bitácora [`permisos-de-acceso-1.md`](lotes/permisos-de-acceso-1.md) | Los ejemplos ahora representan membresías, pero el listado contradice la referencia histórica a `@bills` sin asignar; campos como `licenses_count` y el resultado al eliminar con cuotas requieren confirmación | Verificar el contrato de la API y ajustar los ejemplos |
| `permisos-de-acceso/mis-pagos.md` | Respuestas JSON de listado, detalle y creación | Ejemplos vigentes y bitácora [`permisos-de-acceso-1.md`](lotes/permisos-de-acceso-1.md) | Ya se retiraron los ejemplos vacíos; el listado contradice la nota histórica sobre `@bills` sin asignar y el alta con `201 Created` y referencia `temp` no está confirmada | Verificar códigos y cuerpos de respuesta antes de dar por cerrada la reescritura |
| `permisos-de-acceso/invitaciones.md` | API de crear invitación muestra un error de validación como respuesta | `access_control/invitations_controller.rb:72-80` | El ejemplo corresponde a `recipient_email: taken`, no al alta exitosa | Corregir el ejemplo JSON |
| `ventas/configuraciones/otras-configuraciones.md` | Condición que impide facturar por costo y precio | Texto vigente y registro en [CAMBIOS.md](CAMBIOS.md) | El manual dice que se bloquea cuando el costo es menor al precio; la auditoría registró el bloqueo, sin justificar el sentido de la comparación | Confirmar la condición exacta antes de cambiar el texto |
| `contabilizacion-de-proyectos/proyectos-balance-mensual.md` | Balance mensual por proyecto | Bitácora [`contab-proyectos-1.md`](lotes/contab-proyectos-1.md) | El documento describe un balance mes a mes; la auditoría registró un listado de transacciones sin agrupación mensual | Confirmar el cálculo y ajustar la descripción |
| `reportes-de-contabilidad/reportes-por-categoria-de-etiqueta.md` | Capturas y filtro de conciliación | Bitácora [`reportes-contabilidad-5.md`](lotes/reportes-contabilidad-5.md) | Las capturas muestran reportes por proyecto; hay una discrepancia en el filtro | Confirmar el alcance del filtro y asociar las capturas correctas |
| `reportes-de-compras/grupo-compras.md` e `index.md` | El título y el índice anuncian órdenes y pagos por comprador | Viñetas de `grupo-compras.md` | Se retiró el reporte de órdenes por comprador; sigue publicado el de pagos por comprador | Ajustar el título y la descripción del grupo |
| `reportes-de-compras/grupo-items.md` | Órdenes entre fechas descritas como «emitidas»; el kardex se describe con distinto alcance | `ordenes-de-compra-entre-fechas.md`, `kardex-de-producto-entre-fechas.md` | El manual de órdenes dice «recibidas»; el resumen del kardex incluye paquetes y el tutorial solo menciona un producto | Unificar las descripciones |
| `reportes-de-compras/costo-inventario-actual.md` | La introducción dice «costo unitario» | Columnas del mismo documento y `grupo-costos.md` | La tabla y el índice usan «costo promedio» | Unificar el término |
| `reportes-de-compras/index.md` y `grupo-auditoria-del-sistema.md` | Cobertura parcial de grupos y reportes | Bitácora [`reportes-compras-2.md`](lotes/reportes-compras-2.md); índices vigentes | El índice sigue sin mencionar Entradas y Descargas, y el grupo de auditoría solo enlaza un reporte | Decidir qué reportes y grupos deben tener documentación |
| `reportes-de-inventarios/grupo-existencias.md` y `grupo-movimientos.md` | Consumo entre fechas por bodega y envíos por ítem y bodega sin tutorial | Bitácora [`reportes-inventarios-2.md`](lotes/reportes-inventarios-2.md); grupos vigentes | Los grupos siguen sin incluir esas entradas | Decidir si se amplía la cobertura |
| `reportes-de-inventarios` (cinco tutoriales) | Rótulo «Generar reporte» frente a «Cambiar» | `producciones-mensuales.md`, `producciones-mensuales-por-empleado.md`, `productos-bajo-punto-de-re-orden.md`, `productos-movidos-entre-bodegas.md`, `ultimos-movimientos-por-bodega.md`; bitácora [`reportes-inventarios-2.md`](lotes/reportes-inventarios-2.md) | Otros tutoriales del módulo usan «Cambiar» | Confirmar el rótulo visible y unificar donde corresponda |
| `reportes-de-nominas/partidas-faltantes-en-destajos.md` | Se presenta como complemento de «Destajos Sin Partida Contable» | Introducción vigente; bitácora [`reportes-nominas-1.md`](lotes/reportes-nominas-1.md) | El otro tutorial ya se eliminó, pero la introducción sigue describiendo dos reportes distintos | Reescribir la introducción como un único reporte y confirmar qué lista |
| `reportes-de-nominas/grupo-auditoria-del-sistema.md` | El grupo cubre cuatro entradas; el resumen dice que el reporte de incidencias las lista | Bitácora [`reportes-nominas-1.md`](lotes/reportes-nominas-1.md); `incidencias-no-descontadas-correctamente.md` | La auditoría inicial registró seis entradas; el tutorial vigente indica que el reporte cuenta incidencias y sincroniza al abrir | Alinear la descripción de incidencias y confirmar qué entradas cubre el grupo |
| `nominas/index.md` | Aún anuncia los reportes «Destajos sin partida» y «Nóminas sin partida» | Resumen del grupo de auditoría | Ambos tutoriales ya se retiraron | Alinear el resumen con los reportes que quedaron |
| `reportes-de-ventas/index.md` y `grupo-pagos-y-cuentas-por-cobrar.md` | Sus resúmenes aún mencionan cheques | Introducciones vigentes y enlaces del grupo | Se retiró el reporte de cheques | Quitar la mención del reporte retirado |
| `reportes-de-ventas/item-por-cliente-con-alcance-de-factura.md` | Reporte y filtro `invoice_scope` | El documento y su enlace en `reportes-de-ventas/grupo-items.md` siguen publicados; bitácora [`reportes-ventas-6.md`](lotes/reportes-ventas-6.md) | La auditoría inicial no encontró el reporte ni el filtro | Decidir si se consolida con `item-por-cliente.md` y ajustar el enlace |
| `reportes-de-ventas/mis-clientes.md` | Reporte «Mis Clientes» | El documento y su enlace en `ventas/index.md` siguen publicados; bitácora [`reportes-ventas-8.md`](lotes/reportes-ventas-8.md) | La auditoría inicial encontró una acción vacía, sin vista ni enlace de menú | Decidir si se retira la página y actualizar la entrada del índice |
| `reportes-de-ventas/exportar-respuestas-certificadas.md` | El ejemplo de respuesta JSON se presenta sin distinguir país | Bitácora [`reportes-ventas-3.md`](lotes/reportes-ventas-3.md) | El ejemplo corresponde a El Salvador; la auditoría inicial registró otras formas de respuesta para Costa Rica y Guatemala | Aclarar a qué país corresponde el ejemplo |
| `reportes-de-ventas/ventas-mensuales-de-items.md` | La descripción general promete la contribución por ítem y paquete | Bitácora [`reportes-ventas-12.md`](lotes/reportes-ventas-12.md) | La auditoría inicial registró la contribución en JSON, no en la tabla HTML | Distinguir la interfaz de la respuesta de API |
| Inventarios de herramientas | Referencias residuales a páginas retiradas | `tools/screenshots/results.json`, `tools/embeddings/prescan_capacidad.json` | Son registros de herramientas; no generan enlaces en el manual publicado | Regenerar los inventarios cuando se vuelvan a ejecutar las herramientas |

## Índices que aún contradicen sus tutoriales

| Índice | Descripciones pendientes de alinear |
|---|---|
| `reportes-de-ventas/grupo-items.md:9-27` | Distinguir filtros de agrupaciones (ítem mensual, ventas agrupadas, ítems ordenados e ítems de proveedores); aclarar el alcance de costos, facturas mensuales y el flujo de órdenes e ítems no entregados. |
| `reportes-de-ventas/grupo-pagos-y-cuentas-por-cobrar.md:9-22` | Distinguir listados de agrupaciones, aclarar el período de ítems pagados y describir el papel de los filtros de vendedor, cobrador, categoría y etiqueta. |
| `reportes-de-ventas/grupo-puntos-de-venta.md:9-18` | El listado de clientes admite un rango de fechas; el cierre de producto no lista pagos; los reportes de órdenes se limitan a un punto de venta por consulta. |
| `reportes-de-ventas/index.md:20` | Alinear el resumen de clientes con `grupo-clientes.md` y `registro-de-clientes-entre-meses.md`. |
| `reportes-de-nominas/grupo-corridas-de-nomina.md:15` | El reporte filtra por agencia y muestra una fila por empleado; no agrupa por agencia. |
| `reportes-de-nominas/grupo-incidencias.md:9` | El reporte consulta un tipo de incidencia seleccionado; no agrupa todos los tipos. |

## Capturas sin archivo local

Hay 94 referencias a `/img/` en 47 documentos que no tienen un archivo con esa ruta
exacta en `static/img/`. Queda pendiente recuperar las capturas o corregir la ruta de
las que ya existan. Docusaurus ignora las imágenes rotas durante el build.

El cambio de importaciones (`f59fdd1`) también quitó las referencias a cinco capturas
que todavía tienen archivo: `beneficiarios-4.png`, `beneficiarios-5.png`,
`empleados-7.png`, `items-4.png` e `items-5.jpg`. Revisar si siguen ilustrando el flujo
vigente antes de reincorporarlas.

| Módulo | Documentos afectados | Referencias |
|---|---:|---:|
| casos-de-soporte | 3 | 5 |
| compras | 6 | 15 |
| contabilidad | 5 | 7 |
| contratos | 1 | 2 |
| inventarios | 3 | 5 |
| primeros-pasos | 3 | 4 |
| produccion | 9 | 27 |
| reportes-de-produccion | 5 | 5 |
| reportes-de-ventas | 3 | 6 |
| ventas | 9 | 18 |
