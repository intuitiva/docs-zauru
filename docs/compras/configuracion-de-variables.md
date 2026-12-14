---
title: "Configuración de Variables del Módulo de Compras"
sidebar_label: "Configuración de Variables del Módulo de Compras"
sidebar_position: 21
---

¿Quiere que las órdenes de compra se autoricen solas, que los pagos a proveedores pasen por doble revisión o que el número de factura se separe en serie y correlativo? Esos son ejemplos de lo que puede ajustar con las variables de configuración avanzada del módulo de Compras. Revíselas cuando esté montando Zauru por primera vez o cuando algún proceso de compras no se comporte como su operación lo necesita, y active únicamente las que le hagan sentido a su negocio.

Para acceder a la configuración de variables:

1. Ir a "Compras".
2. Seleccionar el icono de configuraciones.
3. Seleccionar la pestaña "Otras Configuraciones".

<figure>

![imagen1](/img/compras/configuracion-de-variables-1.png)

<figcaption><a href="https://app.zauru.com/purchases/settings/purchases_settings/new">{"https://app.zauru.com/purchases/settings/purchases_settings/new"}</a></figcaption>
</figure>

---

## Variables de Configuración

Antes de cambiar una variable, piense en el proceso concreto de su día a día que quiere mejorar: cada una de las siguientes resuelve una situación real de compras. Las listamos con su nombre técnico y una explicación de lo que hace cada una.

### Órdenes de Compra Pre-Autorizadas
**Variable:** `purchase_orders_pre_authorized`

Cuando esta variable está activada, todas las órdenes de compra nuevas se crean automáticamente como autorizadas, sin necesidad de autorizarlas manualmente. Esto agiliza el proceso para empresas que no requieren un flujo de aprobación formal.

### Cuenta de Impuesto Extra 1 y 2 en Items de Compra
**Variables:** `items_purchases_extra_tax_1_account`, `items_purchases_extra_tax_2_account`

Estas variables permiten configurar cuentas contables para impuestos adicionales que se aplican a los items de compra. Cuando se configuran, el sistema calcula y registra automáticamente estos impuestos en las partidas contables de las compras.

### Cuentas de Impuesto para Órdenes de Compra
**Variables:** `purchase_order_tax_1_account`, `purchase_order_tax_2_account`, `purchase_order_tax_3_account`, `purchase_order_tax_4_account`

Estas variables permiten configurar hasta 4 cuentas contables diferentes para impuestos que se aplican a las órdenes de compra. Cada cuenta puede representar un tipo de impuesto diferente (IVA, ISR, etc.).

### Item para Consolidados
**Variable:** `item_for_consolidates`

Define el producto por defecto que se utiliza al crear consolidados de facturas especiales. Este item se asigna automáticamente al consolidado creado a través del flujo de facturas especiales.

### Webhook de Órdenes de Compra
**Variables:** `webhook_url_purchase_orders`, `send_webhook_purchase_orders`

Permiten configurar una URL de webhook a la que Zauru enviará información de las órdenes de compra. La variable `send_webhook_purchase_orders` activa o desactiva el envío de webhooks.

### Autorizar Pagos
**Variable:** `authorize_discharge`

Cuando esta variable está activada, los pagos (descargos) requieren un paso adicional de autorización antes de ser aplicados. Esto implementa un control de doble verificación para los pagos a proveedores.

### Ocultar Etiquetas en Detalles de Compra
**Variable:** `hide_tag_in_purchase_details`

Oculta la columna de etiquetas (tags) en las líneas de detalle de las órdenes de compra y requisiciones. Útil para simplificar la interfaz si no se utilizan etiquetas.

### Ocultar Centro de Costo en Detalles de Compra
**Variable:** `hide_cost_center_in_purchase_details`

Oculta la columna de centro de costo en las líneas de detalle de las órdenes de compra y requisiciones. Útil para simplificar la interfaz si no se utilizan centros de costo.

### Ocultar Otras Agencias en Nueva Requisicion
**Variable:** `hide_other_agencies_in_new_purchase_requisition`

Restringe la lista de agencias disponibles al crear una nueva requisición de compra. Solo se muestra la agencia del empleado que está creando la requisición (o la primera agencia de bodega activa si el usuario no tiene agencia asignada), evitando que se seleccionen agencias incorrectas.

### Ocultar Otros Solicitantes en Nueva Requisicion
**Variable:** `hide_other_requestors_in_new_purchase_requisition`

Restringe la lista de solicitantes al crear una nueva requisición de compra. Solo se muestra el empleado actual como solicitante (o el primer empleado activo si el usuario no tiene empleado asociado).

### Separar Número de Factura en Dos Campos
**Variable:** `split_invoice_number_in_two_fields`

Divide el campo de número de factura en dos partes: prefijo y sufijo. Esto es útil para empresas que manejan series de facturación donde el número de factura se compone de una serie y un correlativo (ej. "A-001" donde "A" es la serie y "001" el correlativo).

### Eliminar Partidas en Recepciones Anuladas
**Variable:** `eliminate_entries_on_voided_receptions`

Cuando está activada, al anular una recepción de mercadería se eliminan automáticamente las partidas contables asociadas. Si está desactivada, el sistema genera partidas de reversión (contra-partidas) en lugar de eliminarlas.

### Mostrar Flag POS en Órdenes de Compra
**Variable:** `enable_pos_flag_in_purchase_orders_form`

Muestra una casilla de verificación "POS" en el formulario de órdenes de compra. Útil para identificar compras realizadas en punto de venta.

### Flag POS Activado por Defecto
**Variable:** `set_pos_flag_true_by_default_in_purchase_orders_form`

Cuando está activada junto con `enable_pos_flag_in_purchase_orders_form`, la casilla POS aparece marcada por defecto en las nuevas órdenes de compra.

---

## Guardar la Configuración

Para guardar los cambios en las variables de configuración:

1. Ajuste las variables según sus necesidades.
2. Al final del formulario, presione "Actualizar Configuraciones" para guardar.

<figure>

{/* screenshot: {"actions":[{"scrollTo":"input[type=\"submit\"]"}]} */}

![imagen2](/img/compras/configuracion-de-variables-2.png)

<figcaption><a href="https://app.zauru.com/purchases/settings/purchases_settings/new">{"https://app.zauru.com/purchases/settings/purchases_settings/new"}</a></figcaption>
</figure>

Le aparecerá un mensaje de éxito notificándole que la configuración se guardó exitosamente.

Con la configuración guardada, el módulo de Compras queda ajustado a la forma en que su empresa trabaja. Si más adelante nota que un proceso no se comporta como usted espera, regrese a esta pantalla: es muy probable que el ajuste que necesita esté entre estas variables.
