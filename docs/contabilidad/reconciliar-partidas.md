---
title: "Enlazar partidas y contra partidas (reconciliar)"
sidebar_label: "Enlazar partidas y contra partidas (reconciliar)"
sidebar_position: 8
---

Cuando un cliente le paga una factura, o usted paga una deuda con un cheque, conviene dejar enlazadas las dos transacciones para saber siempre qué factura corresponde a qué pago. Zauru mueve los saldos entre cuentas automáticamente —por ejemplo, de "Ventas" a "Cuentas por Cobrar" y luego a "Cuenta Monetaria" o "Efectivo"—, pero enlazar las partidas entre sí le da un registro más detallado: podrá buscar fácilmente las transacciones que aún no están conciliadas y confirmar que nada quedó pendiente.

Los pasos para crear una reconciliacion son los siguientes:

1. Ir a "Contabilidad".
2. Seleccione "Cuentas".
3. Click sobre "Cuentas por Pagar Credito" (o la cuenta reconciliable que desee).

<figure>

![imagen1](/img/contabilidad/reconciliar-partidas-1.png)

<figcaption><a href="https://app.zauru.com/accounting/accounts">{"https://app.zauru.com/accounting/accounts"}</a></figcaption>
</figure>

Le apareceran los detalles de la cuenta, siga los siguientes pasos para reconciliar las transacciones asociadas con esta cuenta:

4. Verifique que la cuenta sea Reconciliable: es una opción de la configuración de la cuenta (Reconciliable: Sí). Si no está activa, la lista de transacciones no mostrará el enlace para reconciliar.
5. Dirijase a la transaccion que quiere reconciliar y haga Click en "Reconciliar".

<figure>

![imagen2](/img/contabilidad/reconciliar-partidas-2.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id">{"https://app.zauru.com/accounting/accounts/:id"}</a></figcaption>
</figure>

Le apareceran todas las transacciones que estan asociadas con la cuenta. En este ejemplo, salen las transacciones que pasaron por cuentas por pagar. Se puede ver una transaccion que genero una deuda o un "Pago" y una transaccion que disminuyo la cuenta por pagar o un "Depósito". En el ejemplo se muestra el ingreso de la factura por servicio y luego una transaccion del pago de la factura.

**Importante**: La primera transaccion que selecciono (desde la vista de la cuenta) ya viene preseleccionada. Las demas transacciones se muestran en orden cronologico inverso para que pueda seleccionar cual o cuales la compensan.

A continuacion vamos a reconciliar las transacciones que estan asociadas. Los pasos para hacerlo son los siguientes:

1. Marque la transaccion(es) que desea reconciliar con la transaccion que selecciono anteriormente.
2. Verifique los totales de Pago y Depósito. Para que la reconciliacion sea valida, los montos deben coincidir.
3. Click sobre "Crear reconciliación".

<figure>

![imagen3](/img/contabilidad/reconciliar-partidas-3.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/reconciliations/new">{"https://app.zauru.com/accounting/accounts/reconciliations/new"}</a></figcaption>
</figure>

Le aparecera un mensaje en la pantalla notificandole que la reconciliacion fue creada exitosamente. Si se dirige a la parte inferior de la hoja, podra ver que en el lugar donde antes aparecia "Reconciliar" se coloco un numero, este numero es el numero de reconciliacion. Si usted hace click sobre el numero, podra ver las transacciones que van asociadas a la reconciliacion.

<figure>

![imagen4](/img/contabilidad/reconciliar-partidas-4.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id">{"https://app.zauru.com/accounting/accounts/:id"}</a></figcaption>
</figure>

Le apareceran los detalles de la reconciliacion contable, en donde podra ver las transacciones que se asociaron. Reconciliar sus cuentas le va permitir tener un mejor control sobre su contabilidad, podra asociar las facturas con sus cheques, y sera mas facil identificar sus movimientos.

<figure>

![imagen5](/img/contabilidad/reconciliar-partidas-5.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/reconciliations/:id">{"https://app.zauru.com/accounting/accounts/reconciliations/:id"}</a></figcaption>
</figure>

## Deshacer una reconciliacion

Si necesita deshacer una reconciliacion:

1. Vaya al detalle de la cuenta.
2. Haga clic en el numero de reconciliacion.
3. En el detalle de la reconciliacion, haga clic en "Destruirlo" (Destroy).

Esto desvinculara las transacciones sin eliminar las transacciones en si, dejandolas disponibles para ser reconciliadas nuevamente.

## Liquidaciones

Para casos donde necesita pagar o cobrar multiples partidas a la vez en una sola operacion, vea el tutorial de [Liquidaciones](liquidaciones).

## API (llamadas desde sistemas externos)

### Obtener detalle de una reconciliacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/accounts/reconciliations/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "8",
  "zid": "1",
  "account_id": "15",
  "entity_id": "2",
  "updater_id": "2",
  "created_at": "2013-03-28 14:35:29.383035",
  "updated_at": "2013-03-28 14:35:29.383035"
}
```

### Obtener el formulario de nueva reconciliacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  "https://app.zauru.com/accounting/accounts/reconciliations/new.json?a=1&e=2"
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "8",
  "zid": "1",
  "account_id": "15",
  "entity_id": "2",
  "updater_id": "2",
  "created_at": "2013-03-28 14:35:29.383035",
  "updated_at": "2013-03-28 14:35:29.383035"
}
```

### Crear una reconciliacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "reconciliation": {
      "account_id": 1,
      "e": 2,
      "entries_attributes": {
        "0": { "id": 2, "reconciled": "1" },
        "1": { "id": 3, "reconciled": "1" }
      }
    }
  }' \
  https://app.zauru.com/accounting/accounts/reconciliations.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "8",
  "zid": "1",
  "account_id": "15",
  "entity_id": "2",
  "updater_id": "2",
  "created_at": "2013-03-28 14:35:29.383035",
  "updated_at": "2013-03-28 14:35:29.383035"
}
```

### Borrar una reconciliacion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/accounts/reconciliations/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
