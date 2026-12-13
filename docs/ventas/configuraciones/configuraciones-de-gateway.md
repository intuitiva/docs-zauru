---
title: "Configuraciones de Gateway / Pasarela de Pago"
sidebar_label: "Configuraciones de Gateway"
sidebar_position: 6
---

¿Quiere cobrarle a sus clientes con tarjeta sin volver a pedirles el número cada vez? Para eso hay que conectar Zauru con su procesador de pagos mediante una configuración de gateway. Este tutorial le muestra cómo crear, editar y gestionar estas configuraciones, que permiten integrar Zauru con procesadores de pago para tokenizar tarjetas de crédito, procesar pagos recurrentes y manejar reembolsos.

## Listar Configuraciones de Gateway

Para consultar la lista de configuraciones de gateway:

1. Ir a **"Ventas"**.
2. Seleccionar **"Configuraciones"**.
3. Seleccionar la pestaña de **"Configuraciones de Gateway"**.

<figure>

![imagen1](/img/ventas/configuraciones-de-gateway-1.png)

<figcaption><a href="https://app.zauru.com/sales/gateway_configs">{"https://app.zauru.com/sales/gateway_configs"}</a></figcaption>
</figure>

Las configuraciones de gateway pueden filtrarse por estado:
- **Activas**: Muestra solo las configuraciones activas.
- **Inactivas**: Muestra solo las configuraciones inactivas.
- **Todas**: Muestra todas las configuraciones.

## Crear una Nueva Configuración de Gateway

Los pasos para crear una nueva configuración de gateway son los siguientes:

1. Ir a **"Ventas"**.
2. Seleccionar **"Configuraciones"**.
3. Seleccionar la pestaña de **"Configuraciones de Gateway"**.
4. Presionar **"Nueva Configuración de Gateway"**.

<figure>

![imagen2](/img/ventas/configuraciones-de-gateway-2.png)

<figcaption><a href="https://app.zauru.com/sales/gateway_configs/new">{"https://app.zauru.com/sales/gateway_configs/new"}</a></figcaption>
</figure>

Le aparecerán las opciones para crear una nueva configuración de gateway. Los campos que debe llenar son los siguientes:

a. **Gateway**: Seleccione el gateway/procesador de pago que desea configurar (ej. Stripe, Cybersource, etc.).

b. **Modo de prueba**: Marque esta opción si desea que las operaciones se realicen en modo de prueba/sandbox.

c. **Usuario**: Coloque el usuario o API key proporcionado por el gateway.

d. **Contraseña**: Coloque la contraseña o secret key proporcionada por el gateway.

e. **Secreto**: Coloque el secreto adicional si el gateway lo requiere.

f. **Llave pública**: Coloque la llave pública si el gateway la requiere.

g. **ID de terminal**: Coloque el identificador de terminal si el gateway lo requiere.

h. **ID de adquirente**: Coloque el identificador del banco adquirente si el gateway lo requiere.

i. **Certificado**: Adjunte el archivo de certificado si el gateway lo requiere (ej. archivo .p12 o .pfx).

j. **Activo**: Marque esta opción para que la configuración esté disponible para su uso.

k. **Predeterminado**: Marque esta opción si desea que esta sea la configuración predeterminada.

l. **CVV requerido**: Elija si desea requerir el CVV de la tarjeta en los pagos.

Para guardar presione **"Crear Configuración de Gateway"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"input[type=\"submit\"]"}]} */}

![imagen3](/img/ventas/configuraciones-de-gateway-3.png)

<figcaption><a href="https://app.zauru.com/sales/gateway_configs/new">{"https://app.zauru.com/sales/gateway_configs/new"}</a></figcaption>
</figure>

### Opciones Avanzadas del Gateway

Dependiendo del gateway seleccionado, podrá habilitar funcionalidades adicionales:

- **Cuotas/Installments**: Permite configurar si el gateway soporta pagos en cuotas y su configuración.
- **Reembolsos/Refunds**: Permite configurar si el gateway soporta reembolsos y su configuración.
- **3D Secure**: Permite configurar si el gateway soporta autenticación 3D Secure.
- **Pagos recurrentes**: Permite configurar si el gateway soporta pagos recurrentes.
- **Tokenización**: Permite configurar si el gateway soporta tokenización de tarjetas.

Cada una de estas opciones tiene su propia configuración en formato JSON que debe ser proporcionada según la documentación del gateway.

## Editar una Configuración de Gateway

Para editar una configuración de gateway existente:

1. Ir a **"Ventas"** > **"Configuraciones"** > **"Configuraciones de Gateway"**.
2. Localizar la configuración que desea editar y presionar **"Editar"**.
3. Realizar los cambios necesarios.
4. Presionar **"Actualizar Configuración de Gateway"**.

<figure>

![imagen4](/img/ventas/configuraciones-de-gateway-4.png)

<figcaption><a href="https://app.zauru.com/sales/gateway_configs/:id/edit">{"https://app.zauru.com/sales/gateway_configs/:id/edit"}</a></figcaption>
</figure>

**Nota**: Si deja el campo de contraseña en blanco al editar, la contraseña existente no se modificará.

## Eliminar una Configuración de Gateway

Para eliminar una configuración de gateway:

1. Ir a **"Ventas"** > **"Configuraciones"** > **"Configuraciones de Gateway"**.
2. Localizar la configuración que desea eliminar y presionar **"Destruirlo"**.
3. Confirmar la eliminación.

Con la configuración lista y activa, sus pagos con tarjeta ya pueden procesarse de forma automática. Si algo sale mal durante un cobro, la bitácora de operaciones del gateway le mostrará exactamente qué pasó entre Zauru y el procesador de pago.

## API (llamadas desde sistemas externos)

### Listar configuraciones de gateway activas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gateway_configs.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 2,
    "gateway_id": 1,
    "entity_id": 2,
    "test_mode": false,
    "user": "api_user",
    "password": "api_password",
    "secret": "api_secret",
    "public_key": "public_key",
    "terminal_id": "terminal_001",
    "acquirer_id": "acquirer_001",
    "installments": false,
    "installments_config": null,
    "refunds": true,
    "refunds_config": null,
    "three_ds": false,
    "three_ds_config": null,
    "recurring": false,
    "recurring_config": null,
    "tokenization": true,
    "tokenization_config": null,
    "is_default": true,
    "active": true,
    "last_used_at": null,
    "creator_id": 3,
    "updater_id": null,
    "created_at": "2026-08-06T04:13:53.208Z",
    "updated_at": "2026-08-06T04:13:53.208Z",
    "require_cvv": false
  }
]
```

### Crear una configuración de gateway
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "sales_gateway_config": {
      "gateway_id": "1",
      "test_mode": "0",
      "user": "api_user",
      "password": "api_password",
      "secret": "api_secret",
      "public_key": "public_key",
      "terminal_id": "terminal_001",
      "acquirer_id": "acquirer_001",
      "is_default": "1",
      "active": "1",
      "tokenization": "1",
      "refunds": "1",
      "recurring": "0"
    }
  }' \
  https://app.zauru.com/sales/gateway_configs.json
```

Esto devolverá un JSON similar a este:
```json
{
  "gateway_id": [
    "already configured for this entity"
  ]
}
```

### Ver detalle de una configuración de gateway
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gateway_configs/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Obtener plantilla para crear una configuración de gateway
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gateway_configs/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "gateway_id": 1,
  "entity_id": 2,
  "test_mode": false,
  "user": null,
  "password": null,
  "secret": null,
  "public_key": null,
  "terminal_id": null,
  "acquirer_id": null,
  "installments": false,
  "installments_config": null,
  "refunds": false,
  "refunds_config": null,
  "three_ds": false,
  "three_ds_config": null,
  "recurring": false,
  "recurring_config": null,
  "tokenization": false,
  "tokenization_config": null,
  "is_default": false,
  "active": true,
  "last_used_at": null,
  "creator_id": null,
  "updater_id": null,
  "created_at": null,
  "updated_at": null,
  "require_cvv": false
}
```

### Actualizar una configuración de gateway
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "sales_gateway_config": {
      "test_mode": "0",
      "active": "1",
      "is_default": "1",
      "tokenization": "1",
      "refunds": "1"
    }
  }' \
  https://app.zauru.com/sales/gateway_configs/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).

### Eliminar una configuración de gateway
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/sales/gateway_configs/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
