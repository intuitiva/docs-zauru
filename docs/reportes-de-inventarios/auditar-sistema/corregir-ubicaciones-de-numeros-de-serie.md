---
title: "Corregir Ubicaciones de Números de Serie"
sidebar_label: "Corregir Ubicaciones de Números de Serie"
sidebar_position: 1
---

Esta herramienta recalcula la ubicación de los números de serie a partir de su último movimiento registrado en un envío no anulado ni devuelto. Corrige la agencia actual y la agencia futura cuando no coinciden con ese movimiento.

Para ejecutar la corrección:

1. Ir a "Inventarios" > "Reportes".
2. Seleccionar "Auditar Sistema".
3. Seleccionar "Corregir Ubicaciones de Números de Serie".
4. Presionar "Verificar y corregir ubicaciones".

El proceso se ejecuta en segundo plano y muestra el mensaje "Espere un momento..." mientras dura.

Al finalizar:

- Si el último envío está entregado, el número de serie queda en la agencia de destino y sin agencia futura.
- Si el último envío no está entregado, el número de serie queda en la agencia de origen con la agencia de destino como ubicación futura.
- Los números de serie sin movimientos válidos pierden su ubicación y su ubicación futura.

La pantalla muestra los totales de números de serie corregidos y de ubicaciones limpiadas. La tabla de números de serie actualizados incluye las columnas "ID", "Nombre", "Item", "Última Ubicación" y "Nueva Ubicación", además del enlace al último envío. El "ID" enlaza al número de serie y el enlace final abre el envío correspondiente.
