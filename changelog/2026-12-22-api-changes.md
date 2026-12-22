---
title: API changes — 2026-12-22
description: This release includes 16 additions.
authors: [product-team]
tags: [added]
date: 2026-12-22
---

This release includes 16 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inventory Intelligence
- `POST /api/inventory-forecasting/runs/{runId}/pallet-comparison` — Compare Pallets for a Supplier Order
- `POST /api/inventory-forecasting/runs/{runId}/storage-check` — Check Plan Storage
- `GET /api/inventory-forecasting/stock-levels/{product}` — Get Product Stock Levels
- `PUT /api/inventory-forecasting/stock-levels/{product}` — Update Product Stock Levels

### PayPal
- `POST /api/paypal/integrations/{id}/transactions/rematch` — Match PayPal Transactions to Orders

### Pick Lists
- `POST /api/v2/pick-lists/{pickList}/trolley` — Assign Trolley To Pick List

### Purchase Orders
- `GET /api/purchase-orders/{purchaseOrder}/storage-check` — Check Purchase Order Storage

### Warehouses
- `GET /api/products/{product}/storage-type` — Get Product Storage Type
- `PUT /api/products/{product}/storage-type` — Update Product Storage Type
- `GET /api/storage-types` — List Storage Types
- `POST /api/storage-types` — Create Storage Type
- `DELETE /api/storage-types/{storageType}` — Delete Storage Type
- `PUT /api/storage-types/{storageType}` — Update Storage Type
- `PUT /api/storage-types/{storageType}/products` — Assign Products to Storage Type
- `GET /api/warehouses/{warehouse}/storage-limits` — Get Warehouse Storage Limits
- `PUT /api/warehouses/{warehouse}/storage-limits` — Update Warehouse Storage Limits

_Spec version 1.0.0 → 1.0.0._
