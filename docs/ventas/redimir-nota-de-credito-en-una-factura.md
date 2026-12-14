---
title: "Redimir una nota de crédito emitida a una factura"
sidebar_label: "Redimir una nota de crédito emitida a una factura"
sidebar_position: 14
---

¿Le emitió una nota de crédito a un cliente y ahora llega a comprar de nuevo? Lo natural es aplicar ese saldo a favor a la factura pendiente, para que pague menos o no pague nada. Este tutorial le muestra cómo redimir una nota de crédito sobre una factura no pagada.


1. Ir a "Ventas".
2. Seleccionar "Facturas no Pagadas".

<figure>

![Listado de facturas no pagadas en el módulo de ventas](/img/ventas/redimir-nota-de-credito-en-una-factura-1.png)

<figcaption><a href="https://app.zauru.com/sales/unpaid_invoices">{"https://app.zauru.com/sales/unpaid_invoices"}</a></figcaption>
</figure>

3. Click sobre "Cobrar" (La tarjeta).

<figure>

{/* screenshot: {"captureMode":"blocked","blockedCause":"Este paso solo se distinguía con una espera. El aviso depende de crear o modificar un registro, y esa escritura no se ejecuta."} */}

![Vista con botón Cobrar de una factura no pagada](/img/ventas/redimir-nota-de-credito-en-una-factura-2.png)

<figcaption><a href="https://app.zauru.com/sales/unpaid_invoices">{"https://app.zauru.com/sales/unpaid_invoices"}</a></figcaption>
</figure>



Le aparecerán las opciones para crear un nuevo pago, los campos que debe llenar son los siguientes:

<figure>

![Formulario de nuevo pago con redención de nota de crédito](/img/ventas/redimir-nota-de-credito-en-una-factura-3.png)

<figcaption><a href="https://app.zauru.com/sales/payments/new">{"https://app.zauru.com/sales/payments/new"}</a></figcaption>
</figure>

a. Completar "Fecha" con la fecha del cobro.

b. Seleccionar el "Punto de Pago".

c. Seleccionar el "Método de Pago" de redención de la nota de crédito.

d. Completar "Referencia" con una breve referencia del pago. Para asociar el pago con la nota de crédito, escribir el número de la nota en este campo.

e. Si se emitió un recibo al cliente, completar "Recibo" con su número.

f. Completar el "Monto" de la nota de crédito que se aplica.

g. Presionar "Crear pago".

Al guardar aparecerá un mensaje de éxito. Si el cliente cancela la factura, el pago se aplica con normalidad; si queda un saldo, la factura seguirá en "Facturas no Pagadas" por la diferencia.

Así quedó aplicada la nota de crédito: si cubría todo el saldo, la factura desaparece de las pendientes; si no, seguirá apareciendo por la diferencia hasta que el cliente la cancele. La próxima vez que ese cliente vuelva, podrá repetir el proceso con cualquier otra nota de crédito que tenga a su favor.

## API (llamadas desde sistemas externos)

### Redimir una nota de crédito en su factura asociada
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/sales/sales_notes/credit_notes/1/redeem_with_associated_invoice.json
```
