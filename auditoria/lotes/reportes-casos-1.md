# Lote: Reportes de Casos de Soporte (parte 1)

Evidencia base: `app/controllers/support/reports_controller.rb`, `app/views/support/reports/*`,
`app/views/layouts/support/_reports.html.erb`, `app/views/layouts/_navigation.erb`,
`config/routes.rb:1039-1042`, `app/models/case.rb:197-201`.

## docs/reportes-de-casos-de-soporte/index.md — SIN_CAMBIOS

### Verificado sin cambios
- Menú "Soporte" → "Reportes" → "Cierre Diario" / "Cierre por Hora" — `_navigation.erb:133`, `support/index.html.erb:9`, `layouts/support/_reports.html.erb:4-5`
- Rutas de los dos reportes: `support/reports/daily_close` y `support/reports/hourly_close` — `config/routes.rb:1039-1042`
- "casos abiertos", "series atendidas" existen en el módulo — `_navigation.erb:138,140`, `app/views/support/`
- Enlaces `/reportes-de-casos-de-soporte/...` apuntan a los dos archivos existentes

## docs/reportes-de-casos-de-soporte/cierre-diario.md — CORREGIDO

### Verificado sin cambios
- Columnas "Serie", "casos cerrados", "promedio", "facturado": vista usa `SerialNumber`, `CasesClosed`, `AverageHours`, `Charged` y `sum(total)` — `daily_close.html.erb:31-34,42-44`; `reports_controller.rb:23`
- "tiempo promedio de cierre (creación → cierre)": `avg(closed_at - created_at)` — `reports_controller.rb:21`
- Agrupación por serie de numeración — `reports_controller.rb:23` (`group("serial_id")`)
- Captura/figcaption `https://app.zauru.com/support/reports/daily_close` corresponde a ruta real — `config/routes.rb:1039-1040`
- Parámetro "Fecha" y valor por defecto hoy — `daily_close.html.erb:6-8`; `reports_controller.rb:7`

### Cambio 1 — El menú se llama "Soporte", no "Casos de Soporte"
- Antes: `1. Ir a "Casos de Soporte".`
- Después: `1. Ir a "Soporte".`
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:133` (`t("Support")`), consistente con `docs/casos-de-soporte/*.md`
- Confianza: media-alta

### Cambio 2 — El filtro es la fecha de recepción del caso, no la fecha de cierre
- Antes: "**Fecha**: día a consultar. Por defecto muestra la fecha actual."
- Después: se añade "Se incluyen los casos cerrados cuya fecha de recepción corresponde a ese día."
- Clasificación: INCOMPLETO
- Evidencia: `reports_controller.rb:22-23` (`where(c[:date].eq(@date))`, `where(:closed => true, :date => @date)`); `date` es "Fecha de recepción" en `support/cases/_form.html.erb:34`
- Confianza: alta

### Pendiente
- La columna rotulada `AverageHours` se muestra como `h:mm` (horas:minutos), no como horas decimales — `daily_close.html.erb:43`. No contradice el texto del doc; revisión humana por si conviene aclarar el formato.
- El encabezado del panel lateral de reportes de soporte usa la clave `PointsOfSale` — `layouts/support/_reports.html.erb:1`. Es un defecto de la aplicación, no del documento.

## Nota de estado del árbol
- `git -C ../baculo status --short` ya reportaba `M db/structure.sql` al iniciar el lote; no lo abrí ni modifiqué. Este lote no escribió nada en `../baculo`.

## docs/reportes-de-casos-de-soporte/cierre-por-hora.md — CORREGIDO

### Verificado sin cambios
- Columnas y contenido por serie iguales al cierre diario — `hourly_close.html.erb:45-48,56-58`
- "Horas" por defecto 2 y opciones 1–24 — `reports_controller.rb:54-55`; `hourly_close.html.erb:18`
- Promedio de cierre = `closed_at - created_at` — `reports_controller.rb:60`
- Ruta `support/reports/hourly_close` y acceso por menú — `config/routes.rb:1041`, `layouts/support/_reports.html.erb:5`

### Cambio 1 — El menú se llama "Soporte", no "Casos de Soporte"
- Antes: `1. Ir a "Casos de Soporte".`
- Después: `1. Ir a "Soporte".`
- Clasificación: INCORRECTO
- Evidencia: `app/views/layouts/_navigation.erb:133`
- Confianza: media-alta

### Cambio 2 — Los parámetros reales son "Fecha de inicio" y "Horas"
- Antes: "**Fecha**" y "**Hora de inicio**" como dos campos separados.
- Después: "**Fecha de inicio**: día y hora desde los que inicia la ventana. Por defecto, la fecha actual a las 00:00." + "**Horas**..."
- Clasificación: DESACTUALIZADO
- Evidencia: `hourly_close.html.erb:8-11` (un solo campo `StartDate` con fecha + selector de hora); `reports_controller.rb:36,45-49,54`
- Confianza: alta

### Cambio 3 — La ventana se aplica a la fecha de creación del caso
- Antes: "muestra la operación de los casos cerrados dentro de una ventana de horas específica"
- Después: "limita la consulta a una ventana de horas específica" + viñeta "Solo se consideran los casos cerrados que se crearon dentro de la ventana de horas indicada."
- Clasificación: CONDICIONAL
- Evidencia: `reports_controller.rb:61-62` (`created_at.gteq(@start_datetime).and(c[:created_at].lteq(@end_datetime))`, `:created_at => @start_datetime..@end_datetime`) frente a `closed_at` real en `app/models/case.rb:198`
- Confianza: alta
