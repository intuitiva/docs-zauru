---
title: "Libro de Compras"
sidebar_label: "Libro de Compras"
sidebar_position: 12
---

Cada mes, al preparar la declaración del IVA, su contador necesita el detalle de todo lo que la empresa compró y gastó. El libro de compras le entrega ese detalle, con el IVA crédito fiscal y los impuestos extra de cada documento, listo para revisar y compartir.

Para localizar el libro de compras nos vamos a:

  - Contabilidad
  - Reportes
  - "Libro de Compras"

<figure>

![Libro de Compras](/img/reportes-de-contabilidad/libro-de-compras-1.png)

<figcaption><a href="https://app.zauru.com/accounting/reports/purchase_ledger">{"https://app.zauru.com/accounting/reports/purchase_ledger"}</a></figcaption>
</figure>

Es un reporte fiscal que lista las compras y gastos del mes que tienen proveedor y número de documento.

**Parámetros**:

- **Mes**: mes a reportar.

**Información mostrada**:

- Fecha de Emisión, Tipo de Documento y Referencia.
- Número de Documento.
- NIT del Contribuyente.
- Nombre del Contribuyente.
- Compra de Servicios y Compra de Productos.
- Importar y Exento.
- Pequeño Contribuyente.
- Derivados del Petróleo e IDP.
- IVA.
- Impuestos extra configurados (hasta tres).
- Total.

El libro de compras utiliza las cuentas configuradas en [Configuraciones](../contabilidad/configuraciones) para identificar gastos de combustible, impuestos al combustible y otros impuestos extra.

**Generación asíncrona**: el reporte se genera en segundo plano. El sistema mostrará el progreso y, al finalizar, permitirá consultarlo en pantalla y descargar el Excel.

Una vez descargado el Excel, podrá revisarlo con calma y entregárselo a su contador para la declaración del IVA.
