---
title: "Ordenes de Produccion"
sidebar_label: "Ordenes de Produccion"
sidebar_position: 3
---

Cuando le piden fabricar cierta cantidad de un producto — digamos 50 unidades para reponer inventario o para cumplir un pedido — usted crea aqui la orden de produccion que formaliza esa corrida: quien la ejecuta, cuanto se producira y con que materias primas. Es la puerta de entrada de toda manufactura en Zauru. Las ordenes de produccion representan una corrida de manufactura planificada: se crean a partir de una lista de materiales y pasan por los estados planificada, en ejecucion y cerrada.

## Crear una orden de produccion

Los pasos para crear una orden de produccion son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Produccion"**.
3. Seleccionar **"Nueva Orden de Produccion"**.

<figure>

![imagen1](/img/produccion/ordenes-de-produccion-1.png)

<figcaption><a href="https://app.zauru.com/production/production_orders">{"https://app.zauru.com/production/production_orders"}</a></figcaption>
</figure>

Le aparecera el formulario para crear una nueva orden de produccion. Los campos que debe llenar son los siguientes:

a. **Referencia**: Coloque una breve referencia para identificar la orden de produccion en los listados.

b. **Fecha de Orden**: Coloque la fecha en que se crea la orden de produccion.

c. **Lista de Materiales**: Seleccione la lista de materiales (BOM) que define el producto a fabricar y las materias primas necesarias. Al seleccionar una lista de materiales, el item manufacturable y los detalles se cargaran automaticamente.

d. **Item Manufacturable**: No es un campo editable: lo define la lista de materiales seleccionada y corresponde al producto que se va a fabricar.

e. **Bodega de Producto Terminado**: Seleccione la bodega donde se recibira el producto terminado al cerrar la orden. Si la lista de materiales tiene una bodega por defecto, se asignara automaticamente.

f. **Responsable**: Seleccione el empleado responsable de ejecutar esta orden de produccion.

g. **Cantidad Objetivo**: Coloque la cantidad de producto terminado que desea producir en esta orden.

h. **Fecha y Hora de Inicio Planificada**: Coloque la fecha y hora en que se planea iniciar la produccion.

i. **Fecha y Hora de Fin Esperada**: Coloque la fecha y hora en que se espera terminar la produccion. Si la lista de materiales tiene una duracion esperada definida, el campo se muestra calculado y no editable.

j. **Lote de Produccion**: El formulario no pide un lote; la orden se crea sin lote y puede agruparla despues con la opcion **"Mover a Lote"**.

k. **Crear como Lote**: Si activa esta opcion, al guardar la orden se creara automaticamente un nuevo lote de produccion con esta orden como orden raiz. Si la lista de materiales tiene sub-ensamblajes, se generaran ordenes hijas segun la politica de generacion de sub-ensamblajes configurada. Esta opcion solo aparece cuando la lista de materiales tiene sub-ensamblajes y la politica de generacion no es **"Nunca"**.

l. **Detalles (Materias Primas)**: Los detalles se cargan automaticamente desde la lista de materiales. Por cada linea de detalle puede modificar:
   - **Cantidad Requerida**: La cantidad de materia prima necesaria (calculada como cantidad de la receta x cantidad objetivo).
   - **Bodega**: La bodega fisica desde donde se tomara la materia prima. El sistema propone una bodega con existencia del item y usted puede cambiarla.
   - **Lote**: Si el item es perecedero, debera seleccionar el lote especifico del cual se consumira la materia prima.

   Para cambiar la lista de materiales, presione **"Cambiar Lista de Materiales"**. Esto limpiara los detalles actuales y cargara los de la nueva lista.

   Para agregar lineas de detalle adicionales, use los botones **"+"**, **"+2"** o **"+5"**.

<figure>

![imagen2](/img/produccion/ordenes-de-produccion-2.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/new">{"https://app.zauru.com/production/production_orders/new"}</a></figcaption>
</figure>

Cuando haya completado todos los campos, presione **"Crear Orden de Produccion"**.

Le aparecera un mensaje de exito notificandole que la orden de produccion fue creada exitosamente. La orden quedara en estado planificada hasta que la inicie.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen3](/img/produccion/ordenes-de-produccion-3.png)

<figcaption><a href="https://app.zauru.com/production/production_orders">{"https://app.zauru.com/production/production_orders"}</a></figcaption>
</figure>

## Editar una orden de produccion

Para editar una orden de produccion planificada:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Produccion"**.
3. Seleccione la orden que desea editar.
4. Presione el boton **"Editar"**.

<figure>

![imagen4](/img/produccion/ordenes-de-produccion-4.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id/edit">{"https://app.zauru.com/production/production_orders/:id/edit"}</a></figcaption>
</figure>

Puede modificar la referencia, cantidad objetivo, responsable, fecha de inicio planificada, bodega de producto terminado y los detalles de materias primas. Si cambia la lista de materiales, los detalles se actualizaran automaticamente.

Cuando termine, presione **"Actualizar Orden de Produccion"**.

## Iniciar una orden de produccion

Para mover una orden de planificada a en ejecucion:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Produccion"**.
3. Seleccione la orden que desea iniciar.
4. Presione el boton **"Iniciar Produccion"**.

<figure>

![imagen5](/img/produccion/ordenes-de-produccion-5.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id">{"https://app.zauru.com/production/production_orders/:id"}</a></figcaption>
</figure>

El sistema validara que todos los items perecederos tengan un lote asignado y que haya suficiente stock de materias primas. Luego creara los movimientos de inventario para el consumo de materias primas y cambiara el estado de la orden a en ejecucion.

Le aparecera un mensaje de exito notificandole que la produccion ha iniciado y la orden aparecera en la seccion de ordenes en ejecucion.

## Mover una orden a otro lote de produccion

Para reagrupar una orden de produccion en un lote diferente:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Produccion"**.
3. Seleccione la orden que desea mover.
4. Presione el boton **"Mover a Lote"** y elija el lote de destino.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![imagen6](/img/produccion/ordenes-de-produccion-6.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id">{"https://app.zauru.com/production/production_orders/:id"}</a></figcaption>
</figure>

Tambien puede remover la orden de su lote actual, desde el detalle del lote, con la opcion **"Remover del Lote"**.

## Eliminar (Anular) una orden de produccion

Para anular una orden de produccion:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Produccion"**.
3. Seleccione la orden que desea anular.
4. Presione el boton **"Anular"**.

Esto anulara la orden (la marcara como anulada sin eliminarla fisicamente de la base de datos). Si la orden tiene movimientos de inventario asociados, estos seran revertidos.

Una vez creada, la orden queda en estado planificada esperando a que usted la inicie. Al arrancar la produccion pasara a la seccion de ordenes en ejecucion, donde podra seguir su avance, pausarla y cerrarla cuando el producto este listo.

## API (llamadas desde sistemas externos)

### Obtener listado de ordenes de produccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_orders.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener datos para una nueva orden de produccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_orders/new.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear una orden de produccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "production_production_order": {
      "id_number": "OP-001",
      "bill_of_material_id": 1,
      "target_quantity": 100,
      "reference": "Produccion de lote A",
      "finished_goods_agency_id": 1,
      "order_date": "2024-07-01",
      "planned_start_time": "2024-07-02T08:00:00",
      "responsible_id": 1,
      "create_as_batch": false,
      "production_order_details_attributes": {
        "0": {
          "item_id": 2,
          "agency_id": 1,
          "booked_quantity": 200,
          "reference": "Materia prima A"
        }
      }
    }
  }' \
  https://app.zauru.com/production/production_orders.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar una orden de produccion planificada
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "production_production_order": {
      "target_quantity": 120,
      "reference": "Produccion de lote A actualizada",
      "production_order_details_attributes": {
        "0": {
          "id": "10",
          "booked_quantity": 240
        }
      }
    }
  }' \
  https://app.zauru.com/production/production_orders/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Iniciar la produccion de una orden planificada

Mueve la orden de estado planificada a en ejecucion, valida el stock de materias primas y genera los movimientos de inventario correspondientes.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_orders/1/start_production.json
```

### Anular una orden de produccion

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/production/production_orders/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
