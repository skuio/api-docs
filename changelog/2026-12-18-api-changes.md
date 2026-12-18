---
title: API changes — 2026-12-18
description: This release includes 13 additions, 3 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-18
---

This release includes 13 additions, 3 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Fulfillment Orders
- `POST /api/v2/fulfillment-orders/{fulfillmentOrder}/totes` — Add Fulfillment Order Tote
- `DELETE /api/v2/fulfillment-orders/{fulfillmentOrder}/totes/{warehouseTote}` — Remove Fulfillment Order Tote

### Ledger (Accounting v2)
- `POST /api/ledger/qbo/customers/currency-copy` — Create QuickBooks Customer in Another Currency

### Onboarding Readiness
- `GET /api/onboarding/readiness` — Get Onboarding Readiness

### Packing
- `GET /api/v2/pack/fulfillment-orders/{fulfillmentOrder}/label-files/{index}` — Get Pack Label File
- `POST /api/v2/pack/fulfillment-orders/{fulfillmentOrder}/redo-label` — Redo Pack Label
- `POST /api/v2/pack/fulfillment-orders/{fulfillmentOrder}/reprint-label` — Reprint Pack Label
- `POST /api/v2/pack/sessions/{packSession}/park` — Park Pack Session
- `POST /api/v2/pack/sessions/{packSession}/send-to-provider` — Send Pack Session Order to Provider

### Pick Lists
- `POST /api/v2/pick-lists/{pickList}/fulfillment-orders/{fulfillmentOrder}/totes` — Add Pick List Order Tote

### Sales Invoices
- `PUT /api/sales-invoices/{salesInvoice}/exchange-rate` — Update Sales Invoice Exchange Rate

### Sales Orders
- `DELETE /api/sales-orders/{salesOrder}/hand-set-shipping-method` — Release Sales Order Hand-Set Shipping Method
- `GET /api/sales-orders/{salesOrder}/hand-set-shipping-method` — Get Sales Order Hand-Set Shipping Method

## Changed

### Fulfillment Orders
- `PUT /api/v2/fulfillment-orders/{fulfillmentOrder}/tote` — Assign Fulfillment Order Tote
  - new response code(s): `409`

### Pick Lists
- `PUT /api/v2/pick-list-lines/{pickListLine}/pick` — Pick Pick List Line
  - new response code(s): `409`

### Starshipit
- `GET /api/starshipit/integration-instances/{integration_instance}/orders/{order}/label` — Download Label (PDF base64)
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
