---
title: "Producción"
sidebar_label: "Producción"
sidebar_position: 0
---

Si su negocio fabrica productos, consume inventario internamente o necesita controlar cada corrida de manufactura de principio a fin, este módulo lo acompana en todo el ciclo: desde la receta de cada producto hasta el cierre con inventario y contabilidad. El módulo de producción permite gestionar todo el ciclo de manufactura: desde la definicion de listas de materiales, creacion de órdenes de producción, ejecución en piso, cierre con movimientos de inventario y contabilidad, órdenes de trabajo internas y reportes de eficiencia y costos.

## Funcionalidades Principales

### Configuraciones de Producción
- Configuración de bodega virtual de producción.
- Asignacion de cuentas contables para inventario de materia prima, producto terminado, destino de costos de órdenes de trabajo y desperdicio.
- Configuración de campos extra para órdenes de producción cerradas.
- Politica de generacion de sub-ensamblajes.
- Métrica de progreso para órdenes en ejecución y lotes de producción.

### Listas de Materiales (BOM)
- Creacion, edición y eliminación de listas de materiales.
- Definicion de materias primas con cantidades y descripción por línea.
- Definicion de subproductos esperados con cantidades.
- Asignacion de bodega predeterminada para producto terminado.
- Agrupacion y busqueda de items manufacturables.

### Órdenes de Producción
- Creacion de órdenes de producción planificadas a partir de listas de materiales.
- Asignacion de responsable, fecha de inicio y cantidad objetivo.
- Movimiento de órdenes entre lotes de producción.
- Inicio de producción (cambio de estado de planificada a en ejecución).
- Pausa y reanudación de órdenes en ejecución con registro de tiempo.
- Conteo parcial de avance durante la ejecución.
- Cierre de órdenes con entrega de producto terminado, calculo de costos y asientos contables.
- Manejo de desperdicio de producto (cantidad completada menor a la objetivo).
- Registro de subproductos generados al cierre.
- Devolucion de órdenes cerradas a en ejecución o a planificadas.
- Impresión y descarga de PDF de órdenes de producción.
- Anulacion de órdenes.

### Lotes de Producción
- Agrupacion de múltiples órdenes de producción en un lote.
- Creacion automática de lote y órdenes hijas para sub-ensamblajes.
- Visualizacion de progreso del lote por tiempo, conteo parcial u órdenes completadas.
- Reagrupacion de órdenes entre lotes abiertos.
- Cierre automático del lote al completar todas las órdenes.
- Anulacion de lotes.

### Órdenes de Trabajo
- Creacion de órdenes de trabajo internas para consumo de inventario.
- Soporte para items individuales y paquetes (bundles).
- Explosion de paquetes en sus componentes individuales.
- Asignacion de lotes y numeros de serie en líneas de detalle.
- Asignacion de responsable, factura relacionada y centro de costos por línea.
- Cierre con generacion de movimientos de inventario y asientos contables.
- Reapertura de órdenes de trabajo cerradas.
- Impresión y descarga de PDF.
- Etiquetado (tags) con busqueda jerarquica.
- Anulacion de órdenes.

### Reportes de Producción
- Reporte consolidado de materias primas para órdenes planificadas.
- Reporte de productos terminados por responsable.
- Reporte de órdenes de producción finalizadas por responsable.
- Reporte de eficiencia de órdenes de producción (consumo vs resultado).
- Reporte consolidado de detalles de órdenes de trabajo por etiqueta.
- Exportacion a Excel de todos los reportes.
