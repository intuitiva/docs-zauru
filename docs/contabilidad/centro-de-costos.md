---
title: "Centros de Costo"
sidebar_label: "Centros de Costo"
sidebar_position: 5
---

Si quiere saber cuánto le está costando realmente cada proyecto, sucursal o departamento —y no solo cuánto gasta su empresa en total—, los centros de costo son la herramienta que necesita. Úselos cuando arranca un proyecto nuevo y quiere medir sus gastos aparte, o cuando su contador le pide separar los números de cada unidad de negocio. En Zauru, los centros de costo permiten clasificar y asignar las transacciones contables a proyectos, departamentos, sucursales o cualquier unidad de negocio que necesite seguimiento independiente.

## Categorías de Centro de Costo

Las categorías de centro de costo agrupan centros de costo similares. Por ejemplo, puede tener categorías como "Proyectos", "Departamentos", "Sucursales", "Vehículos", etc.

<figure>

![Categorías de Centro de Costo](/img/contabilidad/centro-de-costos-1.png)

<figcaption><a href="https://app.zauru.com/accounting/cost_center_categories">{"https://app.zauru.com/accounting/cost_center_categories"}</a></figcaption>
</figure>

### Crear una categoría de centro de costo

1. Ir a "Contabilidad".
2. Seleccionar "Centros de Costo".
3. Ir a la pestaña "Categorías de Centro de Costo".
4. Hacer clic en "Nueva Categoría de Centro de Costo".

<figure>

![Formulario de nueva categoría de Centro de Costo](/img/contabilidad/centro-de-costos-2.png)

<figcaption><a href="https://app.zauru.com/accounting/cost_center_categories/new">{"https://app.zauru.com/accounting/cost_center_categories/new"}</a></figcaption>
</figure>

Los campos a completar son:

- **Nombre**: nombre descriptivo de la categoría.
- **Código**: código identificador de la categoría.
- **Descripción**: descripción opcional de la categoría.
- **¿Activa?**: indica si la categoría está activa para uso (Sí/No).

### Editar y eliminar categorías

Desde el listado de categorías puede editar cualquier categoría existente y eliminar las que no tengan centros de costo asociados. Las categorías se pueden filtrar y buscar por nombre, código o descripción.

## Centros de Costo

Piense en las categorías como el tipo de unidad y en los centros de costo como cada unidad concreta: por ejemplo, la categoría puede ser "Proyectos" y el centro de costo, el "Proyecto A". Cada transacción se asigna a uno de estos centros específicos.

<figure>

![Listado de Centros de Costo](/img/contabilidad/centro-de-costos-3.png)

<figcaption><a href="https://app.zauru.com/accounting/cost_centers">{"https://app.zauru.com/accounting/cost_centers"}</a></figcaption>
</figure>

### Crear un centro de costo

1. Ir a "Contabilidad".
2. Seleccionar "Centros de Costo".
3. Hacer clic en "Nuevo Centro de Costo".

<figure>

![Formulario de nuevo Centro de Costo](/img/contabilidad/centro-de-costos-4.png)

<figcaption><a href="https://app.zauru.com/accounting/cost_centers/new">{"https://app.zauru.com/accounting/cost_centers/new"}</a></figcaption>
</figure>

Los campos a completar son:

- **Nombre**: nombre descriptivo (ej. "Proyecto A", "Sucursal Norte", "Departamento de Ventas").
- **Código**: código identificador del centro de costo.
- **Categoría de Centro de Costo**: categoría a la que pertenece.
- **Descripción**: descripción opcional.
- **¿Activa?**: indica si el centro de costo está activo para uso (Sí/No).

## Uso de centros de costo en transacciones

Al crear o editar una transacción contable, puede asignarle un centro de costo. Esto permite:

1. Clasificar cada gasto o ingreso según el proyecto o departamento que lo originó.
2. Generar reportes filtrados por centro de costo.
3. Controlar presupuestos por centro de costo.

## Prioridad de asignación automática

En las configuraciones de contabilidad puede establecer la prioridad de asignación automática de centros de costo para ventas y compras. Ver el tutorial de [Configuraciones](configuraciones) para más detalle.

## Búsqueda y filtrado

Tanto las categorías como los centros de costo pueden buscarse por:
- Código
- Nombre
- Descripción
- Categoría de Centro de Costo (en el caso de centros de costo)

Una vez creados sus centros de costo, podrá asignarlos al registrar cada transacción y generar reportes que le muestren, con claridad, cuánto ingresa y cuánto gasta cada proyecto o departamento. Revise también las prioridades de asignación automática para que las ventas y compras se clasifiquen solas.

## API (llamadas desde sistemas externos)

### Consultar listado de centros de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_centers.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener detalle de un centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_centers/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Obtener el formulario de nuevo centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_centers/new.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear un centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "accounting_cost_center": {
      "code": "PROY-A",
      "name": "Proyecto A",
      "cost_center_category_id": 1,
      "description": "Centro de costo del Proyecto A",
      "active": true
    }
  }' \
  https://app.zauru.com/accounting/cost_centers.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar un centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "accounting_cost_center": {
      "name": "Proyecto A Actualizado",
      "active": true
    }
  }' \
  https://app.zauru.com/accounting/cost_centers/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Borrar un centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/cost_centers/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).

### Consultar listado de categorías de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_center_categories.json
```

Esto devolverá un JSON similar a este:
```json
[
  {}
]
```

### Obtener detalle de una categoría de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_center_categories/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Obtener el formulario de nueva categoría de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/cost_center_categories/new.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Crear una categoría de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "accounting_cost_center_category": {
      "code": "PROY",
      "name": "Proyectos",
      "description": "Categoría para proyectos",
      "active": true
    }
  }' \
  https://app.zauru.com/accounting/cost_center_categories.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar una categoría de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "accounting_cost_center_category": {
      "name": "Proyectos Actualizado"
    }
  }' \
  https://app.zauru.com/accounting/cost_center_categories/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Borrar una categoría de centro de costo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/cost_center_categories/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
