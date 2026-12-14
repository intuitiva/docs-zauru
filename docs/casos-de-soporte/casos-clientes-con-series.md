---
title: "Clientes con números de serie"
sidebar_label: "Clientes con números de serie"
sidebar_position: 13
---

Cuando un cliente llama y dice que el producto que le compró está fallando, lo primero es saber exactamente cuál equipo le vendió. Este tutorial le muestra cómo consultar los clientes que poseen números de serie y los números de serie que cada cliente tiene, para que identifique el producto en cuestión y le abra un caso de soporte en segundos.

## Consultar "Clientes con números de serie"

1. Ir a "Soporte".
2. Seleccionar "Clientes con números de serie" (o acceder a `/support/clients_with_serials`).

<figure>

![imagen1](/img/casos-de-soporte/casos-clientes-con-series-1.png)

<figcaption><a href="https://app.zauru.com/support/clients_with_serials">{"https://app.zauru.com/support/clients_with_serials"}</a></figcaption>
</figure>

Le aparecera un listado de clientes que tienen numeros de serie en su poder (es decir, productos con numero de serie que les fueron entregados). Para cada cliente se muestra:

- **Nombre** del cliente
- **Categoría** del cliente (Mayorista, Minorista, etc.)
- **Cantidad de series** que posee

El listado tambien muestra el ID, el codigo, la referencia, el estado, el NIT, la direccion, el telefono y el correo del cliente.

## Ver Detalle de un Cliente y sus Numeros de Serie

1. Hacer clic en "Detalles" (icono de ojo) en la fila del cliente.

<figure>

![imagen2](/img/casos-de-soporte/casos-clientes-con-series-2.png)

<figcaption><a href="https://app.zauru.com/support/clients_with_serials/:id">{"https://app.zauru.com/support/clients_with_serials/:id"}</a></figcaption>
</figure>

En la pagina de detalle encontrara:

### Datos del Cliente

Información general del cliente: nombre, categoría, NIT, dirección, teléfono, correo y "Proyectos".

### Numeros de Serie del Cliente

Listado de todos los numeros de serie que el cliente posee, mostrando:
- **Numero de Serie** (nombre)
- **Producto** asociado
- **Cantidad de casos** de soporte en los que ha sido atendido

### Acciones Disponibles

Desde el detalle del cliente, puede:
- **Ver el detalle del numero de serie** en Inventario haciendo click en el enlace del numero de serie.
- **Ver los casos atendidos** de un numero de serie haciendo click en la cantidad de veces atendido.
- **Ver formularios** y envios asociados al cliente.

## Flujo de Trabajo Recomendado

1. Un cliente llama reportando un problema con un producto.
2. Busca al cliente en **"Clientes con números de serie"**.
3. Identifica el numero de serie del producto que presenta el problema.
4. Con el numero de serie identificado, abre **"Casos Abiertos"** y crea un caso nuevo; selecciona el cliente y escribe el numero de serie.
5. Procede a llenar los datos del caso como se describe en **"Crear un Caso"**.

## API (llamadas desde sistemas externos)

### detalle de un cliente con sus numeros de serie

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/clients_with_serials/1.json
```

La respuesta incluye los datos del cliente, su categoria, las series que posee y los formularios asociados:

```json
{
  "id": 1,
  "name": "Cliente con Series",
  "tin": "123456-7",
  "payee_category": {
    "vendor": false,
    "name": "Minorista"
  },
  "submissions": []
}
```
