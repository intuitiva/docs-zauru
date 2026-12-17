---
title: "Corregir balance inicial de las cuentas"
sidebar_label: "Corregir balance inicial de las cuentas"
sidebar_position: 1
---

Esta herramienta detecta cuentas contables cuyo saldo en caché no coincide con la suma de sus asientos y particiones, y permite corregir el valor. La corrección se procesa en segundo plano con un trabajo en cola (Sidekiq).

Para ingresar a esta herramienta:

1. Ir a "Contabilidad".
2. Seleccionar "Reportes".
3. Seleccionar "Corregir balance inicial de las cuentas".

La pantalla muestra dos botones de acción:

- **"CheckAccountsWithWrongValue"**: ejecuta una revisión sin modificar nada (simulacro o "dry run"). El sistema recorre las cuentas de la entidad, compara el saldo almacenado con la suma calculada a partir de sus asientos y particiones, y muestra en una tabla las cuentas cuyo valor es incorrecto.
- **"Corregir balances"**: aplica la corrección. Ajusta el saldo almacenado de cada cuenta detectada con la diferencia entre el valor actual y el valor correcto, y el proceso se ejecuta en segundo plano. Mientras corre, la pantalla muestra un aviso de espera hasta que el proceso termina.

La tabla de resultados muestra las siguientes columnas:

- **ID**: identificador de la cuenta.
- **Code**: código de la cuenta.
- **Name**: nombre de la cuenta.
- **OldValue**: saldo almacenado en la cuenta antes de la corrección.
- **CorrectedValue**: saldo correcto calculado a partir de los asientos y particiones de la cuenta.

Con esta herramienta puede detectar cuentas cuyo saldo inicial quedó desactualizado y alinear el saldo almacenado con los movimientos registrados, sin necesidad de revisar cada cuenta manualmente.
