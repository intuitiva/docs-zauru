---
title: "Cierre mensual del Estado de Resultados"
sidebar_label: "Cierre mensual del Estado de Resultados"
sidebar_position: 22
---

Si su contador le pide el cierre del mes, o usted quiere saber cuánto ganó o perdió su empresa en el periodo, aquí aprenderá a hacerlo en pocos pasos. Para registrar las ganancias mensuales de la forma correcta, se calcula la utilidad del mes (ingresos - costos - gastos) y ese saldo se traslada de todas las cuentas de ingresos y gastos hacia el capital (utilidades del mes).

Zauru tiene un mecanismo sumamente sencillo para realizar ese proceso:

## Cierre mensual

1. Entrar a contabilidad >> cuentas y hacer click al boton que dice "Generar cierre mensual del estado de resultados"
2. Seleccionar el mes (con ano) que queremos cerrar
3. Seleccionar la cuenta a donde van a caer los resultados (una cuenta de capital como resultados del periodo)
4. Hacer clic en "Generar"

<figure>

![cierre mensual e d r](/img/contabilidad/cierre-mensual-del-estado-de-resultados-1.png)

<figcaption><a href="https://app.zauru.com/accounting/accounts/automatic_monthly_close">{"https://app.zauru.com/accounting/accounts/automatic_monthly_close"}</a></figcaption>
</figure>

Este proceso generara una sola transaccion donde consolida los saldos mensuales de los ingresos (en positivo) y los egresos (en negativo) y el saldo incrementara (en caso de ganancias mensuales) o decrementara (en caso de perdidas mensuales) la cuenta de capital seleccionada, usualmente "utilidades del mes". La transaccion se crea de inmediato y los saldos se calculan en segundo plano; el sistema lo lleva a la partida de cierre, donde puede revisar el resultado.

## Cierre anual

El cierre anual funciona de la misma manera que el cierre mensual, pero en lugar de cerrar un solo mes, cierra todos los meses de un ano completo. Es util al finalizar el ejercicio fiscal.

1. Entrar a contabilidad >> cuentas >> "Generar cierre anual del estado de resultados".
2. Seleccionar el ano a cerrar.
3. Seleccionar la cuenta de capital destino (ej. "Resultados acumulados").
4. Hacer clic en "Generar".

## Cuenta de resultados

En las [Configuraciones](configuraciones) de contabilidad puede establecer una cuenta de capital para los resultados (ingresos y gastos a capital). Al generar un cierre, la cuenta de capital destino se selecciona en el propio formulario de cierre.

## Fecha de cierre contable

En las configuraciones puede establecer una fecha de cierre ("closed until date"). Cuando esta fecha esta configurada, el sistema protege todas las transacciones anteriores a esa fecha: no podran ser editadas ni borradas. Esto permite cerrar periodos contables ya revisados y declarados.

Con el cierre generado, las cuentas de ingresos y gastos quedan saldadas y la utilidad del mes queda reflejada en el capital, lista para presentarse en el estado de resultados. Cuando lo considere listo, puede fijar la fecha de cierre contable para proteger ese periodo contra ediciones.

## API (llamadas desde sistemas externos)

### Consultar el formulario de cierre mensual del estado de resultados

Obtiene los datos del formulario para generar el cierre mensual del estado de resultados (cuenta de capital destino, mes y ano). La generacion del cierre solo responde HTML desde la interfaz web, por lo que el cierre se ejecuta desde la pantalla de cuentas.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/accounts/automatic_monthly_close.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).

### Consultar el formulario de cierre anual del estado de resultados

Obtiene los datos del formulario para generar el cierre anual del estado de resultados.

```bash
curl -v \
  -H "Accept: application/json" \
  -H "Content-type: application/json" \
  -H "X-User-Email: prueba@zauru.com" \
  -H "X-User-Token: XSDFKK09238487DLFS" \
  https://app.zauru.com/accounting/accounts/automatic_annual_close.json
```

En caso de exito, retorna un codigo HTTP `204 No Content` (sin cuerpo).
