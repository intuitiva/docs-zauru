---
title: "Ordenes de Trabajo Cerradas"
sidebar_label: "Ordenes de Trabajo Cerradas"
sidebar_position: 9
---

Cuando una orden de trabajo se cierra, los consumos ya descontaron inventario y su contabilidad quedo aplicada; esta pantalla le permite revisar esa historia completa cuando la necesita. Es util para verificar cuanto material se uso en un proceso interno, para imprimir un comprobante de un consumo pasado, o para corregir un cierre hecho por error. Las ordenes de trabajo cerradas son aquellas que ya han sido completadas, con los movimientos de inventario y contabilidad procesados.

## Consultar ordenes de trabajo cerradas

Los pasos para ver las ordenes de trabajo cerradas son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo Cerradas"**.

<figure>

![imagen1](/img/produccion/ordenes-de-trabajo-cerradas-1.png)

<figcaption><a href="https://app.zauru.com/production/closed_work_orders">{"https://app.zauru.com/production/closed_work_orders"}</a></figcaption>
</figure>

En esta pantalla vera un listado de todas las ordenes de trabajo que han sido cerradas. Puede filtrar por etiqueta utilizando el selector de tags en la parte superior de la lista. Para cada orden se muestra informacion como: numero de orden, fecha, fecha de cierre, agencia, factura asociada (o agencia, lote o numero de serie de destino), responsable, etiqueta y cantidad de lineas.

## Ver detalle de una orden de trabajo cerrada

Para ver la informacion completa de una orden de trabajo cerrada:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo Cerradas"**.
3. Seleccione la orden que desea consultar.

<figure>

![imagen2](/img/produccion/ordenes-de-trabajo-cerradas-2.png)

<figcaption><a href="https://app.zauru.com/production/closed_work_orders/:id">{"https://app.zauru.com/production/closed_work_orders/:id"}</a></figcaption>
</figure>

En la vista de detalle podra ver:
- Datos generales de la orden (referencia, fecha, responsable, agencia de origen y destino).
- Factura asociada.
- Lote o numero de serie de destino.
- Etiqueta asignada.
- Detalle de items y cantidades requeridas vs entregadas.
- Costos computados.
- Asientos contables generados.

## Reabrir una orden de trabajo cerrada

Si necesita revertir el cierre de una orden de trabajo:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo Cerradas"**.
3. Seleccione la orden que desea reabrir.
4. Presione el boton **"Reabrir"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=-1"}]} */}

![imagen3](/img/produccion/ordenes-de-trabajo-cerradas-3.png)

<figcaption><a href="https://app.zauru.com/production/closed_work_orders/:id">{"https://app.zauru.com/production/closed_work_orders/:id"}</a></figcaption>
</figure>

El sistema realizara las siguientes operaciones:
- Revertira los movimientos de inventario de salida.
- Eliminara los asientos contables generados.
- Limpiara las cantidades entregadas y los costos promedio.
- Restaurara el estado de la orden a abierta.

Le aparecera un mensaje de exito notificandole que la orden ha sido reabierta y aparecera nuevamente en la seccion de ordenes de trabajo abiertas.

## Impresion de ordenes de trabajo

Para imprimir una orden de trabajo:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes de Trabajo Cerradas"**.
3. Seleccione la orden que desea imprimir.
4. Elija el enlace **"Imprimir como …"** de la plantilla que desea utilizar.

<figure>

![imagen4](/img/produccion/ordenes-de-trabajo-cerradas-4.png)

<figcaption><a href="https://app.zauru.com/production/closed_work_orders/:id/print">{"https://app.zauru.com/production/closed_work_orders/:id/print"}</a></figcaption>
</figure>

Existe un enlace de impresion por cada plantilla configurada. Tambien puede descargar la orden en formato PDF con el enlace **"Descargar PDF como …"** de la plantilla correspondiente.

## Busqueda y filtrado

Al igual que en las ordenes de trabajo abiertas, puede buscar por:
- Etiqueta (tag) y su jerarquia completa.
- Numero de orden, referencia o ZID.
- Nombre de agencia de origen o destino.
- Nombre del responsable.
- Numero de factura asignada o numero de orden de venta.
- Lote de destino (nombre de item o nombre de lote).
- Numero de serie de destino.

Con esto, cada consumo interno queda documentado y localizable. Si etiqueto sus ordenes, los reportes consolidados por etiqueta le permiten ver todos estos consumos agrupados; y cuando el taller vuelva a necesitar materiales, una nueva orden de trabajo abierta iniciara el ciclo con la tranquilidad de que el historico anterior quedo bien resguardado.

## API (llamadas desde sistemas externos)

### Obtener listado de ordenes de trabajo cerradas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/closed_work_orders.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener listado de ordenes de trabajo cerradas en formato DataTables

Endpoint optimizado para la libreria DataTables con paginacion, ordenamiento, busqueda y filtrado por etiqueta.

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
  https://app.zauru.com/production/closed_work_orders/datatables.json
```
