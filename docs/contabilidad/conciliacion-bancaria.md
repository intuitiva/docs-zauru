---
title: "Conciliación Bancaria"
sidebar_label: "Conciliación Bancaria"
sidebar_position: 23
---

Cada vez que el banco le entrega el estado de cuenta del mes, conviene tomarlo y comprobar que lo que dice coincide con lo que está registrado en Zauru: aquí le mostramos cómo hacerlo de forma rápida y ordenada. Es el momento de conciliar cuando quiere estar seguro de que no le falta ningún depósito ni le sobra ningún cheque, y de paso ver los cheques en circulación: transacciones que ya están en Zauru pero que el banco todavía no refleja (o viceversa).

Como datos iniciales necesitamos el estado de cuenta del banco para poder generar la conciliación, algo similar a esto:

![imagen1](/img/contabilidad/conciliacion-bancaria-1.png)

## Pasos para crear la conciliación

### 1. Crear una nueva conciliación

Primero debe crear una nueva conciliación bancaria desde "Contabilidad" > "Conciliaciones" > "Nueva Conciliación".

<figure>

![entrar a nueva conciliación](/img/contabilidad/conciliacion-bancaria-2.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations">{"https://app.zauru.com/accounting/conciliations"}</a></figcaption>
</figure>

### 2. Datos de la nueva conciliación

Complete los datos de la conciliación basándose en la información del estado de cuenta del banco:

- **Cuenta**: seleccione la cuenta contable de banco que desea conciliar.
- **Mes**: mes de la conciliación.
- **Año**: año de la conciliación.
- **Balance Inicial**: saldo inicial según el estado de cuenta del banco al inicio del mes.
- **Balance Final**: saldo final según el estado de cuenta del banco al final del mes.
- **Memo**: notas opcionales.

Todavía no vamos a comparar la información de Zauru (ese es el paso 4).

<figure>

![Datos de nueva conciliación](/img/contabilidad/conciliacion-bancaria-3.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations/new">{"https://app.zauru.com/accounting/conciliations/new"}</a></figcaption>
</figure>

### 3. Ingresar a conciliar

Para conciliar hay que entrar al icono de conciliar (el de la lista) en la conciliación recién creada.

<figure>

![Ingresar a conciliar](/img/contabilidad/conciliacion-bancaria-4.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations">{"https://app.zauru.com/accounting/conciliations"}</a></figcaption>
</figure>

### 4. Conciliar banco vs Zauru

Este es el paso donde realmente comparamos lo que dice Zauru vs. lo que dice el estado de cuenta del banco. El proceso consiste en:

1. El sistema muestra las transacciones de la cuenta de banco en Zauru desde el primer movimiento registrado hasta el final del mes de la conciliación, incluidas las de meses anteriores que sigan pendientes.
2. Usted debe marcar una a una las partidas que SI aparecen en el estado de cuenta del banco.
3. Las partidas que no aparecen en el estado de cuenta (cheques en circulación, depósitos no acreditados) se dejan sin marcar.
4. Haga clic en "Actualizar Conciliación" para registrar las marcas.

Puede guardar la conciliación esté cuadrada o no, y volver a editarla después.

<figure>

![conciliando ando](/img/contabilidad/conciliacion-bancaria-5.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations/:id/conciliate">{"https://app.zauru.com/accounting/conciliations/:id/conciliate"}</a></figcaption>
</figure>

### Posibles diferencias

Ahora podemos revisar los casos donde no coincide la información del banco y Zauru, estos casos pueden ser:

**1. Que en Zauru no aparezca una partida que SÍ está en el banco.**
Posibles razones:
- Posiblemente sea un cheque en circulación: un cheque emitido en Zauru que el beneficiario no ha cobrado, o un cheque recibido que no se ha descompensado.
- Posiblemente fue una partida que debería estar asociada a otra cuenta de banco y por error se asoció mal.
- Posiblemente fue una partida de otro mes y se registró mal.

**2. Que en el banco aparezca una partida que NO está en Zauru.**
Posibles razones:
- Posiblemente sea una transacción que no conocían (débito o crédito automático) y solo queda investigar de dónde entró o salió el dinero para registrarlo en Zauru.
- Posiblemente se registró la partida en una cuenta errónea y solo hay que tipificarla correctamente.
- Posiblemente la fecha está mal registrada.

### 5. Cerrar la conciliación

Para cerrar una conciliación, debe estar cuadrada, o sea que el monto de ingresos - egresos nos cuadre entre el banco y Zauru. El sistema nos va a mostrar si se puede cerrar o no.

Una vez cerrada, la conciliación ya no se puede editar ni borrar. Sin embargo, si necesita reabrirla, puede usar la opción "Re-Abrir" (unclose).

<figure>

![Cerrar conciliación](/img/contabilidad/conciliacion-bancaria-6.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations">{"https://app.zauru.com/accounting/conciliations"}</a></figcaption>
</figure>

### 6. Generar reporte de conciliación

Al cerrar una conciliación ya no se puede editar ni borrar, ya solo se puede ver y generar el reporte de conciliación:

<figure>

![generar reporte de conciliación](/img/contabilidad/conciliacion-bancaria-7.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations">{"https://app.zauru.com/accounting/conciliations"}</a></figcaption>
</figure>

El reporte de conciliación muestra:

- **Transacciones conciliadas**: egresos e ingresos que sí están tanto en Zauru como en el banco, con sus totales.
- **Transacciones no conciliadas**: partidas que están en Zauru pero no en el banco (ej. cheques en circulación) y partidas que están en el banco pero no en Zauru (ej. notas de débito/crédito no registradas).
- El reporte cuadra los saldos para demostrar que la diferencia entre el banco y Zauru se explica por las partidas no conciliadas.

Este reporte ya se puede imprimir para presentarlo.

<figure>

![reporte de conciliación](/img/contabilidad/conciliacion-bancaria-8.png)

<figcaption><a href="https://app.zauru.com/accounting/conciliations/:id/report">{"https://app.zauru.com/accounting/conciliations/:id/report"}</a></figcaption>
</figure>

Con la conciliación cerrada, usted ya puede presentar el reporte a su contador o archivarlo como respaldo del mes: los saldos cuadran y las diferencias quedan explicadas partida por partida. El siguiente paso natural es verificar esas partidas contables para que el periodo quede protegido contra ediciones.

## API (llamadas desde sistemas externos)

### Consultar listado de conciliaciones
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "zid": 1,
    "entity_id": 2,
    "account_id": 3,
    "month": 9,
    "year": 2018,
    "start_balance": "1000.0",
    "end_balance": "1500.0",
    "concilied_income": "0.0",
    "concilied_outcome": "0.0",
    "documents_income": 0,
    "documents_outcome": 0,
    "creator_id": 4,
    "updater_id": 4,
    "closed": false,
    "closer_id": null,
    "closed_at": null,
    "memo": "Conciliacion de septiembre",
    "created_at": "2026-08-06T04:14:41.099Z",
    "updated_at": "2026-08-06T04:14:41.099Z"
  }
]
```

### Obtener detalle de una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "716",
  "zid": "39",
  "entity_id": "180",
  "account_id": "12324",
  "month": "12",
  "year": "2019",
  "start_balance": "5000.0",
  "end_balance": "20000.0",
  "concilied_income": "0.0",
  "concilied_outcome": "0.0",
  "documents_income": "0",
  "documents_outcome": "0",
  "creator_id": "326",
  "updater_id": "326",
  "closed": false,
  "closer_id": null,
  "closed_at": null,
  "memo": null,
  "created_at": "2019-12-12 18:16:25.249128",
  "updated_at": "2019-12-12 18:16:25.249128"
}
```

### Obtener el formulario de nueva conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "entity_id": 1,
  "account_id": null,
  "month": 8,
  "year": 2026,
  "start_balance": null,
  "end_balance": null,
  "concilied_income": "0.0",
  "concilied_outcome": "0.0",
  "documents_income": 0,
  "documents_outcome": 0,
  "creator_id": null,
  "updater_id": null,
  "closed": false,
  "closer_id": null,
  "closed_at": null,
  "memo": null,
  "created_at": null,
  "updated_at": null
}
```

### Obtener el formulario de edición de una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "716",
  "zid": "39",
  "entity_id": "180",
  "account_id": "12324",
  "month": "12",
  "year": "2019",
  "start_balance": "5000.0",
  "end_balance": "20000.0",
  "concilied_income": "0.0",
  "concilied_outcome": "0.0",
  "documents_income": "0",
  "documents_outcome": "0",
  "creator_id": "326",
  "updater_id": "326",
  "closed": false,
  "closer_id": null,
  "closed_at": null,
  "memo": null,
  "created_at": "2019-12-12 18:16:25.249128",
  "updated_at": "2019-12-12 18:16:25.249128"
}
```

### Crear una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "conciliation": {
      "account_id": 1,
      "month": 9,
      "year": 2018,
      "start_balance": "1000.0",
      "end_balance": "1500.0",
      "memo": "Conciliacion de septiembre"
    }
  }' \
  https://app.zauru.com/accounting/conciliations.json
```

Esto devolverá un JSON similar a este:
```json
{
  "month": [
    "ya ha sido tomado"
  ]
}
```

### Actualizar una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "conciliation": {
      "end_balance": "1600.0",
      "memo": "Conciliacion actualizada"
    }
  }' \
  https://app.zauru.com/accounting/conciliations/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "716",
  "zid": "39",
  "entity_id": "180",
  "account_id": "12324",
  "month": "12",
  "year": "2019",
  "start_balance": "5000.0",
  "end_balance": "20000.0",
  "concilied_income": "0.0",
  "concilied_outcome": "0.0",
  "documents_income": "0",
  "documents_outcome": "0",
  "creator_id": "326",
  "updater_id": "326",
  "closed": false,
  "closer_id": null,
  "closed_at": null,
  "memo": null,
  "created_at": "2019-12-12 18:16:25.249128",
  "updated_at": "2019-12-12 18:16:25.249128"
}
```

### Borrar una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/conciliations/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).

### Obtener las partidas para conciliar
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1/conciliate.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "716",
  "zid": "39",
  "entity_id": "180",
  "account_id": "12324",
  "month": "12",
  "year": "2019",
  "start_balance": "5000.0",
  "end_balance": "20000.0",
  "concilied_income": "0.0",
  "concilied_outcome": "0.0",
  "documents_income": "0",
  "documents_outcome": "0",
  "creator_id": "326",
  "updater_id": "326",
  "closed": false,
  "closer_id": null,
  "closed_at": null,
  "memo": null,
  "created_at": "2019-12-12 18:16:25.249128",
  "updated_at": "2019-12-12 18:16:25.249128"
}
```

### Guardar las marcas de conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "entries_id": "1,2,3"
  }' \
  https://app.zauru.com/accounting/conciliations/1/conciliate_action.json
```

### Cerrar una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1/close.json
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

### Des-cerrar una conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1/unclose.json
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

### Generar el reporte de conciliación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/conciliations/1/report.json
```

Esto devolverá un JSON similar a este:
```json
{
  "status": "ok"
}
```
