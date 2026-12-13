---
title: "Auditoria de Inventario"
sidebar_label: "Auditoria de Inventario"
sidebar_position: 10
---

Cuando las cantidades del sistema dejan de cuadrar con lo que realmente hay en la bodega, es momento de una auditoría de inventario. Si usted hace conteos físicos al cierre de mes, al cierre fiscal o después de un faltante sospechoso, este tutorial le muestra cómo registrar lo observado, detectar las diferencias y generar los envíos de ajuste que devuelven la calma a sus existencias. También aprenderá a cargar los conteos desde Excel y a reflejar los ajustes en su contabilidad.

## ¿Qué es una auditoría de inventario?

Una auditoría de inventario es un proceso de conteo físico donde se comparan las cantidades observadas (lo que realmente hay en la bodega) con las cantidades del sistema (lo que Zauru registra). El objetivo es identificar diferencias y generar los ajustes necesarios para que el sistema refleje la realidad física.

## Crear una auditoría de inventario

Los pasos para crear una auditoria de inventario son los siguientes:

1. Ir a "Inventarios".
2. Seleccionar "Auditorías".
3. Seleccionar "Nueva Auditoría de Inventario".

<figure>

![imagen1](/img/inventarios/inventarios-auditoria-de-inventario-1.jpg)

<figcaption><a href="https://app.zauru.com/inventories/inventory_audits">{"https://app.zauru.com/inventories/inventory_audits"}</a></figcaption>
</figure>

Le aparecerán los campos para hacer una auditoría de inventario, los campos que debe llenar son los siguientes:

a. Selecciona la Agencia que esta auditando y luego presione "Vista Previa" para refrescar la bodega.

b. Seleccione la fecha en que esta haciendo la auditoría.

c. Seleccione el producto que esta en la bodega y coloque la cantidad que esta observando.

d. Seleccione el más para agregar otro producto y coloque la cantidad observada del producto.

<figure>

![imagen2](/img/inventarios/inventarios-auditoria-de-inventario-2.png)

<figcaption><a href="https://app.zauru.com/inventories/inventory_audits/new">{"https://app.zauru.com/inventories/inventory_audits/new"}</a></figcaption>
</figure>

### Modos de agregar productos

Al crear una auditoría, tiene múltiples opciones para agregar productos al listado de auditoría:

- **"+"**: Agrega una fila para un producto.
- **"+2"**: Agrega dos filas simultáneamente.
- **"+10"**: Agrega diez filas simultáneamente.
- **"+1 Aleatorio"**: Agrega un producto aleatorio que tenga stock en la bodega.
- **"+2 Aleatorio"**: Agrega dos productos aleatorios con stock.
- **"+10 Aleatorio"**: Agrega diez productos aleatorios con stock.
- **"+Todos"**: Agrega todos los productos que tengan algún movimiento en la bodega.
- **"+Todos (existencia > 0)"**: Agrega todos los productos que tengan stock disponible mayor a cero.
- **"+Todos (incluyendo sin existencia)"**: Agrega todos los productos con registro de existencia en la bodega; en la práctica obtiene la misma lista que "+Todos".

### Botones Vista Previa y Refrescar

- **Vista Previa**: Muestra los productos y cantidades del sistema sin guardar la auditoría, permitiéndole revisar antes de confirmar.
- **Refrescar**: Actualiza la información de stock desde el sistema, útil si hubo movimientos mientras preparaba la auditoría.

Al final cuando termine de colocar los productos y la cantidad observada presione "Crear auditoría de inventario".

<figure>

![imagen3](/img/inventarios/inventarios-auditoria-de-inventario-3.png)

<figcaption><a href="https://app.zauru.com/inventories/inventory_audits/new">{"https://app.zauru.com/inventories/inventory_audits/new"}</a></figcaption>
</figure>

Le aparecerá un mensaje de éxito notificándole que se creo la auditoría exitosamente. Seleccione el ojo para ver los detalles de la auditoría.

<figure>

![imagen4](/img/inventarios/inventarios-auditoria-de-inventario-4.jpg)

<figcaption><a href="https://app.zauru.com/inventories/inventory_audits">{"https://app.zauru.com/inventories/inventory_audits"}</a></figcaption>
</figure>

## Ver detalles de una auditoría

En los detalles de la auditoría encontrará:

- **Fecha de la auditoría**.
- **Bodega auditada**.
- **Tipo de existencia**: "Física" o "Disponible", según la opción elegida al crear la auditoría.
- **Listado de productos** con:
  - **Código** e **Ítem**.
  - **Cantidad observada**: Lo que usted contó físicamente.
  - **Cantidad del sistema**: Lo que Zauru tiene registrado según el tipo de existencia elegido.
  - **Diferencia**: La diferencia entre lo observado y el sistema. Una diferencia positiva significa que hay más de lo registrado (sobrante). Una diferencia negativa significa que hay menos de lo registrado (faltante).

El **costo promedio** del producto a la fecha de la auditoría y el **costo total de la diferencia** (la diferencia multiplicada por el costo promedio) forman parte del reporte de costos que se exporta desde los detalles de la auditoría.

<figure>

![imagen5](/img/inventarios/inventarios-auditoria-de-inventario-5.png)

<figcaption><a href="https://app.zauru.com/inventories/inventory_audits/:id">{"https://app.zauru.com/inventories/inventory_audits/:id"}</a></figcaption>
</figure>

### Modo de stock disponible vs stock físico

Al crear o editar la auditoría, el campo "Tipo de existencia" permite elegir entre:
- **Disponible**: compara contra la cantidad disponible (lo que está físicamente en bodega y no está reservado).
- **Físico**: compara contra la cantidad total, disponible más lo reservado para salir.

Esta opción afecta cómo se calculan las diferencias y se puede modificar mientras la auditoría no tenga envíos generados (ver "Editar una auditoría").

### Actualizar cantidades del sistema

Si las cantidades del sistema cambiaron después de crear la auditoría (por ejemplo, porque hubo movimientos de inventario), puede actualizarlas:

1. Abra los detalles de la auditoría.
2. Seleccione "Actualizar cantidades del sistema".

Esto refrescará las cantidades del sistema para reflejar el estado actual del inventario. La opción solo aparece cuando al menos una cantidad del sistema ya no coincide y la auditoría no tiene envíos generados.

## Reemplazar auditoría con Excel

Si tiene los datos de la auditoría en una plantilla de Excel, puede reemplazar los detalles de una auditoría existente con los datos del archivo:

1. Ir a "Inventarios".
2. Seleccionar "Auditorías".
3. Abrir la auditoría que desea modificar.
4. Seleccionar "Reemplazar con Excel".
5. Cargue el archivo Excel con los datos de la auditoría. El archivo debe tener los nombres de columna en la primera fila e incluir una columna `code` o `ean13` y una columna `quantity`.
6. Presione "Importar item".

Esto actualizará todas las cantidades observadas de la auditoría con los valores del archivo Excel.

## Generar envíos de ajuste

Una vez que ha identificado las diferencias en la auditoría, puede generar automáticamente los envíos necesarios para ajustar el inventario:

1. Abra los detalles de la auditoría.
2. Seleccione "Generar envíos".

La opción aparece cuando la auditoría tiene diferencias y todos sus envíos, si los hay, están anulados. Los ajustes se generan solo para los productos de tipo normal.

Zauru creará automáticamente:

- **Envíos de entrada (TO_ADD)**: Para productos con diferencia positiva (hay más de lo registrado). Estos envíos ingresan la diferencia a la bodega desde una bodega virtual de ajuste.
- **Envíos de salida (TO_REMOVE)**: Para productos con diferencia negativa (hay menos de lo registrado). Estos envíos retiran la diferencia de la bodega hacia una bodega virtual de ajuste.

Los envíos generados aparecerán en la sección de "Envíos" dentro de los detalles de la auditoría.

### Crear asientos contables para envíos de ajuste

Si tiene configurada la opción de asientos contables para auditorías (ver tutorial de Configuración de Inventarios), al generar los envíos de ajuste se crearán automáticamente los asientos contables correspondientes. Esto permite que las diferencias de inventario se reflejen en la contabilidad.

Los asientos contables utilizan:
- El costo promedio del producto a la fecha de la auditoría.
- Las cuentas contables configuradas para ingresos y egresos por ajuste de inventario.

### Crear asiento contable manualmente

Si los asientos automáticos no se generaron (o si desea regenerarlos):

1. Abra los detalles de la auditoría.
2. Seleccione "Crear asiento contable".

## Desasociar envíos devueltos

Si un envío generado por la auditoría fue devuelto o anulado, puede desasociarlo de la auditoría:

1. Abra los detalles de la auditoría.
2. Seleccione "Desasociar envíos devueltos".

Esto limpiará la relación entre la auditoría y los envíos que ya no son válidos.

## Editar una auditoría

Mientras la auditoría no tenga envíos generados, puede editarla:

1. Ir a "Inventarios".
2. Seleccionar "Auditorías".
3. Buscar la auditoría que desea editar.
4. Seleccionar "Editar".

Podrá modificar la fecha, los productos y las cantidades observadas. Una vez que se generan envíos desde la auditoría, esta ya no se puede editar.

## Eliminar una auditoría

Puede eliminar una auditoría solo si no tiene envíos generados:

1. Ir a "Inventarios".
2. Seleccionar "Auditorías".
3. Buscar la auditoría que desea eliminar.
4. Seleccionar "Eliminar".

Con la auditoría creada y los envíos de ajuste generados, su sistema vuelve a reflejar lo que físicamente hay en la bodega. Si activó los asientos contables, esos ajustes ya quedaron registrados en su contabilidad; si no, puede crearlos manualmente desde los detalles de la auditoría. Así se cierra un conteo físico: auditó, corrigió y dejó evidencia lista para la próxima revisión.

## API (llamadas desde sistemas externos)

### Obtener todas las auditorías de inventario
Devuelve la lista de auditorías de inventario de la entidad.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/inventory_audits.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": "21968",
    "agency_id": "8246",
    "date": "2026-06-19",
    "creator_id": "3778",
    "updater_id": "3778",
    "entity_id": "1303",
    "created_at": "2026-06-19 22:48:47.052458",
    "updated_at": "2026-06-19 22:48:48.332455",
    "inventory_audit_details_count": "175",
    "reference": null,
    "shipments_count": "2",
    "item_category_id": null,
    "entries_count": "0",
    "item_super_category_id": null,
    "use_available_stock": false
  }
]
```

### Obtener el detalle de una auditoría
Devuelve los datos de la auditoría, sus detalles (productos con cantidades observadas y del sistema) y los envíos generados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/inventory_audits/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "21968",
  "agency_id": "8246",
  "date": "2026-06-19",
  "creator_id": "3778",
  "updater_id": "3778",
  "entity_id": "1303",
  "created_at": "2026-06-19 22:48:47.052458",
  "updated_at": "2026-06-19 22:48:48.332455",
  "inventory_audit_details_count": "175",
  "reference": null,
  "shipments_count": "2",
  "item_category_id": null,
  "entries_count": "0",
  "item_super_category_id": null,
  "use_available_stock": false
}
```

### Crear una auditoría de inventario
Crea una nueva auditoría con los productos y cantidades observadas.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "inventory_audit": {
      "agency_id": "1",
      "date": "2018-08-10",
      "reference": "Auditoría anual",
      "use_available_stock": "0",
      "inventory_audit_details_attributes": {
        "0": { "item_id": "2", "observed_quantity": "98" },
        "1": { "item_id": "3", "observed_quantity": "50" }
      }
    }
  }' \
  https://app.zauru.com/inventories/inventory_audits.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "21968",
  "agency_id": "8246",
  "date": "2026-06-19",
  "creator_id": "3778",
  "updater_id": "3778",
  "entity_id": "1303",
  "created_at": "2026-06-19 22:48:47.052458",
  "updated_at": "2026-06-19 22:48:48.332455",
  "inventory_audit_details_count": "175",
  "reference": null,
  "shipments_count": "2",
  "item_category_id": null,
  "entries_count": "0",
  "item_super_category_id": null,
  "use_available_stock": false
}
```

### Actualizar una auditoría de inventario
Actualiza los productos y cantidades observadas de una auditoría existente mientras no tenga envíos generados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "inventory_audit": {
      "inventory_audit_details_attributes": {
        "0": { "id": "1", "observed_quantity": "99" }
      }
    }
  }' \
  https://app.zauru.com/inventories/inventory_audits/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "21968",
  "agency_id": "8246",
  "date": "2026-06-19",
  "creator_id": "3778",
  "updater_id": "3778",
  "entity_id": "1303",
  "created_at": "2026-06-19 22:48:47.052458",
  "updated_at": "2026-06-19 22:48:48.332455",
  "inventory_audit_details_count": "175",
  "reference": null,
  "shipments_count": "2",
  "item_category_id": null,
  "entries_count": "0",
  "item_super_category_id": null,
  "use_available_stock": false
}
```

### Eliminar una auditoría de inventario
Elimina una auditoría. Solo es posible si no tiene envíos generados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/inventories/inventory_audits/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Actualizar las cantidades del sistema de una auditoría
Refresca las cantidades del sistema de los productos auditados para reflejar el estado actual del inventario.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  https://app.zauru.com/inventories/inventory_audits/1/update_system_quantities.json
```

### Generar envíos de ajuste desde una auditoría
Genera automáticamente los envíos de entrada (para sobrantes) y de salida (para faltantes) necesarios para ajustar el inventario según las diferencias encontradas en la auditoría.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/inventory_audits/1/generate_shipment.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "21968",
  "agency_id": "8246",
  "date": "2026-06-19",
  "creator_id": "3778",
  "updater_id": "3778",
  "entity_id": "1303",
  "created_at": "2026-06-19 22:48:47.052458",
  "updated_at": "2026-06-19 22:48:48.332455",
  "inventory_audit_details_count": "175",
  "reference": null,
  "shipments_count": "2",
  "item_category_id": null,
  "entries_count": "0",
  "item_super_category_id": null,
  "use_available_stock": false
}
```

### Desasociar envíos devueltos de una auditoría
Desasocia de la auditoría los envíos generados que hayan sido devueltos o anulados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/inventory_audits/1/disassociate_returned_shipments.json
```

### Reemplazar auditoría con Excel
Reemplaza los detalles de una auditoría con los datos de un archivo Excel.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "inventory_audit": {
      "file": "auditoria.xlsx"
    }
  }' \
  https://app.zauru.com/inventories/inventory_audits/1/replace_inventary_audits_with_excel_action.json
```
