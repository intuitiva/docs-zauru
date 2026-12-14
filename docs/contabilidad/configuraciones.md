---
title: "Configuraciones"
sidebar_label: "Configuraciones"
sidebar_position: 1
---

Cada empresa maneja la contabilidad a su manera, y esta página es el punto de partida para dejar el módulo trabajando como usted lo necesita. Conviene revisarla cuando empieza a usar Zauru por primera vez, cuando su contador define nuevas cuentas de IVA o de inventario, o cuando necesita proteger un periodo ya declarado. Aquí se establecen las cuentas contables que reciben las transacciones automáticas y los parámetros generales del módulo. Zauru le permite especificar las siguientes configuraciones:

## Pasos para configurar

Los pasos para establecer las configuraciones de contabilidad son los siguientes:

1. Ir a "Contabilidad".
2. Seleccionar el icono de "Configuraciones".
3. Seleccione la cuenta contable a la que deberán ir todas las transacciones de **IVA por Pagar** (ventas).
4. Seleccione la cuenta contable a la que deberán ir todas las transacciones de **IVA por Cobrar** (compras).
5. Seleccione la cuenta contable a la que deberán ir todas las transacciones de **Activo de Inventario** (compras).
6. Seleccione la cuenta contable a la que deberán ir todas las transacciones de **Gasto del Costo de Inventario** (ventas).
7. Seleccione la cuenta de capital para el cierre de resultados (**Capital con Resultados del Ejercicio**).
8. Establezca la fecha de cierre contable (**Cerrado hasta**) si lo desea.
9. Configure las prioridades de centro de costos para ventas y compras.
10. Configure las cuentas del libro de compras (**Libro de Compras**) según sus necesidades fiscales.
11. Seleccione "Actualizar Configuraciones" para aplicar los cambios.

<figure>

![imagen1](/img/contabilidad/configuraciones-1.jpg)

<figcaption><a href="https://app.zauru.com/accounting/accounting_settings/new">{"https://app.zauru.com/accounting/accounting_settings/new"}</a></figcaption>
</figure>

Con las configuraciones actualizadas, cada venta y cada compra generará sus transacciones de IVA e inventario en las cuentas correctas sin trabajo manual adicional. Si en el futuro cambia de cuentas o quiere proteger un periodo ya cerrado, este es el lugar para ajustarlo.

## Cuentas contables del sistema

### IVA por Pagar

Seleccione la cuenta contable a la que deberán ir todas las transacciones de IVA por Pagar al emitir facturas de venta.

### IVA por Cobrar

Seleccione la cuenta contable a la que deberán ir todas las transacciones de IVA por Cobrar al registrar compras.

### Activo de Inventario

Seleccione la cuenta de activo que registra el monto del inventario cuando se compra mercadería. El activo de inventario se incrementa cada vez que usted compra producto y se debita cuando lo vende.

### Gasto del Costo de Inventario

Seleccione la cuenta de gasto que registra el costo del inventario cuando se genera una venta. Al vender un producto se registra una transacción desde Activo de Inventario hacia Gasto del Costo de Inventario.

### Capital con Resultados del Ejercicio

Seleccione la cuenta de capital (patrimonio) a la que se trasladarán los resultados del cierre mensual y anual del estado de resultados. Generalmente se utiliza una cuenta como "Utilidades del periodo" o "Resultados acumulados".

## Cierre contable

### Cerrado hasta

Establezca una fecha hasta la cual el sistema considera cerrada la contabilidad. Las transacciones con fecha anterior a esta fecha no podrán ser creadas, editadas ni borradas. Esto protege periodos contables ya revisados y declarados.

## Prioridad de centro de costos

### Prioridad de asignación de costos en ventas

Define el orden de prioridad para asignar automáticamente el centro de costo en las transacciones generadas por ventas. Las opciones son combinaciones de:

- Término de pago
- Agencia
- Empleado

Ejemplo: "Payment Term > Agency > Employee" significa que primero se busca el centro de costo del término de pago; si no tiene, el de la agencia; si no tiene, el del empleado.

### Prioridad de asignación de costos en compras

Define el orden de prioridad para asignar automáticamente el centro de costo en las transacciones generadas por compras, con las mismas opciones de combinación.

## Libro de Compras

Si la SAT o su contador le piden desglosar el combustible, ciertos impuestos o el correlativo interno en el libro de compras, estas configuraciones le permiten adaptarlo a los requisitos fiscales que le apliquen:

### Gasto por derivados de petróleo

Seleccione la cuenta contable que registra el gasto por derivados de petróleo para que aparezca identificado en el libro de compras.

### Gasto por derivados de petróleo 2

Cuenta secundaria de gasto por derivados de petróleo para identificación adicional.

### IDP

Cuenta que registra el IDP (impuesto a los derivados de petróleo) para su desglose en el libro de compras.

### IDP 2

Cuenta secundaria de IDP.

### Impuesto adicional

Cuentas contables para impuestos adicionales que requieran ser identificados por separado en el libro de compras.

### Impuesto adicional 2

Cuenta contable para un impuesto adicional, identificada por separado en el libro de compras.

### Impuesto adicional 3

Cuenta contable para un impuesto adicional, identificada por separado en el libro de compras.

### Inferir el número de Serie del # de Factura y colocarlo en una columna

Active esta opción si necesita una columna de serial en el libro de compras. El serial se toma del número de factura: la parte anterior al primer espacio o guión se usa como serial y el resto como número de documento. El # de Factura debería separar la Serie del Número por medio de un espacio (' ') o un guión ('-').
