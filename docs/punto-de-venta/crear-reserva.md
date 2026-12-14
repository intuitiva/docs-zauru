---
title: "Crear reserva"
sidebar_label: "Crear reserva"
sidebar_position: 8
---

Si su negocio mueve mercadería entre sucursales o aparta productos para un cliente que los recogerá después, una reserva le asegura que esos artículos queden comprometidos y que nadie más los venda por error. La reserva (booking) aparta los productos de una bodega para un traslado futuro a otra bodega o para un cliente, sin que salgan del inventario hasta que usted realice el envío.

## Listado de reservas

Para ver las reservas existentes:

1. Ir a "P.D.V.".
2. Seleccionar "Reservaciones".

Le aparecerá un listado con todas las reservas que no han sido enviadas, entregadas, anuladas ni devueltas, filtradas por la agencia del usuario actual.

<figure>

![Listado de reservas de inventario en el punto de venta](/img/punto-de-venta/crear-reserva-1.png)

<figcaption><a href="https://app.zauru.com/pos/bookings">{"https://app.zauru.com/pos/bookings"}</a></figcaption>
</figure>

Desde el listado usted podrá:

a. **Detalles**: haga click sobre una reserva para ver sus detalles.

b. **Editar**: si la reserva aún no ha sido enviada, puede editarla para modificar productos, cantidades o agencia destino.

c. **Despachar**: marque la reserva como enviada, lo que la convierte en un tránsito. Este icono aparece cuando la reserva necesita transporte; si no lo necesita, el icono "Entregar" permite registrarla directamente.

d. **Anular**: anule la reserva si ya no es necesaria.

La impresión de la reserva está disponible en su detalle, con las plantillas configuradas.

## Crear una nueva reserva

Los pasos para crear una nueva reserva son:

1. Ir a "P.D.V.".
2. Seleccionar "Nueva Reservación".

Le aparecerán las opciones para crear una nueva reserva. Los campos que debe llenar son:

<figure>

![Formulario para crear una nueva reserva de inventario](/img/punto-de-venta/crear-reserva-2.png)

<figcaption><a href="https://app.zauru.com/pos/bookings/new">{"https://app.zauru.com/pos/bookings/new"}</a></figcaption>
</figure>

a. **Origen**: la bodega desde donde se reservarán los productos. Se completa automáticamente con la agencia del empleado o con la agencia predeterminada configurada para el punto de venta, y no se edita en el formulario.

b. **Destino**: seleccione la bodega hacia donde se trasladarán los productos. Si la configuración de "Mostrar solo agencias de la misma categoría" está activa, solo se mostrarán agencias de la misma categoría.

c. **Entrega Estimada**: fecha en la que se espera realizar el traslado. Por defecto es la fecha actual.

d. **Solicitante**: empleado que realiza la reserva. Se propone el primer empleado de la lista y puede cambiarlo en el campo "Solicitante".

e. **Referencia**: coloque una breve referencia para identificar la reserva (opcional).

f. **Necesita Entregarse**: el sistema lo determina automáticamente y viene activado por defecto. Se desactiva cuando la agencia destino tiene configurada la opción "Envío sin tránsito cuando la bodega de destino es".

g. **Items**: navegue por las categorías y seleccione los items que desea reservar. Puede filtrar por marcas, categorías y supercategorías.

h. **Paquetes**: si tiene paquetes configurados, puede seleccionarlos y el sistema desglosará automáticamente sus componentes.

i. **Cantidad**: ajuste la cantidad de cada producto usando los botones "+" y "-".

j. **Lote**: para productos perecederos, el sistema seleccionará automáticamente el primer lote disponible (ordenado por fecha de vencimiento). Puede seleccionar un lote diferente si lo desea.

k. **# de Serie**: para productos identificables (con número de serie), podrá seleccionar el número de serie específico.

El formulario también incluye el campo opcional "Transportista".

Seleccione "Guardar" para crear la reserva.

### Crear reserva desde una solicitud de traslado

Si usted tiene una solicitud de traslado pendiente, puede crear una reserva directamente desde ella. Al crear la reserva, los productos y cantidades de la solicitud de traslado se copiarán automáticamente a la reserva, junto con la agencia origen, destino y fecha de entrega planificada.

## Convertir una reserva en envío (tránsito)

Una vez que la reserva está lista para ser despachada:

1. Localizar la reserva que desea enviar en el listado de reservas.
2. Seleccionar el botón "Despachar".
3. La reserva cambiará su estado a "tránsito" y aparecerá en la sección de "Envíos".

## Entregar un envío

Cuando el envío llega a su destino, debe ser entregado para que los productos ingresen al inventario de la agencia destino. Vea el tutorial "Gestionar envíos" para más detalles.

Con la reserva creada y convertida en envío, la mercadería queda en camino y la bodega destino sabe exactamente qué esperar. Cuando el camión llegue a la otra sucursal, registre la entrega y el inventario de ambas bodegas quedará al día.

## API (llamadas desde sistemas externos)

### Listar reservas

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings.json
  ```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Ver reserva

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings/1.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Nueva reserva (prellenado)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings/new.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Editar reserva

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings/1/edit.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear reserva

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "shipment": {
      "agency_from_id": "1",
      "agency_to_id": "2",
      "planned_delivery": "2024-01-15",
      "reference": "prueba",
      "movements_attributes": {
        "0": {
          "item_id": "1",
          "booked_quantity": "5"
        }
      }
    }
  }' \
  https://app.zauru.com/pos/bookings.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar reserva

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "shipment": {
      "reference": "prueba editada"
    }
  }' \
  https://app.zauru.com/pos/bookings/1.json
  ```

Esto devolverá un JSON similar a este:
```json
{}
```

### Eliminar reserva

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/pos/bookings/1.json
  ```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Enviar reserva (convertir en envío)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings/1/ship.json
  ```

Esto devolverá un JSON similar a este:
```json
{
  "id": "16421816",
  "zid": "599",
  "id_number": "INGRESO-177",
  "reference": "INGRESO INVENTARIO 29.04.2026",
  "needs_transport": false,
  "entity_id": "1303",
  "payee_id": "1957271",
  "income": true,
  "booking_image": null,
  "booker_id": "1274",
  "planned_shipping": "2026-04-29",
  "shipped": false,
  "shipped_at": null,
  "shipping_image": null,
  "shipper_id": null,
  "planned_delivery": "2026-04-29",
  "delivered": true,
  "delivered_at": "2026-04-29 16:38:14",
  "delivery_image": null,
  "deliverer_id": "1274",
  "voided": false,
  "voided_at": null,
  "voider_id": null,
  "returned": false,
  "returned_at": null,
  "returner_id": null,
  "creator_id": "1274",
  "updater_id": "1274",
  "memo": null,
  "agency_from_id": "8248",
  "address_from": "DORIS SALAZAR  ",
  "agency_to_id": "8246",
  "address_to": "Ciudad ",
  "created_at": "2026-04-29 16:38:14.135016",
  "updated_at": "2026-04-29 16:38:14.171228",
  "movements_count": "1",
  "transporter_id": null,
  "contract_id": null,
  "inventory_audit_id": null,
  "ecommerce_request_id": null,
  "external_image_url": null,
  "reception_id": "535683",
  "pos": false,
  "issue_external_document": false,
  "authorized_serial": null,
  "electronic_authorization_supporting_document": null,
  "electronic_tax_document": null,
  "uuid": null,
  "document_external_storage_certified_response": null,
  "document_external_storage_certified_response_for_voiding": null,
  "transfer_request_id": null,
  "stock_corrections": null,
  "lock_version": "0"
}
```

### Entregar reserva (registrar entrega)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/bookings/1/deliver.json
  ```

Esto devolverá un JSON similar a este:
```json
{
  "id": "16421816",
  "zid": "599",
  "id_number": "INGRESO-177",
  "reference": "INGRESO INVENTARIO 29.04.2026",
  "needs_transport": false,
  "entity_id": "1303",
  "payee_id": "1957271",
  "income": true,
  "booking_image": null,
  "booker_id": "1274",
  "planned_shipping": "2026-04-29",
  "shipped": false,
  "shipped_at": null,
  "shipping_image": null,
  "shipper_id": null,
  "planned_delivery": "2026-04-29",
  "delivered": true,
  "delivered_at": "2026-04-29 16:38:14",
  "delivery_image": null,
  "deliverer_id": "1274",
  "voided": false,
  "voided_at": null,
  "voider_id": null,
  "returned": false,
  "returned_at": null,
  "returner_id": null,
  "creator_id": "1274",
  "updater_id": "1274",
  "memo": null,
  "agency_from_id": "8248",
  "address_from": "DORIS SALAZAR  ",
  "agency_to_id": "8246",
  "address_to": "Ciudad ",
  "created_at": "2026-04-29 16:38:14.135016",
  "updated_at": "2026-04-29 16:38:14.171228",
  "movements_count": "1",
  "transporter_id": null,
  "contract_id": null,
  "inventory_audit_id": null,
  "ecommerce_request_id": null,
  "external_image_url": null,
  "reception_id": "535683",
  "pos": false,
  "issue_external_document": false,
  "authorized_serial": null,
  "electronic_authorization_supporting_document": null,
  "electronic_tax_document": null,
  "uuid": null,
  "document_external_storage_certified_response": null,
  "document_external_storage_certified_response_for_voiding": null,
  "transfer_request_id": null,
  "stock_corrections": null,
  "lock_version": "0"
}
```
