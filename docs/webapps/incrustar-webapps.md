---
title: "Incrustar Webapps dentro de Zauru"
sidebar_label: "Incrustar Webapps dentro de Zauru"
sidebar_position: 1
---

Si su equipo ya desarrolló una aplicación a la medida —un formulario propio, un tablero de control o cualquier herramienta que hoy vive en otra pestaña del navegador— puede traerla adentro de Zauru para que se sienta como un módulo nativo del sistema. Solo necesita que la aplicación tenga un URL público, sin importar la tecnología con la que fue hecha, y en unos minutos quedará disponible como una webapp dentro de Zauru.

Primero debemos navegar al módulo de webapp

<figure>

![webapp index](/img/webapps/incrustar_webapps-1.png)

<figcaption><a href="https://app.zauru.com/apps/webapps">{"https://app.zauru.com/apps/webapps"}</a></figcaption>
</figure>

Luego presionamos "Nueva Webapp" y registramos la información: escribimos el nombre y pegamos el código de incrustación en el campo "Código".

Asumiendo que nuestro webapp esté alojado en el dominio https://primerwebapp.zauru.com este es el código de incrustación que deberíamos agregar al webapp:

```html
<iframe src="https://primerwebapp.zauru.com" width="100%" height="500" frameborder="0" allowfullscreen>
  <p>
    <a href="https://primerwebapp.zauru.com">
      Redirigir en caso de que el navegador no soporte iframes
    </a>
  </p>
</iframe>
```

<figure>

![webapp new](/img/webapps/incrustar_webapps-2.png)

<figcaption><a href="https://app.zauru.com/apps/webapps/new">{"https://app.zauru.com/apps/webapps/new"}</a></figcaption>
</figure>

Si su usuario no es administrador, al guardar hace falta un último paso: entrar a WebApps > Permisos, marcar la casilla de la webapp para su rol y presionar "Actualizar", para que aparezca en el listado de webapps

<figure>

![webapps permissions](/img/webapps/incrustar_webapps-3.png)

<figcaption><a href="https://app.zauru.com/apps/webapps_permissions/:id/edit">{"https://app.zauru.com/apps/webapps_permissions/:id/edit"}</a></figcaption>
</figure>

Ahora ya podemos acceder desde Zauru a nuestros webapps

<figure>

![webapp details](/img/webapps/incrustar_webapps-4.png)

<figcaption><a href="https://app.zauru.com/apps/webapps/:id">{"https://app.zauru.com/apps/webapps/:id"}</a></figcaption>
</figure>

Ahora ya no hay que tener 2 pestañas o ventanas del navegador para utilizar nuestras webapps personalizadas.
