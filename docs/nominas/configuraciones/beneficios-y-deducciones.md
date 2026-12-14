---
title: "Beneficios y Deducciones de Planilla"
sidebar_label: "Beneficios y Deducciones"
sidebar_position: 3
---

Cuando llega fin de mes y hay que pagar planilla, no todo es salario: quizá un empleado pidió un préstamo que se le descuenta en cuotas, otro se ganó un bono de productividad y a todos les corresponde la cuota del IGSS. Los beneficios y deducciones son justamente eso: las percepciones adicionales al salario (bonos, comisiones extra, viáticos) y las deducciones (préstamos, cuotas sindicales, embargos) que se aplican en la nómina.

Para gestionar beneficios y deducciones:

1. Ir a **"Planillas"**.
2. En **"Configuraciones"**, seleccionar **"Beneficios y Deducciones"**.

<figure>

![Listado de beneficios y deducciones](/img/nominas/configuraciones-de-nomina-4.png)

<figcaption><a href="https://app.zauru.com/payroll/settings/payroll_benefits_deductions">{"https://app.zauru.com/payroll/settings/payroll_benefits_deductions"}</a></figcaption>
</figure>

## Filtros del listado

Cuando su lista ya es larga —IGSS, bonos, préstamos, viáticos—, estos filtros le ayudan a ver solo lo que necesita en cada momento. El listado permite filtrar por ámbito de aplicación:

- **Activos**: todos los beneficios/deducciones activos, sin importar el ámbito (opción predeterminada).
- **Planillas en ciclos normales**: beneficios/deducciones que aplican en nóminas regulares.
- **Planillas fuera de ciclo**: beneficios/deducciones que aplican en nóminas fuera de ciclo (anuales, semestrales, etc.).
- **Tiempo Fuera Personal**: beneficios/deducciones que aplican sobre pagos de tiempo fuera personal.
- **Inactivos**: beneficios/deducciones desactivados.

## Crear un beneficio o deducción

1. Hacer clic en **"Nuevo Beneficio o Deducción de Planilla"**.
2. Completar los campos:

<figure>

![Formulario de nuevo beneficio o deducción](/img/nominas/configuraciones-de-nomina-5.png)

<figcaption><a href="https://app.zauru.com/payroll/settings/payroll_benefits_deductions/new">{"https://app.zauru.com/payroll/settings/payroll_benefits_deductions/new"}</a></figcaption>
</figure>

### Datos generales

- **¿Activa?**: marcar para que el beneficio o deducción esté disponible.
- **Aplica a**: seleccionar el ámbito: **Planillas en ciclos normales**, **Planillas fuera de ciclo** o **Tiempo Fuera Personal**. La inactividad no se elige aquí: se controla con la opción **¿Activa?**.
- **Nombre**: nombre del beneficio o deducción (ej. "Prestamo personal", "Bono de productividad", "IGSS laboral").
- **Aplicar si el salario es mayor o igual a**: umbral de salario mínimo para que aplique. Dejar en blanco para que aplique siempre.
- **Aplicar cuando al cantidad días por semana con Destajos con Bono es**: condición para empleados por destajo, basada en la cantidad de días con destajo que incluyen bonificación.

### Ciclo fuera de nómina

Si el beneficio o deducción aplica fuera de ciclo, configurar el mes de inicio del ciclo:

- **Ciclo ANUAL empieza en el mes de**: seleccionar el mes (1-12).
- **Ciclo SEMESTRAL empieza el mes de**: seleccionar el mes (1-6).
- **Ciclo TRIMESTRAL empieza en el mes de**: seleccionar el mes (1-3).
- **Ciclo BIMENSUAL empieza en el mes de**: seleccionar el mes (1-2).

### Configuración del empleado

- **Porcentaje del Empleado**: porcentaje del salario que se suma (positivo) o resta (negativo) al empleado.
- **Incluir Horas Extras en el Cálculo**: si se marca, el porcentaje se calcula sobre salario + horas extra.
- **Incluir Comisiones de Ventas en el Cálculo**: si se marca, el porcentaje se calcula sobre salario + comisiones.
- **Monto del Empleado**: monto fijo que se suma o resta al empleado.
- **Fórmula para calcular el monto del Empleado**: fórmula personalizada para calcular el monto del empleado.
- **Monto Flexible**: casilla de verificación. Si se marca, el monto del empleado es editable manualmente en cada nómina (campo abierto en la nómina). El formulario lo muestra correctamente como una casilla (sí/no), no como un campo numérico.
- **Deducción del Empleado en Cuenta**: cuenta contable asociada al movimiento del empleado.

### Configuración de la entidad

- **Porcentaje de la Entidad**: porcentaje del salario que la empresa aporta (ej. cuota patronal).
- **Monto de la Entidad**: monto fijo que la empresa aporta.
- **Fórmula para calcular el monto de la Entidad**: fórmula personalizada para calcular el monto de la entidad.
- **Deducción de la Entidad en Cuenta DESDE**: cuenta contable desde donde sale el dinero.
- **Deducción de la Entidad en Cuenta HACIA**: cuenta contable hacia donde va el dinero.

### Terminación de contrato

- **Aplica para el cálculo de indemnización**: si se marca, este beneficio o deducción se incluye en el cálculo de indemnización por despido o renuncia.

3. Hacer clic en **"Crear Beneficio o Deducción de Planilla"**.

## Editar un beneficio o deducción

1. En el listado, hacer clic en el ID del registro (o en el icono del ojo) para abrir el detalle.
2. Hacer clic en **"Editar"**.
3. Modificar los campos necesarios.
4. Hacer clic en **"Actualizar Beneficio o Deducción de Planilla"**.

## Borrar un beneficio o deducción

En el detalle, hacer clic en **"Destruirlo"**. Solo se pueden borrar los beneficios/deducciones que no estén asignados a ningún puesto de trabajo ni se hayan usado en nóminas; el icono de borrar aparece únicamente en esos casos.

## Fórmulas

Si el cálculo que necesita no cabe en un porcentaje ni en un monto fijo, una fórmula personalizada puede resolverlo. Las fórmulas permiten cálculos personalizados para beneficios y deducciones. Se escriben usando la sintaxis de fórmulas del sistema. Las fórmulas se configuran en el módulo de configuración general del sistema, no en el módulo de nóminas. Al crear un beneficio o deducción, se puede seleccionar una fórmula existente.

Con sus beneficios y deducciones configurados, cada nómina los aplicará sola, tanto al empleado como a la empresa. El siguiente paso natural es asignarlos a sus puestos de trabajo, para que cada contrato nuevo los herede sin trabajo extra.

## API (llamadas desde sistemas externos)

### Listar beneficios y deducciones

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "zid": 2,
    "name": "adelanto de bono 14 gerencia",
    "employee_percent": 8.33333,
    "employee_amount": null,
    "creator_id": 3,
    "updater_id": null,
    "entity_id": 3,
    "created_at": "2023-08-15T13:34:13.593Z",
    "updated_at": "2023-08-15T13:34:13.593Z",
    "employee_flexible_amount": false,
    "entity_percent": null,
    "entity_amount": null,
    "employee_account_id": 4,
    "entity_account_from_id": null,
    "apply_on_salary_greater_or_equal_than": null,
    "employee_benefits_deductions_incidents_formula_id": null,
    "entity_benefits_deductions_incidents_formula_id": null,
    "entity_account_to_id": null,
    "apply_on_days_per_week_count_with_bonused_piecework_is": null,
    "include_overtime_in_calculation": false,
    "year_cycle_month_starts": null,
    "semester_cycle_month_starts": null,
    "quarter_cycle_month_starts": null,
    "bimester_cycle_month_starts": null,
    "include_sales_commissions_in_calculation": false,
    "applies_to": "on-cycle",
    "active": true,
    "applies_to_contract_terminations": false
  },
  {
    "id": 5,
    "zid": 6,
    "name": "IRTRA",
    "employee_percent": null,
    "employee_amount": null,
    "creator_id": 3,
    "updater_id": 3,
    "entity_id": 3,
    "created_at": "2021-07-30T20:48:59.008Z",
    "updated_at": "2022-09-01T12:05:25.334Z",
    "employee_flexible_amount": false,
    "entity_percent": 1.0,
    "entity_amount": null,
    "employee_account_id": null,
    "entity_account_from_id": 7,
    "apply_on_salary_greater_or_equal_than": null,
    "employee_benefits_deductions_incidents_formula_id": null,
    "entity_benefits_deductions_incidents_formula_id": null,
    "entity_account_to_id": 8,
    "apply_on_days_per_week_count_with_bonused_piecework_is": null,
    "include_overtime_in_calculation": false,
    "year_cycle_month_starts": null,
    "semester_cycle_month_starts": null,
    "quarter_cycle_month_starts": null,
    "bimester_cycle_month_starts": null,
    "include_sales_commissions_in_calculation": false,
    "applies_to": "on-cycle",
    "active": true,
    "applies_to_contract_terminations": false
  }
]
```

### Ver un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "zid": "11",
  "name": "IGSS (cosecha)",
  "employee_percent": null,
  "employee_amount": null,
  "creator_id": "1",
  "updater_id": "1",
  "entity_id": "733",
  "created_at": "2021-04-21 04:37:08.277786",
  "updated_at": "2021-07-29 22:49:50.479777",
  "employee_flexible_amount": false,
  "entity_percent": null,
  "entity_amount": null,
  "employee_account_id": "49814",
  "entity_account_from_id": "49815",
  "apply_on_salary_greater_or_equal_than": null,
  "employee_benefits_deductions_incidents_formula_id": "3",
  "entity_benefits_deductions_incidents_formula_id": "4",
  "entity_account_to_id": "49830",
  "apply_on_days_per_week_count_with_bonused_piecework_is": null,
  "include_overtime_in_calculation": false,
  "year_cycle_month_starts": null,
  "semester_cycle_month_starts": null,
  "quarter_cycle_month_starts": null,
  "bimester_cycle_month_starts": null,
  "include_sales_commissions_in_calculation": false,
  "applies_to": "on-cycle",
  "active": true,
  "applies_to_contract_terminations": false
}
```

### Obtener estructura para crear un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "zid": "11",
  "name": "IGSS (cosecha)",
  "employee_percent": null,
  "employee_amount": null,
  "creator_id": "1",
  "updater_id": "1",
  "entity_id": "733",
  "created_at": "2021-04-21 04:37:08.277786",
  "updated_at": "2021-07-29 22:49:50.479777",
  "employee_flexible_amount": false,
  "entity_percent": null,
  "entity_amount": null,
  "employee_account_id": "49814",
  "entity_account_from_id": "49815",
  "apply_on_salary_greater_or_equal_than": null,
  "employee_benefits_deductions_incidents_formula_id": "3",
  "entity_benefits_deductions_incidents_formula_id": "4",
  "entity_account_to_id": "49830",
  "apply_on_days_per_week_count_with_bonused_piecework_is": null,
  "include_overtime_in_calculation": false,
  "year_cycle_month_starts": null,
  "semester_cycle_month_starts": null,
  "quarter_cycle_month_starts": null,
  "bimester_cycle_month_starts": null,
  "include_sales_commissions_in_calculation": false,
  "applies_to": "on-cycle",
  "active": true,
  "applies_to_contract_terminations": false
}
```

### Obtener estructura para editar un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "zid": "11",
  "name": "IGSS (cosecha)",
  "employee_percent": null,
  "employee_amount": null,
  "creator_id": "1",
  "updater_id": "1",
  "entity_id": "733",
  "created_at": "2021-04-21 04:37:08.277786",
  "updated_at": "2021-07-29 22:49:50.479777",
  "employee_flexible_amount": false,
  "entity_percent": null,
  "entity_amount": null,
  "employee_account_id": "49814",
  "entity_account_from_id": "49815",
  "apply_on_salary_greater_or_equal_than": null,
  "employee_benefits_deductions_incidents_formula_id": "3",
  "entity_benefits_deductions_incidents_formula_id": "4",
  "entity_account_to_id": "49830",
  "apply_on_days_per_week_count_with_bonused_piecework_is": null,
  "include_overtime_in_calculation": false,
  "year_cycle_month_starts": null,
  "semester_cycle_month_starts": null,
  "quarter_cycle_month_starts": null,
  "bimester_cycle_month_starts": null,
  "include_sales_commissions_in_calculation": false,
  "applies_to": "on-cycle",
  "active": true,
  "applies_to_contract_terminations": false
}
```

### Crear un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "payroll_benefits_deduction": {
      "active": true,
      "applies_to": "on-cycle",
      "name": "IGSS laboral",
      "employee_percent": "4.83",
      "entity_percent": "10.67",
      "employee_account_id": "1",
      "entity_account_from_id": "2",
      "entity_account_to_id": "3"
    }
  }' \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "zid": "11",
  "name": "IGSS (cosecha)",
  "employee_percent": null,
  "employee_amount": null,
  "creator_id": "1",
  "updater_id": "1",
  "entity_id": "733",
  "created_at": "2021-04-21 04:37:08.277786",
  "updated_at": "2021-07-29 22:49:50.479777",
  "employee_flexible_amount": false,
  "entity_percent": null,
  "entity_amount": null,
  "employee_account_id": "49814",
  "entity_account_from_id": "49815",
  "apply_on_salary_greater_or_equal_than": null,
  "employee_benefits_deductions_incidents_formula_id": "3",
  "entity_benefits_deductions_incidents_formula_id": "4",
  "entity_account_to_id": "49830",
  "apply_on_days_per_week_count_with_bonused_piecework_is": null,
  "include_overtime_in_calculation": false,
  "year_cycle_month_starts": null,
  "semester_cycle_month_starts": null,
  "quarter_cycle_month_starts": null,
  "bimester_cycle_month_starts": null,
  "include_sales_commissions_in_calculation": false,
  "applies_to": "on-cycle",
  "active": true,
  "applies_to_contract_terminations": false
}
```

### Actualizar un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "payroll_benefits_deduction": {
      "name": "IGSS laboral actualizado",
      "employee_percent": "4.83"
    }
  }' \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "zid": "11",
  "name": "IGSS (cosecha)",
  "employee_percent": null,
  "employee_amount": null,
  "creator_id": "1",
  "updater_id": "1",
  "entity_id": "733",
  "created_at": "2021-04-21 04:37:08.277786",
  "updated_at": "2021-07-29 22:49:50.479777",
  "employee_flexible_amount": false,
  "entity_percent": null,
  "entity_amount": null,
  "employee_account_id": "49814",
  "entity_account_from_id": "49815",
  "apply_on_salary_greater_or_equal_than": null,
  "employee_benefits_deductions_incidents_formula_id": "3",
  "entity_benefits_deductions_incidents_formula_id": "4",
  "entity_account_to_id": "49830",
  "apply_on_days_per_week_count_with_bonused_piecework_is": null,
  "include_overtime_in_calculation": false,
  "year_cycle_month_starts": null,
  "semester_cycle_month_starts": null,
  "quarter_cycle_month_starts": null,
  "bimester_cycle_month_starts": null,
  "include_sales_commissions_in_calculation": false,
  "applies_to": "on-cycle",
  "active": true,
  "applies_to_contract_terminations": false
}
```

### Borrar un beneficio o deducción

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/payroll/settings/payroll_benefits_deductions/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
