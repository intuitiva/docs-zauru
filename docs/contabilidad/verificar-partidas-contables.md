---
title: "Verificar partidas contables"
sidebar_label: "Verificar partidas contables"
sidebar_position: 10
---

Cuando el banco le entrega su estado de cuenta, el mejor hábito es compararlo contra sus partidas y marcar cada una como verificada para que nadie la mueva después. Aquí verá cómo verificar sus partidas contra el estado de cuenta del banco, y cómo auditarlas cuando necesita un nivel adicional de seguridad.

## Verificación de partidas

La verificación es el primer nivel de control: piense en ella como el sello que confirma que una partida ya cuadró contra el banco y no debe tocarse. Una vez verificada, una transacción ya no puede ser borrada.

### Cómo verificar

Como primer paso recomendamos que tenga su estado de cuenta a la mano. En la siguiente imagen se muestra un estado de cuenta con el detalle de transacciones enviado por el banco.

![imagen1](/img/contabilidad/verificar-partidas-contables-1.png)

Vamos a ir a la cuenta de banco en Zauru para verificar que cuadre lo que dice el estado de cuenta del banco.

Los pasos para ir a las cuentas contables son los siguientes:

1. Ir a "Contabilidad".
2. Ir a "Cuentas".

<figure>

![imagen2](/img/contabilidad/verificar-partidas-contables-2.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts">{"https://app.zauru.com/accounting/accounts"}</a></figcaption>
</figure>

Le aparecerán sus cuentas contables. Vamos a seleccionar la cuenta de banco que queremos verificar con nuestro estado de cuenta. En este ejemplo seleccionamos "Cuenta BAC" para ver los detalles de las transacciones contables.

<figure>

![imagen3](/img/contabilidad/verificar-partidas-contables-3.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts">{"https://app.zauru.com/accounting/accounts"}</a></figcaption>
</figure>

Le aparecerá el listado de transacciones. Seleccione "Balance" para ver las transacciones realizadas con el balance de la cuenta.

El balance se lee de abajo hacia arriba, como se muestran las flechas en el ejemplo.

<figure>

![imagen4](/img/contabilidad/verificar-partidas-contables-4.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id">{"https://app.zauru.com/accounting/accounts/:id"}</a></figcaption>
</figure>

Ahora vamos a comparar las transacciones que dicen en el estado de cuenta con las transacciones que se detallan en Zauru para verificar que los números cuadren.

Vamos a verificar la primer transacción que aparece en el estado de cuenta con las transacciones que aparecen en los detalles de la cuenta en Zauru.

<figure>

![imagen5](/img/contabilidad/verificar-partidas-contables-5.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>

Para confirmar que la transacción que aparece en el estado de cuenta está igual en los detalles de Zauru, le daremos click a "Verificar".

<figure>

![imagen6](/img/contabilidad/verificar-partidas-contables-6.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>

Le aparecerá un mensaje de éxito en la pantalla y ahora la transacción aparecerá con un cheque indicando que está verificada.

<figure>

![imagen7](/img/contabilidad/verificar-partidas-contables-7.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>
<figure>

![imagen10](/img/contabilidad/verificar-partidas-contables-8.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>

Así deberíamos de ir verificando todas las transacciones que hay para poder encontrar si hay alguna transacción que esté mal, o que no esté registrada.

<figure>

![imagen8](/img/contabilidad/verificar-partidas-contables-9.png)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>

Al hacer la verificación de todas las transacciones encontramos que el saldo de la cuenta en Zauru no cuadraba con el saldo de la cuenta en el estado de cuenta por Q1,000. Encontramos que había un depósito de Q1,000 que no fue registrado en Zauru y por eso no cuadraba.

<figure>

![imagen9](/img/contabilidad/verificar-partidas-contables-10.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounts/:id/balance">{"https://app.zauru.com/accounting/accounts/:id/balance"}</a></figcaption>
</figure>

## Auditoría de partidas

La auditoría es un segundo nivel de bloqueo, más fuerte que la verificación. Una transacción auditada:

- No puede ser editada.
- No puede ser borrada.
- No puede ser des-verificada.
- Solo puede ser consultada (lectura).

### Cómo auditar

1. Ir a "Contabilidad" y abrir la cuenta contable donde está la transacción.
2. En el listado de transacciones, ubicar la partida y hacer clic en "Auditar" en la columna "A?".

La transacción mostrará un icono de auditoría. Una vez auditada, solo es posible ver su contenido. Si intenta auditarla de nuevo, el sistema indicará que ya está auditada.

## Diferencia entre verificación y auditoría

| Característica | Verificación | Auditoría |
|---|---|---|
| Bloquea edición | No | Sí |
| Bloquea borrado | Sí | Sí |
| Se puede deshacer | No directamente* | No |
| Nivel de seguridad | Medio | Alto |

*Una transacción verificada no puede des-verificarse, pero aún conserva el registro de verificación.

## Fecha de cierre contable

Además de la verificación individual, puede configurar una fecha de cierre global en [Configuraciones](configuraciones). Todas las transacciones con fecha anterior a la fecha de cierre configurada serán protegidas automáticamente contra edición y borrado.

Con sus partidas verificadas, usted puede confiar en que cada número cuadra contra el estado de cuenta y en que nada importante se moverá sin control. Si además fija una fecha de cierre contable, el periodo completo queda protegido para su contador o para la SAT.

## API (llamadas desde sistemas externos)

### Consultar el balance de una cuenta

Obtiene los datos de la cuenta contable que se está verificando contra el estado de cuenta. Las acciones de verificación (`verify`) y auditoría (`audit`) de las transacciones solo responden HTML/XML, por lo que la verificación se realiza desde la interfaz web.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/accounts/1/balance.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": 1,
  "zid": 1,
  "active": true,
  "code": "1.1.1",
  "name": "Cuenta BAC",
  "description": "Cuenta monetaria",
  "value": "12000.0",
  "credit_limit": null,
  "liquid": true,
  "reconciliable": false,
  "account_group_id": 1,
  "currency_id": 1,
  "account_type_id": 1,
  "entity_id": 1,
  "updater_id": 1,
  "created_at": "2026-08-01 10:00:00.000000",
  "updated_at": "2026-08-01 10:00:00.000000",
  "splits_count": 0,
  "entries_count": 2,
  "cost": false
}
```

### Consultar las transacciones de una cuenta (datatables)

Devuelve el listado de transacciones de la cuenta en formato datatables, con el estado de verificación (`v`) y auditoría (`a`) de cada partida, para compararlas contra el estado de cuenta del banco.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "start": 0,
    "length": 40,
    "scope": "all"
  }' \
  https://app.zauru.com/accounting/accounts/1/datatables_show.json
```

Esto devolverá un JSON similar a este:
```json
{
  "draw": 1,
  "recordsTotal": 2,
  "recordsFiltered": 2,
  "data": [
    {
      "zid": 1,
      "id": "A-101",
      "ref": "Deposito de ejemplo",
      "a": "",
      "v": false,
      "r": "-",
      "d": "01/08/2026",
      "p": "Cliente Prueba, S.A.",
      "acc": "Insumos de Oficina",
      "pay": "",
      "dep": "1000.0",
      "tag": "",
      "ra": "",
      "DT_RowId": "accounting-account-entry-1"
    },
    {
      "zid": 2,
      "id": "A-102",
      "ref": "Pago de servicios",
      "a": "",
      "v": true,
      "r": "-",
      "d": "02/08/2026",
      "p": "Proveedor de Servicios",
      "acc": "Telefono",
      "pay": "250.0",
      "dep": "",
      "tag": "",
      "ra": "",
      "DT_RowId": "accounting-account-entry-2"
    }
  ]
}
```
