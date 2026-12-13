---
title: "Configuraciones de Produccion"
sidebar_label: "Configuraciones de Produccion"
sidebar_position: 1
---

Si su negocio ya fabrica productos o esta por empezar a manufacturarlos, este es el primer paso del camino: dejar lista la contabilidad y la operacion del modulo antes de crear su primera orden. Esta configuracion se hace una sola vez y define como se comportara cada corrida que cree despues: que bodega se usara, que cuentas recibiran los costos y como se medira el avance. Los pasos para configurar la produccion son los siguientes:

1. Ir a **"Produccion"**.
2. Seleccionar **"Configuraciones"**.

<figure>

![imagen1](/img/produccion/configuraciones-de-produccion-1.png)

<figcaption><a href="https://app.zauru.com/production/settings/production_settings/new">{"https://app.zauru.com/production/settings/production_settings/new"}</a></figcaption>
</figure>

Le aparecera un formulario con los siguientes campos:

a. **Bodega Virtual de Produccion**: Seleccione la bodega virtual que se utilizara como bodega de produccion. Esta bodega es donde se consumiran las materias primas y se generaran los productos terminados durante el proceso productivo.

b. **Pagador de Produccion**: Seleccione el pagador (payee) asociado a las operaciones de produccion.

c. **Cuenta de Inventario de Producto Terminado**: Seleccione la cuenta contable de activo donde se registrara el inventario de productos terminados al cerrar una orden de produccion.

d. **Cuenta de Destino de Costos de Ordenes de Trabajo**: Seleccione la cuenta contable de gasto que se usara como destino de los costos al cerrar una orden de trabajo, cuando la orden no este asociada a una factura o cuando la factura asociada no tenga una cuenta de costos en su plazo de pago.

e. **Cuenta de Inventario de Materia Prima**: Seleccione la cuenta contable de activo que se acreditara (disminuira) al consumir la materia prima en las ordenes de produccion, cuando el item no tenga su propia cuenta de inventario.

f. **Cuenta de Gasto por Desperdicio**: Seleccione la cuenta contable de gasto donde se registrara la diferencia cuando la cantidad completada de una orden de produccion sea menor a la cantidad objetivo (desperdicio de producto).

g. **Habilitar Campo Extra en Ordenes Cerradas**: Active este cheque si desea agregar un campo adicional al momento de cerrar ordenes de produccion (por ejemplo, para registrar peso, volumen u otra medida relevante).

h. **Nombre del Campo Extra**: Si habilito el campo extra, defina aqui el nombre que se mostrara en el formulario de cierre.

i. **Tipo de Campo Extra**: Seleccione el tipo de dato del campo extra. Las opciones disponibles son Integer, Float, Date y Text (entero, decimal, fecha y texto).

j. **Politica de Generacion de Sub-ensamblajes**: Determine cuando se deben generar automaticamente ordenes hijas para sub-ensamblajes. Las opciones son:
   - **Nunca**: No se generan ordenes hijas automaticamente.
   - **Siempre**: Siempre se generan ordenes hijas para cada sub-ensamblaje.
   - **Faltante de Stock Actual**: Se generan ordenes hijas solo si no hay suficiente stock del sub-ensamblaje.
   - **Faltante de Stock Actual con Ordenes Planificadas Existentes**: Similar a la anterior, pero tambien considera las ordenes planificadas existentes.

k. **Metrica de Progreso para Ordenes en Ejecucion**: Seleccione como se medira el progreso de las ordenes de produccion en ejecucion:
   - **Tiempo**: Basado en el tiempo acumulado de ejecucion.
   - **Conteo Parcial**: Basado en los conteos parciales registrados manualmente.

l. **Metrica de Progreso para Lotes de Produccion**: Seleccione como se medira el progreso de los lotes de produccion:
   - **Tiempo**: Basado en el tiempo acumulado de ejecucion de todas las ordenes del lote.
   - **Conteo Parcial**: Basado en los conteos parciales de las ordenes del lote.
   - **Ordenes**: Basado en la proporcion de ordenes cerradas dentro del lote.

El formulario incluye ademas dos opciones que no forman parte de la lista anterior: **Inicio Automatico de la Siguiente Orden de la Maquina** (activelo si desea que, al terminar una orden, la maquina arranque sola la siguiente orden de su cola) y **Factura Asignable** (define que estados de factura se ofrecen al asociar una factura a una orden de trabajo).

<figure>

{/* screenshot: {"focusSelector":"label[for=\"running_batch_progress_metric\"]"} */}

![imagen2](/img/produccion/configuraciones-de-produccion-2.png)

<figcaption><a href="https://app.zauru.com/production/settings/production_settings/new">{"https://app.zauru.com/production/settings/production_settings/new"}</a></figcaption>
</figure>

Una vez que haya completado todos los campos, presione **"Actualizar Configuraciones"**.

Le aparecera un mensaje de exito notificandole que las configuraciones de produccion fueron guardadas correctamente.

Con las configuraciones guardadas, el modulo ya esta listo para trabajar. El siguiente paso natural es definir las listas de materiales de los productos que fabrica, para que cada orden de produccion sepa exactamente que materias primas consumira y a que bodegas tocara.
