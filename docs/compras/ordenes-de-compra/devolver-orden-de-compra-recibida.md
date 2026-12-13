---
title: "Anular recepciones de una orden de compra"
sidebar_label: "Anular recepciones de una orden de compra"
sidebar_position: 3
---

Le llegó mercadería dañada, vencida o que no es la que usted pidió, y toca regresarla al proveedor. Devolver una recepción en Zauru le permite corregir esa compra: el sistema regresa automáticamente el producto de su inventario hacia el proveedor, de modo que sus existencias y su cuenta con el proveedor quedan cuadradas.

Existen varias situaciones por las cuales se regresen los productos de una orden de compra, por ejemplo:

- Producto Dañado
- Mercadería Incorrecta
- Entrega Tardía
- Producto Vencido

En el siguiente ejemplo se mostrara como devolver recepciones de orden de compra:

1. Ir a “Compras”.
2. Seleccionar **“Ordenes de Compra”** o la opción **“Ordenes de Compra Cerradas”**.
3. Seleccionar “Detalles”  de la orden de compra que quiere devolver.

<figure>

![Seleccionar Orden de compra](/img/compras/devolver-orden-de-compra-recibida-1.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

Al seleccionar la opción "Detalles" seguir los siguientes pasos:

4. Ubique en "Detalles" el segmento de: __Recepciones asociadas__, e identifique cuál recepción es la que desea devolver y Seleccione la opción "__Devolver__".

<figure>

![Devolver receción OC](/img/compras/devolver-orden-de-compra-recibida-2.png)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders/:id">{"https://app.zauru.com/purchases/purchase_orders/:id"}</a></figcaption>
</figure>

Le aparecerá un mensaje de éxito en la pantalla notificándole que la orden de compra fue devuelta exitosamente.

Al devolver la orden de compra automáticamente se regresará el producto de su inventario hacia el proveedor.

<figure>

![imagen2](/img/compras/devolver-orden-de-compra-recibida-3.jpg)

<figcaption><a href="https://app.zauru.com/purchases/purchase_orders">{"https://app.zauru.com/purchases/purchase_orders"}</a></figcaption>
</figure>

Puede repetir los pasos 1 al 4 para anular todas las recepciones que tenga la Orden de Compra.

Con la devolución hecha, su inventario vuelve a reflejar únicamente la mercadería que de verdad tiene en bodega, y la cuenta con el proveedor se corrige. Si el proveedor le repone la mercadería más adelante, puede crear una nueva recepción sobre la misma orden; y si le emite una nota de crédito, puede registrarla para cerrar la compra sin cabos sueltos.

## API (llamadas desde sistemas externos)

### Devolver ordenes de compra
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/purchases/purchase_orders/1/rebound.json
```

Esta llamada solo devuelve la orden si no tiene recepciones recibidas; si la orden ya tiene una recepción recibida, use la llamada siguiente para devolver una recepción específica.

### Devolver una recepción específica
Cuando una orden de compra tiene varias recepciones, puede devolver una recepción en particular. Reemplaze el `purchase_order_id` por el ID de la orden de compra y el `1` por el ID de la recepción que desea devolver.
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
