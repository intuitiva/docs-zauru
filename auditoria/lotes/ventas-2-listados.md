## docs/ventas/configuraciones/listados-de-precios.md — CORREGIDO

### Verificado sin cambios
- Campos del formulario (active, name, description, ecommerce) — `app/views/sales/price_lists/_form.html.erb:3-6`
- Botón de envío "Actualizar lista de precio" — `app/views/sales/price_lists/_form.html.erb:15` (Formtastic "Actualizar %{model}")
- Filtros Activos/Inactivos/Todos — `app/views/sales/price_lists/index.html.erb:11-13`

### Cambio 1 — client_exclusive es una opción radio, no una caja
- Antes: "Marque **Exclusivo para cliente** (`client_exclusive`) si este listado de precios aplica únicamente a categorías de clientes específicas (no a agencias)."
- Después: "Elija la **Exclusividad** (`client_exclusive`): **Cliente** para asignar el listado a categorías de clientes específicas, o **Agencia** para asignarlo a agencias o puntos de venta."
- Clasificación: INCORRECTO
- Evidencia: `app/views/sales/price_lists/_form.html.erb:7`
- Confianza: alta

### Cambio 2 — la vista de edición muestra categorías o agencias según Exclusividad
- Antes: "En la vista de edición podrá:"
- Después: "En la vista de edición podrá asignar categorías de clientes o agencias, según la **Exclusividad** del listado:"
- Clasificación: INCOMPLETO
- Evidencia: `app/views/sales/price_lists/_form.html.erb:9-10`
- Confianza: alta

### Pendiente
- Referencia al tutorial "Precios Sugeridos" (`docs/ventas/precios-sugeridos.md`) — no verifiqué que ese tutorial describa cómo colocar precios en un listado de precios.
