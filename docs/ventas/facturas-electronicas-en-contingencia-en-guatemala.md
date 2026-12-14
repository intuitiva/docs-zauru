---
title: "Facturas electrónicas en contingencia en Guatemala"
sidebar_label: "Facturas electrónicas en contingencia en Guatemala"
sidebar_position: 17
---

Cuando se cae el internet o el certificador no responde y los clientes esperan su factura, la factura en contingencia permite seguir vendiendo. Las facturas electrónicas en contingencia se utilizan cuando no es posible emitir una factura electrónica estándar debido a problemas técnicos o de conectividad con el certificador. Estas facturas permiten a los contribuyentes continuar con sus operaciones comerciales sin interrupciones mientras se resuelven los problemas técnicos.

## Proceso operativo de emitir facturas electrónicas en contingencia

Para la persona que está emitiendo una factura, el proceso de contingencia es completamente transparente; eso significa que el operador no tendrá que realizar ninguna acción distinta a lo que usualmente hace para generar una factura electrónica.

Sabiendo que el proceso es el mismo, la diferencia está en la representación gráfica de la factura, que sufre los siguientes cambios:

<figure>

![Diferencia facturas FEL en contingencia](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-1.png)

<figcaption><a href="https://app.zauru.com/sales/unpaid_invoices/:id/print">{"https://app.zauru.com/sales/unpaid_invoices/:id/print"}</a></figcaption>
</figure>

Los cambios que se deben mostrar en la representación gráfica son 3:

1. Debe mostrarse el texto "DOCUMENTO EN CONTINGENCIA".
2. El número de autorización debe cambiar a número de acceso: al emitir una factura en contingencia no se genera un número de contingencia, sino un número de acceso.
3. No debe salir el número de factura (no la serie).

Cuando se emite, ya se le puede imprimir la factura al cliente o enviarla por correo, aunque no tenga número de factura. Esto es permitido por la SAT porque el verificador de facturas de SAT permite buscar el documento por número de acceso.

![Verificador de la SAT](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-2.png)

Si se genera una factura en contingencia, Zauru intentará enviar la factura al certificador cada 5 minutos para que el certificador nos asigne un número de factura. De igual manera, al cliente ya se le dio la representación gráfica solo con número de acceso y sin número de autorización o número de factura. Por lo anterior, para obtener el número de factura deberá entrar al validador de la SAT y utilizar el número de acceso, después de recibir el documento impreso o el correo.

## Proceso administrativo para notificar a la SAT que se emitieron facturas en contingencia.

Se desarrolló un reporte nuevo que muestra todas las facturas en contingencia entre fechas. El reporte se encuentra en "Ventas" -> "Reportes" -> "Documentos emitidos en contingencia":

<figure>

![Reporte de documentos emitidos en contingencia](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-3.png)

<figcaption><a href="https://app.zauru.com/sales/reports/documents_issued_in_contingency">{"https://app.zauru.com/sales/reports/documents_issued_in_contingency"}</a></figcaption>
</figure>

Si todavía no tiene número de factura, es porque aún no se han enviado al certificador para que le asigne un número de factura. En el caso de la imagen, ya se certificaron todas las facturas en contingencia.

Cuando las facturas en contingencia se logran enviar al certificador (con los intentos cada 5 minutos), se envía un correo a la dirección configurada para el reporte de contingencia (o, si no se configuró ninguna, a los empleados activos que tengan correo electrónico). El correo notifica que ya se lograron emitir las facturas en contingencia, indica la fecha y la hora en que se emitieron, así como cuántas facturas en contingencia se emitieron desde cada agencia, tienda o sucursal. El correo será similar a este:

![Correo de notificación de contingencia](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-4.png)

NOTA: Se recomienda confirmar lo que indica el correo con el reporte "Documentos emitidos en contingencia".

Con la información del correo, se puede notificar a la SAT que se emitieron facturas en contingencia en la Agencia Virtual de la SAT:

![Menú de Agencia virtual de la SAT](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-5.png)

Y dentro de esa opción tendremos que registrar cada una de las agencias/tiendas/sucursales con facturas en contingencia.

![Registrar la contingencia](/img/ventas/facturas-electronicas-en-contingencia-en-guatemala-6.png)

Registrar las contingencias en la SAT es un proceso adicional, pero permite mantener la continuidad operativa del negocio y no dejar de facturar.
