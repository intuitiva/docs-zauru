---
title: "Ordenes de Produccion en Ejecucion"
sidebar_label: "Ordenes de Produccion en Ejecucion"
sidebar_position: 4
---

Cuando la produccion ya arranco y los operarios estan en el piso, esta pantalla se convierte en su centro de mando: aqui sigue el avance de cada corrida, pausa cuando termina un turno o falta material, y registra el conteo de lo que ya salio. Tambien es desde donde se cierra la orden cuando el producto esta listo para entrar a la bodega. Las ordenes de produccion en ejecucion son aquellas que ya han sido iniciadas y se encuentran activas en el piso de produccion; desde esta seccion puede monitorear el progreso, pausar, reanudar, registrar conteos parciales y cerrar las ordenes.

## Monitorear ordenes en ejecucion

Los pasos para ver las ordenes en ejecucion son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.

<figure>

![imagen1](/img/produccion/ordenes-de-produccion-en-ejecucion-1.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders">{"https://app.zauru.com/production/running_production_orders"}</a></figcaption>
</figure>

En esta pantalla vera un listado de todas las ordenes de produccion que se encuentran en estado de ejecucion. Puede filtrar por lote de produccion utilizando el selector en la parte superior. Para cada orden se muestra informacion como: referencia, item a fabricar, cantidad objetivo, progreso (segun la metrica configurada), responsable y tiempo acumulado de ejecucion.

## Pausar una orden en ejecucion

Para detener temporalmente una orden de produccion:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.
3. Seleccione la orden que desea pausar.
4. Presione el boton **"Pausar"**.

<figure>

![imagen2](/img/produccion/ordenes-de-produccion-en-ejecucion-2.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Se le solicitara que ingrese notas opcionales sobre el motivo de la pausa. El sistema registrara el evento de pausa y acumulara el tiempo transcurrido desde el ultimo inicio.

Le aparecera un mensaje de exito notificandole que la orden ha sido pausada.

## Reanudar una orden pausada

Para reanudar una orden que fue pausada previamente:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.
3. Seleccione la orden pausada que desea reanudar.
4. Presione el boton **"Reanudar"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![imagen3](/img/produccion/ordenes-de-produccion-en-ejecucion-3.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

El sistema registrara el evento de reanudacion y continuara acumulando el tiempo de ejecucion.

## Registrar un conteo parcial

Si su metrica de progreso esta configurada como conteo parcial, el porcentaje de avance se calcula con las cantidades que registre manualmente. El boton esta disponible en cualquier orden en ejecucion:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.
3. Seleccione la orden sobre la que desea registrar el conteo.
4. Presione el boton **"Registrar Conteo Parcial"**.
5. Ingrese la cantidad de unidades producidas desde el ultimo conteo (no el total acumulado) y, si lo desea, una nota.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=-1"}]} */}

![imagen4](/img/produccion/ordenes-de-produccion-en-ejecucion-4.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Este conteo se utiliza para calcular el porcentaje de avance de la orden y del lote de produccion al que pertenece.

## Cerrar una orden de produccion

El momento del cierre llega cuando las unidades ya estan terminadas y listas para ingresar a la bodega. El cierre de una orden de produccion es el paso final del proceso de manufactura: al cerrar la orden, el sistema realizara los movimientos de inventario, calculara los costos y generara los asientos contables correspondientes.

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.
3. Seleccione la orden que desea cerrar.
4. Presione el boton **"Cerrar Orden de Produccion"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"h3 >> nth=1"}]} */}

![imagen5](/img/produccion/ordenes-de-produccion-en-ejecucion-5.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Le aparecera el formulario de cierre con los siguientes campos:

a. **Cantidad Completada**: Coloque la cantidad de producto terminado que efectivamente se produjo. Por defecto se sugiere la cantidad objetivo, pero puede modificarla si la produccion real fue menor (desperdicio).

b. **Detalles de Materias Primas**: Revise y ajuste las cantidades entregadas (consumidas) de cada materia prima. Las cantidades sugeridas son las cantidades requeridas originalmente.

c. **Subproductos**: Si la lista de materiales define subproductos, podra registrar las cantidades reales obtenidas de cada uno. El item proviene de la lista de materiales; por cada subproducto indique la cantidad obtenida y la agencia de destino.

d. **Campo Extra**: Si esta habilitado en las configuraciones, podra ingresar el valor del campo extra (peso, volumen, etc.).

<figure>

{/* screenshot: {"actions":[{"scrollTo":"legend"}]} */}

![imagen6](/img/produccion/ordenes-de-produccion-en-ejecucion-6.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders/:id">{"https://app.zauru.com/production/running_production_orders/:id"}</a></figcaption>
</figure>

Al presionar **"Cerrar Orden de Produccion"**, el sistema realizara las siguientes operaciones:

- Pausara la orden si se encuentra en ejecucion.
- Entregara el producto terminado en la bodega de producto terminado (movimiento de inventario de entrada).
- Entregara las materias primas consumidas (movimientos de inventario de salida).
- Si la cantidad completada es menor a la cantidad objetivo, registrara la diferencia como desperdicio de producto y generara el asiento contable de gasto correspondiente.
- Registrara los subproductos generados como entradas de inventario.
- Calculara los costos de produccion.
- Generara los asientos contables correspondientes (traslado de costos de cuentas de materia prima a cuenta de producto terminado).
- Si la orden pertenece a un lote, verificara si el lote debe cerrarse automaticamente.

Le aparecera un mensaje de exito notificandole que la orden fue cerrada exitosamente. La orden pasara a la seccion de ordenes cerradas.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen7](/img/produccion/ordenes-de-produccion-en-ejecucion-7.png)

<figcaption><a href="https://app.zauru.com/production/running_production_orders">{"https://app.zauru.com/production/running_production_orders"}</a></figcaption>
</figure>

## Devolver una orden a planificada

Si necesita revertir una orden en ejecucion a estado planificada:

1. Ir a **"Produccion"**.
2. Seleccionar **"Ordenes en Ejecucion"**.
3. Seleccione la orden que desea devolver.
4. Presione el boton **"Devolver a Planificada"**.

El sistema pausara la orden (si esta en ejecucion), liberara las reservas de lotes, anulara los movimientos de inventario no entregados y restaurara el estado a planificada.

Le aparecera un mensaje de exito confirmando la operacion.

Cuando la orden se cierra, deja de aparecer en esta seccion y pasa a la de ordenes cerradas, con su inventario y contabilidad ya aplicados. Desde alli podra consultarla, imprimirla o devolverla a ejecucion si algo no cuadra.

## API (llamadas desde sistemas externos)

### Obtener listado de ordenes en ejecucion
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

### Pausar una orden en ejecucion

Detiene temporalmente la acumulacion de tiempo de ejecucion de la orden. Se pueden enviar notas opcionales con el motivo de la pausa.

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

Reanuda la acumulacion de tiempo de ejecucion de una orden que fue pausada previamente.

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

Revierte una orden en ejecucion a estado planificada, liberando las reservas de lotes y anulando los movimientos de inventario no entregados.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/running_production_orders/1/return_to_planned.json
```
