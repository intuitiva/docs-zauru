---
title: "Ordenes de Producción en Ejecución"
sidebar_label: "OP en Ejecución"
sidebar_position: 4
---

Cuando la producción ya arrancó y los operarios están en el piso, esta pantalla se convierte en su centro de mando: aquí sigue el avance de cada corrida, pausa cuando termina un turno o falta material, y registra el conteo de lo que ya salió. También es desde donde se cierra la orden cuando el producto está listo para entrar a la bodega. Las órdenes de producción en ejecución son aquellas que ya han sido iniciadas y se encuentran activas en el piso de producción; desde esta sección puede monitorear el progreso, pausar, reanudar, registrar conteos parciales y cerrar las órdenes.

## Monitorear órdenes en ejecución

Los pasos para ver las órdenes en ejecución son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".

<figure>

![imagen1](/img/produccion/ordenes-de-produccion-en-ejecucion-1.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders">{"https://app.zauru.com/production/running_production_orders"}</a></figcaption>
</figure>

En esta pantalla verá un listado de todas las órdenes de producción que se encuentran en estado de ejecución. Puede filtrar por lote de producción utilizando el selector en la parte superior. Para cada orden se muestra información como: referencia, item a fabricar, cantidad objetivo, progreso (según la métrica configurada), responsable y tiempo acumulado de ejecución.

## Pausar una orden en ejecución

Para detener temporalmente una orden de producción:

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".
3. Seleccione la orden que desea pausar.
4. Presione el botón **"Pausar"**.

<figure>

![imagen2](/img/produccion/ordenes-de-produccion-en-ejecucion-2.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Se le solicitará que ingrese notas opcionales sobre el motivo de la pausa. El sistema registrará el evento de pausa y acumulará el tiempo transcurrido desde el último inicio.

Le aparecerá un mensaje de éxito notificándole que la orden ha sido pausada.

## Reanudar una orden pausada

Para reanudar una orden que fue pausada previamente:

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".
3. Seleccione la orden pausada que desea reanudar.
4. Presione el botón **"Reanudar"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![imagen3](/img/produccion/ordenes-de-produccion-en-ejecucion-3.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

El sistema registrará el evento de reanudación y continuara acumulando el tiempo de ejecución.

## Registrar un conteo parcial

Si su métrica de progreso está configurada como conteo parcial, el porcentaje de avance se calcula con las cantidades que registre manualmente. El botón está disponible en cualquier orden en ejecución:

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".
3. Seleccione la orden sobre la que desea registrar el conteo.
4. Presione el botón **"Registrar Conteo Parcial"**.
5. Ingrese la cantidad de unidades producidas desde el último conteo (no el total acumulado) y, si lo desea, una nota.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=-1"}]} */}

![imagen4](/img/produccion/ordenes-de-produccion-en-ejecucion-4.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Este conteo se utiliza para calcular el porcentaje de avance de la orden y del lote de producción al que pertenece.

## Cerrar una orden de producción

El momento del cierre llega cuando las unidades ya están terminadas y listas para ingresar a la bodega. El cierre de una orden de producción es el paso final del proceso de manufactura: al cerrar la orden, el sistema realizará los movimientos de inventario, calculará los costos y generará los asientos contables correspondientes.

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".
3. Seleccione la orden que desea cerrar.
4. Presione el botón **"Cerrar Orden de Producción"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"h3 >> nth=1"}]} */}

![imagen5](/img/produccion/ordenes-de-produccion-en-ejecucion-5.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Le aparecerá el formulario de cierre con los siguientes campos:

a. **Cantidad Completada**: Coloque la cantidad de producto terminado que efectivamente se produjo. Por defecto se sugiere la cantidad objetivo, pero puede modificarla si la producción real fue menor (desperdicio).

b. **Detalles de Materias Primas**: Revise y ajuste las cantidades entregadas (consumidas) de cada materia prima. Las cantidades sugeridas son las cantidades requeridas originalmente.

c. **Subproductos**: Si la lista de materiales define subproductos, podrá registrar las cantidades reales obtenidas de cada uno. El item proviene de la lista de materiales; por cada subproducto indique la cantidad obtenida y la agencia de destino.

d. **Campo Extra**: Si está habilitado en las configuraciones, podrá ingresar el valor del campo extra (peso, volumen, etc.).

<figure>

{/* screenshot: {"actions":[{"scrollTo":"legend"}]} */}

![imagen6](/img/produccion/ordenes-de-produccion-en-ejecucion-6.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Al presionar **"Cerrar Orden de Producción"**, el sistema realizará las siguientes operaciones:

- Pausara la orden si se encuentra en ejecución.
- Entregara el producto terminado en la bodega de producto terminado (movimiento de inventario de entrada).
- Entregara las materias primas consumidas (movimientos de inventario de salida).
- Si la cantidad completada es menor a la cantidad objetivo, registrará la diferencia como desperdicio de producto y generará el asiento contable de gasto correspondiente.
- Registrara los subproductos generados como entradas de inventario.
- Calculara los costos de producción.
- Generara los asientos contables correspondientes (traslado de costos de cuentas de materia prima a cuenta de producto terminado).
- Si la orden pertenece a un lote, verificará si el lote debe cerrarse automáticamente.

Le aparecerá un mensaje de éxito notificándole que la orden fue cerrada exitosamente. La orden pasará a la sección de órdenes cerradas.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen7](/img/produccion/ordenes-de-produccion-en-ejecucion-7.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders">{"https://app.zauru.com/production/running_production_orders"}</a></figcaption>
</figure>

## Devolver una orden a planificada

Si necesita revertir una orden en ejecución a estado planificada:

1. Ir a **"Producción"**.
2. Seleccionar "OP en Ejecución".
3. Seleccione la orden que desea devolver.
4. Presione el botón **"Devolver a Planeadas"**.

El sistema pausará la orden (si esta en ejecución), liberará las reservas de lotes, anulará los movimientos de inventario no entregados y restaurará el estado a planificada.

Le aparecerá un mensaje de éxito confirmando la operación.

Cuando la orden se cierra, deja de aparecer en esta sección y pasa a la de órdenes cerradas, con su inventario y contabilidad ya aplicados. Desde alli podrá consultarla, imprimirla o devolverla a ejecución si algo no cuadra.

## API (llamadas desde sistemas externos)

### Obtener listado de órdenes en ejecución
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/running_production_orders.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Pausar una orden en ejecución

Detiene temporalmente la acumulación de tiempo de ejecución de la orden. Se pueden enviar notas opcionales con el motivo de la pausa.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "notes": "Pausa por cambio de turno"
  }' \
  https://app.zauru.com/production/running_production_orders/1/pause.json
```

### Reanudar una orden pausada

Reanuda la acumulación de tiempo de ejecución de una orden que fue pausada previamente.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/running_production_orders/1/resume.json
```

### Devolver una orden a planificada

Revierte una orden en ejecución a estado planificada, liberando las reservas de lotes y anulando los movimientos de inventario no entregados.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/running_production_orders/1/return_to_planned.json
```
