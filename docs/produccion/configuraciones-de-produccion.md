---
title: "Configuraciones de Producción"
sidebar_label: "Configuraciones de Producción"
sidebar_position: 1
---

Si su negocio ya fabrica productos o esta por empezar a manufacturarlos, este es el primer paso del camino: dejar lista la contabilidad y la operación del módulo antes de crear su primera orden. Esta configuración se hace una sola vez y define como se comportará cada corrida que cree despues: que bodega se usará, que cuentas recibirán los costos y como se medirá el avance. Los pasos para configurar la producción son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar **"Configuraciones"**.

<figure>

![imagen1](/img/produccion/configuraciones-de-produccion-1.png)

<figcaption><a href="https://app.zauru.com/production/settings/production_settings/new">{"https://app.zauru.com/production/settings/production_settings/new"}</a></figcaption>
</figure>

Le aparecera un formulario con los siguientes campos:

a. **Bodega Virtual de Producción**: Seleccione la bodega virtual que se utilizara como bodega de producción. Esta bodega es donde se consumiran las materias primas y se generaran los productos terminados durante el proceso productivo.

b. **Beneficiario de Producción**: Seleccione el pagador (payee) asociado a las operaciones de producción.

c. **Cuenta de Inventario para Productos Terminados**: Seleccione la cuenta contable de activo donde se registrará el inventario de productos terminados al cerrar una orden de producción.

d. **Cuenta destino del costo (gasto) en las ordenes de trabajo**: Seleccione la cuenta contable de gasto que se usará como destino de los costos al cerrar una orden de trabajo, cuando la orden no este asociada a una factura o cuando la factura asociada no tenga una cuenta de costos en su plazo de pago.

e. **Cuenta de inventario para materia prima**: Seleccione la cuenta contable de activo que se acreditara (disminuira) al consumir la materia prima en las órdenes de producción, cuando el item no tenga su propia cuenta de inventario.

f. **Cuenta de gastos para merma**: Seleccione la cuenta contable de gasto donde se registrará la diferencia cuando la cantidad completada de una orden de producción sea menor a la cantidad objetivo (desperdicio de producto).

g. **Habilitar Campo Extra en Ordenes Cerradas**: Active este cheque si desea agregar un campo adicional al momento de cerrar órdenes de producción (por ejemplo, para registrar peso, volumen u otra medida relevante).

h. **Nombre del Campo Extra**: Si habilito el campo extra, defina aqui el nombre que se mostrara en el formulario de cierre.

i. **Tipo de dato para el campo adicional al cerrar las ordenes de producción**: Seleccione el tipo de dato del campo extra. Las opciones disponibles son Integer, Float, Date y Text (entero, decimal, fecha y texto).

j. **Política de Generación Automática de las Ordenes de Producción de Productos Dependientes**: Determine cuando se deben generar automáticamente órdenes hijas para sub-ensamblajes. Las opciones son:
   - **Nunca**: No se generan órdenes hijas automáticamente.
   - **Siempre**: Siempre se generan órdenes hijas para cada sub-ensamblaje.
   - **Faltante de Stock Actual**: Se generan órdenes hijas solo si no hay suficiente stock del sub-ensamblaje.
   - **Faltante de Stock Actual con Ordenes Planificadas Existentes**: Similar a la anterior, pero también considera las órdenes planificadas existentes.

k. **Métrica de progreso para Ordenes de Producción en Ejecución**: Seleccione como se medirá el progreso de las órdenes de producción en ejecución:
   - **Hora**: Basado en el tiempo acumulado de ejecución.
   - **Conteo Parcial**: Basado en los conteos parciales registrados manualmente.

l. **Métrica para visualizar el progreso del Lote de Producción**: Seleccione como se medirá el progreso de los lotes de producción:
   - **Hora**: Basado en el tiempo acumulado de ejecución de todas las órdenes del lote.
   - **Conteo Parcial**: Basado en los conteos parciales de las órdenes del lote.
   - **Ordenes**: Basado en la proporcion de órdenes cerradas dentro del lote.

El formulario incluye ademas dos opciones que no forman parte de la lista anterior: **Inicio Automatico de la Siguiente Orden de la Maquina** (activelo si desea que, al terminar una orden, la máquina arranque sola la siguiente orden de su cola) y **Tipo de Órdenes o Facturas Asignables** (define que estados de factura se ofrecen al asociar una factura a una orden de trabajo).

<figure>

{/* screenshot: {"focusSelector":"label[for=\"running_batch_progress_metric\"]"} */}

![imagen2](/img/produccion/configuraciones-de-produccion-2.png)

<figcaption><a href="https://app.zauru.com/production/settings/production_settings/new">{"https://app.zauru.com/production/settings/production_settings/new"}</a></figcaption>
</figure>

Una vez que haya completado todos los campos, presione **"Actualizar Configuraciones"**.

Le aparecera un mensaje de éxito notificándole que las configuraciones de producción fueron guardadas correctamente.

Con las configuraciones guardadas, el módulo ya esta listo para trabajar. El siguiente paso natural es definir las listas de materiales de los productos que fabrica, para que cada orden de producción sepa exactamente que materias primas consumirá y a que bodegas tocara.
