---
title: "Contratos (Membresías)"
sidebar_label: "Contratos (Membresías)"
sidebar_position: 5
---

Cuando su membresía está por vencer, cuando su negocio crece y necesita sumar el módulo de Compras, o cuando quiere dejar un respaldo de su historial para su contador, los contratos son su lugar en Zauru. Los contratos representan las membresías de su entidad con los diferentes planes y aplicaciones contratados: cada contrato define qué aplicaciones (módulos) tiene disponibles su entidad y por cuánto tiempo.

## Planes Disponibles

Conocer los planes le ayuda a decidir si lo que su negocio necesita hoy es Servicios o si ya es momento de sumar Compras. Zauru ofrece diferentes planes que agrupan conjuntos de aplicaciones:

- **Servicios:** Incluye Control de Acceso, Configuraciones, Contabilidad, Inventarios y Ventas.
- **Distribución:** Incluye además de lo anterior, Compras.

## Crear o Renovar un Contrato

Dependiendo de su membresía actual, Zauru le mostrará las opciones de:

- **Renovar:** Si su membresía está por expirar.
- **Mejorar (Upgrade):** Si desea agregar más aplicaciones.
- **Rebajar (Downgrade):** Si desea reducir las aplicaciones.

Los pasos para crear o renovar un contrato son:

1. Ir a "Control de Acceso".
2. Seleccionar "Contratos".

<figure>

![Listado de contratos de la entidad en Zauru](/img/permisos-de-acceso/contratos-1.png)

<figcaption><a href="https://app.zauru.com/access_control/contracts">{"https://app.zauru.com/access_control/contracts"}</a></figcaption>
</figure>

3. Seleccionar "Nuevo Contrato".
4. Elegir el plan deseado y presionar el botón correspondiente.

## Exportar Contratos

Si su contador le pide el historial de membresías para sus registros, puede exportarlo y guardarlo donde prefiera. Zauru le permite exportar su historial de contratos en formato CSV o XLS. Para exportar:

1. Ir a "Control de Acceso".
2. Seleccionar "Contratos".
3. Seleccionar el formato de exportación deseado (CSV o XLS).

<figure>

{/* screenshot: {"actions":[{"scrollTo":"table >> nth=1"}]} */}

![Opciones de exportación de contratos en CSV o XLS](/img/permisos-de-acceso/contratos-3.png)

<figcaption><a href="https://app.zauru.com/access_control/contracts">{"https://app.zauru.com/access_control/contracts"}</a></figcaption>
</figure>

Con esto ya tiene a la mano el historial de contratos de su entidad. Cuando su membresía esté por vencer, puede volver a esta sección para renovarla, mejorarla o rebajarla según lo que su negocio necesite, y exportar el detalle cuando su contador se lo pida.

## API (llamadas desde sistemas externos)

Las rutas bajo `/access_control/contracts` trabajan con las membresías de Zauru (modelo `Membership`). En la interfaz, estas membresías aparecen como **Contratos**.

Reemplace el correo y el token de los ejemplos por sus credenciales de Zauru.

### Obtener listado de contratos
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/contracts.json
```

Devuelve en JSON el listado de membresías de la entidad seleccionada por el usuario.

```json
[
  {
    "id": 1,
    "active": true,
    "current": true,
    "reference": "ZAURU-EJEMPLO-01",
    "starts": "2026-01-01",
    "expires": null,
    "eternal": true,
    "entity_id": 717,
    "notes": null,
    "created_at": "2026-01-01T15:00:00.000Z",
    "updated_at": "2026-01-01T15:00:00.000Z",
    "licenses_count": 5
  },
  {
    "id": 2,
    "active": false,
    "current": false,
    "reference": "ZAURU-EJEMPLO-00",
    "starts": "2025-01-01",
    "expires": "2025-12-31",
    "eternal": false,
    "entity_id": 717,
    "notes": null,
    "created_at": "2025-01-01T15:00:00.000Z",
    "updated_at": "2025-01-02T15:00:00.000Z",
    "licenses_count": 3
  }
]
```

### Obtener detalle de un contrato
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/contracts/1.json
```

Devuelve en JSON la membresía correspondiente al ID indicado en la URL (`1` en el ejemplo). Los datos corresponden a la entidad seleccionada por el usuario.

```json
{
  "id": 1,
  "active": true,
  "current": true,
  "reference": "ZAURU-EJEMPLO-01",
  "starts": "2026-01-01",
  "expires": null,
  "eternal": true,
  "entity_id": 717,
  "notes": null,
  "created_at": "2026-01-01T15:00:00.000Z",
  "updated_at": "2026-01-01T15:00:00.000Z",
  "licenses_count": 5
}
```

### Eliminar un contrato
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/access_control/contracts/1.json
```

La API devuelve `200 OK` sin cuerpo después del intento de eliminación. Una membresía con cuotas asociadas no se elimina, aunque la API devuelva `200 OK`.

### Exportar contratos
```bash
curl -v \
  -H "Accept: text/csv" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/contracts/export.csv
```

Descarga el listado de membresías de la entidad en formato CSV. Para descargarlo en XLS, use `/access_control/contracts/export.xls` con `Accept: application/xls`.
