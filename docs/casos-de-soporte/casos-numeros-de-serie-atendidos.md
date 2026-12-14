---
title: "Números de Serie Atendidos"
sidebar_label: "Números de Serie Atendidos"
sidebar_position: 12
---

Cuando un cliente trae a soporte un producto que usted le vendió, conviene saber exactamente cuál es y cuántas veces ha pasado por el taller. Este tutorial le muestra la creación de casos con números de serie y cómo consultar el detalle de costos asociados a cada número de serie, para que conozca la historia completa de cada equipo que atiende.

## Usar un Número de Serie al Crear un Caso

Para registrar un número de serie cuando usted crea un caso, primero debe colocar el nombre del cliente y la información del caso que se está atendiendo y luego refrescar la pantalla, como se muestra en la siguiente imagen.

<figure>

![imgen1](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-1.png)

<figcaption><a href="https://app.zauru.com/support/cases/new">{"https://app.zauru.com/support/cases/new"}</a></figcaption>
</figure>

Luego de refrescar, podrá seleccionar el número de serie del producto que el cliente compró. El buscador le muestra los números de serie que ya fueron vendidos y se encuentran en la bodega de los clientes.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"#case_raw_serial_info"}]} */}

![imagen2](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-2.png)

<figcaption><a href="https://app.zauru.com/support/cases/new">{"https://app.zauru.com/support/cases/new"}</a></figcaption>
</figure>

Después de crear el caso automáticamente quedará un registro de los números de serie que se han atendido.

<figure>

![imagen3](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-3.png)

<figcaption><a href="https://app.zauru.com/support/cases/:id">{"https://app.zauru.com/support/cases/:id"}</a></figcaption>
</figure>

## Ver Números de Serie Atendidos

Para ver el registro de los números de serie atendidos, deberá seleccionar **"Números de Serie Atendidos"**.

<figure>

![imagen4](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-4.png)

<figcaption><a href="https://app.zauru.com/support/serials_attended">{"https://app.zauru.com/support/serials_attended"}</a></figcaption>
</figure>

En este listado podrá ver:
- **# de Serie** (ID interno)
- **Nombre** del número de serie
- **Item** (producto) asociado
- **Descripción**
- **Veces Atendido**: Cantidad de casos en los que este número de serie ha sido registrado

## Ver Detalle de un Número de Serie Atendido

Para ver el detalle de un número de serie atendido:

1. Ir a **"Soporte"**.
2. Seleccionar **"Números de Serie Atendidos"**.
3. Hacer click sobre **"Detalles"** (ojo) en el número de serie deseado.

<figure>

![imagen5](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-5.png)

<figcaption><a href="https://app.zauru.com/support/serials_attended/:id">{"https://app.zauru.com/support/serials_attended/:id"}</a></figcaption>
</figure>

En la página de detalle podrá ver los datos del número de serie y, debajo, el listado de todos los casos de soporte en los que este número de serie ha sido atendido. En cada fila, además de los datos del caso, se muestra:

- **Costo de suministros**: costo de los suministros (productos) utilizados, calculado a partir del costo promedio de los items facturados.
- **Costo de mano de obra**: costo de las horas de trabajo de los agentes de soporte, calculado como:
  - Horas ordinarias x tarifa horaria ordinaria
  - + Horas extraordinarias diurnas x tarifa horaria diurna
  - + Horas extraordinarias nocturnas x tarifa horaria nocturna
- **Costo por compras**: total de las órdenes de compra asociadas al caso.

Esta información le permite evaluar el costo total de atención de un número de serie a lo largo de su vida útil.

## Crear un Nuevo Número de Serie (en Bodega Cliente)

Puede crear un nuevo número de serie directamente desde el módulo de soporte. Esto es útil para registrar productos que fueron vendidos fuera de Zauru pero que ahora requieren soporte.

1. Ir a **"Soporte"**.
2. Seleccionar **"Números de Serie Atendidos"**.
3. Seleccionar **"Nuevo Número de Serie del Cliente"**.

<figure>

![imagen6](/img/casos-de-soporte/casos-numeros-de-serie-atendidos-6.png)

<figcaption><a href="https://app.zauru.com/support/serials_attended/new">{"https://app.zauru.com/support/serials_attended/new"}</a></figcaption>
</figure>

Completar los campos:
- **Nombre** del número de serie
- **Item** asociado
- **Descripción**
- **# de Serie** (se genera automáticamente)
- **Cliente** propietario del producto

Al crear el número de serie, el sistema automáticamente:
- Crea el número de serie en la bodega virtual del cliente
- Genera un envío desde la bodega del proveedor hacia la bodega del cliente
- Entrega automáticamente el envío

Esto permite que el número de serie quede disponible para ser seleccionado al crear un nuevo caso de soporte.

## API (llamadas desde sistemas externos)

### listado de números de serie atendidos

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/serials_attended.json
```

Esto devolverá un JSON similar a este:
```json
[]
```

Retorna todos los números de serie que se encuentran en la bodega virtual del cliente, sin páginar.

### listado de números de serie atendidos (datatables)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "order": {
      "0": {
        "column": "3",
        "dir": "desc"
      }
    },
    "start": "0",
    "length": "40",
    "search": {
      "value": "",
      "regex": "false"
    }
  }' \
  https://app.zauru.com/support/serials_attended/datatables.json
```

Columnas disponibles para ordenar: `serials.id_number`, `serials.order_number`, `serials.name`, `serials.item`, `serials.description`, `serials.times_attended`.

### ver detalle de un número de serie atendido

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/serials_attended/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### obtener formulario de nuevo número de serie

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/serials_attended/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "id_number": "",
  "name": null,
  "description": null,
  "item_id": null,
  "entity_id": 1,
  "agency_id": null,
  "created_at": null,
  "updated_at": null,
  "agency_future_id": null
}
```

Retorna un objeto vacío de número de serie con un `id_number` autogenerado, que puede usar como base para crear uno nuevo.

### Crear un número de serie para un caso (en bodega destino Cliente)

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "serial": {
      "name": "serie654321",
      "item_id": "1",
      "description": "Producto especial y único ya vendido",
      "payee_id": "1"
    }
  }' \
  https://app.zauru.com/support/serials_attended.json
```

Esto devolverá un JSON similar a este:
```json
{
  "name": [
    "ya ha sido tomado"
  ]
}
```

También puede crear un número de serie y ser redirigido a la página de creación de caso o a otra página de destino:

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "serial": {
      "name": "serie654321",
      "item_id": "1",
      "description": "Producto especial y único ya vendido",
      "payee_id": "1"
    },
    "dest_controller": "support/cases",
    "dest_action": "new"
  }' \
  https://app.zauru.com/support/serials_attended.json
```

Esto devolverá un JSON similar a este:
```json
{
  "name": [
    "ya ha sido tomado"
  ]
}
```
