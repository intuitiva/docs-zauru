---
title: "Crear recepciones para recibir ordenes de compra"
sidebar_label: "Crear recepciones para recibir ordenes de compra"
sidebar_position: 2
---

La mercadería que usted ordenó por fin llegó a su bodega, y ese es el momento de crear la recepción: el registro con el que Zauru ingresa los productos a su inventario para que ya pueda venderlos. Luego de crear la orden de compra y agregarle todos los cargos y aranceles, el siguiente paso natural es recibir los productos en su bodega destino. En este tutorial le mostramos cómo hacerlo.

Los pasos para recibir una orden de compra son los siguientes:

1. Ir a “Compras”.
2. Seleccionar “Ordenes de Compra”.
3. Seleccionar “Nueva recepción” (La Caja).

<figure>

![imagen1](/img/compras/recibir-los-productos-de-orden-de-compra-1.jpg)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

Le aparecerán las opciones para recibir una orden de compra, los campos que debe llenar son los siguientes:

a. Coloque la bodega destino en la que ingresaran sus productos.

b. Si la moneda de la orden es distinta a la de la cuenta del término de pago, coloque el tipo de cambio de la moneda en la que se hizo la compra; este campo solo aparece en ese caso.

c. Coloque la fecha en que fue entregada la mercadería.

d. Coloque la cantidad entregada de cada uno de sus productos ordenados.

e. Por ultimo presione “Crear recepción”.

Si la orden de compra aún no tiene un número de factura registrado, el formulario muestra además el campo “Factura” (o su serial y número, según la configuración de la empresa). También puede marcar “Necesita transporte” si la mercadería quedará en tránsito antes de llegar a la bodega destino.

<figure>

![Nueva recepción](/img/compras/recibir-los-productos-de-orden-de-compra-2.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders/:purchase_order_id/receptions/new">{"https://app.zauru.com/purchases/purchase_orders/:purchase_order_id/receptions/new"}</a></figcaption>
</figure>

Le aparecerá un mensaje notificándole que se recibió la orden de compra exitosamente.

<figure>

![imagen3](/img/compras/recibir-los-productos-de-orden-de-compra-3.jpg)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

Con la recepción creada, la mercadería ingresa a su inventario y queda lista para la venta (si marcó “Necesita transporte”, quedará en tránsito hasta que se registre la entrega). Si el proveedor le entregó menos de lo ordenado, puede crear otra recepción por lo que falte; y si algo llegó dañado o equivocado, puede devolver la recepción desde los detalles de la orden de compra.

## API (llamadas desde sistemas externos)

### Crear Recepción de la orden de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "reception": {
      "received_at": "2024-01-19",
      "entity_id": "1",
      "memo": "prueba",
      "needs_transit": "0",
      "reception_details_attributes": {
        "0": {
          "item_id": 1,
          "quantity": 1,
          "purchase_order_detail_id": 1
        },
        "1": {
          "item_id": 2,
          "quantity": 1,
          "purchase_order_detail_id": 3
        }
      },
      "agency_id": 1,
      "purchase_order_id": 418168,
      "invoice_number": "fafafafa"
    }
  }' \
  https://app.zauru.com/purchases/purchase_orders/1/receptions.json
```

Este endpoint devolverá el detalle de la orden de compra, mas no el detalle
### Devolver la recepción
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/purchases/receptions/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "error": "No se encontró órden de compra"
}
```

### Obtener datos para una recepción nueva
El 1 en la URL es el ID de la orden de compra que se va a recibir
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/purchase_orders/1/receptions/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "583992",
  "purchase_order_id": "993694",
  "invoice_number": null,
  "receiver_id": "1274",
  "received": true,
  "received_at": "2026-06-29 06:00:00",
  "voider_id": null,
  "voided": false,
  "voided_at": null,
  "created_at": "2026-06-30 05:29:47.567457",
  "updated_at": "2026-06-30 05:29:47.833339",
  "image": null,
  "memo": null,
  "agency_id": "8246",
  "entity_id": "1303",
  "needs_transit": null,
  "async_message": null
}
```

### Ver detalles de una recepción
El 1 al final de la URL es el ID de la recepción
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/purchases/receptions/1.json
```

### Devolver una recepción específica
Reemplaza el `purchase_order_id` por el ID de la orden de compra y el `1` por el ID de la recepción que desea devolver.
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  "https://app.zauru.com/purchases/receptions/1/rebound.json?purchase_order_id=1"
```

Esto devolverá un JSON similar a este:
```json
{
  "error": "No se encontró órden de compra"
}
```
