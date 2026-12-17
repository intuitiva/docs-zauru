---
title: "Lista de las Existencias Distintas a las Existencias de Lotes"
sidebar_label: "Lista de las Existencias Distintas a las Existencias de Lotes"
sidebar_position: 4
---

Este reporte lista los ítems y las agencias en los que las existencias del sistema no coinciden con la suma de las existencias registradas en sus lotes. Compara las cantidades disponibles, por ingresar y por egresar.

Para generar el reporte:

1. Ir a "Inventarios" > "Reportes".
2. Seleccionar "Auditar Sistema".
3. Seleccionar "Lista de las Existencias Distintas a las Existencias de Lotes".
4. Presionar "Verificar lotes".

La verificación se ejecuta en segundo plano y muestra el mensaje "Espere un momento..." mientras dura. Solo considera agencias no virtuales e ítems con registros en lotes. Al finalizar, la tabla lista los ítems y agencias con diferencias. Si no se encuentran diferencias, la pantalla muestra "Todo estaba cuadrado".

**Columnas**: "Código", "Nombre", "Agencia", "Disponibles", "Por Ingresar", "Por Egresar", "Disponibles en Lotes", "Por Ingresar a Lotes", "Por Egresar a Lotes" y "Lotes".

La columna "Disponibles" enlaza al registro de existencia y la columna "Lotes" enlaza los lotes registrados del ítem en la agencia.
