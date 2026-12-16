# Bitácora del lote `ventas-1`

Lote: `docs/ventas/` (5 documentos). Evidencia verificada contra `../baculo` (solo lectura).
Regla aplicada: no reescribir por estilo; solo corregir con evidencia directa.
Los estados finales incorporan la revisión del orquestador (al final del archivo).

---

## docs/ventas/anular-una-factura-o-recibo.md — SIN_CAMBIOS

### Verificado
- Solo se anula una factura no pagada; si tiene pago, primero se anula el pago. `app/models/payment.rb` (`void` revierte el `due`), `app/controllers/sales/payments_controller.rb:528-540` (`destroy` → `void`).
- El ojo de detalles abre los detalles del pago. `app/helpers/application_helper.rb:228-230` (`details_link`, título `t("Details")`).
- El botón de eliminar el pago usa `t("Destroy")`. `app/views/sales/payments/_show.html.erb:19`.
- Enlaces de impresión "Imprimir como {plantilla}". `app/helpers/application_helper.rb` (`action_print_link`).
- Flujo "Facturas Pagadas" / "Facturas no Pagadas" / "Pagos" / "Pagos anulados". `app/views/sales/payments/index.html.erb`, `app/views/sales/unpaid_invoices/index.html.erb:1`.
- Endpoints API (DELETE payments, paid_invoices/no_payments_void, paid_invoices). `config/routes.rb` (namespace `sales`).

### Pendiente
- El documento dice "Verificar" (el ojo); la vista usa `t("Details")`. El paréntesis "(El ojo)" hace la instrucción identificable.

---

## docs/ventas/clientes.md — SIN_CAMBIOS

### Verificado
- Secciones del formulario (Datos generales, Fiscal, Ubicación, Comunicación, Notas) y campos. `app/views/sales/clients/_form.html.erb:1-72`.
- Botón de envío generado por Formtastic sobre el modelo `Payee`: "Crear beneficiario" / "Actualizar beneficiario". `app/views/sales/clients/_form.html.erb:74-76`, `config/locales/es-DO.yml:276,401-403`.
- Listado de clientes con exportación CSV/XLS y nube de etiquetas. `app/views/sales/clients/index.html.erb:4-6`.
- Detalles del cliente con totales, facturas y formularios. `app/views/sales/clients/show.html.erb:206-219,248-275`.
- Menú/títulos "Clientes", "Nuevo Cliente". `app/views/sales/clients/index.html.erb:1`, `app/controllers/sales/clients_controller.rb`.

### Nota
- El hallazgo "Crear beneficiario no existe" era un falso positivo: era correcto (ver revisión del orquestador).

---

## docs/ventas/cobrar-facturas.md — SIN_CAMBIOS

### Verificado
- El formulario de pago tiene dos envíos: "Preview" y el genérico "Crear Pago" / "Actualizar Pago" (Formtastic). `app/views/sales/payments/_form.html.erb:158-160`.
- El pago se crea/actualiza vía `payments_controller`; la anulación devuelve la factura a no pagada. `app/controllers/sales/payments_controller.rb:290-341,468-524,528-540`.
- Campos del formulario. `app/views/sales/payments/_form.html.erb:20-37,139-148`.
- Listado de pagos con filtros y columnas. `app/views/sales/payments/index.html.erb`, `app/controllers/sales/payments_controller.rb:19-38`.
- Enlaces "Imprimir como {plantilla}". `app/helpers/application_helper.rb`.

### Pendiente
- La sección "Cobro Consolidado de Facturas" (l.101-102) solo tiene encabezado e introducción, sin pasos.

---

## docs/ventas/cobrar-mas-de-lo-que-dice-la-factura.md — SIN_CAMBIOS

### Verificado
- El monto del pago es la suma de los `payment_details`; no valida que iguale el `due`. `app/models/payment.rb:218-223`.
- El recargo se evita solo con `avoid_overpay_showing_change`; ahí el monto se reduce al `due`. `app/models/payment.rb:225-230`, `db/schema.rb:2434`.
- Campos del formulario. `app/views/sales/payments/_form.html.erb:20-37`.
- La acción "Cobrar" (`t("ChargeIt")`) navega a `payments#new`. `app/views/sales/invoices/_show.html.erb:1127-1128`.
- Endpoints API. `config/routes.rb:725-737`, `app/controllers/sales/payments_controller.rb`.

### Pendiente
- La sección "Devolver el pago adicional" (l.59-94) solo tiene introducción y capturas, sin pasos en texto.

---

## docs/ventas/cobros-sin-confirmar.md — CORREGIDO

### Verificado
- Formulario de pago provisional con sus campos. `app/views/sales/payments/_form.html.erb:20-37,139-148`.
- El pago se crea/actualiza vía `payments_controller`. `app/controllers/sales/payments_controller.rb:290-341,468-524`.
- Listado de pagos sin confirmar con totales y filtro por punto de venta. `app/views/sales/draft_payments/index.html.erb:1-34`, `app/controllers/sales/draft_payments_controller.rb:16-31`.
- La acción "Confirmar" (`t("Confirm")`) navega a `draft_payments#confirm`. `app/views/sales/payments/_show.html.erb:416`, `app/controllers/sales/draft_payments_controller.rb:219-235`.

### Cambios
1. Paso 3: antes "Seleccionar 'Nueva Factura'" (crea una factura, `unpaid_invoices#new`); ahora "Seleccionar el ícono de cobro sin confirmar (tarjeta de crédito) en la fila de la factura" (`payments#new_unconfirmed`, `t("ChargeUnconfirmed")`). Evidencia: `app/views/sales/unpaid_invoices/_invoice.json.jbuilder:14`.
2. Impresión: antes "Presione 'Imprimir Recibo Provisional'"; ahora se indica seleccionar la plantilla de impresión. Evidencia: `app/helpers/application_helper.rb` (`action_print_link` = `t('PrintAs')` + nombre de plantilla).

### Pendiente
- "Crear Pago" es correcto (Formtastic), no requiere cambio.

---

## Revisión del orquestador (2026-12-12)

Dos «hallazgos» del auditor eran **falsos positivos** y no se aplicaron:

- **"Crear Pago" / "Actualizar Pago" sí existen.** `f.action :submit` sin `label`
  (`app/views/sales/payments/_form.html.erb:158-160`) genera el rótulo con
  `formtastic.actions.create` = `"Crear %{model}"` (`config/locales/es-DO.yml:401-403`),
  con modelo `payment` → "Crear Pago".
- **"Crear beneficiario" sí es correcto.** El formulario opera sobre `@payee`
  (`app/views/sales/clients/_form.html.erb:74-76`) y `payee` = "beneficiario"
  (`config/locales/es-DO.yml:276`).

Estados finales: `anular-una-factura-o-recibo.md` SIN_CAMBIOS · `clientes.md` SIN_CAMBIOS ·
`cobrar-facturas.md` SIN_CAMBIOS · `cobrar-mas-de-lo-que-dice-la-factura.md` SIN_CAMBIOS ·
`cobros-sin-confirmar.md` CORREGIDO.
