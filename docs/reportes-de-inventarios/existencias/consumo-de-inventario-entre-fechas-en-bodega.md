---
title: "Consumo de Inventario entre Fechas en Bodega"
sidebar_label: "Consumo de Inventario entre Fechas en Bodega"
sidebar_position: 4
---

Este reporte muestra las entradas, salidas y movimientos de inventario de una agencia entre dos fechas, con el balance inicial al inicio del rango y el balance final al cierre. Úselo para analizar el consumo de una agencia en un período específico.

Para generar el reporte:

1. Ir a "Inventarios" > "Reportes".
2. Seleccionar "Existencias".
3. Seleccionar "Consumo de Inventario entre Fechas en Bodega".
4. Seleccionar "Fecha de inicio", "Fecha de Fin" y "Agencia".
5. Presionar "Cambiar".

**Filtros**:

- **"Fecha de inicio"** y **"Fecha de Fin"**: rango de fechas a consultar.
- **"Agencia"**: agencia a consultar.

**Columnas**: "Código", "Item", "Categoría del Item", "Balance Inicial" con la fecha de inicio, "Entrada", "Salida", "Movimientos" y "Balance Final" con la fecha de fin. La columna "Movimientos" muestra la diferencia entre entradas y salidas.

**Generar solicitud de traslado**:

- Con el botón "Generar Solicitud de Traslado con las Salidas" se crea una solicitud de traslado desde la agencia de origen configurada, con las cantidades de las salidas del período.
- Si la agencia seleccionada no tiene configurado un origen predeterminado para rellenar existencias, el sistema muestra el mensaje "No está configurado el origen predeterminado para rellenar existencias de la agencia seleccionada (Configuración del punto de venta)".

Con este reporte puede revisar el consumo de la agencia en el período y, si hace falta reabastecerla, generar la solicitud de traslado con las salidas del rango.