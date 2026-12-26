---
title: API changes — 2026-12-26
description: This release includes 19 additions, 11 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-26
---

This release includes 19 additions, 11 changes.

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

### Product Lifecycle
- `POST /api/v2/clearance-plans/{clearancePlan}/suggestions/restore` — Restore Clearance Suggestions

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

### Warehouses
- `PUT /api/v2/lpns/{warehouseLpn}/reopen` — Reopen LPN
- `GET /api/v2/warehouse-locations/zones` — List Zones in a Warehouse

## Changed

### Amazon
- `POST /api/amazon/unified/settlement-type-mappings/import` — Import Type Mappings
  - new response code(s): `400`
- `POST /api/amazon/{integrationInstance}/finances/settlement-data/type-mappings/import` — Import Settlement Types
  - new response code(s): `400`

### Ledger (Accounting v2)
- `GET /api/ledger/accounts/{nominalCode}/lines` — List Account Lines
  - new parameter(s): `search_columns`, `search_strict_columns`
- `GET /api/ledger/batches` — List Batches
  - new parameter(s): `search_columns`
- `GET /api/ledger/batches/{batch}/members` — List Batch Members
  - new parameter(s): `search_columns`, `search_strict_columns`, `sort`
- `GET /api/ledger/history/counts` — List History Counts
  - new parameter(s): `search_columns`, `search_strict_columns`, `sort`
- `GET /api/ledger/history/purchases` — List History Purchases
  - new parameter(s): `search_columns`, `search_strict_columns`, `sort`
- `GET /api/ledger/landed-cost-account-repairs` — List Landed Cost Account Repairs
  - new parameter(s): `search_columns`
- `GET /api/ledger/payments` — List Payments
  - new parameter(s): `search_columns`
- `GET /api/ledger/tie-out/periods/{period}/exceptions` — List Tie-Out Exceptions
  - new parameter(s): `search_columns`

### Purchase Orders
- `POST /api/purchase-orders/approve` — Bulk Approve Purchase Orders
  - new response code(s): `299`

_Spec version 1.0.0 → 1.0.0._
