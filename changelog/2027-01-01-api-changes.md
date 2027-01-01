---
title: API changes — 2027-01-01
description: This release includes 1 addition, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2027-01-01
---

This release includes 1 addition, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Manufacturing Orders
- `POST /api/manufacturing/manufacturing-orders/bulk-print` — Bulk Print Work Orders

## Changed

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/inventory/accounts` — Inventory Recon Accounts (Earmark Suggestions)
  - new parameter(s): `connection_id`
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
