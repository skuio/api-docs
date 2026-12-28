---
title: API changes — 2026-12-28
description: This release includes 12 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-28
---

This release includes 12 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inventory Launch
- `GET /api/inventory-launch` — Get Inventory Launch
- `POST /api/inventory-launch/confirm` — Confirm Inventory Launch
- `DELETE /api/inventory-launch/count` — Cancel Launch Count
- `POST /api/inventory-launch/count` — Start Launch Count
- `GET /api/inventory-launch/count-sheet` — Download Launch Count Sheet
- `PUT /api/inventory-launch/dates` — Set Inventory Start Dates
- `POST /api/inventory-launch/go-live` — Go Live Inventory Launch
- `GET /api/inventory-launch/lines` — List Launch Count Lines
- `GET /api/inventory-launch/lines/summary` — Get Launch Count Summary
- `PUT /api/inventory-launch/lines/{stockTakeItem}` — Update Launch Count Line
- `POST /api/inventory-launch/use-expected` — Fill Blank Launch Counts with Expected

### POS / Register
- `POST /api/pos/register-sessions/{registerSession}/card-payments/{cardPayment}/check` — Check Card Payment

## Changed

### Ledger (Accounting v2)
- `POST /api/ledger/payments/{payment}/sync` — Sync Payment to Provider
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
