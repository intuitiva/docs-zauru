---
title: "Tarjetas de Regalo (Gift Cards)"
sidebar_label: "Tarjetas de Regalo"
sidebar_position: 5
---

Piense en el cliente que quiere regalar algo pero prefiere que el agasajado elija, o en la temporada en la que todos buscan un detalle para regalar: ahí entran las tarjetas de regalo, que permiten a los clientes adquirir un saldo prepagado que se puede canjear como descuento en facturas y órdenes de venta. Este tutorial le muestra cómo configurar los tipos de tarjeta de regalo y cómo administrar las tarjetas emitidas.

---

## Tipos de Tarjeta de Regalo

Antes de poder emitir tarjetas de regalo, es necesario configurar los tipos de tarjeta de regalo. Cada tipo de tarjeta define las características de las tarjetas que se emitirán bajo ese tipo.

### Listar Tipos de Tarjeta de Regalo

Para consultar la lista de tipos de tarjeta de regalo:

1. Ir a **"Ventas"**.
2. Seleccionar **"Configuraciones"**.
3. Seleccionar la pestaña de **"Tipos de Tarjeta de Regalo"**.

<figure>

![imagen1](/img/ventas/tarjetas-de-regalo-1.png)

<figcaption><a href="https://app.zauru.com/sales/settings/gift_card_types">{"https://app.zauru.com/sales/settings/gift_card_types"}</a></figcaption>
</figure>

En esta vista podrá ver:
- El **nombre** del tipo de tarjeta.
- El **valor fijo** configurado o la indicación de que el valor es variable.
- El **código** del tipo de tarjeta.
- El **estado** (activo/inactivo).
- El **ítem asociado**.
- El **stock** disponible del ítem asociado en bodega.

### Crear un Nuevo Tipo de Tarjeta de Regalo

Los pasos para crear un nuevo tipo de tarjeta de regalo son los siguientes:

1. Ir a **"Ventas"** > **"Configuraciones"** > **"Tipos de Tarjeta de Regalo"**.
2. Presionar **"Nuevo Tipo de Tarjeta de Regalo"**.

<figure>

![imagen2](/img/ventas/tarjetas-de-regalo-2.png)

<figcaption><a href="https://app.zauru.com/sales/settings/gift_card_types/new">{"https://app.zauru.com/sales/settings/gift_card_types/new"}</a></figcaption>
</figure>

Le aparecerán las opciones para crear un nuevo tipo de tarjeta de regalo. Los campos que debe llenar son los siguientes:

a. **Activo**: Marque esta opción para que el tipo de tarjeta esté disponible para su uso.

b. **Nombre**: Coloque el nombre del tipo de tarjeta de regalo (ej. "Gift Card Navideña", "Tarjeta de Regalo Corporativa").

c. **Ítem asociado**: Seleccione el ítem/producto que representa físicamente la tarjeta de regalo. Este ítem debe ser **no vendible**, **almacenable** y de tipo producto normal, y debe estar previamente creado en el módulo de inventario.

d. **Código**: Coloque un código único para identificar el tipo de tarjeta de regalo.

e. **Moneda**: Seleccione la moneda en la que operará este tipo de tarjeta de regalo.

f. **Valor fijo**: Si la tarjeta de regalo tiene un valor predefinido (ej. Q100, Q200), coloque el valor aquí. Si se deja en blanco, el valor será definido al momento de la venta.

Para guardar presione **"Crear Tipo de Tarjeta de Regalo"**.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"input[type=\"submit\"]"}]} */}

![imagen3](/img/ventas/tarjetas-de-regalo-3.png)

<figcaption><a href="https://app.zauru.com/sales/settings/gift_card_types/new">{"https://app.zauru.com/sales/settings/gift_card_types/new"}</a></figcaption>
</figure>

### Editar y Eliminar Tipos de Tarjeta de Regalo

Puede editar o eliminar tipos de tarjeta de regalo desde la lista, utilizando los botones de **"Editar"** y **"Destruirlo"** respectivamente. Solo se pueden eliminar tipos de tarjeta que no tengan tarjetas de regalo asociadas.

---

## Tarjetas de Regalo Emitidas

Una vez configurados los tipos de tarjeta de regalo, las tarjetas se emiten automáticamente al vender el ítem asociado en una factura u orden de venta. Al incluir una tarjeta de regalo como ítem en una factura, Zauru genera automáticamente una tarjeta de regalo con el saldo correspondiente.

### Listar Tarjetas de Regalo

Para consultar la lista de tarjetas de regalo emitidas:

1. Ir a **"Ventas"**.
2. Seleccionar **"Tarjetas de Regalo"**.

<figure>

![imagen4](/img/ventas/tarjetas-de-regalo-4.png)

<figcaption><a href="https://app.zauru.com/sales/gift_cards">{"https://app.zauru.com/sales/gift_cards"}</a></figcaption>
</figure>

Las tarjetas de regalo pueden filtrarse por estado:
- **Activas**: Tarjetas con saldo disponible y listas para usar.
- **Redimidas**: Tarjetas cuyo saldo ya fue utilizado completamente.
- **Anuladas**: Tarjetas que han sido anuladas.
- **Pendientes**: Tarjetas generadas pero aún no emitidas (ej. desde una orden de venta no facturada).
- **Todas**: Muestra todas las tarjetas sin filtrar.

Para cada tarjeta se muestra:
- El ID.
- El código de la tarjeta.
- El tipo de tarjeta de regalo.
- El saldo actual disponible.
- La fecha de creación.

### Ver Detalles de una Tarjeta de Regalo

Para ver los detalles de una tarjeta de regalo:

1. Ir a **"Ventas"** > **"Tarjetas de Regalo"**.
2. Hacer click sobre el número de identificación de la tarjeta que desea consultar.

En la página de detalles podrá ver:
- El tipo de tarjeta de regalo.
- El saldo actual.
- El saldo original.
- La factura u orden de venta que originó la tarjeta.
- El historial de redenciones.

<figure>

![imagen5](/img/ventas/tarjetas-de-regalo-5.png)

<figcaption><a href="https://app.zauru.com/sales/gift_cards/:id">{"https://app.zauru.com/sales/gift_cards/:id"}</a></figcaption>
</figure>

### Consultar Saldo de una Tarjeta de Regalo

La consulta de saldo se hace al momento de canjear la tarjeta en una factura u orden de venta:

1. Abra el detalle de la factura u orden de venta.
2. Presione **"Canjear tarjeta de regalo"**.
3. Escriba el número de identificación de la tarjeta y presione **"Validar"**.

El sistema mostrará el **tipo de tarjeta de regalo** y el **saldo disponible** si la tarjeta es válida. Si la tarjeta no es válida, se mostrará un mensaje indicando el motivo (tarjeta no encontrada, anulada, sin saldo, no emitida).

### Redimir una Tarjeta de Regalo

Para redimir (usar) una tarjeta de regalo en una factura u orden de venta:

1. Abra el detalle de la factura u orden de venta y ubique la fila de descuento por tarjeta de regalo.
2. Presione **"Canjear tarjeta de regalo"**.
3. Escriba el número de identificación de la tarjeta y presione **"Validar"**.
4. Indique el **monto a canjear** (no puede superar el saldo disponible) y presione **"Aplicar"**.

El saldo se descuenta del total de la factura y la tarjeta queda registrada como descuento en el documento.

Con esto, la tarjeta de regalo fluye de punta a punta: se configura el tipo, se emite automáticamente al venderla y se redime cuando el cliente la usa para pagar. Cualquier duda sobre el saldo de una tarjeta se resuelve al instante validando su número de identificación al momento de canjearla.

---

## API (llamadas desde sistemas externos)

### Listar tipos de tarjeta de regalo activos
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/settings/gift_card_types.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 2,
    "active": true,
    "zid": 1,
    "name": "Gift Card Navideña",
    "currency_id": 1,
    "fixed_value": "100.0",
    "entity_id": 2,
    "updater_id": 3,
    "item_id": 4,
    "created_at": "2026-08-06T04:14:02.710Z",
    "updated_at": "2026-08-06T04:14:02.710Z",
    "code": "GC-NAV"
  }
]
```

### Ver detalle de un tipo de tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/settings/gift_card_types/1.json
```

Esto devolverá un JSON con los datos del tipo de tarjeta, con la misma estructura del ejemplo anterior.

### Obtener plantilla para crear un tipo de tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/settings/gift_card_types/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "active": true,
  "zid": null,
  "name": null,
  "currency_id": null,
  "fixed_value": null,
  "entity_id": 1,
  "updater_id": null,
  "item_id": null,
  "created_at": null,
  "updated_at": null,
  "code": null
}
```

### Crear tipo de tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "sales_gift_card_type": {
      "name": "Gift Card Navideña",
      "currency_id": "1",
      "fixed_value": "100",
      "active": "1",
      "item_id": "50",
      "code": "GC-NAV"
    }
  }' \
  https://app.zauru.com/sales/settings/gift_card_types.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": 3,
  "active": true,
  "zid": 2,
  "name": "Gift Card Navideña",
  "currency_id": 1,
  "fixed_value": "100.0",
  "entity_id": 2,
  "updater_id": 3,
  "item_id": 4,
  "created_at": "2026-08-06T04:16:42.684Z",
  "updated_at": "2026-08-06T04:16:42.684Z",
  "code": "GC-NAV"
}
```

### Actualizar un tipo de tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "sales_gift_card_type": {
      "name": "Gift Card Navideña Actualizada",
      "fixed_value": "150",
      "active": "1"
    }
  }' \
  https://app.zauru.com/sales/settings/gift_card_types/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).

### Eliminar un tipo de tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/sales/settings/gift_card_types/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Listar tarjetas de regalo activas
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gift_cards.json?scope=active
```

Esto devolverá un JSON similar a este:
```json
[]
```

### Consultar saldo de una tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gift_cards/lookup.json?id_number=GC-12345
```

Esto devolverá un JSON similar a este:
```json
{
  "success": false,
  "message": "Tarjeta no encontrada"
}
```

### Ver detalle de una tarjeta de regalo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/gift_cards/1.json
```

Esto devolverá un JSON con los datos de la tarjeta de regalo.
