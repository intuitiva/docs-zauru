---
title: "Solicitar traslado"
sidebar_label: "Solicitar traslado"
sidebar_position: 10
---

Cuando las estanterías de su sucursal se quedan vacías y la mercadería está en la bodega central, una solicitud de traslado es la manera formal de pedirla. Con ella, su punto de venta le dice a la otra bodega qué productos necesita y para cuándo, y queda todo por escrito para que nadie tenga que adivinar qué hacía falta. Es el primer paso del reabastecimiento entre sucursales.

## Listado de solicitudes de traslado

Para ver las solicitudes de traslado existentes:

1. Ir a "P.D.V.".
2. Seleccionar "Solicitudes de traslado".

Le aparecerá un listado con todas las solicitudes de traslado que no están anuladas, filtradas por la agencia del usuario actual (como origen o destino).

<figure>

![Listado de solicitudes de traslado filtradas por agencia](/img/punto-de-venta/solicitar-traslado-1.png)

<figcaption><a href="https://app.zauru.com/pos/transfer_requests">{"https://app.zauru.com/pos/transfer_requests"}</a></figcaption>
</figure>

Desde el listado usted podrá:

a. **Detalles**: hacer clic sobre una solicitud para ver sus detalles, productos solicitados y cantidades disponibles en la agencia de origen.

b. **Editar**: modificar una solicitud de traslado existente.

Para eliminar una solicitud, abrir su detalle y hacer clic en "Destruirlo".

## Crear una nueva solicitud de traslado

Los pasos para crear una solicitud de traslado son:

1. Ir a "P.D.V.".
2. Seleccionar "Solicitudes de traslado".
3. Abrir el formulario de nueva solicitud.

**Importante**: si el usuario no tiene una agencia asignada, no podrá crear solicitudes de traslado. Debe tener una agencia configurada en su perfil de empleado.

Le aparecerán las opciones para crear una nueva solicitud. La agencia destino se asigna automáticamente según la agencia del usuario y no se modifica en el formulario. Los campos que debe llenar son:

<figure>

![Formulario para crear nueva solicitud de traslado](/img/punto-de-venta/solicitar-traslado-2.png)

<figcaption><a href="https://app.zauru.com/pos/transfer_requests/new">{"https://app.zauru.com/pos/transfer_requests/new"}</a></figcaption>
</figure>

a. **Referencia**: coloque una breve referencia para identificar la solicitud (opcional).

b. **Entrega Estimada**: fecha en que espera recibir los productos.

c. **Solicitante**: empleado que realiza la solicitud. Se asigna automáticamente al abrir el formulario; puede cambiarlo en la lista.

d. **Transportista**: seleccione el transportista encargado del traslado (opcional).

e. **Origen**: seleccione la bodega o sucursal desde donde se enviarán los productos. Si en las configuraciones del punto de venta se definió un origen de reabastecimiento predeterminado, aparecerá seleccionado automáticamente. Si la configuración "Esconder las otras agencias, solo mostrar la predeterminada" está activa, solo verá la agencia predeterminada.

f. **Productos**: navegue por las categorías y seleccione los productos que desea solicitar. Se muestran únicamente productos stockeables.

g. **Paquetes (Bundles)**: si tiene paquetes de productos stockeables, puede seleccionarlos y el sistema desglosará automáticamente sus componentes.

h. **Cantidad**: especifique la cantidad que necesita de cada producto.

Presione "Guardar" para crear la solicitud de traslado.

## Usar una solicitud de traslado para crear una reserva

Una vez que la solicitud de traslado ha sido creada, el personal de la bodega de origen puede convertirla en una reserva (booking) para preparar el envío de los productos. Vea el tutorial "Crear reserva" para más detalles sobre cómo crear una reserva a partir de una solicitud de traslado.

## Editar una solicitud de traslado

Para modificar una solicitud existente:

1. En el listado de solicitudes de traslado, localizar la solicitud que desea modificar.
2. Hacer clic en "Editar".
3. Realizar los cambios necesarios en productos, cantidades o datos generales.
4. Presionar "Guardar" para actualizar la solicitud.

Con la solicitud creada, la bodega de origen ya sabe exactamente qué prepararle. El siguiente paso del viaje de esa mercadería es convertir la solicitud en una reserva para despacharla, y desde ahí quedará en camino hacia su punto de venta.

## API (llamadas desde sistemas externos)

### Listar solicitudes de traslado

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/transfer_requests.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Ver solicitud de traslado

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/transfer_requests/1.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Nueva solicitud de traslado (prellenado)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/transfer_requests/new.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Editar solicitud de traslado

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/transfer_requests/1/edit.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear solicitud de traslado

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "inventories_transfer_request": {
      "agency_from_id": "1",
      "agency_to_id": "2",
      "reference": "prueba",
      "planned_delivery": "2024-01-15",
      "transfer_request_details_attributes": {
        "0": {
          "item_id": "1",
          "requested_quantity": "5"
        }
      }
    }
  }' \
  https://app.zauru.com/pos/transfer_requests.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar solicitud de traslado

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "inventories_transfer_request": {
      "reference": "prueba editada",
      "transfer_request_details_attributes": {
        "0": {
          "id": "1",
          "requested_quantity": "10"
        }
      }
    }
  }' \
  https://app.zauru.com/pos/transfer_requests/1.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```
