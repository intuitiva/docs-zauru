# Plan de auditoría de la documentación de Zauru ERP

Este archivo es el contrato de trabajo. Debes seguirlo al pie de la letra.
Si algo no está claro, **no improvises**: conserva el contenido y regístralo en
`auditoria/PENDIENTES.md` (o en tu bitácora de lote).

## 0. Contexto

| Proyecto | Ruta | Permiso |
|---|---|---|
| Documentación (Docusaurus 3) | `./docs/` | Lectura, edición y borrado justificado |
| Aplicación (Ruby on Rails) | `../baculo/` | **Solo lectura** |

Reglas absolutas:

1. **No modifiques nada dentro de `../baculo/`.** Ni un archivo, ni `git checkout`, ni migraciones.
2. No toques `docusaurus.config.js`, `sidebars.js`, `package.json`, `static/`, `src/`.
3. No crees documentación nueva de funcionalidades. Solo corriges/borras lo que ya existe.
4. No hagas `git commit`, `git push`, `git add`, `git stash`, `git checkout`, `git reset`.
5. No borres ni renombres imágenes.
6. No toques archivos de otros módulos (otros auditores trabajan en paralelo).
7. No edites `auditoria/PROGRESO.md`, `auditoria/CAMBIOS.md`, `auditoria/PENDIENTES.md`
   ni `auditoria/RESUMEN.md`: el orquestador los mantiene. Tú escribes **solo** tu
   bitácora `auditoria/lotes/<modulo>.md` (la ruta exacta se te indica en el encargo).
8. **No ejecutes `npm run build`** (hay builds en paralelo). El orquestador valida.
9. No inventes evidencia. Si no abriste el archivo, no lo cites.

## 1. Jerarquía de evidencia

De mayor a menor confianza:

1. Código ejecutable (`app/controllers`, `app/models`, `app/views`, `app/helpers`, `lib`)
2. Rutas (`config/routes.rb`)
3. Traducciones visibles (`config/locales/es-*.yml`, `en.yml`)
4. Pruebas (`test/`)
5. Documentación interna (`../baculo/doc`, `../baculo/docs`, `CLAUDE.md`)
6. Documentación actual (`docs/`) ← **nunca es evidencia de que algo existe**

Prioridad según el tipo de afirmación:
- Nombre de botón/campo/menú → vista + traducción.
- Regla de negocio → modelo/validador/controlador.
- Permiso → controlador + helpers de permisos + configuración de empresa.
- Reporte (columnas/filtros) → la vista del reporte y su controlador.

## 2. Mapa módulo → código

| Módulo docs | Rutas de código a inspeccionar primero |
|---|---|
| `primeros-pasos`, `configuraciones-de-mi-usuario` | `app/views/settings`, `app/views/companies`, `app/views/profiles`, `app/controllers/settings`, `app/controllers/companies_controller.rb`, `app/controllers/profiles_controller.rb`, `app/views/layouts` |
| `permisos-de-acceso` | `app/views/access_control`, `app/controllers/access_control`, `app/models` (roles/permisos), `app/helpers` |
| `ventas`, `reportes-de-ventas` | `app/views/sales`, `app/controllers/sales`, `app/models` (invoice/order/client…), `config/routes.rb` |
| `compras`, `reportes-de-compras` | `app/views/purchases`, `app/controllers/purchases` |
| `inventarios`, `reportes-de-inventarios` | `app/views/inventories`, `app/controllers/inventories` |
| `produccion`, `reportes-de-produccion` | `app/views/production`, `app/controllers/production` |
| `punto-de-venta`, `reportes-de-puntos-de-venta` | `app/views/pos`, `app/controllers/pos` |
| `contabilidad`, `reportes-de-contabilidad`, `contabilizacion-de-proyectos` | `app/views/accounting`, `app/controllers/accounting`, `app/views/projects` (si existe) |
| `nominas`, `reportes-de-nominas` | `app/views/payroll`, `app/controllers/payroll` |
| `contratos`, `reportes-de-contratos` | `app/views/contracts`, `app/controllers/contracts` |
| `casos-de-soporte`, `reportes-de-casos-de-soporte` | `app/views/support`, `app/controllers/support` |
| `crm` | `app/views/crm`, `app/controllers/crm` |
| `e-commerce` | `app/views/ecommerce`, `app/controllers/ecommerce` |
| `webapps` | `app/views/apps`, `app/controllers/apps` |

Los nombres en inglés son solo pistas de búsqueda, no equivalencias confirmadas.

Comandos útiles (desde la raíz de la documentación):

```bash
rg -n "Texto visible" ../baculo/app ../baculo/config/locales
rg -n "boton_o_clave" ../baculo/config/locales/es-*.yml
rg -n "def accion" ../baculo/app/controllers
ls ../baculo/app/views/<directorio>
```

## 3. Procedimiento obligatorio por documento

Repite esto **para cada archivo**, sin saltarte pasos:

1. **Leer el documento completo.**
2. **Extraer afirmaciones verificables** (una por una: navegación, botón, campo,
   obligatoriedad, permiso, cálculo, resultado, filtro de reporte, mensaje…).
3. **Localizar la funcionalidad** en el código con `rg` y `ls`. Si una búsqueda no
   da resultados, prueba sinónimos, traducción al inglés, nombre de la ruta y el
   controlador. **Una búsqueda vacía no prueba que algo no exista.**
4. **Rastrear el flujo**: vista → JavaScript → ruta → controlador (`before_action`,
   condiciones) → modelo/validaciones → callbacks/jobs/mailers → resultado visible.
5. **Clasificar cada afirmación**:

   | Clasificación | Acción |
   |---|---|
   | CORRECTO | Conservar |
   | INCORRECTO | Corregir |
   | DESACTUALIZADO | Actualizar |
   | INCOMPLETO | Completar el paso faltante |
   | CONDICIONAL | Aclarar la condición |
   | OBSOLETO | Eliminar (con evidencia) |
   | DUPLICADO | Consolidar |
   | NO_VERIFICABLE | **Conservar** + registrar |
   | CONFLICTO | **Conservar** + registrar |

6. **Editar solo lo comprobado**, con el mínimo cambio necesario.
7. **Releer el documento completo** y comparar con el código otra vez.
8. **Registrar** en tu bitácora: ruta, estado, cada cambio con evidencia
   `archivo:línea`, y cada pendiente.

## 4. Reglas de edición

- Puedes corregir/borrar una frase cuando tengas evidencia directa en el código.
- Puedes borrar una sección cuando **todas** sus instrucciones sean obsoletas y
  hayas descartado variantes por permisos, configuración o estado.
- Puedes borrar un documento completo **solo** si toda su funcionalidad está
  comprobadamente retirada o duplicada, revisaste referencias desde otros docs y
  lo justificas en tu bitácora. En caso de duda: **no borres**.
- **Nunca borres** porque una búsqueda no encontró coincidencias, porque el
  documento "se ve viejo", porque las capturas parezcan antiguas, o porque la
  función dependa de una configuración que no viste activa.
- Mantén front matter, `id`, `slug`, `sidebar_position`, `sidebar_label`, enlaces
  relativos, imágenes y componentes MDX.
- Escribe en español neutro, con los **nombres exactos** de la interfaz.
- **No** menciones archivos Ruby, controladores, métodos, tablas, líneas de código
  ni "según el código fuente". Esa evidencia va solo en la bitácora.
- No reescribas por estilo: si está correcto, no lo toques.
- **Listas alfabéticas (a., b., c.)**: describen los recuadros numerados de las
  capturas de pantalla. No las elimines. Corrige su texto solo si el código
  demuestra que la opción, el campo o el comportamiento descrito es falso.
- **No elimines capturas** ni sus `<figcaption>`; si la URL del figcaption ya no
  corresponde a ninguna ruta del código, regístralo como pendiente.

## 5. Zonas de doble verificación

Contabilidad, impuestos, facturación electrónica, nóminas, cálculos, costos de
inventario, movimientos de existencias, anulaciones, borrados y permisos.
Busca **dos fuentes** de evidencia (p. ej. controlador + modelo, o modelo + test).
Si no alcanza la certeza: conserva y registra para revisión humana.

## 6. Bitácora del lote (formato obligatorio)

Escribe en `auditoria/lotes/<modulo>.md`. Añade una sección por documento:

```markdown
## docs/modulo/archivo.md — CORREGIDO

### Verificado sin cambios
- "Menú Ventas > Facturas" — `app/views/sales/index.html.erb:12`, `config/locales/es-DO.yml:340`

### Cambio 1 — El campo X no es obligatorio siempre
- Antes: "El campo X es obligatorio."
- Después: "El campo X es obligatorio cuando se elige Y."
- Clasificación: CONDICIONAL
- Evidencia: `app/models/foo.rb:120-135`, `app/views/foo/_form.html.erb:45-52`
- Confianza: alta

### Pendiente
- "Afirmación…" — investigado en A, B, C; no se pudo confirmar porque…
```

Estados permitidos: `SIN_CAMBIOS`, `CORREGIDO`, `ELIMINADO`, `REVISION_HUMANA`, `PENDIENTE`.

## 7. Lista de comprobación final del lote

Antes de responder:

- [ ] Todos los documentos del lote tienen sección en la bitácora.
- [ ] Cada cambio cita `archivo:línea` que realmente leíste.
- [ ] `git diff --check` no reporta errores.
- [ ] Revisaste el `git diff` completo de tus archivos.
- [ ] `../baculo` sigue sin modificaciones (`git -C ../baculo status --short`).
- [ ] No tocaste archivos fuera de tu lote.

## 8. Límite de salida (obligatorio)

El modelo se corta si genera demasiado texto, y al cortarse **pierdes el trabajo**.

**Orden de trabajo obligatorio:**
1. Editar los documentos.
2. **Escribir la bitácora en el archivo** (antes de cualquier respuesta larga).
3. Responder en el chat con **una sola línea**: estado y número de cambios.

Reglas de brevedad:

- La bitácora se escribe **en el archivo**, nunca en el chat.
- Formato telegráfico: máximo 6 viñetas de evidencia por documento y una línea
  por cambio. Sin citas largas de código.
- La respuesta final en el chat: **máximo 15 líneas**; idealmente 3.
- Si un documento es muy largo, reduce el análisis a sus afirmaciones funcionales
  (navegación, campos, botones, permisos, cálculos, resultados).

## 9. Traducciones y rótulos generados

Los textos de la interfaz **no están en el repositorio**: `I18n` encadena un backend
que los lee de Redis (`config/initializers/i18n_backend.rb:71`). Consecuencias:

- Para validar un rótulo, verifica la **clave** que usa la vista (`t("OldPassword")`,
  `t("ChangeEntity")`…) y su semántica, no el literal en YAML.
- **No marques un documento como pendiente solo porque el literal español no esté en
  `config/locales`.** Eso aplica a casi toda la interfaz y no es un defecto del doc.
- Sí es un hallazgo que la vista use una clave distinta de la que el documento implica
  (p. ej. el doc dice "Guardar" y la vista usa `Cancel`), o que el elemento no exista.
- Registra en pendientes solo cuando la clave o la vista contradigan el documento.

### Rótulos generados por Formtastic

Un `f.action :submit` o `form.action :submit` **sin `label`** no está "sin botón":
Formtastic lo rotula como `"Crear %{model}"` / `"Actualizar %{model}"`
(`config/locales/es-DO.yml:401-403`). El modelo sale del objeto del formulario,
no del controlador. Ejemplos reales:

- Formulario de pagos sobre `Payment` → **"Crear Pago"** / "Actualizar Pago".
- Formulario de clientes sobre `Payee` → **"Crear beneficiario"**.
- Formulario de agencias con `t('helpers.submit.create', model: t('activerecord.models.agency'))` → "Crear Agencia".

Antes de afirmar que un botón no existe, revisa el objeto del `form_with`/`semantic_form_for`
y la traducción del modelo (`config/locales/es-*.yml`, clave `activerecord.models`).
