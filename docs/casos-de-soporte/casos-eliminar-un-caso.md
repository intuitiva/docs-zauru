---
title: "Eliminar un Caso"
sidebar_label: "Eliminar un Caso"
sidebar_position: 5
---

A veces un caso se crea por error, se duplica, o el cliente cancela la atención antes de que se haga nada; en esos momentos conviene saber eliminar el registro para no ensuciar los listados. Este tutorial le muestra cómo eliminar un caso de soporte y las precauciones que debe tomar antes de hacerlo.

## Consideraciones antes de Eliminar

Antes de eliminar un caso, tome en cuenta lo siguiente:

- Puede eliminar un caso en cualquier estado, abierto o cerrado: el icono de eliminar aparece en el listado de **"Casos Abiertos"** y en la pagina de detalle del caso.
- Al eliminar un caso, el sistema automaticamente **anula** todas las facturas asociadas que esten en estado **no emitido** y **no anulado**.
- Las facturas que ya fueron emitidas no pueden ser anuladas automaticamente; conviene anularlas manualmente antes de eliminar el caso para que no queden facturas emitidas sin caso.
- Las ordenes de compra asociadas al caso **no** se eliminan ni se anulan.
- Esta accion **no se puede deshacer**.

## Pasos para Eliminar un Caso

1. Ir a **"Soporte"**.
2. Seleccionar **"Casos Abiertos"**.
3. Localizar el caso que desea eliminar.
4. Hacer click sobre el icono de **"Destruirlo"** (basurero).

<figure>

{/* screenshot: {"focusSelector":"a[data-method=\"delete\"], a[href*=\"destroy\"]","captureMode":"preview"} */}

![imagen1](/img/casos-de-soporte/casos-eliminar-un-caso-1.png)

<figcaption><a href="https://app.zauru.com/support/cases">{"https://app.zauru.com/support/cases"}</a></figcaption>
</figure>

5. El sistema le mostrara un mensaje de confirmacion: **"¿Está seguro de destruirlo?"**
6. Confirme la eliminacion.

El sistema anula las facturas no emitidas asociadas, elimina el caso y le mostrara un mensaje de exito.

Ya sabe cómo mantener limpios sus listados de soporte. Recuerde que esta acción no se puede deshacer, así que conviene confirmar bien antes de borrar; si en realidad lo que necesita es atender al cliente, el siguiente paso natural es crear un caso nuevo y registrarlo desde cero.

## API (llamadas desde sistemas externos)

### eliminar un caso

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/support/cases/1.json
```

En caso de exito, retorna un codigo HTTP `204 No Content`.
