---
title: API changes — 2026-12-26
description: This release includes 16 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-26
---

This release includes 16 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Assemblies
- `POST /api/assemblies/bulk-delete-impact` — Preview Bulk Delete Impact

### Inventory Intelligence
- `POST /api/inventory-forecasting/runs/{runId}/capacity-check` — Check Plan Supplier Capacity
- `POST /api/inventory-forecasting/supplier-capacity-check` — Check Supplier Capacity for Orders

### Lot Compliance
- `POST /api/v2/coa-extractions/{coaExtraction}/file` — Upload COA Document Again

### Purchase Orders
- `GET /api/consignment/to-settle` — List Consignment Purchase Orders to Settle
- `GET /api/purchase-orders/{purchaseOrder}/capacity-check` — Check Purchase Order Supplier Capacity

### Sales Invoices
- `PUT /api/sales-invoices/{salesInvoice}/notes/{noteId}` — Update Sales Invoice Note

### Suppliers
- `GET /api/suppliers/capacity-pools` — List Supplier Capacity Pools
- `GET /api/suppliers/capacity-pools/export` — Export Supplier Capacity Limits
- `PUT /api/suppliers/{supplier}/capacity-limits` — Save Supplier Capacity Limits
- `GET /api/suppliers/{supplier}/capacity-pools` — List Capacity Pools for a Supplier
- `POST /api/suppliers/{supplier}/capacity-pools` — Create Supplier Capacity Pool
- `DELETE /api/suppliers/{supplier}/capacity-pools/{capacityPool}` — Delete Supplier Capacity Pool
- `PUT /api/suppliers/{supplier}/capacity-pools/{capacityPool}` — Update Supplier Capacity Pool
- `POST /api/suppliers/{supplier}/capacity-pools/{capacityPool}/copy-limits` — Copy Supplier Capacity Limits

### Vendor Deposits
- `GET /api/vendor-deposits/po-by-shipping-stage/unscheduled` — List Purchase Orders Without a Payment Schedule

## Changed

### Purchase Orders
- `POST /api/purchase-orders/approve` — Bulk Approve Purchase Orders
  - new response code(s): `299`

_Spec version 1.0.0 → 1.0.0._
