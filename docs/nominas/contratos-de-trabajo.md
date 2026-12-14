---
title: "Contratos de Trabajo"
sidebar_label: "Contratos de Trabajo"
sidebar_position: 2
---

Cuando contrata a alguien —o cuando llega el momento de liquidarlo—, el contrato de trabajo es el documento que une todo: el empleado con su puesto, su salario por hora, su método de pago y sus días de tiempo fuera personal. Aquí aprenderá a crearlo, consultarlo, terminarlo y a revisar los cálculos de liquidación que el sistema genera al cerrar la relación laboral.

## Listado de contratos

Para acceder al listado de contratos:

1. Ir a **"Planillas"**.
2. Seleccionar **"Contratos de Trabajo"**.

El listado muestra todos los contratos con su estado (activo, terminado) y permite filtrar por:

<figure>

![Listado de contratos de trabajo con filtros por agencia y estado](/img/nominas/contratos-de-trabajo-1.png)

<figcaption><a href="https://app.zauru.com/payroll/work_contracts">{"https://app.zauru.com/payroll/work_contracts"}</a></figcaption>
</figure>

- **Locación**: filtrar contratos por la agencia (locación) del empleado. Se muestra cuando el usuario tiene el permiso para filtrar por agencia.
- **"Todos"**, **"Activos"** y **"Terminados"**: filtrar por el estado del contrato.

Cada fila muestra el ID, el estado, el empleado, la referencia, el puesto de trabajo, el tipo de contrato (jornal o destajo), el término del contrato, la frecuencia del pago de salario, los beneficios o deducciones predeterminadas, la hora diaria ordinaria, el método de pago predefinido para la nómina, la fecha de inicio, la fecha de terminación del contrato y la locación.

## Crear un contrato de trabajo

1. En el listado de contratos, hacer clic en **"Nuevo Contrato de Trabajo"**.
2. Completar los campos:

<figure>

![Formulario de nuevo contrato de trabajo con datos básicos, pago y tiempo fuera personal](/img/nominas/contratos-de-trabajo-2.png)

<figcaption><a href="https://app.zauru.com/payroll/work_contracts/new">{"https://app.zauru.com/payroll/work_contracts/new"}</a></figcaption>
</figure>

### Datos básicos

- **¿Activa?**: seleccionar "Si" para que el contrato esté vigente.
- **Contrato de trabajo #**: numero o codigo identificador del contrato. Si se deja vacio, el sistema lo genera automaticamente con la Numeración Automática de Documentos.
- **Empleado**: seleccionar el empleado a contratar.
- **Referencia**: texto descriptivo para identificar el contrato en listados.
- **Puesto de Trabajo**: seleccionar el puesto que ocupara el empleado.
- **Término del Contrato de Trabajo**: clasificacion del contrato (tiempo indefinido, plazo fijo, etc.). Si el término es de plazo fijo, también se solicita la **Fecha de terminación del contrato**.
- **Fecha de inicio**: fecha en que el empleado inicia labores.

### Datos de pago

- **Método de pago predefinido para la nómina**: método de pago que se usará para pagar al empleado en las nóminas. Se puede cambiar antes de pagar la planilla.
- **Hora Diaria Ordinaria**: tarifa por hora de trabajo ordinario. En el detalle del contrato, el sistema muestra su equivalente mensual (hora × 8 × días del año / 12).
- **Hora Diurna Extraordinaria**: tarifa por hora extra diurna.
- **Hora Nocturna Extraordinaria**: tarifa por hora extra nocturna.
- **Bonificación-Incentivo (Decreto 78-89) Mensual**: monto mensual de bonificacion obligatoria (ej. Q250.00 en Guatemala, ajustado según la frecuencia de pago).
- **Descontar inasistencias (injustificadas o justificadas) proporcionalmente de la Bonificación-Incentivo (Decreto 78-89) Mensual**: si se marca, los días de tiempo fuera personal no se consideran como días laborados para el cálculo de la bonificación. Si no se marca, los días de tiempo fuera personal cuentan como laborados para la bonificación.

### Tiempo Fuera Personal

- **Días de tiempo fuera personal por año**: cantidad de días de vacaciones o tiempo fuera personal que el empleado acumula por año.
- **Agregar los días de tiempo fuera personal en año vencido**: si se marca, el saldo de tiempo fuera personal del nuevo año se agrega al cumplir el aniversario laboral. Si no se marca, se agrega al inicio del año calendario.

### Contrato firmado

- **PDF**: opcional, adjuntar el archivo PDF del contrato firmado por el empleado y la empresa.

3. Hacer clic en **"Crear Contrato de Trabajo"**.

Al guardar el contrato, el sistema automaticamente:
- Toma los beneficios y deducciones configurados en el puesto de trabajo para aplicarlos en las nóminas del empleado.
- Crea el saldo de tiempo fuera personal del empleado.

## Importar contratos de trabajo

Desde **Planillas → Contratos de Trabajo**, abra la opción de importación que corresponda:

- **Importar contratos** (`work_contracts`): para empleados que ya existen en Zauru. Identifique al empleado en cada fila por su número de identificación (`employee_id_number`), ZID (`employee_zid`) o ID interno (`employee_id`).
- **Importar empleados y contratos de trabajo** (`employee_work_contracs`): para cargar un empleado nuevo con los datos de su contrato en una sola fila. Use la plantilla de este tipo, que incluye campos como puesto, fecha de inicio, tarifas por hora, método de pago, término del contrato y configuración de tiempo fuera personal.

Adjunte el archivo XLSX o CSV, asigne las columnas y siga los pasos de validación e importación de [Importaciones de Datos](../primeros-pasos/importaciones-de-datos.md). Al terminar, verifique en el listado de contratos que se hayan creado los registros correspondientes.

## Ver detalle de un contrato

En el listado de contratos, hacer clic en el ID del contrato (o en el icono del ojo) para ver el detalle completo:

<figure>

![Detalle de un contrato de trabajo con información y beneficios del puesto](/img/nominas/contratos-de-trabajo-3.png)

<figcaption><a href="https://app.zauru.com/payroll/work_contracts/1">{"https://app.zauru.com/payroll/work_contracts/1"}</a></figcaption>
</figure>

### Información básica

Muestra el ID, estado (activo con icono verde, inactivo con icono rojo), numero de contrato, empleado, referencia, término del contrato de trabajo, fecha de inicio y fecha de cierre.

### Puesto de Trabajo

Muestra el puesto asignado con su tipo de contrato, frecuencia de pago y horas de trabajo.

Incluye una tabla con los **"Beneficios o Deducciones Predeterminadas"** que se heredaron del puesto de trabajo al crear el contrato. Cada fila muestra:

- Nombre del beneficio/deduccion.
- Condicion de salario minimo para aplicar.
- Monto empleado y cuenta contable del empleado.
- Monto entidad y cuenta contable de la entidad.

### Pago

Muestra el método de pago predefinido para la nómina, los salarios por hora (ordinario, extraordinario diurno, extraordinario nocturno), la bonificación mensual y la configuración de descuento de tiempo fuera personal en bonificación.

### Tiempo Fuera Personal

Muestra los días de tiempo fuera personal por año y si el saldo se agrega en aniversario o en año calendario.

### Terminación de Contrato de Trabajo

Si el contrato ha sido terminado, muestra una seccion con fondo rojo que incluye:

- Fecha de terminacion.
- Tipo de terminacion (despido o renuncia).
- Razon de la terminacion.
- Enlace al detalle de la terminacion con los calculos de liquidacion.

### Contrato firmado

Si se adjunto un PDF del contrato firmado, muestra un enlace para descargarlo.

## Editar un contrato de trabajo

1. En el detalle del contrato, hacer clic en **"Editar"**.
2. El formulario muestra los mismos campos que al crear, con los valores actuales.
3. Modificar los campos necesarios.
4. Hacer clic en **"Actualizar Contrato de Trabajo"**.

## Terminar un contrato de trabajo

1. En el detalle del contrato, hacer clic en **"Terminar relación laboral"** (icono de bandera).
2. Completar los campos de terminación:

<figure>

![Formulario de terminación de contrato de trabajo](/img/nominas/contratos-de-trabajo-5.png)

<figcaption><a href="https://app.zauru.com/payroll/work_contracts/1/work_contract_terminations/new">{"https://app.zauru.com/payroll/work_contracts/1/work_contract_terminations/new"}</a></figcaption>
</figure>

- **Tipo de Terminación de Contrato**: seleccionar entre **"Despido"** o **"Renuncia"**.
- **Fecha de terminación del contrato**: fecha en que finaliza la relación laboral.
- **Fecha de notificación**: fecha en que se notificó la terminación (opcional).
- **Razón**: descripción del motivo de la terminación.
- **PDF**: adjuntar la carta de renuncia o la liquidación firmada (opcional).

3. Hacer clic en **"Crear Terminación de Contrato de Trabajo"**.

Al guardar, el sistema **desactiva automáticamente al empleado** (además de cerrar el contrato). Si posteriormente se revierte la terminación, el empleado y el contrato se reactivan.

El sistema automáticamente calcula la liquidación basándose en:

- **Promedio de salario mensual**: calculado a partir de la cantidad de nóminas recientes configurada en las configuraciones generales.
- **Indemnización**: porcentaje del promedio de salario mensual configurado para el tipo de terminación.
- **Días pendientes de tiempo fuera personal**: cálculo del valor de los días de tiempo fuera personal no gozados, según el porcentaje configurado para el tipo de terminación.

El detalle de la terminación muestra estos cálculos discriminados y el total de la liquidación:

<figure>

![Detalle de liquidación al terminar un contrato](/img/nominas/contratos-de-trabajo-4.png)

<figcaption><a href="https://app.zauru.com/payroll/work_contracts/1/edit">{"https://app.zauru.com/payroll/work_contracts/1/edit"}</a></figcaption>
</figure>

- **Indemnización (Severance Pay)**: salario ordinario, salario extra y, de corresponder, comisiones de ventas y beneficios/deducciones en ciclo del primer mes, resaltados en rojo.
- **Nómina final (último pago)**: muestra los días aplicables, salario, salario extra, salario de turno nocturno, bonificación mensual y beneficios/deducciones del periodo final, con el total del último pago. Si la configuración de "Manejo de nómina al terminar un contrato de trabajo" indica liquidar en la terminación, ese total se resalta en rojo y forma parte de la liquidación; si indica incluirlo en la próxima nómina, el detalle solo muestra un aviso de que el empleado se incluye en la siguiente nómina y el total no se resalta.
- **Beneficios fuera de ciclo pendientes**: lista de beneficios/deducciones fuera de ciclo que aún no se han pagado, con su monto.
- **Tiempo fuera personal pendiente**: días pendientes, monto del tiempo fuera personal y bonificación asociada, más el total de la liquidación.
- **Partidas contables asociadas**: las entradas contables generadas por la liquidación (indemnización, tiempo fuera personal, etc.), con enlace a cada asiento.

El comportamiento del último pago y la contabilización se controlan en **"Configuraciones"**, sección **"Manejo de nómina al terminar un contrato de trabajo"**.

## Borrar un contrato de trabajo

En el detalle del contrato, hacer clic en **"Destruirlo"**. Solo se pueden borrar contratos cuyo empleado no tenga nóminas ni destajos asociados y que no tengan una terminación de contrato registrada.

## Imprimir un contrato de trabajo

En el detalle del contrato, hacer clic en **"Imprimir como …"** o **"Descargar PDF como …"** (hay un botón por cada plantilla de impresión disponible) para generar una versión imprimible del contrato con esa plantilla. El sistema soporta múltiples plantillas de impresión para contratos de trabajo.

Con los contratos registrados, el sistema ya sabe cuánto pagar a cada empleado, cuánto bonificarle y qué descontarle en cada nómina. Si alguien deja la empresa, termine su contrato y revise la liquidación calculada; si no, siga con las nóminas cuando llegue la fecha de pago.

## API (llamadas desde sistemas externos)

### Listar contratos de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contracts.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "zid": 2,
    "active": true,
    "reference": "",
    "job_position_id": 3,
    "contract_payment_type_id": 4,
    "hourly_salary_ordinary": 41.0958904,
    "hourly_salary_extraordinary": 41.0958904,
    "hourly_salary_night_shift": 61.6438356,
    "start_date": "2023-01-01",
    "close_date": null,
    "closer_id": null,
    "closed_at": null,
    "pdf": {
      "url": null,
      "thumbnail": {
        "url": null
      }
    },
    "employee_id": 5,
    "creator_id": 4,
    "updater_id": 6,
    "entity_id": 4,
    "created_at": "2023-01-06T20:08:19.929Z",
    "updated_at": "2026-04-30T15:08:15.702Z",
    "default_payroll_payment_method_id": 7,
    "contract_term_type_id": 5,
    "personal_time_off_days_per_year": 15,
    "personal_time_off_add_year_balance_on_year_due": true,
    "id_number": null,
    "monthly_mandatory_bonus": "0.0",
    "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
    "closed": false,
    "termination_date": null
  },
  {
    "id": 8,
    "zid": 9,
    "active": false,
    "reference": "",
    "job_position_id": 10,
    "contract_payment_type_id": 4,
    "hourly_salary_ordinary": 25.68493,
    "hourly_salary_extraordinary": 38.5274,
    "hourly_salary_night_shift": null,
    "start_date": "2021-12-01",
    "close_date": "2023-05-18",
    "closer_id": null,
    "closed_at": null,
    "pdf": {
      "url": null,
      "thumbnail": {
        "url": null
      }
    },
    "employee_id": 11,
    "creator_id": 5,
    "updater_id": 4,
    "entity_id": 4,
    "created_at": "2021-12-15T12:48:45.865Z",
    "updated_at": "2022-12-19T17:26:00.578Z",
    "default_payroll_payment_method_id": 9,
    "contract_term_type_id": 5,
    "personal_time_off_days_per_year": 15,
    "personal_time_off_add_year_balance_on_year_due": true,
    "id_number": null,
    "monthly_mandatory_bonus": "0.0",
    "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
    "closed": true,
    "termination_date": null
  }
]
```

### Crear un contrato de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "work_contract": {
      "active": true,
      "employee_id": "1",
      "reference": "Contrato de prueba",
      "job_position_id": "1",
      "contract_term_type_id": "1",
      "start_date": "2024-01-01",
      "default_payroll_payment_method_id": "1",
      "hourly_salary_ordinary": "50.0",
      "hourly_salary_extraordinary": "75.0",
      "hourly_salary_night_shift": "100.0",
      "monthly_mandatory_bonus": "250.0",
      "personal_time_off_days_per_year": "15"
    }
  }' \
  https://app.zauru.com/payroll/work_contracts.json
```

Esto devolverá un JSON similar a este:
```json
{
  "job_position": [
    "no puede estar en blanco"
  ],
  "active": [
    "ya ha sido tomado"
  ]
}
```

### Ver un contrato de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contracts/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2617",
  "zid": "1040",
  "active": false,
  "reference": null,
  "job_position_id": "22",
  "contract_payment_type_id": "1",
  "hourly_salary_ordinary": "0",
  "hourly_salary_extraordinary": null,
  "hourly_salary_night_shift": null,
  "start_date": "2021-09-29",
  "close_date": null,
  "closer_id": null,
  "closed_at": null,
  "pdf": null,
  "employee_id": "9576",
  "creator_id": "2013",
  "updater_id": "2013",
  "entity_id": "802",
  "created_at": "2021-10-07 21:59:19.753293",
  "updated_at": "2022-05-04 18:42:25.926959",
  "default_payroll_payment_method_id": "3",
  "contract_term_type_id": "1",
  "personal_time_off_days_per_year": "15",
  "personal_time_off_add_year_balance_on_year_due": true,
  "id_number": null,
  "monthly_mandatory_bonus": "0.00",
  "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
  "closed": false,
  "termination_date": null
}
```

### Terminar un contrato de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "work_contract_termination": {
      "termination_date": "2024-12-31",
      "termination_type": 1,
      "reason": "Reestructuracion de personal"
    }
  }' \
  https://app.zauru.com/payroll/work_contracts/1/work_contract_terminations.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "zid": "1",
  "entity_id": "381",
  "termination_date": "2022-07-31",
  "notification_date": null,
  "reason": null,
  "termination_type": "1",
  "pdf": null,
  "work_contract_id": "2933",
  "terminator_id": "2082",
  "approver_id": null,
  "approved": false,
  "years_worked": "3.22",
  "base_monthly_salary": "4000.000000",
  "salary_pay": "12880.000000",
  "base_monthly_overtime_salary": "52.420000",
  "overtime_salary_pay": "168.790000",
  "base_monthly_sales_commissions": "0.000000",
  "sales_commissions_pay": "0.000000",
  "base_monthly_applicable_on_cycle_benefits_deductions_amounts": "{}",
  "base_monthly_applicable_on_cycle_benefits_deductions_ids": "{}",
  "applicable_on_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_ids": "{}",
  "pending_personal_time_off_days": "0",
  "pending_personal_time_off_amount_pay": "0",
  "pending_personal_time_off_bonus_amount_pay": "0",
  "total_severance_pay": "0",
  "created_at": "2023-03-30 20:06:26.410759",
  "updated_at": "2023-03-30 20:06:26.410759"
}
```

### Ver una terminacion de contrato

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contract_terminations/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "zid": "1",
  "entity_id": "381",
  "termination_date": "2022-07-31",
  "notification_date": null,
  "reason": null,
  "termination_type": "1",
  "pdf": null,
  "work_contract_id": "2933",
  "terminator_id": "2082",
  "approver_id": null,
  "approved": false,
  "years_worked": "3.22",
  "base_monthly_salary": "4000.000000",
  "salary_pay": "12880.000000",
  "base_monthly_overtime_salary": "52.420000",
  "overtime_salary_pay": "168.790000",
  "base_monthly_sales_commissions": "0.000000",
  "sales_commissions_pay": "0.000000",
  "base_monthly_applicable_on_cycle_benefits_deductions_amounts": "{}",
  "base_monthly_applicable_on_cycle_benefits_deductions_ids": "{}",
  "applicable_on_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_ids": "{}",
  "pending_personal_time_off_days": "0",
  "pending_personal_time_off_amount_pay": "0",
  "pending_personal_time_off_bonus_amount_pay": "0",
  "total_severance_pay": "0",
  "created_at": "2023-03-30 20:06:26.410759",
  "updated_at": "2023-03-30 20:06:26.410759"
}
```

### Obtener estructura para una nueva terminacion de contrato

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contracts/1/work_contract_terminations/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "zid": "1",
  "entity_id": "381",
  "termination_date": "2022-07-31",
  "notification_date": null,
  "reason": null,
  "termination_type": "1",
  "pdf": null,
  "work_contract_id": "2933",
  "terminator_id": "2082",
  "approver_id": null,
  "approved": false,
  "years_worked": "3.22",
  "base_monthly_salary": "4000.000000",
  "salary_pay": "12880.000000",
  "base_monthly_overtime_salary": "52.420000",
  "overtime_salary_pay": "168.790000",
  "base_monthly_sales_commissions": "0.000000",
  "sales_commissions_pay": "0.000000",
  "base_monthly_applicable_on_cycle_benefits_deductions_amounts": "{}",
  "base_monthly_applicable_on_cycle_benefits_deductions_ids": "{}",
  "applicable_on_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_amounts_pay": "{}",
  "off_cycle_benefits_deductions_ids": "{}",
  "pending_personal_time_off_days": "0",
  "pending_personal_time_off_amount_pay": "0",
  "pending_personal_time_off_bonus_amount_pay": "0",
  "total_severance_pay": "0",
  "created_at": "2023-03-30 20:06:26.410759",
  "updated_at": "2023-03-30 20:06:26.410759"
}
```

### Eliminar una terminacion de contrato

Revierta la terminacion y devuelve el contrato a estado activo.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/payroll/work_contract_terminations/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).

### Obtener estructura para crear un contrato

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contracts/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "active": true,
  "reference": null,
  "job_position_id": null,
  "contract_payment_type_id": 1,
  "hourly_salary_ordinary": null,
  "hourly_salary_extraordinary": null,
  "hourly_salary_night_shift": null,
  "start_date": null,
  "close_date": null,
  "closer_id": null,
  "closed_at": null,
  "pdf": {
    "url": null,
    "thumbnail": {
      "url": null
    }
  },
  "employee_id": null,
  "creator_id": null,
  "updater_id": null,
  "entity_id": 2,
  "created_at": null,
  "updated_at": null,
  "default_payroll_payment_method_id": null,
  "contract_term_type_id": 1,
  "personal_time_off_days_per_year": 15,
  "personal_time_off_add_year_balance_on_year_due": true,
  "id_number": null,
  "monthly_mandatory_bonus": "0.0",
  "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
  "closed": false,
  "termination_date": null
}
```

### Obtener estructura para editar un contrato

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/work_contracts/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2617",
  "zid": "1040",
  "active": false,
  "reference": null,
  "job_position_id": "22",
  "contract_payment_type_id": "1",
  "hourly_salary_ordinary": "0",
  "hourly_salary_extraordinary": null,
  "hourly_salary_night_shift": null,
  "start_date": "2021-09-29",
  "close_date": null,
  "closer_id": null,
  "closed_at": null,
  "pdf": null,
  "employee_id": "9576",
  "creator_id": "2013",
  "updater_id": "2013",
  "entity_id": "802",
  "created_at": "2021-10-07 21:59:19.753293",
  "updated_at": "2022-05-04 18:42:25.926959",
  "default_payroll_payment_method_id": "3",
  "contract_term_type_id": "1",
  "personal_time_off_days_per_year": "15",
  "personal_time_off_add_year_balance_on_year_due": true,
  "id_number": null,
  "monthly_mandatory_bonus": "0.00",
  "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
  "closed": false,
  "termination_date": null
}
```

### Actualizar un contrato de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "work_contract": {
      "reference": "Contrato actualizado",
      "hourly_salary_ordinary": "55.0",
      "monthly_mandatory_bonus": "250.0"
    }
  }' \
  https://app.zauru.com/payroll/work_contracts/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "2617",
  "zid": "1040",
  "active": false,
  "reference": null,
  "job_position_id": "22",
  "contract_payment_type_id": "1",
  "hourly_salary_ordinary": "0",
  "hourly_salary_extraordinary": null,
  "hourly_salary_night_shift": null,
  "start_date": "2021-09-29",
  "close_date": null,
  "closer_id": null,
  "closed_at": null,
  "pdf": null,
  "employee_id": "9576",
  "creator_id": "2013",
  "updater_id": "2013",
  "entity_id": "802",
  "created_at": "2021-10-07 21:59:19.753293",
  "updated_at": "2022-05-04 18:42:25.926959",
  "default_payroll_payment_method_id": "3",
  "contract_term_type_id": "1",
  "personal_time_off_days_per_year": "15",
  "personal_time_off_add_year_balance_on_year_due": true,
  "id_number": null,
  "monthly_mandatory_bonus": "0.00",
  "exclude_personal_time_off_in_mandatory_bonus_calculation": true,
  "closed": false,
  "termination_date": null
}
```

### Borrar un contrato de trabajo

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/payroll/work_contracts/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
