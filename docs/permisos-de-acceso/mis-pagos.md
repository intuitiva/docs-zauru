---
title: "Mis Pagos"
sidebar_label: "Mis Pagos"
sidebar_position: 6
---

Cuando su contador le pida los comprobantes de lo que ha pagado por Zauru, o cuando quiera ver de un vistazo cuánto y cuándo le ha facturado Zauru a lo largo del tiempo, esta es la página que necesita. Aquí encontrará el detalle de los pagos realizados, para tener su contabilidad al día sin buscar correos antiguos.

<figure>

![Mis pagos](/img/permisos-de-acceso/mis-pagos-1.png)

<figcaption><a href="https://app.zauru.com/access_control/billings">{"https://app.zauru.com/access_control/billings"}</a></figcaption>
</figure>

Con esta página tiene a la vista todo lo que su entidad ha pagado a Zauru a lo largo del tiempo. Es el respaldo que le queda a mano cuando su contador le pide comprobantes o cuando quiere confirmar que un pago reciente ya quedó registrado.

## API (llamadas desde sistemas externos)

Las rutas bajo `/access_control/billings` trabajan con las cuotas de pago de Zauru (modelo `Fee`). En la interfaz, estas cuotas se administran en "Mis Pagos".

Reemplace el correo y el token de los ejemplos por sus credenciales de Zauru.

### Obtener listado de facturaciones (pagos)
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/billings.json
```

Devuelve, con HTTP `200 OK`, un arreglo en JSON con las cuotas de pago de la entidad seleccionada por el usuario:

```json
[
  {
    "id": 1,
    "reference": "Serie A 46",
    "subscriptions": 3,
    "amount": "507.0",
    "from": "2026-04-01",
    "to": "2026-04-30",
    "membership_id": 1,
    "notes": "Pago correspondiente a abril 2026",
    "created_at": "2026-04-01T15:00:00.000Z",
    "updated_at": "2026-04-01T15:00:00.000Z"
  }
]
```

### Obtener detalle de una facturación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/billings/1.json
```

Devuelve, con HTTP `200 OK`, el pago en JSON correspondiente al ID indicado en la URL (`1` en el ejemplo). Los datos corresponden a la entidad seleccionada por el usuario.

```json
{
  "id": 1,
  "reference": "Serie A 46",
  "subscriptions": 3,
  "amount": "507.0",
  "from": "2026-04-01",
  "to": "2026-04-30",
  "membership_id": 1,
  "notes": "Pago correspondiente a abril 2026",
  "created_at": "2026-04-01T15:00:00.000Z",
  "updated_at": "2026-04-01T15:00:00.000Z"
}
```

### Crear facturación
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "notes": "Pago correspondiente a mayo 2026"
  }' \
  https://app.zauru.com/access_control/billings.json
```

Crea el pago y devuelve la cuota generada con HTTP `201 Created`:

```json
{
  "id": 7,
  "reference": "temp",
  "subscriptions": 3,
  "amount": "507.0",
  "from": "2026-05-01",
  "to": "2026-05-31",
  "membership_id": 1,
  "notes": "Pago correspondiente a mayo 2026",
  "created_at": "2026-05-01T15:00:00.000Z",
  "updated_at": "2026-05-01T15:00:00.000Z"
}
```

El monto, el período y la cantidad de suscripciones se calculan automáticamente a partir de su contrato actual; la referencia de la cuota creada siempre es `temp`. Si la cuota no es válida, devuelve los errores del modelo con HTTP `422 Unprocessable Entity`.

### Exportar facturaciones
```bash
curl -v \
  -H "Accept: text/csv" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/access_control/billings/export.csv
```

Descarga el listado de pagos de la entidad en formato CSV, con una fila por pago (referencia del contrato, referencia del pago, desde, hasta, monto, suscripciones y fecha de creación). Para descargarlo en XLS, use `/access_control/billings/export.xls` con `Accept: application/xls`.
