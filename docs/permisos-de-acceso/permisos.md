---
title: "Permisos personalizados"
sidebar_label: "Permisos personalizados"
sidebar_position: 2
---

Si quiere que su contador cree facturas y cobros pero no que anule pagos, o que su vendedor registre clientes sin poder borrarlos, aquí configura exactamente qué puede hacer cada rol. Zauru le permite asignar permisos por rol para controlar el acceso de sus usuarios, con más de 600 permisos distintos para personalizar cualquier proceso y limitar o permitir lo que se puede ver o crear según lo que cada responsabilidad necesite.

A continuación se mostrara un ejemplo de como dar permisos a un rol creado previamente llamado “Contabilidad”. Después de darle permisos a este rol, se puede asignar a uno o varios usuarios. Los pasos para asignar permisos son los siguientes:

1. Ir a “Control de Accesos”.
2. Seleccionar “Permisos”.
3. Seleccionar la pestaña de la aplicación cuyos permisos se van a configurar; en este ejemplo, “Ventas”.

En la tabla, cada fila es un permiso y cada columna un rol: debe marcar la casilla donde se cruzan el permiso y el rol que lo recibirá.

<figure>

![imagen7](/img/permisos-de-acceso/permisos-1.jpg)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>

En este ejemplo le asignaremos permisos de facturación y cobro de facturas al rol de contabilidad, no le daremos permisos para que pueda eliminar facturas ni pagos, solo crearlos. También se le dara permisos para crear clientes nuevos y editarlos, pero no podrá destruirlos. Los permisos son los siguientes:

*Ventas*

- __Index__: Asignar este permiso permitirá que el usuario pueda ver el modulo de ventas en su pantallas.

*Clientes*

- __Index__: Asignar este permiso permitirá que el usuario pueda ver el listado de clientes.
- __Show__: Asignar este permiso permitirá al usuario entrar a ver los detalles del cliente.
- __New__: Asignar este permiso permitirá al usuario crear un nuevo cliente.
- __Edit__: Asignar este permiso permitirá al usuario editar el cliente.

<figure>

![imagen8](/img/permisos-de-acceso/permisos-2.png)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>

*Facturas Pagadas*

- __Index__: Asignar este permiso permitirá al usuario ver el listado de facturas pagadas.
- __Show__: Asignar este permiso permitirá al usuario ver el detalle de la factura pagada.
- __Destroy__: Asignar este permiso le permitirá al usuario anular facturas pagadas.

*Metodos de Pago*

- __Index__: Asignar este permiso permitirá al usuario ver el listado de Métodos de Pago.
- __Show__: Asignar este permiso permitirá al usuario ver el detalle de Métodos de Pago.
- __New__: Asignar este permiso permitirá al usuario crear un nuevo Método de Pago.
- __Edit__:  Asignar este permiso permitirá al usuario editar el Método de Pago.
- __Destroy__: Asignar este permiso permitirá al usuario destruir el Método de Pago.

<figure>

![imagen9](/img/permisos-de-acceso/permisos-3.jpg)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>

*Pagos*

- __Index__: Asignar este permiso permitirá al usuario ver el listado de Pagos.
- __Show__: Asignar este permiso permitirá al usuario ver el detalle de Pagos.
- __New__: Asignar este permiso permitirá al usuario crear un nuevo Pago.
- __Edit__:  Asignar este permiso permitirá al usuario editar el Pago.
- __Destroy__: Asignar este permiso permitirá al usuario destruir el Pago.
- __Print__: Asignar este permiso permitirá al usuario imprimir el pago.
- __New_unconfirmed__: Asignar este permiso permitirá al usuario crear un nuevo pago sin confirmar.
- __New_advance__: Asignar este permiso permitirá al usuario crear un nuevo pago provisional o anticipo.

Términos de Pago

- __Index__: Asignar este permiso permitirá al usuario ver el listado de Término de Pago.
- __Show__: Asignar este permiso permitirá al usuario ver el detalle de Término de Pago.
- __New__: Asignar este permiso permitirá al usuario crear un nuevo Término de Pago.
- __Edit__:  Asignar este permiso permitirá al usuario editar el Término de Pago.
- __Destroy__: Asignar este permiso permitirá al usuario destruir el Término de Pago.

<figure>

![imagen10](/img/permisos-de-acceso/permisos-4.jpg)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>


*Facturas no Pagadas*

- __Index__: Asignar este permiso permitirá al usuario ver el listado de Facturas no Pagadas.
- __Show__: Asignar este permiso permitirá al usuario ver el detalle de Facturas no Pagadas.
- __New__: Asignar este permiso permitirá al usuario crear una nueva Factura no Pagada.
- __Edit__:  Asignar este permiso permitirá al usuario emitir una factura desde una Orden de Venta.
- __Destroy__: Asignar este permiso permitirá al usuario destruir la Factura no Pagada.
- __Print__: Asignar este permiso permitirá al usuario imprimir la Factura no Pagada.
- __Voided__: Asignar este permiso permitira al usuario ver el listado de Facturas Anuladas.
- __Export__: Asignar este permiso permitira al usuario exportar las Facturas no Pagadas.


Para actualizar los permisos presione “Actualizar”.

<figure>

![imagen11](/img/permisos-de-acceso/permisos-5.jpg)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>



Debera aparecer en la pantalla un mensaje de exito notificandole que los permisos se actualizaron exitosamente. Debe esperar el tiempo especificado para que los cambios de permisos tengan efecto. En este caso se debe esperar 2 minutos para que se actualizen los permisos.

<figure>

![imagen12](/img/permisos-de-acceso/permisos-6.jpg)

<figcaption><a href="https://app.zauru.com/access_control/permissions">{"https://app.zauru.com/access_control/permissions"}</a></figcaption>
</figure>

Con los permisos actualizados, el rol de contabilidad ya puede facturar y cobrar, pero no eliminar facturas ni pagos. Recuerde esperar los dos minutos para que los cambios tengan efecto; el siguiente paso natural es suscribir a uno o varios usuarios con este rol para que empiecen a trabajar.

## API (llamadas desde sistemas externos)

### Obtener permisos por aplicación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/permissions.json?id=1
```

El parámetro `id` es el id de la aplicación. Si se omite, se devuelve la primera aplicación disponible. La respuesta trae la aplicación, sus roles, sus operaciones y los permisos ya asignados, agrupados por rol:

```json
{
  "application": { "id": 1, "name": "Sales", "route": "sales", "description": "sales_description" },
  "roles": [ { "id": 1, "name": "Contabilidad", "description": "Rol de contabilidad", "entity_id": 1303 } ],
  "operations": [ { "id": 10, "name": "client_new", "controller": "clients", "action": "new", "application_id": 1 } ],
  "permissions": { "1": [10, 11] },
  "permission_edit": { "user_id": 5, "user_name": "Usuario Ejemplo", "updated_at": "2013-01-08T16:54:54.328Z" }
}
```

En `permissions`, la clave es el id del rol y el valor es la lista de ids de operaciones que ese rol tiene asignadas. `permission_edit` indica quién actualizó los permisos por última vez y puede ser `null`.

### Actualizar permisos de un rol
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "role_id": 1,
    "operation_ids": [10, 11, 12]
  }' \
  https://app.zauru.com/access_control/permissions/1.json
```

El `id` de la URL es el id de la aplicación y el cuerpo lleva el rol (`role_id`) y la lista completa de operaciones que debe tener ese rol (`operation_ids`). Las operaciones que no se incluyan se quitan; para dejar el rol sin permisos en esa aplicación envíe `"operation_ids": []`.

Esto devolverá un JSON similar a este:
```json
{
  "role_id": 1,
  "application_id": 1,
  "operation_ids": [10, 11, 12]
}
```

Las solicitudes JSON sin `role_id`, o con operaciones que no pertenecen a la aplicación, se rechazan con el código HTTP `422` y un mensaje de error.
