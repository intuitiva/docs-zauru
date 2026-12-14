---
title: "Ordenes de Producción Planificadas"
sidebar_label: "OP Planificada"
sidebar_position: 3
---

Cuando le piden fabricar cierta cantidad de un producto — digamos 50 unidades para reponer inventario o para cumplir un pedido — usted crea aquí la orden de producción que formaliza esa corrida: quien la ejecuta, cuánto se producirá y con que materias primas. Es la puerta de entrada de toda manufactura en Zauru. Las órdenes de producción representan una corrida de manufactura planificada: se crean a partir de una lista de materiales y pasan por los estados planificada, en ejecución y cerrada.

## Crear una orden de producción

Los pasos para crear una orden de producción son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar "OP Planificada".
3. Seleccionar **"Nueva Orden de Producción"**.

<figure>

![imagen1](/img/produccion/ordenes-de-produccion-1.png)

<figcaption><a href="https://app.zauru.com/production/production_orders">{"https://app.zauru.com/production/production_orders"}</a></figcaption>
</figure>

Le aparecerá el formulario para crear una nueva orden de producción. Los campos que debe llenar son los siguientes:

a. **Referencia**: Coloque una breve referencia para identificar la orden de producción en los listados.

b. **Fecha de Orden**: Coloque la fecha en que se crea la orden de producción.

c. **Lista de Materiales**: Seleccione la lista de materiales (BOM) que define el producto a fabricar y las materias primas necesarias. Al seleccionar una lista de materiales, el item manufacturable y los detalles se cargarán automáticamente.

d. **Item Manufacturable**: No es un campo editable: lo define la lista de materiales seleccionada y corresponde al producto que se va a fabricar.

e. **Bodega de Producto Terminado**: Seleccione la bodega donde se recibirá el producto terminado al cerrar la orden. Si la lista de materiales tiene una bodega por defecto, se asignará automáticamente.

f. **Responsable**: Seleccione el empleado responsable de ejecutar esta orden de producción.

g. **Cantidad Objetivo**: Coloque la cantidad de producto terminado que desea producir en esta orden.

h. **Fecha y Hora de Inicio Planificada**: Coloque la fecha y hora en que se planea iniciar la producción.

i. **Fecha y Hora de Fin Esperada**: Coloque la fecha y hora en que se espera terminar la producción. Si la lista de materiales tiene una duración esperada definida, el campo se muestra calculado y no editable.

j. **Lote de Producción**: El formulario no pide un lote; la orden se crea sin lote y puede agruparla después con la opción **"Mover al Lote"**.

k. **Crear como Lote**: Si activa esta opción, al guardar la orden se creará automáticamente un nuevo lote de producción con esta orden como orden raíz. Si la lista de materiales tiene sub-ensamblajes, se generarán órdenes hijas según la política de generación de sub-ensamblajes configurada. Esta opción solo aparece cuando la lista de materiales tiene sub-ensamblajes y la política de generación no es **"Nunca"**.

l. **Detalles (Materias Primas)**: Los detalles se cargan automáticamente desde la lista de materiales. Por cada línea de detalle puede modificar:
   - **Cantidad Requerida**: La cantidad de materia prima necesaria (calculada como cantidad de la receta x cantidad objetivo).
   - **Bodega**: La bodega física desde donde se tomará la materia prima. El sistema propone una bodega con existencia del item y usted puede cambiarla.
   - **Lote**: Si el item es perecedero, deberá seleccionar el lote específico del cual se consumirá la materia prima.

   Para cambiar la lista de materiales, presione **"Cambiar el Listado de Materiales de la Orden"**. Esto limpiará los detalles actuales y cargará los de la nueva lista.

   Para agregar líneas de detalle adicionales, use los botones **"+"**, **"+2"** o **"+5"**.

<figure>

![imagen2](/img/produccion/ordenes-de-produccion-2.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/new">{"https://app.zauru.com/production/production_orders/new"}</a></figcaption>
</figure>

Cuando haya completado todos los campos, presione **"Crear Orden de Producción"**.

Le aparecerá un mensaje de éxito notificándole que la orden de producción fue creada exitosamente. La orden quedará en estado planificada hasta que la inicie.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen3](/img/produccion/ordenes-de-produccion-3.png)

<figcaption><a href="https://app.zauru.com/production/production_orders">{"https://app.zauru.com/production/production_orders"}</a></figcaption>
</figure>

## Editar una orden de producción

Para editar una orden de producción planificada:

1. Ir a **"Producción"**.
2. Seleccionar "OP Planificada".
3. Seleccione la orden que desea editar.
4. Presione el botón **"Editar"**.

<figure>

![imagen4](/img/produccion/ordenes-de-produccion-4.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id/edit">{"https://app.zauru.com/production/production_orders/:id/edit"}</a></figcaption>
</figure>

Puede modificar la referencia, cantidad objetivo, responsable, fecha de inicio planificada, bodega de producto terminado y los detalles de materias primas. Si cambia la lista de materiales, los detalles se actualizarán automáticamente.

Cuando termine, presione **"Actualizar Orden de Producción"**.

## Iniciar una orden de producción

Para mover una orden de planificada a en ejecución:

1. Ir a **"Producción"**.
2. Seleccionar "OP Planificada".
3. Seleccione la orden que desea iniciar.
4. Presione el botón **"Empezar la Producción"**.

<figure>

![imagen5](/img/produccion/ordenes-de-produccion-5.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id">{"https://app.zauru.com/production/production_orders/:id"}</a></figcaption>
</figure>

El sistema validará que todos los items perecederos tengan un lote asignado y que haya suficiente stock de materias primas. Luego creará los movimientos de inventario para el consumo de materias primas y cambiará el estado de la orden a en ejecución.

Le aparecerá un mensaje de éxito notificándole que la producción ha iniciado y la orden aparecerá en la sección de órdenes en ejecución.

## Mover una orden a otro lote de producción

Para reagrupar una orden de producción en un lote diferente:

1. Ir a **"Producción"**.
2. Seleccionar "OP Planificada".
3. Seleccione la orden que desea mover.
4. Presione el botón **"Mover al Lote"** y elija el lote de destino.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![imagen6](/img/produccion/ordenes-de-produccion-6.png)

<figcaption><a href="https://app.zauru.com/production/production_orders/:id">{"https://app.zauru.com/production/production_orders/:id"}</a></figcaption>
</figure>

También puede remover la orden de su lote actual, desde el detalle del lote, con la opción **"Remover del Lote"**.

## Eliminar (Anular) una orden de producción

Para anular una orden de producción:

1. Ir a **"Producción"**.
2. Seleccionar "OP Planificada".
3. Seleccione la orden que desea anular.
4. Presione el botón **"Anular"**.

Esto anulará la orden (la marcará como anulada sin eliminarla físicamente de la base de datos). Si la orden tiene movimientos de inventario asociados, estos serán revertidos.

Una vez creada, la orden queda en estado planificada esperando a que usted la inicie. Al arrancar la producción pasará a la sección de órdenes en ejecución, donde podrá seguir su avance, pausarla y cerrarla cuando el producto este listo.

## API (llamadas desde sistemas externos)

### Obtener listado de órdenes de producción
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

### Obtener datos para una nueva orden de producción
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

### Crear una orden de producción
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
      "reference": "Producción de lote A",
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

### Actualizar una orden de producción planificada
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
      "reference": "Producción de lote A actualizada",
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

### Iniciar la producción de una orden planificada

Mueve la orden de estado planificada a en ejecución, valida el stock de materias primas y genera los movimientos de inventario correspondientes.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_orders/1/start_production.json
```

### Anular una orden de producción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/production/production_orders/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
