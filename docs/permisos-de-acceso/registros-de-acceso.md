---
title: "Registros de Acceso"
sidebar_label: "Registros de Acceso"
sidebar_position: 4
---

¿Anularon una factura y nadie sabe quién fue? La pantalla de “Registros de Acceso” ya no devuelve esa información: Zauru dejó de almacenar el registro histórico de lo que hace cada usuario, por lo que no hay movimientos que consultar.

La opción sigue disponible en el menú:

1. Ir a "Control de Accesos".
2. Seleccionar “Registros de Acceso”.

<figure>

![imagen13](/img/permisos-de-acceso/registros-de-acceso-1.jpg)

<figcaption><a href="https://app.zauru.com/access_control/access_logs">{"https://app.zauru.com/access_control/access_logs"}</a></figcaption>
</figure>

La pantalla conserva los filtros “Desde” y “Hasta”, el botón “Filtrar por Fecha” y el botón “Cambiar Usuario”, pero el listado de movimientos queda siempre vacío.

<figure>

![imagen14](/img/permisos-de-acceso/registros-de-acceso-2.jpg)

<figcaption><a href="https://app.zauru.com/access_control/access_logs">{"https://app.zauru.com/access_control/access_logs"}</a></figcaption>
</figure>

## API (llamadas desde sistemas externos)

### Obtener listado de registros de acceso
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/access_logs.json
```

La respuesta es un arreglo vacío, porque no hay registros disponibles:
```json
[]
```

### Obtener detalle de un registro de acceso
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/access_logs/1.json
```

La consulta de un registro responde con el código HTTP `404`, porque no existe ningún registro que mostrar.
