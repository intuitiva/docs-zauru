---
title: "Importaciones de Datos"
sidebar_label: "Importaciones de Datos"
sidebar_position: 10
---

Cuando comienza a usar Zauru, es normal llegar con cientos de productos, clientes o empleados ya registrados en hojas de Excel. Las importaciones de datos le permiten subirlos de forma masiva desde archivos Excel (XLSX) o CSV, con un sistema de mapeo flexible que le permite indicar qué columna de su archivo corresponde a qué campo de Zauru. Además, puede validar cada fila antes de importarla definitivamente, para corregir errores sin ensuciar su información.

## Tipos de Documentos Soportados para Importación

Zauru soporta la importación de los siguientes tipos de documentos:

| Tipo de documento | `file_type` en el API | Qué permite cargar |
| --- | --- | --- |
| Crear items con precio | `items_with_prices` | [Ítems nuevos](items.md) y, opcionalmente, su precio sugerido. |
| Actualizar items | `items_update` | Ítems existentes y, opcionalmente, un nuevo precio sugerido. |
| Crear beneficiarios | `payees_create` | [Clientes y proveedores](beneficiarios.md#importar-beneficiarios) nuevos. |
| Actualizar beneficiarios | `payees_update` | Clientes y proveedores existentes. |
| Reemplazar items de un envío | `replace_movements` | Movimientos de un [envío existente](../inventarios/envios/reemplazar-items-de-un-envio.md). |
| Reemplazar items de una orden de compra | `replace_purchase_order_details` | [Detalles de una orden de compra existente](../compras/ordenes-de-compra/crear-ordenes-de-compra.md#reemplazar-detalles-de-una-orden-desde-un-archivo). |
| Crear empleados | `employees` | [Empleados](empleados.md#importar-empleados) nuevos. |
| Crear agencias | `agencies` | La plantilla no incluye la dirección que exige una agencia física. Para crearla, use el [formulario de Agencias](agencias.md). |
| Crear contratos de trabajo | `work_contracts` | [Contratos](../nominas/contratos-de-trabajo.md#importar-contratos-de-trabajo) para empleados existentes. |
| Crear empleados y contratos de trabajo | `employee_work_contracs` | Empleados nuevos junto con sus contratos. |
| Crear gastos | `expenses` | [Gastos](../compras/ordenes-de-compra/crear-ordenes-de-compra.md#importar-gastos) con sus detalles de órdenes de compra y cuentas contables. |
| Crear Incidentes | `incidents` | [Incidentes de nómina](../nominas/incidentes.md#importación-masiva-de-incidentes) para empleados existentes. |
| Crear Paquetes con Precios | `bundles_with_prices` | [Paquetes nuevos](../inventarios/inventarios-paquetes.md), su composición y, opcionalmente, su precio sugerido. |
| Actualizar Paquetes | `bundles_update` | Datos de paquetes existentes, con opción de reemplazar la composición o agregar un precio sugerido. |

### Ítems, precios sugeridos y existencias

Para cargar un catálogo nuevo, elija **Crear items con precio**. Cada fila puede incluir los datos del ítem y de su precio. Por ejemplo, mapee «Código», «Nombre», «Precio» y «Moneda del precio» a `code`, `name`, `price_amount` y `price_currency_code`, respectivamente. Si los ítems ya existen y solo quiere cargar precios, elija **Actualizar items** y use su código, ZID o código de barras para identificarlos. Consulte [Precios sugeridos](../ventas/precios-sugeridos.md#importar-precios-desde-excel) para los campos de precios de ítems y paquetes.

Para cargar también las cantidades de inventario, importe primero los ítems y sus precios. Luego use [Subir existencias iniciales](../inventarios/inventarios-existencia.md) para cargar las cantidades por agencia. Los tipos de ítems de "Importaciones de Datos" no incluyen columnas de existencias.

Las [cuentas y partidas contables](../contabilidad/importaciones.md), las [facturas no pagadas](../ventas/importar-facturas-no-pagadas.md) y los [costos iniciales](../compras/preparacion-subir-costos-iniciales.md) también tienen formularios de importación propios.

## Nueva Importación de Datos

Los pasos para crear una nueva importación de datos son:

1. Ir a "Configuraciones".
2. Seleccionar "Importaciones de Datos".
3. Seleccionar [Nueva Importación de Datos](https://app.zauru.com/settings/data_imports/new).

Le deberán aparecer las opciones para crear una nueva importación:

a. Seleccione el tipo de documento que desea importar de la lista desplegable.

b. Si el tipo de documento lo requiere (por ejemplo, "Reemplazar Movimientos" o "Reemplazar Detalles de Órdenes de Compra"), inicie la importación desde el documento correspondiente (el envío o la orden de compra) usando su enlace de importación; el objeto padre al que se asociarán los datos aparecerá indicado en esta pantalla.

c. Descargue la plantilla XLSX del tipo seleccionado o prepare su propio archivo XLSX o CSV. Adjunte el archivo con los datos a importar.

d. Puede agregar una nota o memo para identificar esta importación.

e. Presione "Crear importación de datos" para iniciar el proceso.

## Mapeo de Columnas

Después de crear la importación, Zauru preparará el archivo en segundo plano: mientras tanto verá un aviso de que la importación se está preparando y, cuando termine, la pantalla mostrará una tabla con las filas de datos y una lista desplegable de mapeo en el encabezado de cada columna.

Si Zauru indica que el archivo está vacío o que no pudo prepararlo, use la opción para reemplazar el archivo y adjunte uno corregido.

Los pasos para mapear las columnas son:

1. Para cada columna de su archivo, seleccione en el encabezado de esa columna el campo de Zauru al que corresponde.

2. Todos los campos disponibles para el tipo de documento seleccionado aparecerán en la lista desplegable.

3. Si una columna contiene una referencia a otro registro, seleccione el campo que corresponda al dato del archivo. Por ejemplo, use `brand_id` para el ID de la marca o `brand_name` para su nombre en una importación de ítems.

El mapeo de cada columna se guarda automáticamente al seleccionarlo; no hay que presionar ningún botón para guardarlo. Si el archivo incluye una fila de encabezados o de ejemplo y aparece en la tabla, elimínela antes de validar: Zauru lee las filas de la primera hoja como datos.

## Gestión de Datos

En la vista de edición de datos usted podrá:

1. **Validar filas:** Presione "Validar" para validar todas las filas pendientes. Las filas válidas se marcan y las que tienen errores muestran el mensaje correspondiente.

2. **Importar filas:** Una vez validadas, presione "Importar" para crear o actualizar los registros en Zauru. El botón procesa las filas validadas.

3. **Editar datos de filas:** Puede modificar los valores de cualquier celda antes de importar.

4. **Eliminar filas:** Puede eliminar filas que no desee importar.

5. **Eliminar columnas:** Puede eliminar columnas completas que no necesite mapear.

## Proceso de Validación e Importación

El flujo de trabajo recomendado para una importación exitosa es:

1. Cree una nueva importación seleccionando el tipo de documento y adjuntando su archivo.

2. Mapee las columnas de su archivo a los campos de Zauru.

3. Presione "Validar" para validar las filas pendientes y detectar errores. Las filas con errores mostrarán los mensajes correspondientes para que pueda corregirlos.

4. Corrija los datos de las filas que tengan errores.

5. Presione "Importar" para importar las filas validadas.

6. Verifique en el módulo correspondiente que los datos se hayan importado correctamente.

Con este flujo dominado, podrá poblar Zauru con sus datos históricos en cuestión de minutos. Después de cada importación, dé un repaso en el módulo correspondiente para confirmar que todo quedó como esperaba; ese chequeo final es la mejor garantía de que su información arranca limpia.

## API (llamadas desde sistemas externos)

### Obtener listado de importaciones de datos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/settings/data_imports.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 2,
    "zid": 1,
    "file_type": "items",
    "memo": "PRUEBA PROD",
    "entity_id": 1,
    "user_id": 2,
    "created_at": "2024-01-15T20:21:36.824Z",
    "updated_at": "2024-01-15T20:24:26.764Z",
    "column_mappings": "{\"0\":\"active\",\"1\":\"stockable\",\"2\":\"sellable\",\"3\":\"purchasable\",\"4\":\"code\",\"5\":\"vendor_code\",\"6\":\"ean13\",\"7\":\"name\",\"8\":\"item_category_id\",\"9\":\"measurement_unit\",\"10\":\"weight\",\"11\":\"volume\",\"12\":\"description\",\"13\":\"reorder_point\",\"14\":\"economic_order_quantity\",\"15\":\"months_warranty\",\"16\":\"pays_vat\",\"17\":\"tariff_rate\",\"18\":\"quotable\",\"19\":\"ecommerce\"}",
    "data_import_rows_count": 0,
    "imported_rows": 0,
    "validated_not_imported_rows": 0,
    "parent_object_id": null
  },
  {
    "id": 3,
    "zid": 4,
    "file_type": "expenses",
    "memo": "",
    "entity_id": 1,
    "user_id": 5,
    "created_at": "2026-05-06T01:55:42.446Z",
    "updated_at": "2026-05-06T02:05:01.615Z",
    "column_mappings": "{\"0\":\"issue_date\",\"1\":\"\",\"2\":\"\",\"3\":\"invoice_serial\",\"4\":\"invoice_number\",\"5\":\"\",\"6\":\"\",\"7\":\"\",\"8\":\"payee_tin\",\"9\":\"payee_name\",\"10\":\"reference\",\"11\":\"account_name\",\"12\":\"charge_term_name\",\"13\":\"\",\"14\":\"\",\"15\":\"\",\"16\":\"\",\"17\":\"\",\"18\":\"\",\"19\":\"\",\"20\":\"\",\"21\":\"\",\"22\":\"cost\",\"23\":\"\",\"24\":\"\",\"25\":\"\",\"26\":\"tax2\",\"27\":\"\",\"28\":\"\",\"29\":\"\",\"30\":\"\",\"31\":\"\",\"32\":\"\",\"33\":\"\",\"34\":\"\",\"35\":\"\",\"36\":\"\"}",
    "data_import_rows_count": 85,
    "imported_rows": 85,
    "validated_not_imported_rows": 87,
    "parent_object_id": null
  }
]
```

### Obtener detalles de una importación de datos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/settings/data_imports/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "15671",
  "zid": "1",
  "file_type": "items_with_prices",
  "memo": null,
  "entity_id": "1303",
  "user_id": "214",
  "created_at": "2026-02-11 14:17:27.9346",
  "updated_at": "2026-02-11 14:21:11.127072",
  "column_mappings": "{\"0\":\"code\",\"1\":\"name\",\"2\":\"\",\"3\":\"payee_id\",\"4\":\"average_cost\",\"5\":\"stockable\",\"6\":\"sellable\",\"7\":\"manufacturable\",\"8\":...",
  "data_import_rows_count": "47",
  "imported_rows": "47",
  "validated_not_imported_rows": "0",
  "parent_object_id": null
}
```

### Crear importación de datos

Envíe el archivo como `multipart/form-data`. Use el código `file_type` de la tabla de tipos de documentos. Para reemplazar movimientos o detalles de una orden, también debe enviar `data_import[parent_object_id]` con el ID interno del envío o de la orden.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -F "data_import[file_type]=payees_create" \
  -F "data_import[memo]=Importación de clientes mayo 2024" \
  -F "data_import[file]=@beneficiarios.xlsx" \
  https://app.zauru.com/settings/data_imports.json
```

Una respuesta `201 Created` indica que se creó la importación; el archivo se prepara en segundo plano antes del mapeo y la validación. La respuesta incluirá un JSON similar a este:
```json
{
  "id": 1,
  "zid": 2,
  "file_type": "payees_create",
  "memo": "Importación de clientes mayo 2024",
  "entity_id": 3,
  "user_id": 4,
  "created_at": "2026-08-06T04:16:52.966Z",
  "updated_at": "2026-08-06T04:16:52.966Z",
  "column_mappings": null,
  "data_import_rows_count": 0,
  "imported_rows": 0,
  "validated_not_imported_rows": 0,
  "parent_object_id": null
}
```

### Actualizar importación de datos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "data_import": {
      "memo": "Importación actualizada"
    }
  }' \
  https://app.zauru.com/settings/data_imports/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "15671",
  "zid": "1",
  "file_type": "items_with_prices",
  "memo": null,
  "entity_id": "1303",
  "user_id": "214",
  "created_at": "2026-02-11 14:17:27.9346",
  "updated_at": "2026-02-11 14:21:11.127072",
  "column_mappings": "{\"0\":\"code\",\"1\":\"name\",\"2\":\"\",\"3\":\"payee_id\",\"4\":\"average_cost\",\"5\":\"stockable\",\"6\":\"sellable\",\"7\":\"manufacturable\",\"8\":...",
  "data_import_rows_count": "47",
  "imported_rows": "47",
  "validated_not_imported_rows": "0",
  "parent_object_id": null
}
```

### Eliminar importación de datos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/settings/data_imports/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Obtener datos mapeados de una importación

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/settings/data_imports/1/edit_data.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "15671",
  "zid": "1",
  "file_type": "items_with_prices",
  "memo": null,
  "entity_id": "1303",
  "user_id": "214",
  "created_at": "2026-02-11 14:17:27.9346",
  "updated_at": "2026-02-11 14:21:11.127072",
  "column_mappings": "{\"0\":\"code\",\"1\":\"name\",\"2\":\"\",\"3\":\"payee_id\",\"4\":\"average_cost\",\"5\":\"stockable\",\"6\":\"sellable\",\"7\":\"manufacturable\",\"8\":...",
  "data_import_rows_count": "47",
  "imported_rows": "47",
  "validated_not_imported_rows": "0",
  "parent_object_id": null
}
```

### Actualizar mapeo de columnas y datos

En este ejemplo, el archivo de beneficiarios tiene tres columnas en este orden: nombre, NIT e ID de moneda. Los índices de `column_mappings_json` comienzan en cero.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "data_import": {
      "column_mappings_json": "{\"0\":\"name\",\"1\":\"tin\",\"2\":\"currency_id\"}",
      "data_changes": {}
    }
  }' \
  https://app.zauru.com/settings/data_imports/1/update_data.json
```

Esto devolverá un JSON similar a este:
```json
{
  "updated": true
}
```

### Validar una fila

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{"row_id": "1"}' \
  https://app.zauru.com/settings/data_imports/1/validate_row.json
```

Esto devolverá un JSON similar a este:
```json
{
  "valid": true,
  "update": false
}
```

### Eliminar una fila

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{"row_id": "1"}' \
  https://app.zauru.com/settings/data_imports/1/destroy_row.json
```

Esto devolverá un JSON similar a este:
```json
{
  "deleted": true
}
```

### Importar una fila

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{"row_id": "1"}' \
  https://app.zauru.com/settings/data_imports/1/import_row.json
```

Esto devolverá un JSON similar a este:
```json
{
  "imported": true,
  "updated": false,
  "object": {}
}
```

### Eliminar una columna

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{"column_id": "0"}' \
  https://app.zauru.com/settings/data_imports/1/destroy_column.json
```

Esto devolverá un JSON similar a este:
```json
{
  "deleted": true
}
```

### Datatables de importaciones de datos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{"start": "0", "length": "25"}' \
  https://app.zauru.com/settings/data_imports/datatables.json
```

Esto devolverá un JSON similar a este:
```json
{
  "draw": 0,
  "recordsTotal": 13,
  "recordsFiltered": 13,
  "data": [
    {
      "DT_RowId": "settings-data-import-19378",
      "zid": 1,
      "file": "No file",
      "document_type": "Crear beneficiarios",
      "created_at": "06/08/2026",
      "rows": 0,
      "validated_rows": 0,
      "imported_rows": 0,
      "memo": "Importación de clientes mayo 2024",
      "record_actions": "<a title=\"<span class=&quot;translation_missing&quot; title=&quot;translation missing: es-GT.Download&quot;>Download</span>\" href=\"/settings/data_imports/19378/download_attached_file\"><i class=\"fa fa-download\"></i></a><a title=\"Editar Datos\" href=\"/settings/data_imports/19378/edit_data\"><i class=\"fa fa-table\"></i></a><a title=\"Editar\" href=\"/settings/data_imports/19378/edit\"><i class=\"fa fa-edit\"></i></a><a title=\"Destruirlo\" data-confirm=\"¿Está seguro de destruirlo?\" rel=\"nofollow\" data-method=\"delete\" href=\"/settings/data_imports/19378?destroy=true\"><i class=\"fa fa-trash-o\"></i></a>"
    },
    {
      "DT_RowId": "settings-data-import-19377",
      "zid": 2,
      "file": "No file",
      "document_type": "Crear beneficiarios",
      "created_at": "06/08/2026",
      "rows": 0,
      "validated_rows": 0,
      "imported_rows": 0,
      "memo": "Importación de clientes mayo 2024",
      "record_actions": "<a title=\"<span class=&quot;translation_missing&quot; title=&quot;translation missing: es-GT.Download&quot;>Download</span>\" href=\"/settings/data_imports/19377/download_attached_file\"><i class=\"fa fa-download\"></i></a><a title=\"Editar Datos\" href=\"/settings/data_imports/19377/edit_data\"><i class=\"fa fa-table\"></i></a><a title=\"Editar\" href=\"/settings/data_imports/19377/edit\"><i class=\"fa fa-edit\"></i></a><a title=\"Destruirlo\" data-confirm=\"¿Está seguro de destruirlo?\" rel=\"nofollow\" data-method=\"delete\" href=\"/settings/data_imports/19377?destroy=true\"><i class=\"fa fa-trash-o\"></i></a>"
    }
  ]
}
```

### Descargar archivo adjunto de una importación

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/settings/data_imports/1/download_attached_file.json
```
