---
title: "Gestionar envíos"
sidebar_label: "Gestionar envíos"
sidebar_position: 11
---

Cuando despachó una reserva y la mercadería va en camino hacia otra sucursal, aquí es donde usted le da seguimiento a ese viaje. Puede ver qué envíos están en tránsito, de qué bodega salieron y hacia cuál van, y registrar la entrega cuando el camión llega a su destino para que los productos ingresen al inventario. Es la pantalla que cierra el ciclo de cada traslado entre bodegas.

## Listado de envíos en tránsito

Para ver los envíos que están en tránsito:

1. Ir a "P.D.V.".
2. Seleccionar "Envíos".

Le aparecerá un listado con todos los envíos que están en tránsito (enviados pero no entregados, no anulados ni devueltos). Puede filtrar por:

<figure>

![Listado de envíos en tránsito en el punto de venta](/img/punto-de-venta/gestionar-envios-1.png)

<figcaption><a href="https://app.zauru.com/pos/shipments">{"https://app.zauru.com/pos/shipments"}</a></figcaption>
</figure>

a. **Todos**: muestra todos los envíos donde la agencia del usuario es origen o destino.

b. **Salidas**: muestra solo los envíos donde la agencia del usuario es el origen.

c. **Ingresos**: muestra solo los envíos donde la agencia del usuario es el destino.

Desde el listado usted podrá:

a. **Detalles**: haga click sobre un envío para ver sus productos, cantidades y estado.

b. **Entregar**: registre la entrega de los productos cuando llegan a su destino.

c. **Imprimir**: abra el detalle del envío para imprimir el documento con las plantillas configuradas.

## Entregar un envío (recepción de tránsito)

Cuando un envío llega a su destino, debe registrar la entrega para que los productos ingresen al inventario de la agencia destino. Los pasos son:

1. Localizar el envío que desea entregar en el listado de envíos.
2. Hacer click en el icono del camión ("Entregar").

Le aparecerá el formulario de entrega con los productos del envío. Para cada producto:

a. **Entregados**: especifique la cantidad que efectivamente llegó. Por defecto se muestra la cantidad reservada. Si no se entrega la cantidad completa, el sistema generará un "back order" con la cantidad faltante.

b. **Lote**: si el producto es perecedero, se mostrará el lote asociado.

c. **Referencia**: puede agregar una referencia para cada línea (opcional).

**Importante**: no puede entregar más cantidad de la que fue reservada. Si intenta sobre-entregar, el sistema mostrará un error.

Seleccione "Guardar" para registrar la entrega. Al guardar:

- Los productos entregados ingresarán al inventario de la agencia destino.
- Si se entregó la cantidad completa, el envío se marcará como "entregado".
- Si se entregó una cantidad parcial, se creará un nuevo movimiento con la cantidad faltante (back order) y el envío original se marcará como entregado.

## Ver detalles de un envío

Al hacer click sobre un envío en el listado, usted podrá ver:

<figure>

![Detalle de un envío con productos y estado](/img/punto-de-venta/gestionar-envios-3.png)

<figcaption><a href="https://app.zauru.com/pos/shipments/1">{"https://app.zauru.com/pos/shipments/1"}</a></figcaption>
</figure>

a. **Datos generales**: agencia origen, agencia destino, fecha de creación, fecha planificada de entrega.

b. **Productos**: listado de productos con cantidades reservadas y entregadas.

c. **Estado**: estado actual del envío (reservado, en tránsito, entregado, etc.).

d. **Imprimir**: acceso a las plantillas de impresión configuradas para ese estado.

Con cada envío entregado, la mercadería que salió de una bodega ya descansa en la otra y el inventario de ambas sucursales queda al día. Si una entrega llegó incompleta, no se preocupe: el sistema le dejó el faltante pendiente para que lo complete cuando llegue el resto.

## API (llamadas desde sistemas externos)

### Listar envios en transito

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/shipments.json
  ```

Esto devolverá un JSON similar a este:
```json
[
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
]
```

### Ver envio

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/shipments/1.json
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

### Editar envio (formulario de entrega)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/pos/shipments/1/edit.json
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

### Actualizar envio (registrar entrega)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "shipment": {
      "movements_attributes": {
        "0": {
          "id": "1",
          "delivered_quantity": "5"
        }
      }
    }
  }' \
  https://app.zauru.com/pos/shipments/1.json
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
