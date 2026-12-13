---
title: "Consolidar Ordenes"
sidebar_label: "Consolidar Ordenes"
sidebar_position: 5
---

¿Un mismo cliente le hizo tres pedidos esta semana y no quiere recibir tres facturas ni que le cobren varios fletes? La consolidación de ordenes resuelve exactamente eso: agrupa varias ordenes de venta de un mismo cliente en una sola factura. Este tutorial le muestra cómo hacerlo, cómo revisar una consolidación ya creada y cómo deshacerla si se arrepiente.

## Requisitos para Consolidar Ordenes

Antes de consolidar ordenes, debe asegurarse de que se cumplan las siguientes condiciones:

1. Las ordenes deben estar **abiertas** (no facturadas, no anuladas).
2. Las ordenes deben pertenecer al **mismo cliente**.
3. Las ordenes **no deben tener envios en transito ni entregas realizadas**.
4. Se requiere un minimo de **2 ordenes** para consolidar.
5. Las ordenes no deben estar ya incluidas en otra consolidacion.

## Crear una Consolidacion de Ordenes

Los pasos para consolidar ordenes de venta son los siguientes:

1. Ir a **"Ventas"** > **"Órdenes"**.
2. Presionar **"Consolidar Órdenes"** en la barra de acciones de la lista de órdenes.

<figure>

![imagen1](/img/ventas/consolidad-ordenes-1.png)

<figcaption><a href="https://app.zauru.com/sales/sales_consolidates/index">{"https://app.zauru.com/sales/sales_consolidates/index"}</a></figcaption>
</figure>

Le apareceran las opciones para crear una nueva consolidacion. Los campos que debe configurar son los siguientes:

a. **Agencia**: Seleccione el punto de venta desde donde se emitira la factura consolidada. La lista solo muestra las ordenes de la agencia seleccionada.

b. **Alcance (Scope)**: Filtre las ordenes disponibles:
   - **Contado**: Muestra solo ordenes de contado.
   - **Credito**: Muestra solo ordenes a credito.
   - **Todas**: Muestra todas las ordenes.

c. **Etiquetas (Tags)**: Filtre las ordenes por etiquetas si es necesario.

d. **Referencia**: Coloque una breve referencia para identificar la consolidacion.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"Este paso solo se distinguía con una espera. El aviso depende de crear o modificar un registro, y esa escritura no se ejecuta."} */}

![imagen2](/img/ventas/consolidad-ordenes-2.png)

<figcaption><a href="https://app.zauru.com/sales/sales_consolidates/new">{"https://app.zauru.com/sales/sales_consolidates/new"}</a></figcaption>
</figure>

A continuacion se mostrara un listado de las ordenes disponibles para consolidar. Seleccione las ordenes que desea incluir en la consolidacion marcando las casillas correspondientes.

e. **Ítem único de consolidación**: Si alguna orden tiene ítems con precios flexibles, seleccione un ítem para que la factura consolidada se genere con un solo detalle de ese ítem por el total. Si se deja en blanco, los detalles se consolidan ítem por ítem.

Si activa la casilla para consolidar los detalles, los ítems repetidos de las órdenes se agrupan en una sola línea de la factura consolidada; si la deja desactivada, los detalles se copian tal como están en cada orden.

Para crear la consolidacion presione el botón **"Crear consolidado de ordenes"**.

<figure>

![imagen3](/img/ventas/consolidad-ordenes-3.png)

<figcaption><a href="https://app.zauru.com/sales/sales_consolidates/new">{"https://app.zauru.com/sales/sales_consolidates/new"}</a></figcaption>
</figure>

Le aparecera un mensaje de exito en pantalla y se generara la factura consolidada. La consolidacion se ejecuta en segundo plano (background job), salvo que en las configuraciones de ventas se haya deshabilitado el trabajo en segundo plano, en cuyo caso se procesa en linea.

## Ver una Consolidacion Existente

Para ver los detalles de una consolidacion ya realizada:

1. Ir a **"Ventas"** > **"Órdenes"**.
2. Hacer click sobre el número de la orden consolidada (la orden que generó la consolidación).

<figure>

![imagen4](/img/ventas/consolidad-ordenes-4.png)

<figcaption><a href="https://app.zauru.com/sales/sales_consolidates/:id">{"https://app.zauru.com/sales/sales_consolidates/:id"}</a></figcaption>
</figure>

En la pagina de detalles de la consolidacion podra ver:
- La orden consolidada, que es la factura resultante de la agrupación.
- Las ordenes que componen la consolidacion, con su número, fecha, agencia, cliente, término de pago, subtotal, total y saldo.
- Las plantillas de impresion disponibles.
- Los permisos y acciones disponibles.
- La opción para exportar los detalles de la consolidación.

## Desconsolidar Ordenes

Si necesita deshacer una consolidacion:

1. Ir a **"Ventas"** > **"Órdenes"**.
2. Abrir la orden consolidada que desea deshacer.
3. Presionar **"Desconsolidar"** y confirmar la acción.

Al desconsolidar, las ordenes volveran a su estado original (abiertas) y la factura consolidada sera anulada.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"Este paso solo se distinguía con una espera. El aviso depende de crear o modificar un registro, y esa escritura no se ejecuta."} */}

![imagen5](/img/ventas/consolidad-ordenes-5.png)

<figcaption><a href="https://app.zauru.com/sales/sales_consolidates/:id">{"https://app.zauru.com/sales/sales_consolidates/:id"}</a></figcaption>
</figure>

## Configuracion Adicional

En las configuraciones de ventas, dentro de la sección de consolidaciones de ventas, existe la opción **"Deshabilitar trabajos en segundo plano"**. Si esta opción esta activada, las consolidaciones se procesaran en linea en lugar de usar trabajos en segundo plano.

## Exportar Detalles de una Consolidacion

Desde la pagina de detalles de una consolidacion, puede exportar los detalles a formato XLS utilizando la opcion de exportacion disponible.

Con la consolidación creada, su cliente recibe una sola factura que agrupa todos sus pedidos, y usted se ahorra los cobros y la contabilidad por separado. Si el cliente cambia de opinión, puede desconsolidar en cualquier momento y las ordenes vuelven a quedar abiertas tal como estaban.

## API (llamadas desde sistemas externos)

### Listar consolidaciones
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/sales_consolidates.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "zid": 3,
    "reference": "",
    "entity_id": 2,
    "order_id": 3,
    "creator_id": 4,
    "invoices_id": [
      "5444472",
      "5448142"
    ],
    "created_at": "2022-08-02T17:06:54.957Z",
    "updated_at": "2022-08-02T17:06:54.957Z",
    "item_id": null
  },
  {
    "id": 5,
    "zid": 6,
    "reference": "",
    "entity_id": 2,
    "order_id": 7,
    "creator_id": 4,
    "invoices_id": [
      "5444486",
      "5448258"
    ],
    "created_at": "2022-08-02T17:19:27.930Z",
    "updated_at": "2022-08-02T17:19:27.930Z",
    "item_id": null
  }
]
```

### Ver detalle de una consolidacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/sales_consolidates/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "3122",
  "zid": "1",
  "reference": null,
  "entity_id": "1303",
  "order_id": "16042551",
  "creator_id": "1",
  "invoices_id": "{16009780,16009785,16038350}",
  "created_at": "2026-05-26 15:04:06.577763",
  "updated_at": "2026-05-26 15:04:06.577763",
  "item_id": null
}
```

### Obtener plantilla para crear una consolidacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/sales_consolidates/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "reference": null,
  "entity_id": 1,
  "order_id": null,
  "creator_id": null,
  "invoices_id": null,
  "created_at": null,
  "updated_at": null,
  "item_id": null
}
```

### Crear una consolidacion de ordenes
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "sales_consolidate": {
      "reference": "Consolidacion de prueba",
      "consolidate_details": "1",
      "invoices_id": ["1,2,3"]
    }
  }' \
  https://app.zauru.com/sales/sales_consolidates.json
```

Esto devolverá un JSON similar a este:
```json
{
  "error": null
}
```

### Desconsolidar ordenes
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/sales/sales_consolidates/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
