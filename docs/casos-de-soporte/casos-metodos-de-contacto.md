---
title: "Métodos de Contacto"
sidebar_label: "Métodos de Contacto"
sidebar_position: 14
---

Cada caso entra por una vía distinta: un cliente llama, otro escribe por WhatsApp y otro llega a la recepción de su taller. Los métodos de contacto registran la vía por la cual el cliente se comunicó para reportar el caso (teléfono, correo electrónico, presencial, chat, etc.), y este tutorial le muestra cómo administrarlos para que cada caso quede clasificado desde el primer minuto.

## Listar Métodos de Contacto

1. Ir a **"Soporte"**.
2. Seleccionar **"Métodos de Contacto"** (o acceder a `/support/contact_methods`).

<figure>

![imagen1](/img/casos-de-soporte/casos-metodos-de-contacto-1.png)

<figcaption><a href="https://app.zauru.com/support/contact_methods">{"https://app.zauru.com/support/contact_methods"}</a></figcaption>
</figure>

Le aparecerá el listado de métodos de contacto configurados en su entidad. Para cada método se muestra:

- **Nombre** del método (Ej: "Teléfono", "Correo Electrónico", "Presencial")
- **Descripción** del método
- **Acciones**: "Detalles", "Editar", "Destruirlo"

## Crear un Nuevo Método de Contacto

1. En el listado de métodos de contacto, seleccionar **"Nuevo Método de Contacto"**.

<figure>

![imagen2](/img/casos-de-soporte/casos-metodos-de-contacto-2.png)

<figcaption><a href="https://app.zauru.com/support/contact_methods/new">{"https://app.zauru.com/support/contact_methods/new"}</a></figcaption>
</figure>

2. Completar los campos:
   - **Nombre**: Nombre descriptivo del método (Ej: "WhatsApp", "Chat en Vivo", "Visita Técnica").
   - **Descripción**: Detalle adicional sobre el método de contacto.

3. Presionar **"Crear Método de Contacto"**.

## Editar un Método de Contacto

1. En el listado, hacer click sobre **"Editar"** (lápiz) en el método deseado.
2. Modificar los campos necesarios.
3. Presionar **"Actualizar Método de Contacto"**.

## Eliminar un Método de Contacto

1. En el listado, hacer click sobre **"Destruirlo"** (basurero) en el método deseado.

**Nota**: Solo puede eliminar un método de contacto si no está siendo utilizado por ningún caso existente.

Con los métodos de contacto definidos, cada caso nuevo quedará clasificado según la vía por la que llegó y sus reportes de soporte serán más claros. El siguiente paso natural es crear un caso usando estos métodos, o ajustar las configuraciones de correo para que las notificaciones salgan a la medida de su empresa.

## API (llamadas desde sistemas externos)

### listar métodos de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/contact_methods.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": "1",
    "name": "phone income",
    "description": "llamadas entrantes",
    "entity_id": "1",
    "created_at": "2013-02-11 06:40:08.778433",
    "updated_at": "2013-02-11 06:40:08.778433"
  }
]
```

### obtener formulario de nuevo método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/contact_methods/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "name": "phone income",
  "description": "llamadas entrantes",
  "entity_id": "1",
  "created_at": "2013-02-11 06:40:08.778433",
  "updated_at": "2013-02-11 06:40:08.778433"
}
```

Retorna un objeto vacío de método de contacto que puede usar como base para crear uno nuevo.

### crear método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "contact_method": {
      "name": "WhatsApp",
      "description": "Contacto via WhatsApp Business"
    }
  }' \
  https://app.zauru.com/support/contact_methods.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "name": "phone income",
  "description": "llamadas entrantes",
  "entity_id": "1",
  "created_at": "2013-02-11 06:40:08.778433",
  "updated_at": "2013-02-11 06:40:08.778433"
}
```

### ver detalle de un método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/contact_methods/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "name": "phone income",
  "description": "llamadas entrantes",
  "entity_id": "1",
  "created_at": "2013-02-11 06:40:08.778433",
  "updated_at": "2013-02-11 06:40:08.778433"
}
```

### obtener formulario de edición de un método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/contact_methods/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "name": "phone income",
  "description": "llamadas entrantes",
  "entity_id": "1",
  "created_at": "2013-02-11 06:40:08.778433",
  "updated_at": "2013-02-11 06:40:08.778433"
}
```

Retorna el método de contacto con sus datos actuales, que puede usar como base para editarlo.

### editar método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "contact_method": {
      "name": "WhatsApp Business",
      "description": "Contacto via WhatsApp Business API"
    }
  }' \
  https://app.zauru.com/support/contact_methods/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "name": "phone income",
  "description": "llamadas entrantes",
  "entity_id": "1",
  "created_at": "2013-02-11 06:40:08.778433",
  "updated_at": "2013-02-11 06:40:08.778433"
}
```

### eliminar método de contacto

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/support/contact_methods/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
