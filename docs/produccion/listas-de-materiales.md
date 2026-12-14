---
title: "Lista de Materiales"
sidebar_label: "Lista de Materiales"
sidebar_position: 2
---

Cuando le piden fabricar un producto — ya sea una tanda de panes, un lote de cosmeticos o un mueble ensamblado — la lista de materiales es la receta que garantiza que cada corrida consuma exactamente lo que debe. Es el punto de partida de todo el módulo: sin lista de materiales no hay orden de producción. Una lista de materiales (Bill of Materials o BOM) define que materias primas se necesitan para fabricar un producto, en que cantidades y desde que bodegas se consumiran, y también permite registrar los subproductos que se espera obtener durante el proceso de manufactura.

## Crear una lista de materiales

Los pasos para crear una lista de materiales son los siguientes:

1. Ir a **"Producción"**.
2. Seleccionar **"Lista de Materiales"**.
3. Seleccionar **"Nueva Lista de Materiales"**.

<figure>

{/* screenshot: {"actions":[{"click":"a[href='/production/bill_of_materials/new']"}]} */}

![imagen1](/img/produccion/listas-de-materiales-1.png)

<figcaption><a href="https://app.zauru.com/production/bill_of_materials">{"https://app.zauru.com/production/bill_of_materials"}</a></figcaption>
</figure>

Le aparecera el formulario para crear una nueva lista de materiales. Los campos que debe llenar son los siguientes:

a. **Item**: Seleccione el producto que se va a fabricar con esta lista de materiales. Puede buscarlo por nombre o código en la lista desplegable de items agrupados por categoría.

b. **Tiempo de ejecución estimado en segundos**: Indique la duración estimada del proceso de fabricación para una unidad del producto.

c. **Tamaño de producción predeterminado**: Defina la cantidad predeterminada a producir cuando se crea una orden de producción a partir de esta lista de materiales.

d. **Bodega destino predeterminada**: Seleccione la bodega donde se recibira el producto terminado al cerrar una orden de producción que utilice esta lista de materiales.

e. **Requiere Maquina**: Active este cheque si la producción de esta lista de materiales requiere una máquina.

f. **Permite Desensamblaje**: Active este cheque si se permite desensamblar el producto.

g. **Maquina por Defecto**: Seleccione la máquina predeterminada para esta lista de materiales.

h. **Descripción**: Un texto libre para detallar el proceso de fabricación.

Las secciones de detalle y subproductos se describen a continuacion.

<figure>

![imagen2](/img/produccion/listas-de-materiales-2.png)

<figcaption><a href="https://app.zauru.com/production/bill_of_materials/new">{"https://app.zauru.com/production/bill_of_materials/new"}</a></figcaption>
</figure>

#### Detalles de la Lista de Materiales para 1 unidad

Agregue las materias primas necesarias para fabricar el producto. Por cada materia prima debe especificar:

- **Item**: El item de inventario que se consumirá como materia prima.
- **Cantidad**: La cantidad requerida del item para producir una unidad del producto terminado.
- **Descripción**: Un texto libre para identificar o detallar la línea.

Para agregar mas líneas de detalle, presione el botón **"+"**, **"+2"** o **"+5"** segun la cantidad de filas que desee agregar.

#### Posibles Subproductos

Si su proceso de manufactura genera subproductos, puede definirlos en esta sección. Por cada subproducto debe especificar:

- **Item**: El item que se generará como subproducto.
- **Cantidad Esperada**: La cantidad que se espera obtener del subproducto por cada unidad de producto terminado.
- **Referencia**: Un texto libre para identificar el subproducto.

Al igual que con las materias primas, use los botones **"+"**, **"+2"** o **"+5"** para agregar filas de subproductos.

Cuando haya completado todos los campos, presione **"Crear Listado de Materiales"**.

Le aparecera un mensaje de éxito notificándole que la lista de materiales fue creada exitosamente.

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"El aviso de éxito solo aparece después de crear o modificar un registro. No se ejecuta esa escritura."} */}

![imagen3](/img/produccion/listas-de-materiales-3.png)

<figcaption><a href="https://app.zauru.com/production/bill_of_materials">{"https://app.zauru.com/production/bill_of_materials"}</a></figcaption>
</figure>

## Editar una lista de materiales

Para editar una lista de materiales existente:

1. Ir a **"Producción"**.
2. Seleccionar **"Lista de Materiales"**.
3. Seleccione la lista de materiales que desea editar de la lista.
4. Presione el botón **"Editar"**.

<figure>

![imagen4](/img/produccion/listas-de-materiales-4.png)

<figcaption><a href="https://app.zauru.com/production/bill_of_materials/:id/edit">{"https://app.zauru.com/production/bill_of_materials/:id/edit"}</a></figcaption>
</figure>

Realice los cambios necesarios en los campos y líneas de detalle. Puede:
- Modificar las cantidades de las materias primas existentes.
- Agregar nuevas materias primas con los botones **"+"**, **"+2"** o **"+5"**.
- Eliminar materias primas existentes marcando la casilla de eliminación en la fila correspondiente.
- Agregar o modificar subproductos.

Cuando termine, presione **"Actualizar Listado de Materiales"**.

Le aparecera un mensaje de éxito notificándole que la lista de materiales fue actualizada.

## Eliminar una lista de materiales

Solo puede eliminar una lista de materiales que no tenga órdenes de producción ni órdenes de desensamblaje asociadas. Para eliminarla:

1. Ir a **"Producción"**.
2. Seleccionar **"Lista de Materiales"**.
3. Seleccione la lista de materiales que desea eliminar.
4. Presionar "Destruirlo".

Confirme la eliminación cuando se le solicite. Le aparecera un mensaje de éxito confirmando la eliminación.

## Vista previa de la lista de materiales

Mientras esta creando o editando una lista de materiales, puede presionar **"Refrescar"** para validar el formulario y volver a mostrarlo con los valores ingresados, sin guardar la lista. Esto es útil para revisar que todas las cantidades y asignaciones sean correctas.

Con sus listas de materiales creadas y revisadas, ya tiene la base de todo el flujo de manufactura. El siguiente paso natural es planificar órdenes de producción que usen esas recetas, asignar un responsable y poner la corrida en marcha.

## API (llamadas desde sistemas externos)

### Obtener listado de listas de materiales
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/bill_of_materials.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 3,
    "zid": 1,
    "active": true,
    "item_id": 1,
    "description": "3123",
    "entity_id": 2,
    "updater_id": 2,
    "bill_of_material_details_count": 1,
    "default_production_size": 1.0,
    "expected_duration_in_seconds": null,
    "default_agency_id": null,
    "created_at": "2024-10-25T18:17:18.771Z",
    "updated_at": "2024-10-25T18:17:18.771Z",
    "bill_of_material_details": [
      {
        "id": 3,
        "item_id": 4,
        "entity_id": 2,
        "bill_of_material_id": 5,
        "description": "",
        "quantity": "12.0",
        "created_at": "2024-10-25T18:17:18.776Z",
        "updated_at": "2024-10-25T18:17:18.776Z"
      }
    ],
    "bill_of_material_subproducts": [],
    "url": "http://localhost:3000/production/bill_of_materials/3.json"
  }
]
```

### Obtener datos para una nueva lista de materiales
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/bill_of_materials/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "active": true,
  "item_id": 1,
  "description": null,
  "entity_id": 2,
  "updater_id": null,
  "bill_of_material_details_count": 0,
  "created_at": null,
  "updated_at": null,
  "default_production_size": 1.0,
  "expected_duration_in_seconds": null,
  "default_agency_id": null
}
```

### Crear una lista de materiales
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "production_bill_of_material": {
      "item_id": 1,
      "default_agency_id": 1,
      "description": "Lista de materiales para producto X",
      "expected_duration_in_seconds": 3600,
      "bill_of_material_details_attributes": [
        {
          "item_id": 2,
          "quantity": 3,
          "description": "Materia prima A"
        },
        {
          "item_id": 3,
          "quantity": 1.5,
          "description": "Materia prima B"
        }
      ],
      "bill_of_material_subproducts_attributes": [
        {
          "item_id": 4,
          "expected_quantity": 0.5,
          "reference": "Subproducto Y"
        }
      ]
    }
  }' \
  https://app.zauru.com/production/bill_of_materials.json
```

Esto devolverá un JSON similar a este:
```json
{
  "bill_of_material_details.quantity": [
    "Debe ser entero"
  ]
}
```

Los campos disponibles para crear una lista de materiales son:

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `item_id` | entero | ID del item manufacturable que se va a fabricar. |
| `default_agency_id` | entero | ID de la bodega donde se recibira el producto terminado. |
| `description` | texto | Descripción de la lista de materiales. |
| `expected_duration_in_seconds` | entero | Duración estimada del proceso de producción en segundos. |
| `active` | booleano | Indica si la lista de materiales esta activa. |

Para las materias primas (`bill_of_material_details_attributes`):

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `item_id` | entero | ID del item de inventario que se consumirá como materia prima. |
| `quantity` | decimal | Cantidad requerida por unidad de producto terminado. |
| `description` | texto | Descripción del detalle. |
| `_destroy` | booleano | Marcar como `true` para eliminar el detalle (solo al editar). |

Para los subproductos (`bill_of_material_subproducts_attributes`):

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `item_id` | entero | ID del item que se generará como subproducto. |
| `expected_quantity` | decimal | Cantidad esperada por unidad de producto terminado. |
| `reference` | texto | Referencia del subproducto. |
| `_destroy` | booleano | Marcar como `true` para eliminar el subproducto (solo al editar). |

### Ver una lista de materiales

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X GET \
  https://app.zauru.com/production/bill_of_materials/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Actualizar una lista de materiales

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "production_bill_of_material": {
      "description": "Lista de materiales actualizada",
      "expected_duration_in_seconds": 4200,
      "bill_of_material_details_attributes": {
        "0": {
          "id": "10",
          "item_id": 2,
          "quantity": 4,
          "description": "Materia prima A actualizada"
        }
      }
    }
  }' \
  https://app.zauru.com/production/bill_of_materials/1.json
```

Esto devolverá un JSON similar a este:
```json
{}
```

### Eliminar una lista de materiales

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/production/bill_of_materials/1.json
```

En caso de éxito, retorna un código HTTP `204 No Content` (sin cuerpo).
