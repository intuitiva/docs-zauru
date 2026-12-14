---
title: "Reemplazar items de un envío"
sidebar_label: "Reemplazar items de un envío"
sidebar_position: 6
---

Cuando una reservación tiene muchos items, cargarlos uno por uno en el formulario puede ser lento. La opción "Reemplazar items de un envío" permite importar los movimientos desde un archivo Excel (.xlsx) o CSV, reemplazando todos los items y cantidades del envío en un solo paso. Solo aplica mientras el envío esté en estado de Reservación.

<figure>

![Lista de reservaciones donde se puede seleccionar la reservación a modificar.](/img/inventarios/reemplazar-items-de-un-envio-1.png)

<figcaption><a href="https://app.zauru.com/inventories/bookings">{"https://app.zauru.com/inventories/bookings"}</a></figcaption>
</figure>

## Reemplazar los items de una reservación

Los pasos para importar los movimientos de un envío son:

1. Ir a "Inventarios".
2. Seleccionar "Reservaciones".
3. Abrir la reservación cuyos movimientos desea reemplazar.
4. Seleccionar "Reemplazar items de un envío".

Se abre el formulario de [Importaciones de Datos](../../primeros-pasos/importaciones-de-datos.md) con el tipo **Reemplazar items de un envío** (`replace_movements`) y el envío ya seleccionados. El formulario muestra la bodega de origen y la de destino.

5. Descargar la plantilla de Excel desde el enlace de descarga.
6. Completar la plantilla con los items y cantidades del envío.
7. Seleccionar el archivo en el campo "Archivo".
8. Presionar "Crear importación de datos".

El archivo debe estar en formato `.xlsx` o `.csv`.

## Mapear columnas y validar

Después de subir el archivo, se abre la vista de edición de datos, donde se mapean las columnas del archivo con los campos del movimiento y se validan las filas:

1. Asignar cada columna del archivo al campo correspondiente. Los campos disponibles incluyen los campos del movimiento más `zid`, `serial_name`, `lot_name`, `ean13` y `code`.
2. Revisar y corregir los valores de las filas que lo requieran.
3. Validar las filas y corregir los errores. Compruebe que el archivo contiene el conjunto completo de movimientos que desea conservar.
4. Importar las filas validadas y revisar las cantidades en el envío.

Al importar la primera fila, Zauru reemplaza los movimientos existentes del envío. Las demás filas se agregan conforme se importan. Por eso conviene corregir todos los errores antes de iniciar la importación.

## Campos de la plantilla

Los campos disponibles para el tipo "Reemplazar items de un envío" son los campos del movimiento más identificadores del item:

- **zid**: identificador interno del item.
- **code**: código del item.
- **ean13**: código de barras del item.
- **booked_quantity**: cantidad reservada.
- **reference**: referencia del movimiento.
- **serial_name**: nombre del número de serie, para items identificables.
- **lot_name**: nombre del lote, para items perecederos.
- **entity_id**: identificador interno de la entidad.

Cada fila debe incluir al menos uno de `zid`, `code` o `ean13` para identificar el item.
