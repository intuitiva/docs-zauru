---
title: "Intentos de Operación de la Pasarela de Pagos"
sidebar_label: "Intentos de Operación de la Pasarela de Pagos"
sidebar_position: 7
---

¿Le rechazaron un pago con tarjeta y no sabe por qué? La bitácora de operaciones guarda el registro de todo lo que Zauru conversa con su pasarela de pago, y este tutorial le muestra cómo consultarlo. Estas operaciones incluyen tokenización de tarjetas, cobros, reembolsos y cualquier otra interacción con el gateway.

## Consultar la Bitácora de Operaciones

La bitácora de operaciones de gateway permite auditar todas las interacciones que Zauru ha tenido con las pasarelas de pago. Esto es útil para diagnosticar errores en pagos, verificar que las operaciones se completaron exitosamente y dar seguimiento a intentos fallidos.

Los pasos para consultar la bitácora son los siguientes:

1. Ir a **"Ventas"**.
2. Seleccionar **"Configuraciones"**.
3. Seleccionar la pestaña de **"Intentos de Operación de la Pasarela de Pagos"**.

<figure>

![imagen1](/img/ventas/operaciones-de-gateway-1.png)

<figcaption><a href="https://app.zauru.com/sales/sales/gateway_operation_intents">{"https://app.zauru.com/sales/sales/gateway_operation_intents"}</a></figcaption>
</figure>

### Filtros Disponibles

La bitácora de operaciones puede filtrarse por:

a. **Alcance (Scope)**:
   - **Sin errores**: Muestra solo las operaciones que se completaron exitosamente.
   - **Con errores**: Muestra solo las operaciones que tuvieron algún error.
   - **Todos**: Muestra todas las operaciones sin filtrar.

b. **Rango de fechas**:
   - **Desde**: Fecha de inicio del rango de búsqueda.
   - **Hasta**: Fecha de fin del rango de búsqueda.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"Este paso solo se distinguía con una espera. El aviso depende de crear o modificar un registro, y esa escritura no se ejecuta."} */}

![imagen2](/img/ventas/operaciones-de-gateway-2.png)

<figcaption><a href="https://app.zauru.com/sales/sales/gateway_operation_intents">{"https://app.zauru.com/sales/sales/gateway_operation_intents"}</a></figcaption>
</figure>

### Información Mostrada

Para cada operación de gateway, se muestra la siguiente información:

- El **ID** de la operación.
- El **tipo de operación**.
- El **estado** de la operación (exitosa o con error).
- El **gateway configurado** utilizado.
- El **cliente (beneficiario)** asociado a la operación.
- El **pago** relacionado, si existe.
- El **monto** y la moneda de la operación.
- La **fecha y hora** de la operación.

## Ver Detalles de una Operación

Para ver los detalles completos de una operación de gateway:

1. En la bitácora de operaciones, haga click sobre la operación que desea consultar.
2. Se mostrarán los detalles completos incluyendo:
   - Los datos de la solicitud enviada al gateway.
   - La respuesta recibida del gateway.
   - El mensaje de error, si la operación falló.
   - Cualquier metadata adicional de la operación.

<figure>

![imagen3](/img/ventas/operaciones-de-gateway-3.png)

<figcaption><a href="https://app.zauru.com/sales/sales/gateway_operation_intents/:id">{"https://app.zauru.com/sales/sales/gateway_operation_intents/:id"}</a></figcaption>
</figure>

Esta información es especialmente útil cuando se necesita diagnosticar por qué un pago fue rechazado o por qué la tokenización de una tarjeta falló.

La próxima vez que un cliente le diga que su tarjeta fue rechazada, ya sabe dónde mirar: entre a la bitácora, filtre las operaciones con error y encontrará la solicitud y la respuesta exactas del gateway. Con eso podrá explicarle al cliente qué pasó o corregir la configuración que está fallando.
