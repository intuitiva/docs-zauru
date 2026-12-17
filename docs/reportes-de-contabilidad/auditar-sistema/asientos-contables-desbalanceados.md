---
title: "Asientos contables desbalanceados"
sidebar_label: "Asientos contables desbalanceados"
sidebar_position: 2
---

Este reporte muestra los asientos contables de la entidad cuyo monto del asiento no coincide con la suma de sus particiones (splits). Sirve para auditar el sistema y localizar asientos con diferencias, por ejemplo, después de una migración o de una corrección manual de datos. El reporte se muestra en pantalla y no cuenta con exportación a Excel.

Para ingresar a este reporte:

1. Ir a "Contabilidad".
2. Seleccionar "Reportes".
3. Seleccionar "Asientos contables desbalanceados".

Este reporte no tiene parámetros de filtro: lista todos los asientos desbalanceados de la entidad, ordenados del más reciente al más antiguo. Si no hay asientos desbalanceados, la pantalla lo indica con un mensaje informativo.

La tabla de resultados muestra las siguientes columnas:

- **ID**: identificador del asiento, con enlace al asiento en el sistema.
- **EntryNumber**: número de identificación del asiento.
- **Reference**: referencia o folio del asiento.
- **Memo**: descripción del asiento (se muestra truncada a 30 caracteres en la tabla).
- **Date**: fecha del asiento.
- **Account**: nombre de la cuenta del asiento.
- **Amount**: monto del asiento.
- **SplitsSum**: suma de las particiones del asiento, considerando el tipo de cambio cuando la cuenta de la partición es de otra moneda.
- **Difference**: diferencia entre el monto del asiento y la suma de sus particiones.

Con este reporte puede identificar de un vistazo los asientos desbalanceados y su diferencia exacta, para investigar y corregir los datos contables correspondientes.
