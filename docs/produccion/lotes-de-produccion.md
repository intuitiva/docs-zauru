---
title: "Lotes de Producción Abiertos"
sidebar_label: "Lotes de Producción Abiertos"
sidebar_position: 6
---

Si una corrida de producción involucra varias órdenes relacionadas — por ejemplo, el producto final y sus sub-ensamblajes — agruparlas en un lote le permite ver el avance de todo de un solo vistazo, en lugar de revisar orden por orden. Es especialmente útil cuando fabrica productos compuestos o cuando quiere entregar a su equipo un panorama consolidado de una corrida grande. Los lotes de producción permiten agrupar múltiples órdenes de producción relacionadas para monitorear su progreso de forma consolidada: un lote puede contener una orden raíz y sus órdenes hijas de sub-ensamblajes, o cualquier conjunto de órdenes que desee agrupar.

## Ver lotes de producción abiertos

Los pasos para ver los lotes de producción abiertos son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Abiertos"**.

<figure>

![imagen1](/img/produccion/lotes-de-produccion-1.png)

<figcaption><a href="https://app.zauru.com/production/production_batches">{"https://app.zauru.com/production/production_batches"}</a></figcaption>
</figure>

En esta pantalla verá un listado de todos los lotes de producción que se encuentran en estado abierto. Para cada lote se muestra el progreso segun la métrica configurada (tiempo, conteo parcial u órdenes completadas).

## Ver detalle de un lote de producción

Para ver la información completa de un lote:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Abiertos"**.
3. Seleccionar el lote que desea consultar.

<figure>

![imagen2](/img/produccion/lotes-de-produccion-2.png)

<figcaption><a href="https://app.zauru.com/production/production_batches/:id">{"https://app.zauru.com/production/production_batches/:id"}</a></figcaption>
</figure>

En la vista de detalle podrá ver:
- La orden raíz del lote.
- Todas las órdenes de producción que pertenecen al lote.
- El progreso individual de cada orden.
- El progreso consolidado del lote.
- La métrica de progreso configurada.

## Mover órdenes entre lotes

Para reagrupar órdenes de producción entre lotes abiertos:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Abiertos"**.
3. Seleccionar el lote que contiene la orden que desea mover.
4. En la orden deseada, seleccionar **"Mover al Lote"** y elegir el lote de destino de la lista de lotes abiertos disponibles.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![imagen3](/img/produccion/lotes-de-produccion-3.png)

<figcaption><a href="https://app.zauru.com/production/production_batches/:id">{"https://app.zauru.com/production/production_batches/:id"}</a></figcaption>
</figure>

También puede remover una orden de su lote actual sin asignarla a otro lote.

Le aparecera un mensaje de éxito notificándole que la orden fue movida exitosamente.

## Anular un lote de producción

Solo puede anular un lote de producción que este en estado abierto y cuyas órdenes esten todas en estado planificada. Para anular un lote:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Abiertos"**.
3. Seleccionar el lote que desea anular.
4. Presionar el botón **"Anular"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=-1"}]} */}

![imagen4](/img/produccion/lotes-de-produccion-4.png)

<figcaption><a href="https://app.zauru.com/production/production_batches/:id">{"https://app.zauru.com/production/production_batches/:id"}</a></figcaption>
</figure>

Al anular el lote, todas las órdenes de producción que contiene también seran anuladas y sus movimientos de inventario revertidos.

Le aparecera un mensaje de éxito confirmando que el lote y sus órdenes fueron anulados.

## Ver lotes anulados

Para consultar lotes que han sido anulados:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Abiertos"**.
3. Presionar el botón **"Lotes de Producción Anulados"** para abrir la lista de lotes anulados.

En esta vista podrá ver todos los lotes que fueron anulados, incluyendo información sobre quien los anulo y cuando.

Cuando todas las órdenes de un lote se completan, el lote se cierra automáticamente y pasa a la sección de lotes cerrados, donde podrá revisar el resultado final de la corrida cuando lo necesite.

## API (llamadas desde sistemas externos)

### Listar lotes de producción abiertos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_batches.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Ver un lote de producción

Devuelve el lote con su orden raíz y todas las órdenes de producción que lo componen, junto con el progreso individual y consolidado.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/production_batches/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```
