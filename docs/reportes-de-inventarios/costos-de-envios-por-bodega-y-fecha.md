---
title: "Costos de Envios por Bodega y Fecha"
sidebar_label: "Costos de Envios por Bodega y Fecha"
sidebar_position: 13
---

Cuando envía productos a la bodega de un cliente y quiere saber cuánto le costó de verdad cada entrega, este reporte le muestra el costo y el precio de venta sugerido de cada envío realizado. Es una forma sencilla de entender la rentabilidad de lo que sale de su bodega.

Para generar el reporte:

1. Ir a "Inventarios" > "Reportes".
2. Seleccionar "Costos de envios por bodega y fecha".
3. Seleccionar las bodegas y el rango de fechas. Usar "Beneficiario" para limitar la consulta.
4. Presionar "Cambiar".

**Filtros**:

- **Bodega Origen**: bodega desde donde salieron los productos.
- **Bodega Destino**: bodega del cliente que recibió el envío. Solo se listan las bodegas virtuales de tipo cliente y se puede consultar "Todos".
- **Desde** y **Hasta**: rango de fechas del envío. El reporte filtra por la fecha de creación del envío.
- **Beneficiario**: permite filtrar por uno o más beneficiarios.

**Columnas**: Referencia, Reservación #, Creado el, Entregado el, Entrega Estimada, Costo, Precio, NIT.

**Cálculo de costos**:

- El costo de cada envío se obtiene multiplicando la cantidad de cada movimiento por el costo promedio computado del producto a la fecha del movimiento.
- Si no hay costo computado, utiliza el costo promedio del ítem.
- El precio se obtiene del precio sugerido del producto (lista de precios general) vigente a la fecha de creación del envío; si no hay precio registrado, se muestra en cero.

**Exportación**: disponible en formato XLS.

Conocer el costo real de cada envío le ayuda a fijar mejores precios, defender sus márgenes y reconocer cuáles clientes justifican el esfuerzo de la entrega.
