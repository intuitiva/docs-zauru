---
title: "Libro de Compras"
sidebar_label: "Libro de Compras"
sidebar_position: 12
---

Cada mes, al preparar la declaración del IVA, su contador necesita el detalle de todo lo que la empresa compró y gastó. El libro de compras le entrega ese detalle, con el IVA crédito fiscal y los impuestos extra de cada documento, listo para revisar y compartir.

Para localizar el libro de compras nos vamos a:

  - Contabilidad
  - Reportes
  - Libro de compras

<figure>

![Libro de Compras](/img/reportes-de-contabilidad/libro-de-compras-1.png)

<figcaption><a href="https://app.zauru.com/accounting/reports/purchase_ledger">{"https://app.zauru.com/accounting/reports/purchase_ledger"}</a></figcaption>
</figure>

Es un reporte fiscal que lista las compras y gastos del mes que tienen proveedor y número de documento.

**Parametros**:

- **Mes y año**: mes a reportar.

**Informacion mostrada**:

- Fecha de emision, tipo de documento y referencia.
- Numero de documento.
- NIT del proveedor.
- Nombre del proveedor.
- Monto de la compra (compras de servicios y de productos).
- Importaciones y compras exentas.
- Compras de pequeno contribuyente.
- Combustible e impuesto al combustible.
- IVA credito fiscal.
- Impuestos extra configurados (hasta tres).
- Total.

El libro de compras utiliza las cuentas configuradas en [Configuraciones](../contabilidad/configuraciones) para identificar gastos de combustible, impuestos al combustible y otros impuestos extra.

**Generacion asincrona**: el reporte se genera en segundo plano. El sistema mostrara el progreso y, al finalizar, permitira consultarlo en pantalla y descargar el Excel.

Una vez descargado el Excel, podrá revisarlo con calma y entregárselo a su contador para la declaración del IVA.
