---
title: "Recibir compra"
sidebar_label: "Recibir compra"
sidebar_position: 9
---

Llega el camión del proveedor y con él la mercadería que ordenó: este es el momento de registrar esa recepción para que los productos entren a su bodega y puedan venderse. Cuando usted crea una orden de compra, el sistema genera automáticamente una recepción pendiente que espera este paso. Completar la recepción es lo que hace que el inventario refleje lo que realmente llegó, ni una caja de más ni una de menos.

## Listado de compras pendientes de recibir

Para ver las órdenes de compra que están pendientes de recepción:

1. Ir a "P.D.V.".
2. Seleccionar "Recepciones".

Le aparecerá un listado con todas las órdenes de compra que cumplen las siguientes condiciones:
- Están autorizadas.
- No han sido recibidas completamente.
- No están anuladas.
- No están pagadas.
- Pertenecen a la agencia del usuario actual.

Desde el listado usted podrá:

a. **Detalles**: hacer clic sobre una orden de compra para ver sus productos y cantidades.

b. **Recibir**: iniciar el proceso de recepción de productos.

## Recibir productos de una orden de compra

Los pasos para recibir productos son:

1. Ir al listado de recepciones y hacer clic sobre la orden de compra que desea recibir.
2. Revisar los productos de la orden de compra y las cantidades compradas.
3. Presionar "Recibir" para abrir el formulario de recepción.

<figure>

![imagen1](/img/punto-de-venta/recibir-compra-1.png)

<figcaption><a href="https://app.zauru.com/pos/receptions">{"https://app.zauru.com/pos/receptions"}</a></figcaption>
</figure>

Para cada producto, usted podrá:

a. **Cantidad a recibir**: especificar la cantidad que está recibiendo. Al agregar el producto se coloca 1 por defecto y el máximo permitido es la cantidad comprada. Puede recibir parcialmente si el proveedor entrega en múltiples envíos.

b. **Lotes** (productos perecederos): si el producto es perecedero, deberá especificar el nombre del lote, la fecha de elaboración y la fecha de vencimiento para cada cantidad recibida.

c. **Series** (productos identificables): si el producto es identificable (con número de serie), deberá seleccionar el número de serie de cada unidad recibida.

d. **Paquetes (Bundles)**: si la compra incluye paquetes, estos se reciben como paquetes completos.

Asegúrese de recibir al menos un producto con cantidad mayor a cero. Presione "Recibir" para completar el proceso.

Al guardar la recepción:

- Los productos recibidos ingresarán al inventario de la agencia.
- Si la orden de compra incluía productos perecederos, se crearán los lotes correspondientes.
- La orden de compra se marcará como recibida solo cuando se complete la cantidad total; si la recepción es parcial, permanece pendiente de recibir.

Si no se recibe la cantidad total comprada, la orden de compra permanecerá como no recibida para que pueda completar la recepción en el futuro.

Con la recepción guardada, su bodega ya tiene la mercadería lista para facturar y el historial de compras queda completo: qué pidió, qué llegó y qué sigue pendiente del proveedor. Si la entrega llegó incompleta, el sistema dejó todo anotado para que la próxima recepción termine el trabajo.

## API (llamadas desde sistemas externos)

### Listar ordenes de compra pendientes de recepcion (datatables)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "order": {
      "0": {
        "column": "3",
        "dir": "desc"
      }
    },
    "start": "0",
    "length": "40",
    "search": {
      "value": "",
      "regex": "false"
    }
  }' \
  https://app.zauru.com/pos/receptions/datatables.json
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
