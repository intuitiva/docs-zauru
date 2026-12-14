---
title: "Numeros de Serie"
sidebar_label: "Numeros de Serie"
sidebar_position: 3
---

Si vende productos idénticos entre sí pero que necesita identificar uno por uno, como electrodomésticos, maquinaria o vehículos, los números de serie son su herramienta. Con ellos sabe exactamente cuál unidad está en qué bodega, cuál se vendió y por dónde pasó cada una. Este tutorial le muestra cómo crear números de serie, consultarlos y hacer una reservación para ingresarlos desde el proveedor a su bodega.

## ¿Qué son los números de serie?

Los números de serie se utilizan para llevar control de productos que son exactamente iguales, por ejemplo, electrodomésticos, maquinas, carros, etc. Analizando el caso de una empresa que vende maquinas destructoras de papel, su Ítem en Zauru se llama "Destructora de Papel" y maneja cantidades altas de estas maquinas, la forma más efectiva para llevar control de ellas seria usando los números de serie, de esa forma podrían saber exactamente que maquina están moviendo o vendiendo.

Para usar números de serie, el ítem debe ser de tipo "Identificable" (product_type = 2). Cada número de serie tiene un identificador único y se le hace seguimiento individual de su ubicación (en qué bodega se encuentra actualmente).

## Crear un ítem identificable

El primer paso para poder llevar números de serie en Zauru es crear un ítem que sea "Identificable" como se muestra en la imagen. Para mas detalles sobre como crear ítems refiérase al tutorial "Crear Ítems".

<figure>

![imagen1](/img/inventarios/inventarios-numeros-de-serie-1.jpg)

<figcaption><a href="https://app.zauru.com/settings/items/new">{"https://app.zauru.com/settings/items/new"}</a></figcaption>
</figure>

## Crear un número de serie individual

Los pasos para crear un numero de serie son los siguientes:

1. Ir a "Inventarios".
2. Seleccione "Números de Serie".
3. Seleccione "Nuevo Número de Serie".

<figure>

![imagen2](/img/inventarios/inventarios-numeros-de-serie-2.jpg)

<figcaption><a href="https://app.zauru.com/inventories/serials">{"https://app.zauru.com/inventories/serials"}</a></figcaption>
</figure>

Le aparecerán las opciones para crear un numero de serie, los campos que debe llenar son los siguientes:

a. Coloque el numero de serie de su producto.

b. Seleccione el Ítem identificable que creo previamente.

Presione "Crear número de serie".

<figure>

![imagen3](/img/inventarios/inventarios-numeros-de-serie-3.jpg)

<figcaption><a href="https://app.zauru.com/inventories/serials/new">{"https://app.zauru.com/inventories/serials/new"}</a></figcaption>
</figure>

Le aparecerá un mensaje de éxito notificándole que se creo el numero de serie exitosamente, el siguiente paso es hacer una reservación para ingresar ese numero de serie a alguna de sus bodegas.

<figure>

![imagen4](/img/inventarios/inventarios-numeros-de-serie-4.jpg)

<figcaption><a href="https://app.zauru.com/inventories/serials">{"https://app.zauru.com/inventories/serials"}</a></figcaption>
</figure>

## Crear múltiples números de serie simultáneamente

Si necesita crear varios números de serie a la vez (por ejemplo, para un lote de 10 productos idénticos):

1. Ir a "Inventarios".
2. Seleccione "Números de Serie".
3. Seleccione "Nuevos Números de Serie (10)".

Esto abrirá un formulario donde podrá crear hasta 10 números de serie simultáneamente:

1. Seleccione el ítem identificable.
2. Coloque los números de serie (uno por fila).
3. Presione "Crear número de serie".

## Ver números de serie por bodega

Para consultar los números de serie que están en una bodega específica:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Seleccione la bodega que desea consultar.

Podrá ver:
- El número de serie.
- El producto al que pertenece.
- Si está disponible, reservado (en tránsito hacia otra bodega) o en una ubicación futura.

## Ver números de serie en todas las bodegas

Para ver todos los números de serie en todas las bodegas:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Seleccionar la pestaña "Todas las Bodegas".

Esta vista muestra todos los números de serie con su ubicación actual.

<figure>

![imagen9](/img/inventarios/inventarios-numeros-de-serie-all-warehouses.jpg)

<figcaption><a href="https://app.zauru.com/inventories/serials/all_warehouses">{"https://app.zauru.com/inventories/serials/all_warehouses"}</a></figcaption>
</figure>

## Ver detalle de un número de serie

Al hacer clic sobre un número de serie, podrá ver:

- Los datos del número de serie y el producto asociado.
- La ubicación actual (bodega donde se encuentra).
- La ubicación futura (si está reservado para moverse a otra bodega).
- El historial de envíos donde ha participado este número de serie.

## Ver números de serie de un producto específico

Para consultar todos los números de serie de un producto en particular:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Hacer clic sobre el nombre del producto en la lista. Se abrirá la página de movimientos del ítem en esa bodega.
4. En esa página, hacer clic de nuevo sobre el nombre del producto.

Esto mostrará todos los números de serie asociados a ese producto.

## Movimientos de un ítem en una bodega específica

Para ver el historial de movimientos de un ítem identificable en una bodega:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Hacer clic sobre el nombre del producto en la lista de números de serie.

Esto mostrará todos los movimientos de números de serie de ese ítem que pasaron por la bodega seleccionada.

## Autocompletado de números de serie

Zauru incluye una función de autocompletado para buscar números de serie rápidamente. Esta funcionalidad está disponible en los formularios donde necesite seleccionar un número de serie (por ejemplo, al crear una reservación de números de serie).

## Exportar números de serie

Puede exportar el listado de números de serie a formato Excel:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Seleccionar "Exportar a Excel".

Esto descargará un archivo XLS con todos los números de serie, productos asociados y ubicaciones.

## Editar un número de serie

Para modificar los datos de un número de serie:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Buscar el número de serie que desea editar.
4. Seleccionar "Editar".

Podrá modificar el nombre y la descripción del número de serie. El ítem asociado solo se puede cambiar si el número de serie aún no tiene movimientos.

## Eliminar un número de serie

Para eliminar un número de serie:

1. Ir a "Inventarios".
2. Seleccionar "Números de Serie".
3. Buscar el número de serie que desea eliminar.
4. Seleccionar "Destruirlo".

Para crear una reservación de números de serie desde el proveedor, ver [Reservación de números de serie](/inventarios/envios/reservaciones/reservacion-de-numeros-de-serie).

## API (llamadas desde sistemas externos)

### Obtener todos los números de serie de una bodega
Devuelve la lista de números de serie de la bodega especificada.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/serials.json?warehouse=1
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "id_number": null,
    "name": "marzo",
    "description": null,
    "item_id": 2,
    "entity_id": 3,
    "agency_id": null,
    "created_at": "2011-02-11T23:20:43.000Z",
    "updated_at": "2014-04-03T15:03:44.508Z",
    "agency_future_id": null
  },
  {
    "id": 4,
    "id_number": null,
    "name": "abril y mayo",
    "description": null,
    "item_id": 2,
    "entity_id": 3,
    "agency_id": null,
    "created_at": "2011-05-19T22:56:30.000Z",
    "updated_at": "2014-04-03T15:03:44.508Z",
    "agency_future_id": null
  }
]
```

### Obtener los números de serie de todas las bodegas
Devuelve todos los números de serie sin filtrar por bodega.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/serials/all_warehouses.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "id_number": null,
    "name": "marzo",
    "description": null,
    "item_id": 2,
    "entity_id": 3,
    "agency_id": null,
    "created_at": "2011-02-11T23:20:43.000Z",
    "updated_at": "2014-04-03T15:03:44.508Z",
    "agency_future_id": null
  },
  {
    "id": 4,
    "id_number": null,
    "name": "abril y mayo",
    "description": null,
    "item_id": 2,
    "entity_id": 3,
    "agency_id": null,
    "created_at": "2011-05-19T22:56:30.000Z",
    "updated_at": "2014-04-03T15:03:44.508Z",
    "agency_future_id": null
  }
]
```

### Obtener el detalle de un número de serie
Devuelve los datos del número de serie, su producto asociado y el historial de envíos donde ha participado.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/serials/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "73986",
  "id_number": null,
  "name": "serie654321",
  "description": "Producto especial y unico ya vendido",
  "item_id": "1",
  "entity_id": "1303",
  "agency_id": null,
  "created_at": "2026-08-06 04:13:41.313293",
  "updated_at": "2026-08-06 04:13:41.313293",
  "agency_future_id": null
}
```

### Obtener los números de serie de un producto
Devuelve todos los números de serie asociados a un producto específico.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/serials/1/item.json
```

Esto devolverá un JSON similar a este:
```json
{
  "status": "ok"
}
```

### Crear un número de serie
Crea un nuevo número de serie para un ítem identificable.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "serial": {
      "name": "SN-001",
      "item_id": "2",
      "description": "Descripción opcional"
    }
  }' \
  https://app.zauru.com/inventories/serials.json
```

Esto devolverá un JSON similar a este:
```json
{
  "name": [
    "ya ha sido tomado"
  ]
}
```

### Actualizar un número de serie
Actualiza los datos de un número de serie existente.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "serial": {
      "name": "SN-001-actualizado",
      "item_id": "2",
      "description": "Descripción actualizada"
    }
  }' \
  https://app.zauru.com/inventories/serials/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "73986",
  "id_number": null,
  "name": "serie654321",
  "description": "Producto especial y unico ya vendido",
  "item_id": "1",
  "entity_id": "1303",
  "agency_id": null,
  "created_at": "2026-08-06 04:13:41.313293",
  "updated_at": "2026-08-06 04:13:41.313293",
  "agency_future_id": null
}
```

### Eliminar un número de serie
Elimina un número de serie. Solo es posible si no tiene movimientos asociados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/inventories/serials/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Crear múltiples números de serie
Crea varios números de serie simultáneamente para un ítem identificable.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "serials": [
      {
        "name": "SN-001",
        "item_id": "2"
      },
      {
        "name": "SN-002",
        "item_id": "2",
        "description": "Descripción opcional"
      }
    ]
  }' \
  https://app.zauru.com/inventories/serials/create_multiple.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "73986",
  "id_number": null,
  "name": "serie654321",
  "description": "Producto especial y unico ya vendido",
  "item_id": "1",
  "entity_id": "1303",
  "agency_id": null,
  "created_at": "2026-08-06 04:13:41.313293",
  "updated_at": "2026-08-06 04:13:41.313293",
  "agency_future_id": null
}
```

### Autocompletar números de serie
Endpoint de autocompletado para buscar números de serie por término. Útil para integraciones con formularios personalizados.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/inventories/serials/autocomplete.json?term=SN-00
```

Esto devolverá un JSON similar a este:
```json
[]
```
