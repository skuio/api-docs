---
title: API changes — 2027-01-01
description: This release includes 2 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2027-01-01
---

This release includes 2 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Manufacturing Orders
- `POST /api/manufacturing/manufacturing-orders/bulk-print` — Bulk Print Work Orders

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/content-sync/comparison-results` — List Content Sync Comparison Results

## Changed

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/inventory/accounts` — Inventory Recon Accounts (Earmark Suggestions)
  - new parameter(s): `connection_id`
  - new response code(s): `422`

### Shopify
- `GET /api/shopify/{integrationInstance}/products` — List Products
  - new parameter(s): `filter[metafield:custom.vendor_name.is_empty]`

_Spec version 1.0.0 → 1.0.0._
