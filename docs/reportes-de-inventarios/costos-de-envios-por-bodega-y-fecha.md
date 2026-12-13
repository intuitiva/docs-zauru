---
title: "Costos de Envios por Bodega y Fecha"
sidebar_label: "Costos de Envios por Bodega y Fecha"
sidebar_position: 14
---

Cuando envía productos a la bodega de un cliente y quiere saber cuánto le costó de verdad cada entrega, este reporte le muestra el costo y el precio de venta sugerido de cada envío realizado. Es una forma sencilla de entender la rentabilidad de lo que sale de su bodega.

Para generar el reporte:

1. Ir a "Inventarios" > "Reportes".
2. Seleccionar "Costos de envios por bodega y fecha".
3. Seleccionar las bodegas, el rango de fechas y los proveedores.
4. Presionar "Cambiar".

**Filtros**:

- **Bodega origen**: bodega desde donde salieron los productos.
- **Bodega destino**: bodega del cliente que recibió el envío. Solo se listan las bodegas virtuales de tipo cliente y se puede consultar **Todas**.
- **Desde** y **Hasta**: rango de fechas del envío. El reporte filtra por la fecha de creación del envío.
- **Proveedor**: filtrar por uno o más proveedores.

**Columnas**: referencia, número de reserva, fecha de creación, fecha de entrega, entrega planificada, costo, precio, identificación fiscal del proveedor y proveedor.

**Calculo de costos**:

- El costo de cada envío se obtiene multiplicando la cantidad de cada movimiento por el costo promedio computado del producto a la fecha del movimiento.
- Si no hay costo computado, utiliza el costo promedio del ítem.
- El precio se obtiene del precio sugerido del producto (lista de precios general) vigente a la fecha de creación del envío; si no hay precio registrado, se muestra en cero.

**Exportacion**: disponible en formato XLS.

Conocer el costo real de cada envío le ayuda a fijar mejores precios, defender sus márgenes y reconocer cuáles clientes justifican el esfuerzo de la entrega.
