---
title: "Libro Diario"
sidebar_label: "Libro Diario"
sidebar_position: 15
---

Si quiere recorrer la contabilidad de su empresa transacción por transacción, o revisar el detalle de una operación de una fecha específica, el libro diario es el lugar para empezar. Aquí se anotan todas las operaciones por día y en orden cronológico.

El libro diario lo puede encontrar en:

1. Ir a "Contabilidad".
2. Seleccionar "Transacciones".

Aquí podrá encontrar todas las operaciones de la empresa, incluyendo compras, ventas, pagos, gastos e ingresos. Las transacciones pueden ser ordenadas por ID de creación, referencia, fecha, nombre del beneficiario, cuenta o cantidad.

<figure>

![imagen1](/img/reportes-de-contabilidad/libro-diario-1.jpg)

<figcaption><a href="https://app.zauru.com/accounting/entries">{"https://app.zauru.com/accounting/entries"}</a></figcaption>
</figure>

Es el registro cronológico de todas las transacciones contables y la base de la contabilidad, ya que permite verificar que todas las partidas estén cuadradas.

**Parámetros**:

- **Desde** y **Hasta**: rango de fechas; puede filtrar por fecha del asiento o por fecha de creación.
- **Etiqueta** y **tipo de transacción**: opcionales, para acotar el listado (Todos, Ingresos, Salidas o Transferencias).

**Información por transacción**:

- ID y número de partida.
- Referencia.
- Fecha.
- Beneficiario.
- Cuenta de origen y cuenta de destino.
- Monto.
- Estado de auditoría, verificación y conciliación.

**Versiones**:

- **Transacciones**: listado navegable con DataTables, con búsqueda y paginación.
- **Libro diario**: reporte mensual en Contabilidad > Reportes > Libro Diario. Muestra una fila por partida y una fila por cada cuenta afectada, con fecha, referencia, código y nombre de la cuenta, concepto, debe, haber, segunda moneda y tipo de cambio. Se filtra por mes y año.
- **Libro diario consolidado**: reporte aparte, en Contabilidad > Reportes > Libro Diario Consolidado, que agrupa por tipo de documento y cuenta.
- **Descarga Excel**: el reporte Libro Diario genera un archivo Excel del mes; la generación se procesa en segundo plano.

Con estas versiones podrá revisar el mes a su ritmo y descargar el detalle completo para compartirlo con su contador.

## API (llamadas desde sistemas externos)

### Listado del libro diario (DataTables)
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d 'f_start=2026-08-01&f_end=2026-08-31&draw=1&start=0&length=40&search[value]=&order[0][column]=1&order[0][dir]=asc' \
  https://app.zauru.com/accounting/reports/daily_ledger_datatables.json
```

Esto devolverá un JSON similar a este:
```json
{
  "draw": 1,
  "recordsTotal": 120,
  "recordsFiltered": 120,
  "data": [
    {
      "zid": "1",
      "date": "01/08/2026",
      "reference": "FAC-0001",
      "code": "1.01",
      "account": "Caja",
      "memo": "Pago a proveedor",
      "owe": "",
      "have": "Q1,500.00",
      "second_currency": "",
      "exchange_rate": ""
    },
    {
      "zid": "2",
      "date": "02/08/2026",
      "reference": "FAC-0002",
      "code": "4.01",
      "account": "Ventas",
      "memo": "Venta de mercaderia",
      "owe": "Q2,000.00",
      "have": "",
      "second_currency": "",
      "exchange_rate": ""
    }
  ]
}
```