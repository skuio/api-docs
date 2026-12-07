---
title: API changes — 2026-12-07
description: This release includes 5 additions.
authors: [product-team]
tags: [added]
date: 2026-12-07
---

This release includes 5 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Merged Shipments
- `POST /api/sales-orders/ship-together` — Link Sales Orders to Ship Together
- `POST /api/sales-orders/ship-together/preview` — Preview Ship Together Link
- `GET /api/sales-orders/{salesOrder}/ship-together` — Get Sales Order Ship Together Link
- `POST /api/sales-orders/{salesOrder}/ship-together/ship-now` — Ship Sales Order Now Without Its Linked Orders
- `POST /api/sales-orders/{salesOrder}/ship-together/unlink` — Unlink Ship Together Orders

_Spec version 1.0.0 → 1.0.0._
