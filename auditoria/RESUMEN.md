# Auditoría de documentación Zauru ERP

## Información general

- Fecha de inicio: 2026-12-12
- Cierre de la auditoría inicial: 2026-12-12
- Revalidación documental: 2026-12-13
- Commit de documentación inicial: `a8dfea1d4595275acb0cf897be1ae27bd72860d5`
- Commit de aplicación utilizado en la auditoría inicial: `2624566ddfa03a36ad4cb6f89067bcb06f8f21bf`
- Documentos Markdown inventariados: **484**
- Modelos auditores: `local/qwen4-opencode` (lotes iniciales) y
  `opencode-go/deepseek-v4.1-flash` (resto)
- Revalidación con tres subagentes `opencode-go/qwen4-max`
- Bitácoras: 77 archivos en `auditoria/lotes/`

## Resultados

| Métrica | Cantidad |
|---|---:|
| Documentos originales | 484 |
| Documentos revisados | 484 |
| Documentos vigentes | 477 |
| Documentos correctos sin cambios | 134 |
| Documentos corregidos | 334 |
| Documentos eliminados | 7 |
| Documentos que requieren revisión humana según el inventario | 9 |
| Documentos pendientes de primera revisión | 0 |
| Referencias a capturas sin archivo local | 94 |
| Build de revalidación | **OK** (`mise exec node@22.17.1 -- npm run build`) |

## Estado por módulo

El total incluye los archivos eliminados porque forman parte del inventario original.
`PENDIENTE` indica una página que aún no se ha revisado; los hallazgos que siguen
abiertos después de revisar una página se consultan en [PENDIENTES.md](PENDIENTES.md).

| Módulo | Total | PENDIENTE | EN_REVISION | SIN_CAMBIOS | CORREGIDO | ELIMINADO | REVISION_HUMANA |
|---|---:|---:|---:|---:|---:|---:|---:|
| casos-de-soporte | 16 | 0 | 0 | 1 | 15 | 0 | 0 |
| compras | 22 | 0 | 0 | 5 | 17 | 0 | 0 |
| configuraciones-de-mi-usuario | 6 | 0 | 0 | 2 | 4 | 0 | 0 |
| contabilidad | 26 | 0 | 0 | 3 | 23 | 0 | 0 |
| contabilizacion-de-proyectos | 7 | 0 | 0 | 1 | 5 | 0 | 1 |
| contratos | 7 | 0 | 0 | 2 | 5 | 0 | 0 |
| crm | 2 | 0 | 0 | 1 | 1 | 0 | 0 |
| e-commerce | 11 | 0 | 0 | 2 | 9 | 0 | 0 |
| inventarios | 22 | 0 | 0 | 6 | 16 | 0 | 0 |
| nominas | 21 | 0 | 0 | 5 | 16 | 0 | 0 |
| permisos-de-acceso | 9 | 0 | 0 | 1 | 6 | 0 | 2 |
| primeros-pasos | 18 | 0 | 0 | 7 | 10 | 0 | 1 |
| produccion | 10 | 0 | 0 | 0 | 10 | 0 | 0 |
| punto-de-venta | 12 | 0 | 0 | 1 | 11 | 0 | 0 |
| reportes-de-casos-de-soporte | 3 | 0 | 0 | 1 | 2 | 0 | 0 |
| reportes-de-compras | 33 | 0 | 0 | 6 | 26 | 1 | 0 |
| reportes-de-contabilidad | 46 | 0 | 0 | 18 | 27 | 0 | 1 |
| reportes-de-contratos | 5 | 0 | 0 | 1 | 4 | 0 | 0 |
| reportes-de-inventarios | 20 | 0 | 0 | 7 | 12 | 1 | 0 |
| reportes-de-nominas | 30 | 0 | 0 | 8 | 18 | 2 | 2 |
| reportes-de-produccion | 9 | 0 | 0 | 4 | 5 | 0 | 0 |
| reportes-de-puntos-de-venta | 11 | 0 | 0 | 7 | 4 | 0 | 0 |
| reportes-de-ventas | 101 | 0 | 0 | 39 | 57 | 3 | 2 |
| ventas | 30 | 0 | 0 | 5 | 25 | 0 | 0 |
| webapps | 7 | 0 | 0 | 1 | 6 | 0 | 0 |
| **Total** | **484** | **0** | **0** | **134** | **334** | **7** | **9** |

## Principales errores encontrados

1. **Navegación y nombres de menús desactualizados** en muchos módulos: rutas que ya no
   existen, secciones movidas (p. ej. consolidar órdenes pasó de menú propio a
   *Ventas > Órdenes*), botones renombrados.
2. **Campos y opciones que no existen o cambiaron de tipo**: casillas que hoy son botones
   Sí/No (`agencies`, `subscriptions`, `price_lists`), campos que ya no están
   (`Proyectos` en ítems), opciones nuevas sin documentar (CVV, supervisor de categoría).
3. **Respuestas de API erróneas**: códigos `204` que son `200` y viceversa, ejemplos
   `{"status":"ok"}` genéricos, `image` serializada como cadena, parámetros con nombre
   equivocado (`date` → `date_raw`) y ejemplos que mostraban errores de validación.
4. **Flujos mal descritos**: “Nueva Factura” en lugar de cobro sin confirmar, consulta de
   saldo de tarjetas de regalo donde no existe, reapertura de órdenes sin botón en la
   interfaz, impresión con rótulos que no son botones (“Imprimir como {plantilla}”).
5. **Reglas de negocio mal explicadas**: descuentos sin campo de agencias obligatorio,
   filtro por categoría de cliente interpretado al revés, cierre contable “temporal y
   definitivo” como dos flujos cuando es uno, consolidar detalles de factura, redondeo y
   tarifas de nómina.
6. **Reportes descritos que no existen** o que duplican otro documento (ver abajo).

## Seguimiento

- [PENDIENTES.md](PENDIENTES.md) contiene los hallazgos abiertos. Un documento puede tener
  correcciones registradas y conservar un pendiente puntual.
- [CAMBIOS.md](CAMBIOS.md#revalidación-documental--2026-12-13) registra las correcciones
  constatadas y las siete páginas ya eliminadas.
- [PROGRESO.md](PROGRESO.md) conserva una fila por documento del inventario original.
  Las bitácoras y el plan de lotes son el registro de la auditoría inicial.

## Verificación de evidencias de la auditoría inicial

- 77 bitácoras revisadas con `auditoria/verificar-evidencia.sh`.
- Se corrigieron 6 citas que no resolvían: 4 por rutas truncadas, 1 por línea fuera de
  rango (`produccion-1`, `entries/index`), 1 por archivo vacío.
- Única referencia no resoluble: un archivo del gem **CarrierWave**
  (`carrierwave-3.1.2/lib/...`), que no está vendorizado en el repositorio.
- `git diff --check`: sin errores.

## Build

- Línea base (antes de auditar): **OK**.
- Build al cierre de la auditoría inicial: **OK**.
- Build de la revalidación: **OK** (`mise exec node@22.17.1 -- npm run build`).
- Nota: el `node` global es 18.12.1 y Docusaurus exige >= 20. Usar
  `mise exec node@22.17.1 -- npm run build`.
- Se corrigió un error MDX introducido durante la auditoría: `<plantilla>` se interpretaba
  como JSX; se reemplazó por `«plantilla»` en `casos-imprimir-y-descargar.md`.

## Limitaciones

- **Traducciones fuera del repo**: la interfaz resuelve los textos desde Redis
  (`config/initializers/i18n_backend.rb:71`). Los rótulos exactos no se pueden confrontar
  en `config/locales`; se validó la **clave** usada por la vista.
- **Rótulos generados por Formtastic**: `f.action :submit` sin label produce
  `"Crear %{model}"` / `"Actualizar %{model}"` (`config/locales/es-DO.yml:401-403`).
- **Capturas de pantalla**: la revalidación comprobó que las rutas `/img/` tengan archivo
  local. Las notas sobre contenido visual y rutas de `figcaption` provienen de las
  bitácoras de la auditoría inicial.
- **Plantillas de impresión**: viven en base de datos; los cambios de formato de impresión
  no son verificables desde el repo.
- **Servicios externos**: OAuth (`id.zauru.com`), CRM, pasarelas de pago, FEL y
  WooCommerce no son verificables desde este repositorio.
- **Ejemplos JSON de API**: se compararon las reescrituras con las notas de la auditoría
  inicial. Las respuestas de Contratos y Mis Pagos aún requieren confirmación.
- **Evidencia en bitácoras**: algunas citas usan rutas truncadas (`.../_form.html.erb`) o
  nombres de archivo sin ruta. Se normalizaron las que impedían localizar el archivo; el
  verificador `auditoria/verificar-evidencia.sh` resuelve nombres sueltos por búsqueda.

## Cómo reanudar

1. Consultar [PENDIENTES.md](PENDIENTES.md) para decidir qué revisar.
2. Usar `auditoria/lotes/<modulo>.md` para recuperar la evidencia histórica de cada hallazgo.
3. Registrar las resoluciones en `auditoria/CAMBIOS.md` y actualizar la lista de pendientes.
4. Para actualizar el inventario y regenerar el progreso: `./auditoria/estado.sh <ESTADO> <bitacora> <doc…>`.
