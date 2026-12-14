---
title: "Transacciones"
sidebar_label: "Transacciones"
sidebar_position: 0
---

Cada vez que entra o sale dinero sin pasar por una venta o una compra —un ajuste, un gasto menor, un traslado entre cuentas—, necesita una transacción contable que lo registre. La transacción es el documento con el que se mueven los saldos entre cuentas: por ser un sistema de partida doble, el dinero no aparece ni desaparece, tiene que proceder de alguna cuenta para acreditarse en otra cuenta.

## Tutoriales

1. **[Cheques emitidos (normales y post-fechados)](/contabilidad/transacciones/cheques-emitidos)**: registro de un cheque normal o post-fechado, con su impresión.
2. **[Contraseñas de pago a proveedores](/contabilidad/transacciones/contrasenas-de-pago)**: creación e impresión de la contraseña de pago de una factura al crédito.
3. **[Controlar viáticos (anticipados y vencidos)](/contabilidad/transacciones/control-de-viaticos)**: registro de viáticos pagados por anticipado o vencidos, con la caja chica del empleado.
4. **[Depósitos en banco](/contabilidad/transacciones/depositos-en-banco)**: registro de depósitos de clientes, préstamos o puntos de venta en una cuenta monetaria.
5. **[Gastos de insumos sin control de inventario](/contabilidad/transacciones/gastos-de-insumos)**: registro de compras de insumos de oficina que no llevan inventario.
6. **[Manejo de cajas chicas](/contabilidad/transacciones/manejo-de-cajas-chicas)**: gastos de caja chica pagados anticipadamente o vencidos.
7. **[Pagar salarios (incluyendo prestaciones)](/contabilidad/transacciones/pagar-salarios)**: pago de la planilla y las prestaciones, con desglose de comisiones u otros conceptos.
8. **[Pagar servicios básicos](/contabilidad/transacciones/pagar-servicios-basicos)**: pago de servicios básicos al contado o registro de la factura al crédito.
9. **[Pagar y cobrar a un beneficiario en una sola transacción](/contabilidad/transacciones/pagar-y-cobrar-a-un-beneficiario)**: cobro y pago en un solo movimiento, por ejemplo un préstamo descontado del salario.

## Listado de transacciones

El listado de transacciones permite:

<figure>

![Listado de transacciones contables con filtros y nube de etiquetas](/img/contabilidad/transacciones-partidas-contables-1.png)

<figcaption><a href="https://app.zauru.com/accounting/entries">{"https://app.zauru.com/accounting/entries"}</a></figcaption>
</figure>

- Filtrar por tipo: **Todos**, **Ingresos**, **Salidas** o **Transferencias**.
- Filtrar por etiqueta (tag) usando la nube de etiquetas.
- Filtrar por rango de fechas (fecha de transaccion o fecha de creacion).
- Buscar por texto (referencia, numero de documento, beneficiario, etc.).

### Busqueda en el listado

Al presionar Enter en el cuadro de busqueda del listado de transacciones, el sistema bloquea el campo mientras se esta ejecutando la busqueda. Esto evita que se lancen busquedas superpuestas y le da resultados de filtrado mas confiables. Si repite la misma busqueda en menos de 20 segundos, el sistema la omite; espere unos segundos antes de repetirla.

<figure>

![Cuadro de búsqueda del listado de transacciones bloqueado mientras se ejecuta la búsqueda](/img/contabilidad/transacciones-partidas-contables-4.png)

<figcaption><a href="https://app.zauru.com/accounting/entries">{"https://app.zauru.com/accounting/entries"}</a></figcaption>
</figure>

El campo se habilita automaticamente en cuanto termina la busqueda, por lo que puede seguir filtrando sin interrupciones.

## Crear una transaccion

Puede crear una transacción desde "Transacciones" o "Cuentas" y acreditar o debitar de una cuenta.

<figure>

![Formulario de creación de nueva transacción con campos y splits](/img/contabilidad/transacciones-partidas-contables-2.png)

<figcaption><a href="https://app.zauru.com/accounting/entries/new">{"https://app.zauru.com/accounting/entries/new"}</a></figcaption>
</figure>

### Campos de la transaccion

- **Beneficiario**: persona o empresa asociada a la transaccion. Puede crear un nuevo beneficiario desde el mismo formulario.
- **Contrato**: se asigna automaticamente cuando la transaccion se crea desde un contrato; no es un campo del formulario.
- **Generar Impresión**: marcar si desea poder imprimir la transaccion como cheque o comprobante.
- **No Negociable**: para cheques que requieren endoso restringido. Solo aparece cuando marca "Generar Impresión".
- **Referencia**: texto para identificar la transaccion en listados.
- **Factura #**: numero de factura asociada.
- **Fecha de Factura**: fecha de emision de la factura.
- **Fecha**: fecha de la transaccion contable.
- **Cuenta**: cuenta desde donde sale o entra el dinero.
- **Centro de Costo**: proyecto o departamento al que se asigna la transaccion. Solo aparece si la empresa tiene centros de costo activos.
- **Tipo de Documento Origen**: origen de la transaccion; con "Otros (Manual)" se habilita la póliza.
- **Póliza**: numeracion secuencial del mes; solo aparece cuando el tipo de documento origen es "Otros (Manual)".
- **Monto**: cantidad de la transaccion.
- **Splits (desgloses)**: permite distribuir el monto entre multiples cuentas. Se pueden agregar mas filas con el boton "+".
- **IVA**: el boton "+IVA" agrega automaticamente un split con el calculo del IVA, basado en la configuracion de la entidad; solo aparece si la entidad tiene configurada su cuenta de IVA.
- **Proyectos**: tags para clasificar la transaccion.
- **Destinatario**: usuarios a quienes se les asigna seguimiento de la transaccion.
- **Razón**: motivo de la delegacion.
- **Memo**: notas internas sobre la transaccion.
- **Imagen**: adjuntar una imagen del documento (factura, recibo, etc.).
- **PDF**: adjuntar archivo PDF.

### Ordenes de compra asociadas

Al crear una transaccion desde una orden de compra con el boton "Asociar Nueva Transacción", el pago queda vinculado con la compra.

### Notas de credito asociadas

Tambien se puede crear la transaccion desde una nota de credito con el boton "Asociar Nueva Transacción" para registrar su aplicacion.

### Planillas asociadas

Las transacciones pueden vincularse a planillas de sueldos para registrar el pago de salarios: cree la transaccion desde la planilla con el boton "Asociar Nueva Transacción".

### Previsualizacion

Antes de crear la transaccion, puede hacer clic en "Vista Previa" para verificar que todos los datos y calculos sean correctos.

### Historial de cambios (bitacora)

Al editar una transaccion se genera una bitacora del historial de la misma en el detalle de la transaccion. Esto con el fin de no perder trazabilidad de los cambios que se han hecho en la transaccion. En el detalle de la transaccion, en la seccion "Historial de la Transacción" puede ver:

<figure>

![Detalle de una transacción con sección de historial y botones de acción](/img/contabilidad/transacciones-partidas-contables-3.png)

<figcaption><a href="https://app.zauru.com/accounting/entries/1">{"https://app.zauru.com/accounting/entries/1"}</a></figcaption>
</figure>

- El numero de revision.
- El tipo de operacion (creacion, edicion o borrado).
- La fecha y hora del cambio.
- Los valores anteriores de cada campo.

## Editar una transaccion

El formulario es igual que al crear una transaccion. Al guardar se registra automaticamente en la bitacora.

## Borrar una transaccion

El borrar una transaccion la eliminara del sistema permanentemente, devolviendo los saldos a las cuentas pertinentes. Solo se puede borrar si no esta verificada, auditada ni conciliada, y si la fecha no cae en un periodo cerrado. Si se quiere anular una transaccion pero que no se elimine de la contabilidad, necesita editarla y colocar los montos a cero.

## Verificar una transaccion

La verificacion marca la transaccion como conciliada contra el estado de cuenta: una transaccion verificada no se puede borrar, pero si editar. Para bloquear tambien la edicion, use la auditoria.

Para verificar una transaccion:
1. Vaya a "Contabilidad" y abra la cuenta del movimiento.
2. En el listado de movimientos de la cuenta (o en "Balance"), haga clic en "Verificar" dentro de la columna "V?" de la transaccion.

La transaccion mostrara un icono de verificacion y ya no podra borrarse.

## Auditar una transaccion

La auditoria es un segundo nivel de bloqueo. Una transaccion auditada no puede ser:
- Editada
- Borrada

Para auditar una transaccion:
1. Vaya a "Contabilidad" y abra la cuenta del movimiento.
2. En el listado de movimientos de la cuenta (o en "Balance"), haga clic en "Auditar" dentro de la columna "A?" de la transaccion.

La transaccion mostrara un icono de auditoria. Una vez auditada, solo puede ser leida.

## Imprimir una transaccion

### Impresion individual

Desde el detalle de la transaccion, haga clic en el boton de impresion de la plantilla que desea usar (por ejemplo, "Imprimir como Cheque"). El sistema abrira una vista de impresion usando esa plantilla. Puede imprimir como:
- Cheque
- Contrasena de pago
- Comprobante contable

### Impresion multiple

La impresion multiple se realiza desde el reporte de activos imprimibles por correlativo, no desde el listado de transacciones:
1. Abra el reporte y elija el activo, el prefijo y el rango de correlativos.
2. Al pie del listado aparecen los botones de impresion, uno por cada plantilla configurada.
3. Haga clic en el boton de la plantilla con la que desea imprimir.

### Descargar PDF multiple

En el mismo reporte, junto a cada boton de impresion aparece el de descarga en PDF, que genera un archivo para archivar o enviar por correo.

Con esto ya domina el documento más importante de la contabilidad: cada movimiento de su empresa puede quedar registrado, revisado y respaldado en papel o en PDF.

## API (llamadas desde sistemas externos)

### Crear transaccion SIN imagen
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "entry": {
      "contract_id": "",
      "payee_id": "1",
      "reference": "prueba sin imagen",
      "invoice": "# de factura(texto)",
      "invoice_date": "2018-09-29",
      "date": "2018-09-28",
      "account_id": "1",
      "amount": "100",
      "splits_attributes": {
        "0": {
          "reference": "primer split",
          "account_id": "2",
          "amount": "90.0"
        },
        "1": {
          "reference": "segundo split",
          "account_id": "3",
          "amount": "10"
        }
      },
      "memo": "memo"
    }
  }' \
  https://app.zauru.com/accounting/entries.json
```

Esto devolverá un JSON similar a este:
```json
{
  "date": [
    "Fecha mínima 2020-12-31"
  ]
}
```

### Crear transaccion CON imagen
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "Content-Type: multipart/form-data" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -F "entry[payee_id]=1" \
  -F "entry[reference]=prueba con imagen" \
  -F "entry[invoice]=# de factura (texto)" \
  -F "entry[date]='2018-09-28'" \
  -F "entry[date]='2018-09-28'" \
  -F "entry[account_id]=1" \
  -F "entry[amount]=100" \
  -F "entry[image]=@Desktop/imagen-en-desktop.png" \
  -F "entry[splits_attributes][0][reference]=primer split" \
  -F "entry[splits_attributes][0][account_id]=2" \
  -F "entry[splits_attributes][0][amount]=90" \
  -F "entry[splits_attributes][1][reference]=segundo split" \
  -F "entry[splits_attributes][1][account_id]=3" \
  -F "entry[splits_attributes][1][amount]=10" \
  -F "entry[memo]=memo" \
  https://app.zauru.com/accounting/entries.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": "54445565",
    "zid": "270",
    "printable": false,
    "invoice": null,
    "id_number": null,
    "reference": "INGRESO INVENTARIO 19.05.2026",
    "date": "2026-05-19",
    "income": null,
    "memo": null,
    "image": null,
    "verified": false,
    "audited": false,
    "payee_id": "1997430",
    "entity_id": "1303",
    "reconciliation_id": null,
    "updater_id": "1274",
    "account_id": "77704",
    "amount": "750.00",
    "created_at": "2026-05-19 11:31:08.795876",
    "updated_at": "2026-05-19 11:31:08.836408",
    "splits_count": "1",
    "invoice_date": "2026-05-19",
    "pdf": null,
    "contract_id": null,
    "verified_at": null,
    "audited_at": null,
    "conciliation_id": null,
    "split_conciliation_id": null,
    "endorsement_restriction": false,
    "exempt": false,
    "small_taxpayer": false,
    "external_image_url": null,
    "reception_id": "552832",
    "inventory_audit_id": null,
    "source_doc_type_id": "4",
    "monthly_entry_source_doc_type_id": "225289",
    "cost_center_id": null
  }
]
```

### Borrar una transaccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/entries/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "base": [
    "Translation missing: es-GT.NotDestroyable"
  ]
}
```

### Obtener detalle de una transaccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/entries/1.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": 1,
  "zid": 1,
  "printable": false,
  "invoice": "A-1050",
  "id_number": null,
  "reference": "",
  "date": "2010-04-07",
  "income": false,
  "memo": "",
  "image": {
    "url": null,
    "standard": {
      "url": null
    }
  },
  "verified": false,
  "audited": false,
  "payee_id": 1,
  "entity_id": 1,
  "reconciliation_id": null,
  "updater_id": 1,
  "account_id": 2,
  "amount": "300.0",
  "created_at": "2010-04-08T05:22:31.000Z",
  "updated_at": "2010-04-08T05:22:31.000Z",
  "splits_count": 1,
  "invoice_date": null,
  "pdf": {
    "url": null,
    "thumbnail": {
      "url": null
    }
  },
  "contract_id": null,
  "verified_at": null,
  "audited_at": null,
  "conciliation_id": null,
  "split_conciliation_id": null,
  "endorsement_restriction": false,
  "exempt": false,
  "small_taxpayer": false,
  "external_image_url": null,
  "reception_id": null,
  "inventory_audit_id": null,
  "source_doc_type_id": 3,
  "monthly_entry_source_doc_type_id": null,
  "cost_center_id": null,
  "account": {
    "id": 2,
    "zid": 2,
    "name": "efectivo",
    "description": ""
  },
  "splits": [
    {
      "id": 1,
      "entry_id": 4,
      "amount": "300.0",
      "account_id": 5,
      "exchange_amount": null,
      "created_at": "2010-04-08T05:22:31.000Z",
      "updated_at": "2010-04-08T05:22:31.000Z",
      "reference": null,
      "verified": false,
      "verified_at": null,
      "audited": false,
      "audited_at": null,
      "cost_center_id": null,
      "entity_id": 1
    }
  ],
  "submissions": []
}
```

### Obtener el formulario de nueva transaccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/entries/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "54445565",
  "zid": "270",
  "printable": false,
  "invoice": null,
  "id_number": null,
  "reference": "INGRESO INVENTARIO 19.05.2026",
  "date": "2026-05-19",
  "income": null,
  "memo": null,
  "image": null,
  "verified": false,
  "audited": false,
  "payee_id": "1997430",
  "entity_id": "1303",
  "reconciliation_id": null,
  "updater_id": "1274",
  "account_id": "77704",
  "amount": "750.00",
  "created_at": "2026-05-19 11:31:08.795876",
  "updated_at": "2026-05-19 11:31:08.836408",
  "splits_count": "1",
  "invoice_date": "2026-05-19",
  "pdf": null,
  "contract_id": null,
  "verified_at": null,
  "audited_at": null,
  "conciliation_id": null,
  "split_conciliation_id": null,
  "endorsement_restriction": false,
  "exempt": false,
  "small_taxpayer": false,
  "external_image_url": null,
  "reception_id": "552832",
  "inventory_audit_id": null,
  "source_doc_type_id": "4",
  "monthly_entry_source_doc_type_id": "225289",
  "cost_center_id": null
}
```

### Obtener el formulario de edicion de una transaccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/entries/1/edit.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": 1,
  "zid": 1,
  "printable": false,
  "invoice": "A-1050",
  "id_number": null,
  "reference": "",
  "date": "2010-04-07",
  "income": false,
  "memo": "",
  "image": {
    "url": null,
    "standard": {
      "url": null
    }
  },
  "verified": false,
  "audited": false,
  "payee_id": 1,
  "entity_id": 1,
  "reconciliation_id": null,
  "updater_id": 1,
  "account_id": 2,
  "amount": "300.0",
  "created_at": "2010-04-08T05:22:31.000Z",
  "updated_at": "2010-04-08T05:22:31.000Z",
  "splits_count": 1,
  "invoice_date": null,
  "pdf": {
    "url": null,
    "thumbnail": {
      "url": null
    }
  },
  "contract_id": null,
  "verified_at": null,
  "audited_at": null,
  "conciliation_id": null,
  "split_conciliation_id": null,
  "endorsement_restriction": false,
  "exempt": false,
  "small_taxpayer": false,
  "external_image_url": null,
  "reception_id": null,
  "inventory_audit_id": null,
  "source_doc_type_id": 3,
  "monthly_entry_source_doc_type_id": null,
  "cost_center_id": null
}
```

### Actualizar una transaccion
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PUT \
  -d '{
    "entry": {
      "payee_id": "1",
      "reference": "prueba actualizada",
      "date": "2018-09-28",
      "account_id": "1",
      "amount": "150",
      "splits_attributes": {
        "0": {
          "reference": "primer split",
          "account_id": "2",
          "amount": "140.0"
        },
        "1": {
          "reference": "segundo split",
          "account_id": "3",
          "amount": "10"
        }
      },
      "memo": "memo actualizado"
    }
  }' \
  https://app.zauru.com/accounting/entries/1.json
```

Si la validacion falla, devolvera un JSON con los errores:
```json
{
  "amount": [
    "No coinciden los montos"
  ],
  "date": [
    "Fecha mínima 2020-12-31"
  ]
}
```

### Listado de transacciones (datatables)
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "start": 0,
    "length": 40,
    "scope": "all"
  }' \
  https://app.zauru.com/accounting/entries/datatables.json
```

## API de tipos de documento fuente mensual (llamadas desde sistemas externos)

### Consultar listado de tipos de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types.json
```

Esto devolverá un JSON similar a este:
```json
[
  {
    "id": 1,
    "zid": 1,
    "entity_id": 2,
    "user_id": 3,
    "source_doc_type": 8,
    "reference": null,
    "month": 8,
    "year": 2015,
    "entries_count": 0,
    "created_at": "2023-01-17T02:48:04.404Z",
    "updated_at": "2023-01-17T02:48:04.404Z"
  },
  {
    "id": 4,
    "zid": 4,
    "entity_id": 2,
    "user_id": 3,
    "source_doc_type": 9,
    "reference": null,
    "month": 8,
    "year": 2015,
    "entries_count": 0,
    "created_at": "2023-01-17T02:48:04.408Z",
    "updated_at": "2023-01-17T02:48:04.408Z"
  }
]
```

### Obtener detalle de un tipo de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types/1.json
```

La respuesta es un arreglo con las cuentas afectadas por las transacciones de ese tipo de documento.

### Consultar las transacciones de un tipo de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types/1/show_entries.json
```

La respuesta es un arreglo con las transacciones del tipo de documento fuente mensual.

### Obtener el formulario de nuevo tipo de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types/new.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": null,
  "zid": null,
  "entity_id": 1,
  "user_id": null,
  "source_doc_type": 0,
  "reference": null,
  "month": 8,
  "year": 2026,
  "entries_count": 0,
  "created_at": null,
  "updated_at": null
}
```

### Crear un tipo de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "monthly_entry_source_doc_type": {
      "source_doc_type": 0,
      "reference": "Correlativo de ventas",
      "month": 9,
      "year": 2018
    }
  }' \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types.json
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "228408",
  "zid": "40",
  "entity_id": "1303",
  "user_id": "1",
  "source_doc_type": "3",
  "reference": null,
  "month": "6",
  "year": "2026",
  "entries_count": "4",
  "created_at": "2026-05-29 03:00:44.112386",
  "updated_at": "2026-05-29 03:00:44.112386"
}
```

### Borrar un tipo de documento fuente mensual
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/accounting/monthly_entry_source_doc_types/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
