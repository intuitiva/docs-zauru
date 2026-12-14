---
title: "Otras Configuraciones"
sidebar_label: "Otras Configuraciones"
sidebar_position: 1
---

Cuando llega fin de mes y toca pagar planilla, todo lo que el sistema calcula depende de lo que usted configure aquí: cada cuánto se paga, qué calendario se sigue y cómo se calcula una liquidación si alguien es despedido o renuncia. Es la base sobre la que funciona todo el módulo de nóminas: parámetros del ciclo de pago, calendarios de pago, cuentas contables, umbrales de alerta, control de partidas contables, cálculo de tiempo fuera personal y parámetros de liquidación por despido y renuncia.

Para acceder a las configuraciones generales de nómina:

1. Ir a **"Planillas"**.
2. En **"Configuraciones"**, seleccionar **"Otras Configuraciones"**.

## Parámetros del ciclo de pago

- **El ciclo de pago empieza**: fecha desde la cual el sistema comienza a calcular los ciclos de nómina. Todas las nóminas generadas automáticamente parten de esta fecha.
- **Cuantos días antes mostrar botón de la siguiente corrida de nómina**: cantidad de días antes de la fecha de inicio para mostrar las nóminas programadas en la lista de acciones (de 1 a 28).

## Calendarios de pago

Aquí se configuran cuatro calendarios de pago. Para cada uno se configura el día de inicio:

- **Calendario de Pago Mensual Empieza**: día del mes en que inicia el ciclo (1 al 28).
- **Calendario de Pago Quincenal Empieza**: día del mes en que inicia el primer ciclo (1 al 14); el segundo ciclo inicia 15 días después.
- **Calendario de Pago Catorcenal Empieza**: día de la semana en que inicia el ciclo.
- **Calendario de Pago Semanal Empieza**: día de la semana en que inicia el ciclo.

## Cuentas contables

- **Cuentas por Pagar por Destajos**: cuenta contable donde se registran las obligaciones por destajos pendientes de pago.

## Umbrales de alerta

- **Monto máximo por empleado en destajos**: umbral para generar alertas cuando un empleado supera cierto monto en destajos dentro de un periodo.

## Control de partidas contables

- **NO crear partidas contables en destajos**: si se marca, el sistema no genera partidas contables automáticamente al guardar destajos.
- **NO generar partidas contables en Nóminas**: si se marca, el sistema no genera partidas contables automáticamente al aprobar o pagar nóminas.

## Cálculo de tiempo fuera personal para empleados por destajo

Si sus empleados ganan por destajo, sus vacaciones no se pueden pagar sobre un salario fijo: el sistema necesita saber cuánto ganaron en promedio en los últimos días. Para empleados tipo destajo, el pago de tiempo fuera personal se calcula en base a un promedio de ingresos diarios. Se configuran los siguientes parámetros:

- **Cantidad de Planillas recientes a incluir en cálculo de Ingresos diarios promedios**: número de planillas anteriores (de 1 a 52) que se usan para calcular el promedio.
- **Atributo de las Planillas para incluir en cálculo de Ingresos diarios promedios**: campo de la planilla usado como base del cálculo (salario, horas extra, etc.).

## Configuración de liquidación por despido

- **Cantidad de nóminas para promedio de salario mensual**: número de nóminas recientes (de 0 a 52) usadas para calcular el salario promedio mensual del empleado al terminar el contrato.
- **Porcentaje del salario por pagar por años laborados**: porcentaje a aplicar sobre el salario promedio mensual para calcular la indemnización por despido.
- **Porcentaje de los días de tiempo fuera personal pendientes por pagar**: porcentaje a pagar sobre el valor de los días de tiempo fuera personal pendientes al terminar el contrato.

## Configuración de liquidación por renuncia

- Mismos parámetros que despido, pero aplicables al caso de renuncia voluntaria. Típicamente se configuran con valores menores (o cero) que el despido.

## Manejo del pago al terminar un contrato

Cuando termina un contrato, el sistema no solo calcula la indemnización: también debe decidir cómo pagar el último salario, los incidentes, el tiempo fuera personal pendiente y los beneficios del empleado. Esta sección controla ese comportamiento y la contabilización de la liquidación.

<figure>

![Configuración del manejo del pago al terminar un contrato](/img/nominas/configuraciones-de-nomina-6.png)

<figcaption><a href="https://app.zauru.com/payroll/settings/payroll_settings/new">{"https://app.zauru.com/payroll/settings/payroll_settings/new"}</a></figcaption>
</figure>

- **Cuenta de gasto de indemnización**: cuenta contable donde se registra el gasto de la indemnización (por lo general una cuenta tipo "Indemnización" o "Terminación de empleado"). Suele coincidir con la cuenta de liquidación.
- **Cuenta de Gasto para el Tiempo Fuera Personal no Gozado**: cuenta contable donde se registra el pago de los días de tiempo fuera personal pendientes al terminar el contrato.
- **Forzar el método de pago para pagar la terminación de contrato**: método de pago que se usará para pagar la liquidación (ej. cheque o banco). Si se deja en blanco, el sistema usa el método de pago por defecto configurado en el contrato de trabajo.
- **Manejo de la última planilla cuando se termine el contrato de trabajo**: define si el último salario, los incidentes, el tiempo fuera personal y los beneficios se pagan dentro de la liquidación de la terminación o en la próxima nómina:

  - **Incluir el salario, incidentes, vacaciones y beneficios en el pago de la terminación del contrato**: todo se liquida de inmediato al terminar el contrato. El empleado queda excluido de la próxima nómina.
  - **Incluir salario, incidentes, vacaciones gozadas y beneficios en la siguiente planilla**: el empleado se incluye en la próxima nómina regular para recibir ese pago. El valor por defecto es liquidar en la terminación.

Esta configuración afecta directamente lo que muestra el detalle de la terminación del contrato (ver sección "Terminar un contrato de trabajo" en Contratos de trabajo).

## Cómo guardar las configuraciones

1. Completar los campos según las políticas de la empresa.
2. Hacer clic en **"Actualizar Configuraciones"**.

Las configuraciones quedan almacenadas a nivel de entidad. Si no existen configuraciones previas, el formulario las crea automáticamente al guardar.

Con esta base lista, el módulo de nóminas está listo para trabajar: el siguiente paso es crear sus puestos de trabajo y sus beneficios y deducciones. Y si algún día cambian las políticas de la empresa, conviene volver aquí primero, porque un ajuste a tiempo evita sorpresas en la nómina de fin de mes.
