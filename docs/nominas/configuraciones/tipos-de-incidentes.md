---
title: "Tipos de incidentes"
sidebar_label: "Tipos de incidentes"
sidebar_position: 5
---

Cuando alguien llega tarde o falta, el descuento no se inventa en el momento: se calcula según el tipo de incidente que usted configuró. Los tipos de incidentes definen esas categorías (llegadas tarde, ausencias, faltas) y cómo se calcula el descuento para cada tipo, ya sea por monto fijo, porcentaje o fórmula.

Para gestionar tipos de incidentes:

1. Ir a **"Planillas"**.
2. En **"Configuraciones"**, seleccionar **"Tipos de incidentes"**.

## Crear un tipo de incidente

1. Hacer clic en **"Nuevo Tipo de incidente"**.
2. Completar los campos:

<figure>

![Formulario de nuevo tipo de incidente](/img/nominas/configuraciones-de-nomina-7.png)

<figcaption><a href="https://app.zauru.com/payroll/settings/incident_types/new">{"https://app.zauru.com/payroll/settings/incident_types/new"}</a></figcaption>
</figure>

- **¿Activa?**: seleccionar "Si" para que el tipo esté disponible.
- **Categoría**: clasificación del tipo de incidente.
- **Código**: código corto opcional para identificar el tipo.
- **Nombre**: nombre del tipo (ej. "Llegada tarde", "Ausencia injustificada").
- **Deducción como Días de Tiempo Fuera Personal**: cantidad de días de tiempo fuera personal que descuenta el incidente. Si se llena, el incidente descuenta días del saldo del empleado y se ocultan los demás modos de descuento.
- **Deducción flexible por incidente**: si se marca, el monto del descuento es editable manualmente en cada incidente.
- **Deducción como monto fijo**: monto fijo a descontar por cada incidente.
- **Deducción de Monto Fijo en Cuenta**: cuenta donde se registra el descuento por monto fijo.
- **Deducción como porcentaje del salario base**: porcentaje del salario a descontar.
- **Fórmula para la deducción**: formula personalizada para calcular el descuento.
- **Deducción en porcentaje o fórmula en Cuenta**: cuenta donde se registra el descuento por porcentaje o fórmula.
- **Descripción**: descripción opcional del tipo de incidente.

3. Hacer clic en **"Crear Tipo de Incidente"**.

## Editar y borrar tipos de incidentes

Similar a las demás configuraciones: desde el detalle del tipo de incidente, usar los botones **"Editar"** y **"Destruirlo"**.

Con los tipos configurados, registrar una llegada tarde o un adelanto de salario será cuestión de segundos: el sistema sabrá cuánto descontar y a qué cuenta. El paso siguiente es registrar los incidentes del día a día, para que aparezcan descontados en la próxima nómina.

## API (llamadas desde sistemas externos)

### Listar tipos de incidentes

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/incident_types.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "active": true,
    "zid": 1,
    "code": "",
    "name": "adelanto de salario",
    "category": "",
    "deduction_as_pto_days": null,
    "deduction_amount": "-1000.0",
    "deduction_percent": null,
    "flexible_deduction_per_incident": true,
    "description": "",
    "account_for_percent_id": null,
    "creator_id": 2,
    "updater_id": null,
    "entity_id": 2,
    "created_at": "2021-07-31T16:36:22.528Z",
    "updated_at": "2021-07-31T16:36:22.528Z",
    "benefits_deductions_incidents_formula_id": null,
    "account_for_amount_id": 3
  },
  {
    "id": 4,
    "active": true,
    "zid": 2,
    "code": "",
    "name": "cobro por adelanto de salario",
    "category": "",
    "deduction_as_pto_days": null,
    "deduction_amount": "-425.0",
    "deduction_percent": null,
    "flexible_deduction_per_incident": true,
    "description": "",
    "account_for_percent_id": null,
    "creator_id": 5,
    "updater_id": null,
    "entity_id": 2,
    "created_at": "2021-12-22T20:29:34.398Z",
    "updated_at": "2021-12-22T20:29:34.398Z",
    "benefits_deductions_incidents_formula_id": null,
    "account_for_amount_id": 3
  }
]
```

### Ver un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/incident_types/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "34",
  "active": true,
  "zid": "9",
  "code": null,
  "name": "PAGO UNIFORMES ADMON.",
  "category": null,
  "deduction_as_pto_days": null,
  "deduction_amount": null,
  "deduction_percent": null,
  "flexible_deduction_per_incident": true,
  "description": null,
  "account_for_percent_id": null,
  "creator_id": "239",
  "updater_id": null,
  "entity_id": "4",
  "created_at": "2022-06-16 15:28:59.740629",
  "updated_at": "2022-06-16 15:28:59.740629",
  "benefits_deductions_incidents_formula_id": null,
  "account_for_amount_id": "21120"
}
```

### Obtener estructura para crear un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/incident_types/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "active": true,
  "zid": null,
  "code": null,
  "name": null,
  "category": null,
  "deduction_as_pto_days": null,
  "deduction_amount": null,
  "deduction_percent": null,
  "flexible_deduction_per_incident": false,
  "description": null,
  "account_for_percent_id": null,
  "creator_id": null,
  "updater_id": null,
  "entity_id": 1,
  "created_at": null,
  "updated_at": null,
  "benefits_deductions_incidents_formula_id": null,
  "account_for_amount_id": null
}
```

### Obtener estructura para editar un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/incident_types/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "34",
  "active": true,
  "zid": "9",
  "code": null,
  "name": "PAGO UNIFORMES ADMON.",
  "category": null,
  "deduction_as_pto_days": null,
  "deduction_amount": null,
  "deduction_percent": null,
  "flexible_deduction_per_incident": true,
  "description": null,
  "account_for_percent_id": null,
  "creator_id": "239",
  "updater_id": null,
  "entity_id": "4",
  "created_at": "2022-06-16 15:28:59.740629",
  "updated_at": "2022-06-16 15:28:59.740629",
  "benefits_deductions_incidents_formula_id": null,
  "account_for_amount_id": "21120"
}
```

### Crear un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "incident_type": {
      "active": true,
      "name": "Llegada tarde",
      "category": "Puntualidad",
      "deduction_amount": "25.00",
      "account_for_amount_id": "1"
    }
  }' \
  https://app.zauru.com/payroll/settings/incident_types.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "34",
  "active": true,
  "zid": "9",
  "code": null,
  "name": "PAGO UNIFORMES ADMON.",
  "category": null,
  "deduction_as_pto_days": null,
  "deduction_amount": null,
  "deduction_percent": null,
  "flexible_deduction_per_incident": true,
  "description": null,
  "account_for_percent_id": null,
  "creator_id": "239",
  "updater_id": null,
  "entity_id": "4",
  "created_at": "2022-06-16 15:28:59.740629",
  "updated_at": "2022-06-16 15:28:59.740629",
  "benefits_deductions_incidents_formula_id": null,
  "account_for_amount_id": "21120"
}
```

### Actualizar un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "incident_type": {
      "name": "Llegada tarde actualizado",
      "deduction_amount": "30.00"
    }
  }' \
  https://app.zauru.com/payroll/settings/incident_types/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "34",
  "active": true,
  "zid": "9",
  "code": null,
  "name": "PAGO UNIFORMES ADMON.",
  "category": null,
  "deduction_as_pto_days": null,
  "deduction_amount": null,
  "deduction_percent": null,
  "flexible_deduction_per_incident": true,
  "description": null,
  "account_for_percent_id": null,
  "creator_id": "239",
  "updater_id": null,
  "entity_id": "4",
  "created_at": "2022-06-16 15:28:59.740629",
  "updated_at": "2022-06-16 15:28:59.740629",
  "benefits_deductions_incidents_formula_id": null,
  "account_for_amount_id": "21120"
}
```

### Borrar un tipo de incidente

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/payroll/settings/incident_types/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
