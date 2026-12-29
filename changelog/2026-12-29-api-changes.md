---
title: API changes — 2026-12-29
description: This release includes 3 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-29
---

This release includes 3 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Checkout & Orders
- `GET /api/portal/dropship/order-number-check` — Check Dropship Order Number

### Ledger (Accounting v2)
- `POST /api/ledger/payments/{payment}/xero-answer` — Answer Whether a Xero Payment Is the Same One

### POS / Register
- `POST /api/pos/checkout/preview` — Preview Sale Total

## Changed

### Costing
- `GET /api/cogs/sku-health/export` — Export SKU COGS Health
  - new parameter(s): `sort_by`, `sort_direction`
  - new response code(s): `202`

### Settle
- `POST /api/settle/instances/verify` — Verify Settle Access Token
  - new response code(s): `400`

_Spec version 1.0.0 → 1.0.0._
