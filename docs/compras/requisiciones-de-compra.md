---
title: "Requisiciones de Compras"
sidebar_label: "Requisiciones de Compras"
sidebar_position: 17
---

¿Se le está acabando un producto en bodega y necesita que su equipo lo pida a tiempo? Con las requisiciones de compra, sus empleados pueden solicitar internamente los productos o servicios que necesitan, y un encargado las revisa y aprueba para convertirlas en órdenes de compra, todo sin salir de Zauru. Este tutorial le muestra cómo crear una requisición, aprobarla una por una o en lote, y ver las órdenes de compra que se generan a partir de ella.

## Crear una requisicion de compra

Los pasos para crear una requisicion de compra son los siguientes:

1. Ir a "Compras".
2. Seleccionar "Requisiciones de Compras".
3. Seleccionar "Nueva Requisición de Compras".

<figure>

![imagen1](/img/compras/requisiciones-de-compra-1.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_requisitions/new">{"https://app.zauru.com/purchases/purchase_requisitions/new"}</a></figcaption>
</figure>

Le apareceran las opciones para crear una nueva requisicion de compra, los campos que debe llenar son los siguientes:

a. Coloque una breve referencia sobre la requisicion de compra.

b. Seleccione la agencia (bodega) para la cual se esta solicitando la compra.

c. Seleccione el empleado que esta solicitando la compra.

d. Coloque la fecha en que espera que se reciba la compra.

e. En la sección **Items**, seleccione los productos que necesita y la cantidad solicitada. Para agregar más productos presione "+1".

f. En la sección **Cuentas**, seleccione las cuentas contables y una referencia. Para agregar más cuentas presione "+1".

g. El costo unitario de cada producto y el costo de cada cuenta contable se asignan al aprobar la requisición. Ver [Aprobación en lote](#aprobacion-en-lote).

h. Presione "Crear requisición de compra" para guardar los cambios.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"input[type=\"submit\"]"}]} */}

![imagen2](/img/compras/requisiciones-de-compra-2.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_requisitions/new">{"https://app.zauru.com/purchases/purchase_requisitions/new"}</a></figcaption>
</figure>

Le aparecera un mensaje de exito notificandole que la requisicion fue creada exitosamente.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen3](/img/compras/requisiciones-de-compra-3.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_requisitions/:id">{"https://app.zauru.com/purchases/purchase_requisitions/:id"}</a></figcaption>
</figure>

## Aprobar requisiciones de compra

Las requisiciones de compra pueden ser aprobadas de dos formas:

1. **Aprobacion individual**: Aprobar una requisicion a la vez.
2. **Aprobación en lote**: aprobar varias requisiciones al mismo tiempo.

### Aprobacion individual

Los pasos para aprobar una requisicion individual son los siguientes:

1. Ir a "Compras".
2. Seleccionar "Requisiciones de Compras".
3. Seleccionar "Detalles" (El Ojo) en la requisicion que desea aprobar.
4. Seleccionar "Aprobar".

<figure>

![imagen4](/img/compras/requisiciones-de-compra-4.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_requisitions/:id/approval_result">{"https://app.zauru.com/purchases/purchase_requisitions/:id/approval_result"}</a></figcaption>
</figure>

Al seleccionar "Aprobar" se abre el formulario de aprobación con la requisición seleccionada; indique el proveedor y el costo unitario de cada producto y confirme con "Aprobar".

Al aprobar la requisicion, esta cambiara su estado a "Aprobada" y ya no podra ser editada.

### Aprobación en lote {#aprobacion-en-lote}

La aprobación en lote permite aprobar varias requisiciones al mismo tiempo y generar automáticamente las órdenes de compra agrupadas por proveedor.

Los pasos para aprobar en lote son los siguientes:

1. Ir a "Compras".
2. Seleccionar "Requisiciones de Compras".
3. Seleccionar las requisiciones que desea aprobar marcando las casillas correspondientes.
4. Seleccionar "Aprobar Seleccionadas".

<figure>

![imagen5](/img/compras/requisiciones-de-compra-5.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_requisitions">{"https://app.zauru.com/purchases/purchase_requisitions"}</a></figcaption>
</figure>

El formulario de aprobación en lote muestra los siguientes campos:

a. Verifique las requisiciones seleccionadas.

b. Para cada producto en las requisiciones, seleccione el proveedor al que se le comprara.

c. Verifique o ajuste el costo unitario de cada producto. En la columna "Ultimo Costo Unitario" verá el costo de la última compra realizada a ese proveedor; haga clic en el enlace para copiarlo al costo unitario.

d. Presione "Aprobar".

<figure>

![imagen6](/img/compras/requisiciones-de-compra-6.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

El sistema creara automaticamente las ordenes de compra agrupadas por proveedor. Le aparecera un resumen de las ordenes de compra creadas.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"Este paso solo se distinguía con una espera. El aviso depende de crear o modificar un registro, y esa escritura no se ejecuta."} */}

![imagen7](/img/compras/requisiciones-de-compra-7.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

## Ver el resultado de la aprobacion

Luego de aprobar una requisicion, puede ver el resultado de la aprobacion donde se muestran las ordenes de compra que se generaron a partir de la requisicion.

Los pasos para ver el resultado son:

1. Ir a "Compras".
2. Seleccionar "Requisiciones de Compras".
3. Seleccionar "Detalles" en la requisicion aprobada.
4. Seleccionar "Detalles de la Aprobación".

Allí podrá ver las ordenes de compra creadas a partir de la requisicion.

## Anular una requisicion de compra

Si necesita anular una requisicion de compra, puede hacerlo de la siguiente forma:

1. Ir a "Compras".
2. Seleccionar "Requisiciones de Compras".
3. Seleccionar "Detalles" en la requisicion que desea anular.
4. Seleccionar la opción de eliminar (el icono de papelera). La requisicion no se borra: queda anulada.

La requisicion pasara a la lista de requisiciones anuladas. Puede ver las requisiciones anuladas con el botón "Requisiciones de Compra Anuladas" del listado de requisiciones.

Con esto ya conoce el ciclo completo de una requisición: crearla, aprobarla y ver cómo se convierte en órdenes de compra, o anularla si ya no aplica. De las órdenes generadas hacia adelante, el flujo sigue como cualquier compra normal: autorizar, recibir en bodega y pagar al proveedor.

## API (llamadas desde sistemas externos)

### Obtener datos para una nueva requisicion de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/purchase_requisitions/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "id_number": null,
  "reference": null,
  "approved": false,
  "approved_at": null,
  "approver_id": null,
  "voided": false,
  "voided_at": null,
  "voider_id": null,
  "entity_id": 1,
  "purchase_requisition_details_count": 0,
  "purchase_requisition_account_details_count": 0,
  "expected_at": "2026-08-05",
  "requestor_id": 2,
  "creator_id": 3,
  "updater_id": 3,
  "created_at": null,
  "updated_at": null,
  "transfer_request_id": null,
  "agency_id": 4
}
```

### Crear una nueva requisicion de compra de items
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "purchases_purchase_requisition": {
      "reference": "Requisicion de prueba",
      "expected_at": "2024-01-19",
      "requestor_id": "1",
      "agency_id": "1",
      "purchase_requisition_details_attributes": {
        "0": {
          "item_id": "1",
          "quantity": "10",
          "unit_cost": "100"
        },
        "1": {
          "item_id": "2",
          "quantity": "5",
          "unit_cost": "200"
        }
      }
    }
  }' \
  https://app.zauru.com/purchases/purchase_requisitions.json
```

Esto devolverá un JSON similar a este:
```json
{
  "agency_id": [
    "es inválido"
  ]
}
```

### Crear una nueva requisicion de compra de cuentas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "purchases_purchase_requisition": {
      "reference": "Requisicion de servicios",
      "expected_at": "2024-01-19",
      "requestor_id": "1",
      "agency_id": "1",
      "purchase_requisition_account_details_attributes": {
        "0": {
          "account_id": "1",
          "cost": "300",
          "reference": "Servicio de mantenimiento"
        }
      }
    }
  }' \
  https://app.zauru.com/purchases/purchase_requisitions.json
```

Esto devolverá un JSON similar a este:
```json
{
  "agency_id": [
    "es inválido"
  ]
}
```

### Aprobar una requisicion de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "purchases_purchase_requisition": {
      "approved": "1",
      "approver_id": "1"
    }
  }' \
  https://app.zauru.com/purchases/purchase_requisitions/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Anular una requisicion de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/purchases/purchase_requisitions/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Listar requisiciones de compra
Puede filtrar por alcance con el parámetro `scope` (`pending`, `approved` o `all`) y por agencia con el parámetro `agency`.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  "https://app.zauru.com/purchases/purchase_requisitions.json?scope=pending"
```

Esto devolverá un JSON similar a este:
```json
[]
```

### Listar requisiciones anuladas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/purchase_requisitions/voided.json
```

Esto devolverá un JSON similar a este:
```json
[]
```

### Ver detalles de una requisicion de compra
El 1 al final de la URL es el ID de la requisicion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/purchase_requisitions/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Obtener datos para editar una requisicion de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/purchase_requisitions/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Obtener el formulario de aprobación en lote
Recibe el listado de IDs de requisiciones a aprobar y devuelve las requisiciones con sus detalles para preparar la aprobación en lote.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "purchase_requisition_ids": ["1", "2"]
  }' \
  https://app.zauru.com/purchases/purchase_requisitions/bulk_approve_form.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Aprobar requisiciones de compra en lote
Aprueba las requisiciones indicadas y crea automaticamente las ordenes de compra agrupadas por proveedor. Puede ajustar el proveedor, costo unitario y cantidad de cada detalle antes de aprobar.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "purchase_requisition_ids": ["1", "2"],
    "purchase_requisition_details": {
      "1": {
        "payee_id": "1",
        "unit_cost": "100",
        "quantity": "10"
      },
      "2": {
        "payee_id": "1",
        "unit_cost": "200",
        "quantity": "5"
      }
    },
    "purchase_requisition_account_details": {
      "3": {
        "payee_id": "2",
        "cost": "300"
      }
    }
  }' \
  https://app.zauru.com/purchases/purchase_requisitions/bulk_approve.json
```

### Ver el resultado de una aprobación
Devuelve las ordenes de compra que se generaron a partir de la requisición aprobada. Cuando se aprueban varias requisiciones a la vez, puede indicar los IDs adicionales con el parámetro `other_ids` separados por guiones.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  "https://app.zauru.com/purchases/purchase_requisitions/1/approval_result.json?other_ids=2-3"
```

Esto devolverá un JSON similar a este:
```json
{
  "status": "ok"
}
```
