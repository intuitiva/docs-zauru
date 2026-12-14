---
title: "Otras Configuraciones"
sidebar_label: "Otras Configuraciones"
sidebar_position: 8
---

Esta sección maneja muchas configuraciones que se permiten fijar en Zauru. Las variables que se manejan son las siguientes.

## Variables generales
Estas variables son autoexplicativas. Las nombraremos brevemente para su referencia:

- **"Deshabilitar la validación de crédito suficiente"**: Esto permite emitir facturas por sobre el límite de crédito (monto, cantidad o vencimiento).
<figure>

![deshabilitar validar limite de credito](/img/ventas/configuraciones-21.png)

<figcaption><a href="https://app.zauru.com/sales/settings/sales_settings/new">{"https://app.zauru.com/sales/settings/sales_settings/new"}</a></figcaption>
</figure>

## Variables para los Webhooks
Estas variables permiten extender Zauru y comunicarlo automáticamente con otros servicios como [Zapier](https://zapier.com "Zapier").

Esto significa que uno coloca el destino de donde se va a enviar la información de la factura recién emitida y Zauru automáticamente envía el JSON con la descripción de la factura.

## Variables para el almacenamiento externo de documentos
Estas variables sirven para publicar a servicios externos la definición de cada factura para su almacenamiento y validación.

En Guatemala se utiliza para facturas electrónicas FACE y Facturas Electrónicas en Línea FEL.

## Variables para el envío automático de correos

Estas variables sirven para automatizar el envío automático de las facturas por correo electrónico. Estas configuraciones solo funcionan para facturas emitidas y almacenadas en servicios externos (sección anterior).

Las variables configurables incluyen:

- **"Engargado de Enviar el Documento por Correo Electrónico"**: Zauru o Ninguno.
- **"Formato de Documento en el Correo Electrónico"**: Enlace o PDF.
- **Nombre para mostrar del remitente**: nombre que aparecerá junto a la dirección de origen.
- **"Dirección de origen para enviar correos por el servicio de almacenamiento externo (de:)"**: dirección que aparecerá como remitente.
- **"Dirección destino para cuando el receptor del correo responda el correo por el servicio de almacenamiento externo (responder a:)"**: Dirección para respuestas.
- **"Dirección de correo destino en Copia de Carbón para el servicio de almacenamiento externo (CC:)"**: Copia carbono.
- **"Incluir en copia de carbón (CC) al vendedor el correo por el servicio de almacenamiento externo"**: Incluir al vendedor en copia.
- **"Incluir en copia de carbón (CC) el correo del supervisor del punto de venta por el servicio de almacenamiento externo"**: Incluir al supervisor de la agencia en copia.
- **"Dirección de correo destino en Copia de Carbón Oculta para el servicio de almacenamiento externo (CCO:)"**: Copia oculta.
- **"Saludo del cuerpo del correo para el servicio de almacenamiento externo"**: Texto de saludo del correo.
- **"Asunto del Correo de FACTURAS para el servicio de almacenamiento externo (Asunto:)"**: Asunto para correos de facturas.
- **"Cuerpo del correo, debajo del saludo para el servicio de almacenamiento externo"**: Cuerpo del correo para facturas.
- **"Asunto del Correo de NOTAS DE CREDITO para el servicio de almacenamiento externo (Asunto:)"**: Asunto para correos de notas de crédito.
- **"Cuerpo del correo, debajo del saludo para el servicio de almacenamiento externo para Notas de Crédito"**: Cuerpo del correo para notas de crédito.
- **"Asunto del Correo de ANULACIÓN DE FACTURAS para el servicio de almacenamiento externo (Asunto:)"**: Asunto para correos de anulación de facturas.
- **"Cuerpo del correo, debajo del saludo para el servicio de almacenamiento externo para anulación"**: Cuerpo para correos de anulación de facturas.
- **"Asunto del Correo de ANULACIÓN DE NOTAS DE CRÉDITO para el servicio de almacenamiento externo (Asunto:)"**: Asunto para correos de anulación de notas de crédito.
- **"Cuerpo del correo, debajo del saludo para el servicio de almacenamiento externo para notas de crédito anuladas"**: Cuerpo para correos de anulación de notas de crédito.
- **"Asunto del Correo de PAGOS (Asunto:)"**: Asunto para correos de pagos.
- **"Cuerpo del correo, debajo del saludo para el correo de PAGOS"**: Cuerpo del correo para pagos.
- **"Enviar email al crear pago"**: Activar/desactivar envío automático de correos de pago.
- **Habilitar envío en ambientes no productivos**: Permite probar envíos en desarrollo/testing.
- **"No mostrar Necesita Confirmación"**: Oculta la opción de confirmar pago en la interfaz.

## Variables para Notas de Crédito

- **"Cuenta de Notas de Crédito"**: Cuenta contable para registrar notas de crédito.
- **"Cuenta de devoluciones para notas de crédito"**: Cuenta para devoluciones asociadas a notas de crédito.
- **"Días disponibles para que las notas de crédito incluyan IVA"**: Cantidad de días para la devolución del IVA.
- **"Método de pago de nota de crédito"**: Método de pago predeterminado para redención de notas de crédito.

## Variables para Cuentas de Ventas

- **"Cuenta de Venta de Productos"**: Cuenta contable predeterminada para venta de productos.
- **"Cuenta de Venta de Servicios"**: Cuenta contable predeterminada para venta de servicios.
- **"Impuesto extra 1 del ítem"**: Cuenta contable para impuesto adicional 1.
- **"Impuesto extra 2 del ítem"**: Cuenta contable para impuesto adicional 2.

## Variables de Validación y Comportamiento

- **"Habilitar Alterar la Categoría de Clientes"**: Permite cambiar la categoría de un cliente automáticamente.
- **"Usar costo promedio ponderado basado en existencias en vez de un costo promedio ponderado simple"**: Alterna el método de cálculo de costo.
- **"Política de generación de orden de producción automática"**: Define cuándo se generan órdenes de producción.
- **"Habilitar Precios Editables En Precios Unitarios Flexibles"**: Permite editar el precio final al facturar.
- **"Deshabilitar la validación de crédito suficiente"**: Permite emitir facturas por sobre el límite de crédito.
- **"Habilitar la validación de costo superior a precio"**: Impide emitir la factura cuando el costo es menor al precio.
- **"Habilitar proyectos en detalles de factura"**: Permite agregar tags en las líneas de la factura.
- **"No mostrar Sujeto a impuesto"**: Oculta la opción de factura sujeta a impuestos.
- **"Sujeto a Impuestos"**: Define si las facturas nuevas son sujetas a impuestos por defecto.
- **"Excluir decimales en monto total"**: Redondea los montos eliminando decimales.
- **"Excluir los pagos provisionales en límite de crédito"**: No considera los draft payments para el cálculo de crédito.
- **"Forzar No Sujeto a Impuestos para la categoría de beneficiarios"**: Las facturas para cierta categoría siempre serán no fiscales.

## Variables de Consolidación de Ventas

- **"Habilitar creación con petición web"**: Procesa las consolidaciones en línea en lugar de usar background jobs.

## Variables de Donaciones

- **Mostrar selección de documento para código de aceptación de donación**: Permite elegir entre factura y donación.
- **Documento predeterminado para código de aceptación de donación**: Define el tipo de documento por defecto.

## Variables para Webhooks

- **"URL del webhook para órdenes de venta"**: Destino para enviar datos de órdenes de venta.
- **"Enviar webhook al crear órdenes de venta"**: Activa/desactiva el webhook de órdenes de venta.
- **"URL del webhook a enviar la información de la factura emitida"**: Destino para enviar datos de facturas nuevas.
- **"Enviar datos de la factura emitida a webhook"**: Activa/desactiva el webhook de facturas.
- **"URL del webhook a enviar la información del pago registrado"**: Destino para enviar datos de pagos nuevos.
- **"Enviar datos de pago registrado a webhook"**: Activa/desactiva el webhook de pagos.
- **Habilitar envío de Webhook al confirmar pagos**: Envía webhook solo cuando se confirma un pago.
- **"Esconder forzosamente los clientes de otros vendedores cuando se cree un pago"**: Restringe la visibilidad de clientes entre vendedores.

## Variables para Almacenamiento Externo de Documentos (FEL)

- **Habilitar envío a servicio de almacenamiento externo**: Activa/desactiva la integración con FEL.
- **"Usuario del servicio de almacenamiento externo de documentos"**: Credenciales para el servicio FEL.
- **"Contraseña del servicio de almacenamiento externo de documentos"**: Credenciales para el servicio FEL.
- **"Contraseña EXTRA del servicio de almacenamiento externo de documentos"**: Credenciales para el servicio FEL.
- **"Usuario del servicio de almacenamiento externo de documentos (Pruebas)"**: Credenciales para modo prueba.
- **"Contraseña del servicio de almacenamiento externo de documentos (Pruebas)"**: Credenciales para modo prueba.
- **"Contraseña EXTRA del servicio de almacenamiento externo de documentos (Pruebas)"**: Credenciales para modo prueba.
- **"Certificado del servicio de almacenamiento externo de documentos"**: Firma electrónica para facturación.
- **"Contraseña del Certificado del servicio de almacenamiento externo de documentos"**: Firma electrónica para facturación.
- **"Ajuste de secuencia para correlativo FEL"**: Para ajustar la numeración en El Salvador, Costa Rica y República Dominicana.
- **"Habilitar pruebas de contingencia"**: Permite probar el modo contingencia.
- **"Registrar pago para retención de IVA"**: Activa registro de pagos de IVA retenido.
- **"Método de pago para pago de retención de IVA"**: Método para pagos de IVA retenido.
- **Campos extra 1-7**: Campos adicionales para requerimientos específicos del certificador.
- **"Proratear descuentos de línea en respuesta certificada"**: Distribuye descuentos entre líneas de la factura (disponible en empresas de Guatemala).
- **"Código FEL utilizado cuando un item es exento"**: Para facturación de ítems exentos (medicinas, vehículos).
- **"Código FEL utilizado cuando un cliente es exento"**: Para clientes exentos (maquilas, zonas francas).
- **"Manipulación de XML"**: Opciones de transformación del XML.
- **"Incluir referencia de detalle como parte de la descripción en archivo XML"**: Agrega la referencia de la línea en el XML.
- **"Adendas Personalizadas"**: Texto adicional para incluir en el XML de facturación.
- **"Incoterm para facturas de exportación"**: Término de comercio internacional para exportaciones.
