# Lote compras-4 (2 documentos)

## docs/compras/terminos-de-pago.md — CORREGIDO

### Verificado sin cambios
- "Ir a compras" / "icono de configuraciones" — `app/views/purchases/index.html.erb:4` (enlace `t('Settings')`; el icono no está en la vista, ver pendiente).
- "Nuevo Termino de Pago" — `app/views/purchases/charge_terms/index.html.erb:13` + `app/helpers/application_helper.rb:248-250` (`t("New"+"PaymentTerm")`).
- URLs `/purchases/settings/charge_terms[/new]` — `config/routes.rb:879`.
- Campos Nombre, Desde, Hasta, % crédito, días de crédito — `app/views/purchases/charge_terms/_form.html.erb:6,16,30,44,55`.
- "Crear término de pago" — `_form.html.erb:177` + `config/locales/es-DO.yml:178,311` ("Crear término de pago").
- "% 100 = 1, contado = 0" — `app/models/charge_term.rb:24-25` (porcentaje obligatorio y ≤ 1).
- Listado/creación API devuelven JSON del registro — `charge_terms_controller.rb:21,80`; campos del ejemplo coinciden con `db/schema.rb:621-643`.
- Eliminar API → `204 No Content` — `charge_terms_controller.rb:128`.

### Cambio 1 — El campo Activo no es una casilla
- Antes: "Si deja el cheque en esta opción… Para desactivarlo debe remover el cheque en la casilla."
- Después: "Con ¿Activo? en “Sí”, el término de pago estará activo… Para desactivarlo seleccione “No”."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/purchases/charge_terms/_form.html.erb:3`, `app/helpers/application_helper.rb:388-401` (dos `radio_button` con rótulos Sí/No, no checkbox).
- Confianza: alta

### Cambio 2 — Actualizar por API no devuelve JSON
- Antes: "Esto devolverá un JSON similar a este:" + bloque de 25 líneas (sección "Actualizar un término de pago").
- Después: "En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/charge_terms_controller.rb:104` (`format.json { head :no_content }`).
- Confianza: alta

### Pendiente
- "Seleccionar el icono de configuraciones": `app/views/purchases/index.html.erb:3-14` es una lista de enlaces de texto; no encontré icono en la vista. No se corrige porque el icono podría venir de estilos globales; revisión humana.
- Ejemplo de respuesta de "Crear nuevo término de pago" muestra `"name": "Contado"` aunque la petición crea "Crédito 30 días" (`docs/compras/terminos-de-pago.md:141` vs `:154`). Se conserva: es un ejemplo marcado como "similar".
- La lista numerada no menciona los campos Cuenta de anticipo ni Centro de costo (`_form.html.erb:65,80`). No se agregan para no romper la correspondencia con los recuadros numerados de la captura.

## docs/compras/tipos-de-cargos.md — CORREGIDO

### Verificado sin cambios
- Pestaña "Tipos de cargos" en Configuraciones de Compras — `app/views/purchases/charge_types/index.html.erb:5`.
- "Nuevo Tipo de Cargo" — `charge_types/index.html.erb:13` + `app/helpers/application_helper.rb:248-250`.
- URLs `/purchases/settings/charge_types[/new]` — `config/routes.rb:926`.
- Campos Nombre, Cuenta, Incluido en el costo — `app/views/purchases/charge_types/_form.html.erb:4,14,27`.
- "Crear tipo de cargo" — `_form.html.erb:35` + `config/locales/es-DO.yml:178,314`.
- Mensaje de éxito al crear — `app/controllers/purchases/charge_types_controller.rb:62`.
- Listado/creación API devuelven JSON del registro — `charge_types_controller.rb:17,63`; campos del ejemplo coinciden con `db/schema.rb:656-663`.
- Eliminar API → `204 No Content` — `charge_types_controller.rb:99`.

### Cambio 3 — Incluido en el costo no es una casilla y viene marcado
- Antes: "Para que este cargo sea incluido en el costo de su producto debe seleccionar esta casilla."
- Después: "Para que este cargo sea incluido en el costo de su producto seleccione “Sí” en Incluido en el costo (viene seleccionado “Sí” de forma predeterminada)."
- Clasificación: DESACTUALIZADO
- Evidencia: `app/views/purchases/charge_types/_form.html.erb:27`, `app/helpers/application_helper.rb:388-401`, `db/schema.rb:663` (`default: true`).
- Confianza: alta

### Cambio 4 — Actualizar por API no devuelve JSON
- Antes: "Esto devolverá un JSON similar a este:" + bloque de 10 líneas (sección "Actualizar un tipo de cargo").
- Después: "En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo)."
- Clasificación: INCORRECTO
- Evidencia: `app/controllers/purchases/charge_types_controller.rb:81` (`format.json { head :no_content }`).
- Confianza: alta

### Pendiente
- Ejemplo de respuesta de "Crear nuevo tipo de cargo" muestra `"name": "IVA"` aunque la petición crea "Flete terrestre" (`docs/compras/tipos-de-cargos.md:99` vs `:112`). Se conserva: ejemplo marcado como "similar".
- "Seleccionar el icono de configuraciones" (`docs/compras/tipos-de-cargos.md:12`): mismo caso que el documento anterior.

## Nota de lote
- `git -C ../baculo status --short` reporta ` M db/structure.sql` con fecha 11-dic 19:13, anterior a esta sesión; no proviene de este lote (solo lectura).

