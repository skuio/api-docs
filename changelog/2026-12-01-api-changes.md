---
title: API changes — 2026-12-01
description: This release includes 10 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-01
---

This release includes 10 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Account Visibility
- `GET /api/account-visibility` — Get Account Visibility Settings
- `GET /api/account-visibility/log` — List Account Visibility Changes
- `GET /api/account-visibility/me` — Get My Account Visibility
- `GET /api/account-visibility/preview` — Preview Statement As User
- `GET /api/account-visibility/users` — List Account Visibility By User

### Guardrails
- `GET /api/advertising/products/ids` — List Matching Ad Health Product Ids
- `GET /api/advertising/stock-suppliers` — List Always-In-Stock Suppliers
- `PUT /api/advertising/suppliers/{supplier}/ignore-stock` — Update Supplier Ignore Stock

### Ledger (Accounting v2)
- `GET /api/ledger/accounts/roles` — List Account Roles

### Shipfusion
- `GET /api/shipfusion/integration-instances/{integration_instance}/activity-log` — Get Activity Log

## Changed

### WooCommerce
- `POST /api/woo-commerce/{integration_instance}/products/sync-inventory` — Sync Inventory to WooCommerce
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
