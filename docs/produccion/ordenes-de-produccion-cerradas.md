---
title: "Ordenes de Producción Cerradas"
sidebar_label: "OP Cerrada"
sidebar_position: 5
---

Cuando una corrida termina y el producto ya entró a la bodega, la orden pasa a esta sección con toda su contabilidad e inventario ya aplicados. Es el lugar indicado para verificar que se fabrico y que se consumió en corridas pasadas, para imprimir un comprobante de una producción ya entregada, o para corregir un cierre que se hizo por error. Las órdenes de producción cerradas son aquellas que ya han completado su ciclo de manufactura, con los movimientos de inventario y contabilidad procesados.

## Consultar órdenes cerradas

Los pasos para ver las órdenes de producción cerradas son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar "OP Cerrada".

<figure>

![imagen1](/img/produccion/ordenes-de-produccion-cerradas-1.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_orders">{"https://app.zauru.com/production/closed_production_orders"}</a></figcaption>
</figure>

En esta pantalla verá un listado de todas las órdenes de producción que han sido cerradas. Puede filtrar por lote de producción utilizando el selector en la parte superior. Para cada orden se muestra información como: referencia, item fabricado, cantidad objetivo, cantidad completada, responsable, fecha de cierre y tiempo acumulado de ejecución.

## Ver detalle de una orden cerrada

Para ver la información completa de una orden cerrada:

1. Ir a **"Producción"**.
2. Seleccionar "OP Cerrada".
3. Seleccione la orden que desea consultar.

<figure>

![imagen2](/img/produccion/ordenes-de-produccion-cerradas-2.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_orders/:id">{"https://app.zauru.com/production/closed_production_orders/:id"}</a></figcaption>
</figure>

En la vista de detalle podrá ver:
- Datos generales de la orden (referencia, fecha, responsable, lote).
- Lista de materiales utilizada.
- Cantidad objetivo vs cantidad completada.
- Detalle de materias primas consumidas con cantidades requeridas y entregadas.
- Subproductos generados.
- Bitácora de eventos (inicio, pausas, reanudaciones, cierre).
- Tiempo acumulado de ejecución.

## Devolver una orden cerrada a en ejecución

Si necesita reabrir una orden de producción ya cerrada:

1. Ir a **"Producción"**.
2. Seleccionar "OP Cerrada".
3. Seleccione la orden que desea devolver.
4. Presione el botón **"Devolver a en Ejecución"**.

<figure>

{/* screenshot: {"focusSelector":"a[href*=\"return_to_running\"]","captureMode":"preview"} */}

![imagen3](/img/produccion/ordenes-de-produccion-cerradas-3.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_orders/:id">{"https://app.zauru.com/production/closed_production_orders/:id"}</a></figcaption>
</figure>

El sistema realizará las siguientes operaciones:
- Eliminara los subproductos registrados.
- Revertira los movimientos de inventario de entrega.
- Re-creará los movimientos de inventario de materias primas.
- Eliminara los asientos contables generados.
- Restaurara el estado de la orden a en ejecución.

Le aparecerá un mensaje de éxito notificándole que la orden ha sido devuelta a ejecución y aparecerá nuevamente en la sección de órdenes en ejecución.

## Impresión de órdenes cerradas

Para imprimir una orden de producción cerrada:

1. Ir a **"Producción"**.
2. Seleccionar "OP Cerrada".
3. Seleccione la orden que desea imprimir.
4. Elija el enlace **"Imprimir como"** de la plantilla que desea utilizar.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"h3 >> nth=2"}]} */}

![imagen4](/img/produccion/ordenes-de-produccion-cerradas-4.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_orders/:id">{"https://app.zauru.com/production/closed_production_orders/:id"}</a></figcaption>
</figure>

Existe un enlace de impresión por cada plantilla configurada. También puede descargar la orden en formato PDF con el enlace **"Descargar PDF como"** de la plantilla correspondiente.

Con esto, el historial de su producción queda completo y trazable. Si luego quiere analizar cuánto rindió cada responsable o comparar el consumo contra lo producido, los reportes de producción le dan ese panorama a partir de las órdenes cerradas que aprendió a consultar aquí.

## API (llamadas desde sistemas externos)

### Obtener listado de órdenes cerradas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/closed_production_orders.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener listado de órdenes cerradas en formato DataTables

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
  https://app.zauru.com/production/closed_production_orders/datatables.json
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

### Devolver una orden cerrada a en ejecución

Reabre una orden de producción ya cerrada: elimina los subproductos registrados, revierte los movimientos de inventario de entrega, re-crea los movimientos de materias primas, elimina los asientos contables generados y restaurará el estado a en ejecución.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/closed_production_orders/1/return_to_running.json
```

Esto devolverá un JSON similar a este:
```json
{
  "status": "ok"
}
```
