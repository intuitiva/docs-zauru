---
title: "Sincronización de Aplicaciones (App Syncs)"
sidebar_label: "Sincronización de Aplicaciones"
sidebar_position: 5
---

Si su webapp personalizada consulta a cada rato las tablas dinámicas de Zauru, llega un momento en que conviene que esa información viva también en su propia base de datos. La sincronización de aplicaciones (App Syncs) le permite replicar la información de sus WebApp Tables hacia una base de datos externa PostgreSQL, para que sus webapps puedan consultar los datos de forma directa y eficiente por medio de GraphQL o consultas SQL.

## Crear una Sincronización

Para crear una nueva sincronización de aplicación:

1. Ir a "WebApps".
2. Seleccionar "Sincronización de Aplicaciones".
3. Seleccionar "Nueva Sincronización".

Al crear una sincronización deberá especificar:

- El nombre de la aplicación externa.
- Los modelos/tablas que desea sincronizar.
- Las WebApp Tables que desea replicar en la base de datos externa.

## Refresco Completo (Full Refresh)

Resulta muy útil cuando acaba de crear la sincronización por primera vez o cuando quiere alinear su base externa con todo lo que existe hoy en Zauru. Una sincronización puede realizar un refresco completo que copia todos los datos actuales desde Zauru hacia la base de datos externa. Esta operación se ejecuta en segundo plano y puede tardar varios minutos dependiendo del volumen de datos.

## Sincronización de IDs Pendientes

Para el día a día no hace falta un refresco completo cada vez que alguien toca un registro. Zauru mantiene una cola de IDs pendientes de sincronizar. Cada vez que un registro se crea, actualiza o elimina, su ID se agrega a esta cola para ser sincronizado incrementalmente. Puede ejecutar la sincronización inmediata de los IDs pendientes en cualquier momento.

Con la sincronización en marcha, su base externa se mantiene al día con lo que su equipo registra en Zauru y sus webapps pueden consultar esa información sin depender de cada llamada al API. Si en algún momento estrena una tabla o necesita alinear todo de nuevo, el refresco completo y la cola de IDs pendientes son sus aliados para poner las cosas en orden.

## API (llamadas desde sistemas externos)

### Crear sincronización
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  -d '{
    "apps_app_sync": {
      "app_name": "Mi Webapp",
      "active": true,
      "tables": "payees"
    }
  }' \
  https://app.zauru.com/apps/app_syncs.json
```

En `tables` se indican los nombres de las tablas que desea sincronizar (por ejemplo `payees`), no sus identificadores.

Esto devolverá un JSON similar a este, con los datos del AppSync creado y sus tablas (HTTP `201 Created`):
```json
{
  "id": 1,
  "zid": 1,
  "active": true,
  "app_name": "Mi Webapp",
  "entity_id": 2,
  "app_sync_tables_count": 1,
  "options": [],
  "app_sync_tables": [
    { "id": 3, "table_name": "payees", "sync_order": 0 }
  ],
  "tables": ["payees"],
  "database_url": "postgres://usuario:clave@servidor:5432/base",
  "webapp_tables": [],
  "refresh_status": {
    "operation": null,
    "state": "idle",
    "last_status": "",
    "last_update": null
  }
}
```

### Actualizar sincronización
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X PATCH \
  -d '{
    "apps_app_sync": {
      "app_name": "Mi Webapp Actualizada",
      "active": true
    }
  }' \
  https://app.zauru.com/apps/app_syncs/1.json
```

Devuelve el AppSync actualizado (HTTP `200 OK`) con la misma estructura del ejemplo de creación.

### Eliminar sincronización
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/apps/app_syncs/1.json
```

En caso de exito, retorna un codigo HTTP `200 OK` con el identificador y la confirmación de borrado:

```json
{
  "id": 1,
  "deleted": true
}
```

### Obtener columnas de un modelo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/apps/app_syncs/get_columns.json?model=payees
```

Esto devolverá un JSON similar a este:
```json
{
  "id": "integer",
  "zid": "integer",
  "id_number": "string",
  "active": "boolean",
  "name": "string",
  "vendor": "boolean",
  "buyer": "boolean",
  "tin": "string",
  "reference": "string",
  "address_line_1": "text",
  "address_line_2": "text",
  "delivery_address": "string",
  "currency_id": "integer",
  "credit_limit": "decimal",
  "payee_category_id": "integer",
  "web": "string",
  "phone": "string",
  "email": "string",
  "contact": "string",
  "contact_phone": "string",
  "contact_email": "string",
  "contact2": "string",
  "contact2_phone": "string",
  "contact2_email": "string",
  "notes": "text",
  "entity_id": "integer",
  "updater_id": "integer",
  "created_at": "datetime",
  "updated_at": "datetime",
  "employee_id": "integer",
  "service_provider": "boolean",
  "invoices_in_credit_limit": "integer",
  "payment_delay_in_credit_limit": "boolean",
  "pdf": "string",
  "image": "string",
  "excempt": "boolean",
  "small_taxpayer": "boolean",
  "foreign": "boolean",
  "latitude": "float",
  "longitude": "float",
  "great_contributor": "boolean",
  "tax_withholding_agent": "boolean",
  "subject_to_withholding_taxes": "boolean",
  "personal_identification_number": "string",
  "client_for_export": "boolean",
  "payee_activity_id": "integer",
  "city_id": "integer",
  "taxpayer_registry": "string",
  "district_id": "integer",
  "default_payment_term_id": "integer",
  "country_id": "integer",
  "government_entity": "boolean",
  "gateway_customer_ids": "jsonb"
}
```

### Iniciar refresco completo
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/apps/app_syncs/1/full_refresh.json
```

### Consultar estado del refresco
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/apps/app_syncs/1/refresh_status.json
```

## API de IDs pendientes de sincronizar (llamadas desde sistemas externos)

### Obtener listado de IDs pendientes
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/apps/app_sync_ids_to_syncs.json
```

Esto devolverá un JSON similar a este, con la lista y el estado de las sincronizaciones:
```json
{
  "app_sync_ids_to_syncs": [],
  "sync_in_progress": false,
  "full_refresh_in_progress": false
}
```

### Ver detalle de un ID pendiente
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/apps/app_sync_ids_to_syncs/1.json
```

Esto devolverá un JSON similar a este, con el ID pendiente y sus errores de sincronización:
```json
{
  "id": 1,
  "entity_id": 2,
  "table_name": "payees",
  "row_id": 10,
  "action": "insert",
  "syncing": false,
  "created_at": "2026-08-06T04:16:14.949Z",
  "updated_at": "2026-08-06T04:16:14.949Z",
  "app_sync_ids_to_sync_errors": []
}
```

### Eliminar un ID pendiente
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X DELETE \
  https://app.zauru.com/apps/app_sync_ids_to_syncs/1.json
```

En caso de exito, retorna un codigo HTTP `200 OK` con el identificador y la confirmación de borrado:

```json
{
  "id": 1,
  "deleted": true
}
```

### Sincronizar IDs pendientes ahora
```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  -X POST \
  https://app.zauru.com/apps/app_sync_ids_to_syncs/sync_now.json
```

Con `Accept: application/json`, el servidor responde `202 Accepted` e inicia la sincronización:

```json
{
  "started": true,
  "message": "…"
}
```

Si la petición se hace desde el navegador (formato HTML), redirige con HTTP 302 al listado.
