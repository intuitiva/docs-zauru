---
title: "Métodos de Pago para la Planilla"
sidebar_label: "Métodos de Pago"
sidebar_position: 4
---

Cuando paga planilla, cada empleado puede recibir su dinero por depósito bancario, efectivo o cheque, y cada forma de pago necesita sus cuentas contables para que la contabilidad cuadre. Los métodos de pago definen esas cuentas, tanto para pagos individuales como para el pago consolidado de toda la nómina.

Para gestionar métodos de pago:

1. Ir a **"Planillas"**.
2. En **"Configuraciones"**, seleccionar **"Métodos de Pago"**.

## Crear un método de pago

1. Hacer clic en **"Nuevo Método de Pago para la Planilla"**.
2. Completar los campos:

<figure>

![Formulario de nuevo método de pago](/img/nominas/configuraciones-de-nomina-6.png)

<figcaption><a href="https://app.zauru.com/payroll/settings/payroll_payment_methods/new">{"https://app.zauru.com/payroll/settings/payroll_payment_methods/new"}</a></figcaption>
</figure>

- **¿Activa?**: marcar para que el método de pago esté disponible.
- **Nombre**: nombre descriptivo del método (ej. "Depósito bancario", "Efectivo", "Cheque").
- **Cuenta DESDE para transacción por empleado**: cuenta contable de la transacción que se genera por cada empleado. Es obligatoria.
- **Cuenta DESDE para transacción por método de pago para nómina**: cuenta contable de la transacción consolidada que se genera al pagar la nómina con este método. Es opcional; si se deja en blanco, se usa la cuenta por empleado.

3. Hacer clic en **"Crear Método de Pago de Planilla"**.

## Asignar un método de pago a un contrato

Cada contrato de trabajo puede tener un método de pago por defecto. El método de pago se selecciona al crear o editar el contrato de trabajo, en el campo **"Método de pago predefinido para la nómina"**.

Con los métodos de pago definidos, cada contrato puede traer el suyo por defecto y las nóminas sabrán a qué cuentas contables mover el dinero. El siguiente paso es configurar los puestos de trabajo, para que cada contrato nuevo herede la configuración correcta desde el primer día.

## API (llamadas desde sistemas externos)

### Listar métodos de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_payment_methods.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 2,
    "zid": 1,
    "active": true,
    "name": "transferencia G&T",
    "payroll_account_id": 1,
    "creator_id": 2,
    "updater_id": null,
    "entity_id": 2,
    "created_at": "2021-05-01T00:18:28.405Z",
    "updated_at": "2021-05-01T00:18:28.405Z",
    "payroll_run_account_id": null
  },
  {
    "id": 3,
    "zid": 2,
    "active": true,
    "name": "transferencia ACH",
    "payroll_account_id": 1,
    "creator_id": 2,
    "updater_id": null,
    "entity_id": 2,
    "created_at": "2021-08-31T21:21:03.141Z",
    "updated_at": "2021-08-31T21:21:03.141Z",
    "payroll_run_account_id": null
  }
]
```

### Ver un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_payment_methods/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2",
  "zid": "1",
  "active": true,
  "name": "transferencia G&T",
  "payroll_account_id": "13701",
  "creator_id": "2",
  "updater_id": null,
  "entity_id": "2",
  "created_at": "2021-05-01 00:18:28.405869",
  "updated_at": "2021-05-01 00:18:28.405869",
  "payroll_run_account_id": null
}
```

### Obtener estructura para crear un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_payment_methods/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "active": true,
  "name": null,
  "payroll_account_id": null,
  "creator_id": null,
  "updater_id": null,
  "entity_id": 1,
  "created_at": null,
  "updated_at": null,
  "payroll_run_account_id": null
}
```

### Obtener estructura para editar un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_payment_methods/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2",
  "zid": "1",
  "active": true,
  "name": "transferencia G&T",
  "payroll_account_id": "13701",
  "creator_id": "2",
  "updater_id": null,
  "entity_id": "2",
  "created_at": "2021-05-01 00:18:28.405869",
  "updated_at": "2021-05-01 00:18:28.405869",
  "payroll_run_account_id": null
}
```

### Crear un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "payroll_payment_method": {
      "active": true,
      "name": "Deposito bancario",
      "payroll_account_id": "1",
      "payroll_run_account_id": "2"
    }
  }' \
  https://app.zauru.com/payroll/settings/payroll_payment_methods.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2",
  "zid": "1",
  "active": true,
  "name": "transferencia G&T",
  "payroll_account_id": "13701",
  "creator_id": "2",
  "updater_id": null,
  "entity_id": "2",
  "created_at": "2021-05-01 00:18:28.405869",
  "updated_at": "2021-05-01 00:18:28.405869",
  "payroll_run_account_id": null
}
```

### Actualizar un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "payroll_payment_method": {
      "name": "Deposito bancario actualizado"
    }
  }' \
  https://app.zauru.com/payroll/settings/payroll_payment_methods/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2",
  "zid": "1",
  "active": true,
  "name": "transferencia G&T",
  "payroll_account_id": "13701",
  "creator_id": "2",
  "updater_id": null,
  "entity_id": "2",
  "created_at": "2021-05-01 00:18:28.405869",
  "updated_at": "2021-05-01 00:18:28.405869",
  "payroll_run_account_id": null
}
```

### Borrar un método de pago

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/payroll/settings/payroll_payment_methods/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
