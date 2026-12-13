---
title: "Ordenes de Trabajo"
sidebar_label: "Ordenes de Trabajo"
sidebar_position: 8
---

Si en su operacion hay consumos internos que no siguen una corrida formal de manufactura — materiales para mantenimiento, repuestos para un equipo o insumos que se entregan a un area — la orden de trabajo es la forma correcta de registrarlos para que el inventario y la contabilidad queden al dia. Es el registro que usa cuando algo sale de bodega hacia un uso interno. Las ordenes de trabajo permiten registrar consumos internos de inventario; pueden contener items individuales o paquetes (bundles), y soportan el manejo de lotes y numeros de serie.

## Crear una orden de trabajo

Los pasos para crear una orden de trabajo son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo"**.
3. Seleccionar **"Nueva Orden de Trabajo"**.

<figure>

![imagen1](/img/produccion/ordenes-de-trabajo-1.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders">{"https://app.zauru.com/production/open_work_orders"}</a></figcaption>
</figure>

Le aparecera el formulario para crear una nueva orden de trabajo. Los campos que debe llenar son los siguientes:

a. **Numero de Orden**: Numero que identifica la orden de trabajo. Se propone automaticamente si la entidad tiene configurada la numeracion automatica; puede cambiarlo.

b. **Orden / Factura**: Si la orden de trabajo esta relacionada con una factura de venta, seleccionela aqui. Este campo solo aparece cuando la configuracion de produccion habilita documentos asignables; si la orden se crea desde una factura, la agencia se toma automaticamente de esa factura.

c. **Bodega de Origen**: Seleccione la bodega fisica desde donde se tomaran los materiales. Solo se muestran bodegas fisicas activas. El boton **"Refrescar"** que acompana al campo vuelve a cargar las existencias disponibles para esa bodega.

d. **Responsable**: Seleccione el empleado responsable de la orden de trabajo.

e. **Etiqueta**: Asigne una etiqueta (tag) para categorizar la orden de trabajo y facilitar su busqueda y generacion de reportes.

f. **Fecha de Orden**: Coloque la fecha en que se crea la orden de trabajo. Por defecto se asigna la fecha actual.

g. **Requiere Entrega**: Active este cheque si la orden de trabajo requiere una entrega formal de los materiales (genera un envio de inventario).

h. **Referencia**: Coloque una breve referencia para identificar la orden de trabajo.

i. **Detalles**: Agregue los items o paquetes que conforman la orden de trabajo. Por cada linea de detalle debe especificar:
   - **Item o Paquete**: Seleccione el item de inventario que se consumira o el paquete. Si el codigo del item comienza con "b" seguido de un numero (ej. "b42"), el sistema lo interpretara como un paquete (bundle).
   - **Centro de Costos**: Puede asignar un centro de costos a la linea. La columna solo se muestra cuando la entidad tiene centros de costos activos.
   - **Lote**: Si el item es perecedero, seleccione el lote especifico del cual se tomara (se muestran las cantidades disponibles y por ingresar).
   - **Numero de Serie**: Si el item es identificable, seleccione el numero de serie especifico.
   - **Cantidad**: La cantidad requerida del item o paquete. En items identificables la cantidad queda fija en 1 por linea.
   - **Referencia**: Una referencia libre para la linea.

   Para agregar mas lineas de detalle, presione el boton **"+"**, **"+2"** o **"+5"** segun la cantidad de filas que desee agregar.

   Si desea utilizar un paquete y necesita visualizar o editar sus componentes, utilice la funcion **"Explotar"** que expande el paquete en sus componentes individuales.

j. **Memo**: En la seccion **"Informacion Adicional"** puede agregar una nota interna sobre la orden de trabajo.

<figure>

![imagen2](/img/produccion/ordenes-de-trabajo-2.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders/new">{"https://app.zauru.com/production/open_work_orders/new"}</a></figcaption>
</figure>

Cuando haya completado todos los campos, presione **"Crear Orden de Trabajo"**.

Le aparecera un mensaje de exito notificandole que la orden de trabajo fue creada exitosamente. La orden quedara en estado abierta.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen3](/img/produccion/ordenes-de-trabajo-3.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders">{"https://app.zauru.com/production/open_work_orders"}</a></figcaption>
</figure>

## Explotar un paquete en sus componentes

Al crear o editar una orden de trabajo, si el paquete tiene componentes con existencia en la bodega de origen, aparece un recuadro **"Paquete"** al pie de la tabla de detalles. Para expandirlo:

1. En el recuadro al pie de la tabla de detalles, seleccione el paquete en el campo **"Paquete"**.
2. Indique la **"Cantidad"** de paquetes y, si lo desea, una **"Referencia"** para las lineas generadas.
3. Presione el boton **"Explotar"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"input[type=\"submit\"]"}]} */}

![imagen4](/img/produccion/ordenes-de-trabajo-4.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders/new">{"https://app.zauru.com/production/open_work_orders/new"}</a></figcaption>
</figure>

El sistema reemplaza el paquete por una linea por cada componente, con la cantidad multiplicada por la cantidad de paquetes indicada. Los items identificables (con numero de serie) se agregan como lineas de cantidad 1, una por unidad; los demas se agregan como una sola linea con la cantidad total. Despues de explotar el paquete puede asignar el lote o el numero de serie en cada linea.

## Editar una orden de trabajo

Para editar una orden de trabajo abierta:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo"**.
3. Seleccione la orden que desea editar.
4. Presione el boton **"Editar"**.

<figure>

![imagen5](/img/produccion/ordenes-de-trabajo-5.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders/:id/edit">{"https://app.zauru.com/production/open_work_orders/:id/edit"}</a></figcaption>
</figure>

Puede modificar los campos de la orden y las lineas de detalle. Para refrescar las cantidades disponibles de inventario sin guardar, utilice el boton **"Refrescar"**.

Cuando termine, presione **"Actualizar Orden de Trabajo"**.

## Cerrar una orden de trabajo

Cuando el material ya fue consumido y quiere dejar el inventario y la contabilidad al dia, llega el momento de cerrar. El cierre de una orden de trabajo genera los movimientos de inventario y asientos contables correspondientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo"**.
3. Seleccione la orden que desea cerrar.
4. Presione el boton **"Cerrar"**.

<figure>

![imagen6](/img/produccion/ordenes-de-trabajo-6.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders/:id">{"https://app.zauru.com/production/open_work_orders/:id"}</a></figcaption>
</figure>

Le aparecera el formulario de cierre donde debera confirmar o ajustar la cantidad entregada de cada linea de detalle:

a. **Cantidad Entregada**: Verifique y ajuste la cantidad de cada item que efectivamente se entrego. Por defecto se sugiere la cantidad requerida, o la cantidad que realmente salio de bodega si el envio ya fue entregado desde Inventario.

El costo unitario de cada linea no se captura en este formulario: el sistema lo calcula automaticamente con el costo promedio del item o sus costos computados.

Al presionar **"Cerrar Orden de Trabajo"**, el sistema realizara las siguientes operaciones:

- Generara los movimientos de inventario de salida para los items consumidos.
- Si la orden tiene asignado un lote de destino, numero de serie de destino o agencia de destino (y no tiene factura asignada), ajustara los costos promedio de esos elementos.
- Creara los asientos contables debitando la cuenta de destino de costos de ordenes de trabajo y acreditando las cuentas de inventario correspondientes.
- Calculara los costos computados para la orden.

Le aparecera un mensaje de exito notificandole que la orden de trabajo fue cerrada exitosamente.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen7](/img/produccion/ordenes-de-trabajo-7.png)

<figcaption><a href="https://app.zauru.com/production/open_work_orders">{"https://app.zauru.com/production/open_work_orders"}</a></figcaption>
</figure>

## Eliminar (Anular) una orden de trabajo

Para anular una orden de trabajo abierta:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo"**.
3. Seleccione la orden que desea anular.
4. Presione el boton **"Anular"**.

La orden sera marcada como anulada y se anulara la reserva de inventario asociada, siempre que el envio de la orden no haya salido de bodega: si el envio esta en transito o ya fue entregado, la orden no se puede anular.

## Busqueda y filtrado

Las ordenes de trabajo pueden filtrarse por multiples criterios:
- Etiqueta (tag) y su jerarquia completa (ej. "Departamento > Area > Proceso").
- Numero de orden, referencia o ZID.
- Nombre de agencia de origen o destino.
- Nombre del responsable.
- Numero de factura asignada o numero de orden de venta.
- Lote de destino (nombre de item o nombre de lote).
- Numero de serie de destino (nombre de serial, ID o nombre de item).

Puede utilizar la barra de busqueda en la parte superior de la lista para encontrar ordenes rapidamente.

Una vez cerrada, la orden pasara a la seccion de ordenes de trabajo cerradas, donde podra consultarla, imprimirla o reabrirla si descubre que falto registrar algo. Si la etiqueto, los reportes consolidados por etiqueta le mostraran todos estos consumos agrupados.

## API (llamadas desde sistemas externos)

### Obtener listado de ordenes de trabajo abiertas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/open_work_orders.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener datos para una nueva orden de trabajo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/open_work_orders/new.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear una orden de trabajo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "production_work_order": {
      "id_number": "OT-001",
      "order_date": "2024-07-01",
      "reference": "Consumo interno de materiales",
      "agency_id": 1,
      "responsible_id": 1,
      "needs_delivery": false,
      "work_order_details_attributes": {
        "0": {
          "item_id": 2,
          "booked_quantity": 5
        }
      }
    }
  }' \
  https://app.zauru.com/production/open_work_orders.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": 1,
  "zid": 3,
  "id_number": "OT-001",
  "agency_id": 2,
  "reference": "Consumo interno de materiales",
  "order_date": "2024-07-01",
  "needs_delivery": false,
  "closed": false,
  "closed_at": null,
  "closer_id": null,
  "voided": false,
  "voided_at": null,
  "voider_id": null,
  "assigned_invoice_id": null,
  "assigned_agency_id": null,
  "assigned_lot_id": null,
  "assigned_serial_id": null,
  "entity_id": 3,
  "creator_id": 4,
  "updater_id": 4,
  "responsible_id": 2,
  "created_at": "2026-08-06T04:17:35.337Z",
  "updated_at": "2026-08-06T04:17:35.337Z",
  "tag_id": null,
  "memo": null
}
```

### Ver una orden de trabajo

Devuelve la orden de trabajo abierta con todos sus datos.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/open_work_orders/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar una orden de trabajo abierta
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "production_work_order": {
      "reference": "Consumo interno actualizado",
      "work_order_details_attributes": {
        "0": {
          "id": "10",
          "booked_quantity": 8
        }
      }
    }
  }' \
  https://app.zauru.com/production/open_work_orders/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Cerrar una orden de trabajo

Confirma las cantidades entregadas de cada detalle y genera los movimientos de inventario y asientos contables correspondientes.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "production_work_order": {
      "work_order_details_attributes": {
        "0": {
          "id": "10",
          "delivered_quantity": 5
        }
      }
    }
  }' \
  https://app.zauru.com/production/open_work_orders/1/update_close.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Anular una orden de trabajo abierta

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/production/open_work_orders/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Obtener listado de ordenes de trabajo abiertas en formato DataTables

Endpoint optimizado para la libreria DataTables con paginacion, ordenamiento y busqueda.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "start": 0,
    "length": 40,
    "search": { "value": "" },
    "order": { "0": { "column": 0, "dir": "desc" } }
  }' \
  https://app.zauru.com/production/open_work_orders/datatables.json
```

Esto devolverá un JSON similar a este:
```json
{
  "draw": 0,
  "recordsTotal": 3,
  "recordsFiltered": 3,
  "data": [
    {
      "zid": "<a href=\"/production/open_work_orders/428\">3</a>",
      "num": "OT-001",
      "odt": "01 de jul de 2024",
      "ag": "15 CALLE",
      "asg": "",
      "rsp": "Empleado Vendedor Senior",
      "tg": "",
      "lns": 1,
      "act": "<a title=\"Detalles\" href=\"/production/open_work_orders/428\"><i class=\"fa fa-eye\"></i></a><a title=\"Editar\" href=\"/production/open_work_orders/428/edit\"><i class=\"fa fa-edit\"></i></a><a title=\"Cerrar\" href=\"/production/open_work_orders/428/close\"><i class=\"fa fa-check\"></i></a><a title=\"Anular\" data-confirm=\"¿Está seguro de destruirlo?\" rel=\"nofollow\" data-method=\"delete\" href=\"/production/open_work_orders/428?destroy=true\"><i class=\"fa fa-trash-o\"></i></a>",
      "DT_RowId": "production-open-work-order-428"
    },
    {
      "zid": "<a href=\"/production/open_work_orders/427\">2</a>",
      "num": "OT-001",
      "odt": "01 de jul de 2024",
      "ag": "15 CALLE",
      "asg": "",
      "rsp": "Empleado Vendedor Senior",
      "tg": "",
      "lns": 1,
      "act": "<a title=\"Detalles\" href=\"/production/open_work_orders/427\"><i class=\"fa fa-eye\"></i></a><a title=\"Editar\" href=\"/production/open_work_orders/427/edit\"><i class=\"fa fa-edit\"></i></a><a title=\"Cerrar\" href=\"/production/open_work_orders/427/close\"><i class=\"fa fa-check\"></i></a><a title=\"Anular\" data-confirm=\"¿Está seguro de destruirlo?\" rel=\"nofollow\" data-method=\"delete\" href=\"/production/open_work_orders/427?destroy=true\"><i class=\"fa fa-trash-o\"></i></a>",
      "DT_RowId": "production-open-work-order-427"
    }
  ]
}
```

### Obtener listado de ordenes de trabajo anuladas en formato DataTables

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "start": 0,
    "length": 40,
    "search": { "value": "" },
    "order": { "0": { "column": 0, "dir": "desc" } }
  }' \
  https://app.zauru.com/production/open_work_orders/datatables_voided.json
```

Esto devolverá un JSON similar a este:
```json
{
  "draw": 0,
  "recordsTotal": 0,
  "recordsFiltered": 0,
  "data": []
}
```
