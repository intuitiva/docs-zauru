---
title: "Imprimir y Descargar PDF"
sidebar_label: "Imprimir y Descargar PDF"
sidebar_position: 9
---

Hay clientes que quieren llevarse una hoja física con el detalle de su reparación, y hay contadores que necesitan el comprobante en PDF; en ambos casos, la página del caso lo resuelve. Este tutorial le muestra cómo imprimir un caso de soporte o descargarlo en formato PDF usando las plantillas configuradas.

## Imprimir un Caso

Para imprimir un caso:

1. Ir a **"Soporte"**.
2. Seleccionar **"Casos Abiertos"**.
3. Hacer click sobre **"Detalles"** (ojo) en el caso deseado.
4. En la página de detalles, localizar los botones de impresión: por cada plantilla de impresión disponible aparecen dos botones, **"Imprimir como «plantilla»"** y **"Descargar PDF como «plantilla»"**.

<figure>

![imagen1](/img/casos-de-soporte/casos-imprimir-y-descargar-1.png)

<figcaption><a href="https://app.zauru.com/support/cases/:id/print">{"https://app.zauru.com/support/cases/:id/print"}</a></figcaption>
</figure>

5. Hacer click sobre **"Imprimir como «plantilla»"** para abrir la vista previa del documento con esa plantilla.
6. Presionar **CTRL + P** para enviar a la impresora.

## Descargar como PDF

Para descargar un caso en formato PDF:

1. Seguir los mismos pasos anteriores para ubicar los botones de impresión en la página de detalles.
2. En lugar de hacer click en **"Imprimir como «plantilla»"**, hacer click sobre **"Descargar PDF como «plantilla»"**.
3. El sistema generará el archivo PDF y lo descargará automáticamente.

<figure>

![imagen2](/img/casos-de-soporte/casos-imprimir-y-descargar-2.png)

<figcaption><a href="https://app.zauru.com/support/cases/:id">{"https://app.zauru.com/support/cases/:id"}</a></figcaption>
</figure>

## Plantillas de Impresión

La plantilla define cómo se verá el documento final: su membrete, sus columnas, su orden. Las plantillas de impresión disponibles dependen de la configuración de la entidad. Pueden filtrarse por:
- **Agencia** (punto de soporte)
- **Responsable** del caso
- **Creador** del caso
- **Estado** (garantía, cortesía, cerrado)

Si no tiene plantillas configuradas, contacte a su administrador del sistema para que configure las plantillas de impresión para casos de soporte.

Con el documento en mano — impreso o en PDF — el caso ya se puede entregar al cliente o archivarse. El siguiente paso natural es enviar el resumen por correo o cerrar el caso para dar por terminada la atención.

## API (llamadas desde sistemas externos)

### imprimir un caso

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/cases/1/print
```

Esta llamada retorna la vista previa de impresión del caso en formato HTML, usando la plantilla de impresión indicada por el parámetro `print_template`.

### descargar PDF de un caso

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/support/cases/1/download_pdf?print_template=1
```

El parámetro `print_template` indica el ID de la plantilla de impresión a utilizar. La respuesta será el archivo PDF generado.
