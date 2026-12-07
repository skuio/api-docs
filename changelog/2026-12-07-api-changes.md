---
title: API changes — 2026-12-07
description: This release includes 5 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-07
---

This release includes 5 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Merged Shipments
- `POST /api/sales-orders/ship-together` — Link Sales Orders to Ship Together
- `POST /api/sales-orders/ship-together/preview` — Preview Ship Together Link
- `GET /api/sales-orders/{salesOrder}/ship-together` — Get Sales Order Ship Together Link
- `POST /api/sales-orders/{salesOrder}/ship-together/ship-now` — Ship Sales Order Now Without Its Linked Orders
- `POST /api/sales-orders/{salesOrder}/ship-together/unlink` — Unlink Ship Together Orders

## Changed

### Export
- `GET /api/export/sales-orders/{sales_order}/packing-slip/pdf` — Download Sales Order Packing Slip PDF
  - new response code(s): `409`
  - removed response code(s): `200`

### Fulfillment Orders
- `GET /api/export/fulfillment-orders/packing-slips` — Print Packing Slips
  - new response code(s): `299`

_Spec version 1.0.0 → 1.0.0._
