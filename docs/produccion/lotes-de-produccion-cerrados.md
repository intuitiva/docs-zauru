---
title: "Lotes de Producción Cerrados"
sidebar_label: "Lotes de Producción Cerrados"
sidebar_position: 7
---

Cuando la última orden de un lote se cierra, Zauru lo mueve automáticamente a esta sección: aqui queda la historia de cada corrida terminada, lista para revisarse. Es la pantalla que consulta cuando quiere verificar el resultado de una producción que ya terminó — que se completo, que se consumió y con que progreso cerro — o cuando necesita el detalle de una corrida pasada para comparar. Los lotes cerrados son aquellos en los que todas las órdenes de producción que los componen han sido cerradas o anuladas, y se cierran automáticamente al completarse la última orden activa.

## Consultar lotes cerrados

Los pasos para ver los lotes de producción cerrados son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Cerrados"**.

<figure>

![imagen1](/img/produccion/lotes-de-produccion-cerrados-1.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_batches">{"https://app.zauru.com/production/closed_production_batches"}</a></figcaption>
</figure>

En esta pantalla verá un listado de todos los lotes de producción que han sido cerrados, ordenados por fecha de cierre (los mas recientes primero). Para cada lote se muestra el número de lote, la referencia, la cantidad de órdenes, el progreso final, el estado y la fecha de cierre.

## Ver detalle de un lote cerrado

Para ver la información completa de un lote cerrado:

1. Ir a **"Producción"**.
2. Seleccionar **"Lotes de Producción Cerrados"**.
3. Seleccionar el lote que desea consultar.

<figure>

![imagen2](/img/produccion/lotes-de-produccion-cerrados-2.png)

<figcaption><a href="https://app.zauru.com/production/closed_production_batches/:id">{"https://app.zauru.com/production/closed_production_batches/:id"}</a></figcaption>
</figure>

En la vista de detalle podrá ver:
- La orden raíz del lote.
- Todas las órdenes de producción que pertenecieron al lote.
- La cantidad a producir, el progreso y el estado final de cada orden.
- El progreso consolidado del lote segun la métrica configurada, y el progreso de cada orden segun la métrica de órdenes en ejecución.

Con esto, cada corrida terminada queda documentada y a un par de clics de distancia. La proxima vez que planifique una producción similar, puede volver aqui para comparar cantidades y tiempos, y ajustar su siguiente lote con datos reales en mano.
