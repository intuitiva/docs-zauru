---
title: "Presupuestos mensuales"
sidebar_label: "Presupuestos mensuales"
sidebar_position: 21
---

Si quiere ponerse un límite de gastos para el mes, controlar cuánto se invierte en un proyecto o saber qué áreas se están pasando del presupuesto antes de que sea tarde, esta guía es para usted. Conviene crear el presupuesto a inicios de mes, antes de que empiecen los gastos, y revisarlo conforme avanzan las compras. Existen tres tipos de presupuestos en Zauru, y cada uno controla los gastos e ingresos desde un enfoque distinto.

## Tipos de presupuestos

Zauru ofrece tres tipos de presupuestos:

1. **Presupuesto mensual normal**: presupuesta montos por cuenta contable o grupo de cuenta para un mes especifico.
2. **Presupuesto por proyecto (tag)**: presupuesta montos por cuenta contable filtrando por un proyecto especifico.
3. **Presupuesto por categoria de proyecto**: presupuesta montos por proyectos dentro de una categoria de proyectos, permitiendo visualizacion jerarquica.

## Presupuesto mensual normal

Cuando usted hace un presupuesto, detalla la cantidad que deberia gastar por cada rubro contable. Si usted pasa su presupuesto, le aparecera en rojo el rubro en los detalles del presupuesto.

### Crear un presupuesto mensual

Los pasos para crear un presupuesto mensual son los siguientes:

1. Ir a "Contabilidad".
2. Seleccionar "Presupuestos".

<figure>

![Listado de presupuestos mensuales en Zauru](/img/contabilidad/contabilidad-presupuestos-mensuales-1.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets">{"https://app.zauru.com/accounting/budgets"}</a></figcaption>
</figure>

3. Confirmar que esta seleccionada la pestana "Presupuestos" (la primera del listado).
4. Seleccionar "Nuevo Presupuesto".

<figure>

![Formulario de nuevo presupuesto mensual](/img/contabilidad/contabilidad-presupuestos-mensuales-2.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/new">{"https://app.zauru.com/accounting/budgets/new"}</a></figcaption>
</figure>

### Campos del presupuesto

- **Tipo de Presupuesto**: indique si es un presupuesto de ingresos o de gastos. Por defecto es un presupuesto de gastos.
- **Mes**: periodo que cubre el presupuesto.
- **Referencia**: texto opcional para identificar el presupuesto.
- **Otros**: monto adicional para imprevistos o margen (afecta el total pero no se distribuye en cuentas).
- **Detalle del presupuesto**: para cada rubro especifica:
  - **Cuenta**: cuenta contable individual, o grupo de cuenta (para agrupar varias cuentas).
  - **Monto**: cantidad presupuestada para ese rubro.
  - **Monto Variable**: opcionalmente, en lugar de un monto fijo, puede configurar que el monto se calcule como porcentaje de lo ejecutado en otra cuenta o grupo de cuenta. Especifique:
    - Cuenta o grupo de cuenta de referencia.
    - Porcentaje a aplicar sobre el monto ejecutado en esa cuenta.

### Agregar mas rubros

Use el boton "+" al final de la ultima fila para agregar un rubro adicional (se agrega uno por cada clic).

### Ver el presupuesto ejecutado

Al ver el detalle de un presupuesto, el sistema muestra:

<figure>

![Detalle de un presupuesto mensual con ejecutado vs presupuestado](/img/contabilidad/contabilidad-presupuestos-mensuales-3.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/1">{"https://app.zauru.com/accounting/budgets/1"}</a></figcaption>
</figure>

- **Agrupado**: cuentas que estan en el presupuesto, comparando el monto presupuestado vs. el monto ejecutado (gastos reales del mes).
- **No agrupado**: gastos o ingresos del mes en cuentas que no estan incluidas en el presupuesto.
- **Otros**: monto de imprevistos configurado.
- **Total presupuestado**: suma de todos los rubros mas extras.
- **Total ejecutado**: suma de todos los gastos/ingresos reales del mes.

Si el monto ejecutado supera al presupuestado, el rubro se muestra en rojo.

### Vista agrupada

La vista "Agrupado" muestra el presupuesto consolidado por grupo de cuenta, comparando ejecutado vs. presupuestado a nivel de grupo.

<figure>

![Vista agrupada del presupuesto mensual](/img/contabilidad/contabilidad-presupuestos-mensuales-4.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/1/show_grouped">{"https://app.zauru.com/accounting/budgets/1/show_grouped"}</a></figcaption>
</figure>

### Vista no agrupada (otros)

La vista "Otros" muestra unicamente los gastos o ingresos que ocurrieron en el mes pero que no fueron incluidos en ninguna linea del presupuesto.

<figure>

![Vista no agrupada de otros gastos del presupuesto](/img/contabilidad/contabilidad-presupuestos-mensuales-5.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/1/show_others">{"https://app.zauru.com/accounting/budgets/1/show_others"}</a></figcaption>
</figure>

### Duplicar un presupuesto

Para copiar un presupuesto al mes siguiente:

1. En el listado de presupuestos, ubique el presupuesto que desea duplicar.
2. Haga clic en "Duplicar".

El sistema creara una copia del presupuesto en el mes siguiente al ultimo mes que tenga presupuesto del mismo tipo (ingreso o gasto). Esto es especialmente util para presupuestos que se mantienen similares mes a mes.

## Presupuesto por proyecto (Tagged Budget)

Los presupuestos por proyecto permiten controlar gastos o ingresos asociados a un proyecto especifico. Por ejemplo, si asigna todas las transacciones al proyecto "Proyecto Alfa", puede crear un presupuesto que solo considere las transacciones de ese proyecto.

### Crear un presupuesto por proyecto

1. Ir a "Contabilidad".
2. Seleccionar "Presupuestos".
3. Seleccionar la pestaña "Presupuestos de Proyectos".
4. Hacer clic en "Nuevo Presupuesto del Proyecto".

<figure>

![Formulario de nuevo presupuesto por proyecto](/img/contabilidad/contabilidad-presupuestos-mensuales-6.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/tagged_budgets/new">{"https://app.zauru.com/accounting/budgets/tagged_budgets/new"}</a></figcaption>
</figure>

Los campos son similares al presupuesto mensual normal, pero en lugar de mes y ano, debe seleccionar:
- **Proyecto**: el proyecto cuyas transacciones se presupuestan (cada proyecto solo puede tener un presupuesto).

El presupuesto por proyecto no esta limitado a un mes especifico; compara lo acumulado historico de ese proyecto contra lo presupuestado.

### Vistas disponibles

- **Ejecutado**: comparacion de ejecutado vs. presupuestado por cuenta individual.
- **Agrupado**: comparacion por grupo de cuenta.
- **Otros**: gastos o ingresos asignados a un proyecto que no estan en el presupuesto.

## Presupuesto por categoria de proyecto (Tag Category Budget)

Este tipo de presupuesto es el mas avanzado. Permite presupuestar por categoria de proyectos, lo que abarca todos los proyectos que pertenecen a esa categoria y sus subcategorias.

Por ejemplo, si tiene una categoria "Proyectos" con proyectos "Proyecto A", "Proyecto B" y una subcategoria "Proyectos Externos" con proyectos "Cliente X", "Cliente Y", el presupuesto por categoria abarcara todos estos proyectos.

### Crear un presupuesto por categoria de proyecto

1. Ir a "Contabilidad".
2. Seleccionar "Presupuestos".
3. Seleccionar la pestana "Presupuestos de Grupo de Proyectos".
4. Hacer clic en "Nuevo Presupuesto de Grupo de Proyectos".

<figure>

![Formulario de nuevo presupuesto por categoria de proyecto](/img/contabilidad/contabilidad-presupuestos-mensuales-7.png)

<figcaption><a href="https://app.zauru.com/accounting/budgets/tag_category_budgets/new">{"https://app.zauru.com/accounting/budgets/tag_category_budgets/new"}</a></figcaption>
</figure>

### Campos

- **Tipo de Presupuesto**: indique si es de ingresos o de gastos.
- **Categoria de Proyectos**: la categoria de proyectos a presupuestar.
- **Otros**: monto adicional para imprevistos.
- **Detalle**: cada linea del presupuesto puede ser:
  - Un proyecto especifico (tag) con su monto.
  - Una subcategoria de proyectos con su monto (abarca todos los proyectos dentro de esa subcategoria).

### Grafico de arbol jerarquico

La vista de detalle del presupuesto por categoria incluye un grafico de arbol interactivo que muestra:
- La jerarquia de categorias y proyectos.
- Para cada nodo: el monto presupuestado y el monto ejecutado.
- Navegacion por la jerarquia haciendo clic en cada nodo.

Este grafico permite visualizar rapidamente que areas estan dentro o fuera de presupuesto en toda la jerarquia de proyectos.

### Vistas disponibles

- **Ejecutado**: muestra la ejecucion por cada proyecto y subcategoria.
- **Otros**: proyectos con movimientos que no fueron incluidas en el presupuesto.

Con su presupuesto creado, podrá volver a él cada vez que quiera saber si va dentro o fuera de lo planeado, y los rubros en rojo le avisarán dónde ajustar antes de cerrar el mes. Si su presupuesto se mantiene parecido mes a mes, recuerde que puede duplicarlo para no empezar de cero.

## API (llamadas desde sistemas externos)

### Consultar listado de presupuestos mensuales
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "month": 7,
    "year": 2013,
    "income": false,
    "amount": "14100.0",
    "executed": "14132.03",
    "entity_id": 2,
    "updater_id": 2,
    "created_at": "2013-07-02T17:53:32.368Z",
    "updated_at": "2013-08-15T13:11:59.220Z",
    "budget_details_count": 10,
    "reference": "",
    "extras": "0.0"
  },
  {
    "id": 3,
    "month": 6,
    "year": 2013,
    "income": false,
    "amount": "13000.0",
    "executed": "12725.967999999999",
    "entity_id": 2,
    "updater_id": 2,
    "created_at": "2013-06-16T16:31:39.013Z",
    "updated_at": "2013-06-16T16:31:39.013Z",
    "budget_details_count": 10,
    "reference": "",
    "extras": "0.0"
  }
]
```

### Obtener detalle de un presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "month": "9",
  "year": "2012",
  "income": false,
  "amount": "10000.0",
  "executed": "0.0",
  "entity_id": "1",
  "updater_id": "1",
  "created_at": "2013-02-11 06:39:59.334144",
  "updated_at": "2013-02-11 06:39:59.334144",
  "budget_details_count": "7",
  "reference": null,
  "extras": "0.000000"
}
```

### Ver el presupuesto mensual agrupado
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/1/show_grouped.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "month": "9",
  "year": "2012",
  "income": false,
  "amount": "10000.0",
  "executed": "0.0",
  "entity_id": "1",
  "updater_id": "1",
  "created_at": "2013-02-11 06:39:59.334144",
  "updated_at": "2013-02-11 06:39:59.334144",
  "budget_details_count": "7",
  "reference": null,
  "extras": "0.000000"
}
```

### Ver los gastos no presupuestados (otros)
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/1/show_others.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "month": "9",
  "year": "2012",
  "income": false,
  "amount": "10000.0",
  "executed": "0.0",
  "entity_id": "1",
  "updater_id": "1",
  "created_at": "2013-02-11 06:39:59.334144",
  "updated_at": "2013-02-11 06:39:59.334144",
  "budget_details_count": "7",
  "reference": null,
  "extras": "0.000000"
}
```

### Obtener el formulario de nuevo presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "month": 8,
  "year": 2026,
  "income": false,
  "amount": "0.0",
  "executed": "0.0",
  "entity_id": 1,
  "updater_id": null,
  "created_at": null,
  "updated_at": null,
  "budget_details_count": 0,
  "reference": "",
  "extras": "0.0"
}
```

### Obtener el formulario de edicion de un presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "month": "9",
  "year": "2012",
  "income": false,
  "amount": "10000.0",
  "executed": "0.0",
  "entity_id": "1",
  "updater_id": "1",
  "created_at": "2013-02-11 06:39:59.334144",
  "updated_at": "2013-02-11 06:39:59.334144",
  "budget_details_count": "7",
  "reference": null,
  "extras": "0.000000"
}
```

### Crear un presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "budget": {
      "income": false,
      "month": 9,
      "year": 2018,
      "reference": "Presupuesto de gastos",
      "extras": "100.0",
      "budget_details_attributes": {
        "0": {
          "account_id": 3,
          "amount": "500.0"
        }
      }
    }
  }' \
  https://app.zauru.com/accounting/budgets.json
```

Esto devolverá un JSON similar a este:
```json
{
  "month": [
    "ya ha sido tomado"
  ]
}
```

### Actualizar un presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "budget": {
      "reference": "Presupuesto actualizado",
      "extras": "200.0"
    }
  }' \
  https://app.zauru.com/accounting/budgets/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "1",
  "month": "9",
  "year": "2012",
  "income": false,
  "amount": "10000.0",
  "executed": "0.0",
  "entity_id": "1",
  "updater_id": "1",
  "created_at": "2013-02-11 06:39:59.334144",
  "updated_at": "2013-02-11 06:39:59.334144",
  "budget_details_count": "7",
  "reference": null,
  "extras": "0.000000"
}
```

### Borrar un presupuesto mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/budgets/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

## API de presupuestos por proyecto (llamadas desde sistemas externos)

### Consultar listado de presupuestos por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": "14",
    "entity_id": "124",
    "updater_id": "143",
    "tag_id": "176",
    "income": true,
    "amount": "301400.00",
    "executed": "309958.36",
    "budget_details_count": "1",
    "created_at": "2015-05-27 21:57:01.356368",
    "updated_at": "2015-05-27 21:57:01.356368"
  }
]
```

### Obtener detalle de un presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Ver el presupuesto por proyecto agrupado
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1/show_grouped.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Ver los gastos no presupuestados por proyecto (otros)
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1/show_others.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Obtener el formulario de nuevo presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Obtener el formulario de edicion de un presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Crear un presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "tagged_budget": {
      "income": false,
      "extras": "0.0",
      "tag_id": 1,
      "budget_details_attributes": {
        "0": {
          "account_id": 3,
          "amount": "500.0"
        }
      }
    }
  }' \
  https://app.zauru.com/accounting/budgets/tagged_budgets.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Actualizar un presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "tagged_budget": {
      "extras": "200.0"
    }
  }' \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "14",
  "entity_id": "124",
  "updater_id": "143",
  "tag_id": "176",
  "income": true,
  "amount": "301400.00",
  "executed": "309958.36",
  "budget_details_count": "1",
  "created_at": "2015-05-27 21:57:01.356368",
  "updated_at": "2015-05-27 21:57:01.356368"
}
```

### Borrar un presupuesto por proyecto
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/budgets/tagged_budgets/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

## API de presupuestos por categoría de proyecto (llamadas desde sistemas externos)

### Obtener los datos del grafico jerarquico de un presupuesto por categoria
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/budgets/tag_category_budgets/1/get_graph_data.json
```
