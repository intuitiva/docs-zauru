---
title: "Configuraciones de Soporte"
sidebar_label: "Configuraciones"
sidebar_position: 15
---

¿Le gustaría que su propio sistema se enterara solo cada vez que se crea, actualiza o cierra un caso? ¿Y que los correos de soporte salieran a nombre de su empresa, con su asunto y su saludo? Este tutorial le muestra la configuración de webhooks y correos electrónicos del módulo de casos de soporte, para que la comunicación con sus clientes y sus sistemas funcione sin trabajo manual.

Para acceder a las configuraciones:

1. Ir a **"Soporte"**.
2. Seleccionar **"Configuraciones"** (o acceder a `/support/settings/support_settings/new`).

<figure>

![imagen1](/img/casos-de-soporte/casos-configuraciones-1.png)

<figcaption><a href="https://app.zauru.com/support/settings/support_settings/new">{"https://app.zauru.com/support/settings/support_settings/new"}</a></figcaption>
</figure>

## Configuracion de Webhooks

Si su taller usa otro sistema para el inventario o la mensajería, los webhooks le evitan estar copiando datos a mano: Zauru notifica a ese sistema externo cada vez que ocurre un evento en los casos de soporte. Puede configurar webhooks para tres eventos:

### Webhook al Crear un Caso

- **Enviar datos del caso creado a webhook**: Active esta casilla para habilitar el envio de webhooks cuando se crea un nuevo caso.
- **URL del webhook a enviar la información del caso creado**: La URL a la que Zauru enviara una solicitud HTTP con los datos del caso recien creado.

### Webhook al Actualizar un Caso

- **Enviar datos del caso actualizado a webhook**: Active esta casilla para habilitar el envio de webhooks cuando se actualiza un caso existente.
- **URL del webhook a enviar la información del caso actualizado**: La URL a la que Zauru enviara una solicitud HTTP con los datos del caso actualizado.

### Webhook al Cerrar un Caso

- **Enviar datos del caso cerrado a webhook**: Active esta casilla para habilitar el envio de webhooks cuando se cierra un caso.
- **URL del webhook a enviar la información del caso cerrado**: La URL a la que Zauru enviara una solicitud HTTP con los datos del caso cerrado.

## Configuracion de Correo Electronico

Cuando el cliente reciba el correo con el resumen de su caso, conviene que el remitente sea su empresa y que la respuesta llegue a la persona correcta. Estas opciones controlan el envio de correos electronicos al utilizar la funcion **"Enviar Correo"** en un caso.

### Remitente del Correo

- **Remitente**: Seleccione entre:
  - **Zauru**: El correo se envia desde la direccion de correo configurada en Zauru.
  - **Ninguno**: Deshabilita el envio de correos.

### Direccion de Respuesta (Reply-To)

- **Reply-To**: Direccion de correo a la que el cliente podra responder. Si se deja vacio, se usa la direccion del responsable del caso o, si el responsable no tiene correo, `info@zauru.com`.

### CC al Responsable

- **CC al Responsable**: Si se activa, el agente de soporte responsable del caso recibira una copia del correo enviado al cliente.

### Plantilla del Correo

- **Asunto**: El asunto del correo electronico. Puede usar variables del sistema que seran reemplazadas con los datos del caso.
- **Saludo**: Texto de saludo inicial del correo (Ej: "Estimado cliente,").
- **Cuerpo del Mensaje**: El contenido principal del correo. Puede usar variables del sistema y texto libre.

### Copias del Correo

- **CC**: Direccion de correo adicional que recibira copia del correo.
- **BCC**: Direccion de correo que recibira copia oculta del correo.

## Guardar Configuraciones

Despues de realizar los cambios, presione el boton **"Actualizar Configuraciones"**. Las configuraciones se aplican de inmediato y afectan a todos los casos de soporte de la entidad.

Con las configuraciones guardadas, cada correo y cada notificación saldrá con la identidad de su empresa sin que tenga que escribirla cada vez. El siguiente paso natural es probar el flujo completo: cree un caso de prueba y envíe el correo al cliente para ver cómo queda con su plantilla.

## API (llamadas desde sistemas externos)

No hay endpoints API directos para las configuraciones de soporte, ya que estas se almacenan como variables de entidad y se gestionan exclusivamente desde la interfaz web.
