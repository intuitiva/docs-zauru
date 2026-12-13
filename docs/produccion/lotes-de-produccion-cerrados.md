---
title: "Lotes de Produccion Cerrados"
sidebar_label: "Lotes de Produccion Cerrados"
sidebar_position: 7
---

Cuando la ultima orden de un lote se cierra, Zauru lo mueve automaticamente a esta seccion: aqui queda la historia de cada corrida terminada, lista para revisarse. Es la pantalla que consulta cuando quiere verificar el resultado de una produccion que ya termino — que se completo, que se consumio y con que progreso cerro — o cuando necesita el detalle de una corrida pasada para comparar. Los lotes cerrados son aquellos en los que todas las ordenes de produccion que los componen han sido cerradas o anuladas, y se cierran automaticamente al completarse la ultima orden activa.

## Consultar lotes cerrados

Los pasos para ver los lotes de produccion cerrados son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Lotes Cerrados"**.

<figure>

![imagen1](/img/produccion/lotes-de-produccion-cerrados-1.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_batches">{"https://app.zauru.com/production/closed_production_batches"}</a></figcaption>
</figure>

En esta pantalla vera un listado de todos los lotes de produccion que han sido cerrados, ordenados por fecha de cierre (los mas recientes primero). Para cada lote se muestra el numero de lote, la referencia, la cantidad de ordenes, el progreso final, el estado y la fecha de cierre.

## Ver detalle de un lote cerrado

Para ver la informacion completa de un lote cerrado:

1. Ir a **"Produccion"**.
2. Seleccionar **"Lotes Cerrados"**.
3. Seleccione el lote que desea consultar.

<figure>

![imagen2](/img/produccion/lotes-de-produccion-cerrados-2.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_batches/:id">{"https://app.zauru.com/production/closed_production_batches/:id"}</a></figcaption>
</figure>

En la vista de detalle podra ver:
- La orden raiz del lote.
- Todas las ordenes de produccion que pertenecieron al lote.
- La cantidad a producir, el progreso y el estado final de cada orden.
- El progreso consolidado del lote segun la metrica configurada, y el progreso de cada orden segun la metrica de ordenes en ejecucion.

Con esto, cada corrida terminada queda documentada y a un par de clics de distancia. La proxima vez que planifique una produccion similar, puede volver aqui para comparar cantidades y tiempos, y ajustar su siguiente lote con datos reales en mano.
