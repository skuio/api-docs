---
title: API changes — 2026-12-26
description: This release includes 62 additions, 17 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-26
---

This release includes 62 additions, 17 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Assemblies
- `POST /api/assemblies/bulk-delete-impact` — Preview Bulk Delete Impact

### Inventory Intelligence
- `GET /api/inventory-forecasting/amazon-stock` — Get Amazon Stock Setting
- `POST /api/inventory-forecasting/amazon-stock/preview` — Preview Amazon Stock Choices
- `GET /api/inventory-forecasting/demand-plans` — List Demand Plans
- `POST /api/inventory-forecasting/demand-plans` — Create Demand Plan
- `GET /api/inventory-forecasting/demand-plans/checkpoints/{checkpoint}` — Get Demand Plan Checkpoint
- `POST /api/inventory-forecasting/demand-plans/checkpoints/{checkpoint}/revert` — Restore Demand Plan Checkpoint
- `GET /api/inventory-forecasting/demand-plans/published` — Get Published Demand Plan
- `GET /api/inventory-forecasting/demand-plans/target-runs/{run}` — Get Demand Plan Proposal
- `POST /api/inventory-forecasting/demand-plans/target-runs/{run}/apply` — Apply Demand Plan Proposal
- `PUT /api/inventory-forecasting/demand-plans/target-runs/{run}/cells` — Change Proposed Units
- `GET /api/inventory-forecasting/demand-plans/target-runs/{run}/rows` — List Proposed Units
- `DELETE /api/inventory-forecasting/demand-plans/versions/{version}` — Delete Demand Plan Version
- `PUT /api/inventory-forecasting/demand-plans/versions/{version}` — Update Demand Plan Version
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/bulk` — Bulk Change Planned Units
- `PUT /api/inventory-forecasting/demand-plans/versions/{version}/cells` — Save Planned Units
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/checkpoints` — List Demand Plan Checkpoints
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/checkpoints` — Create Demand Plan Checkpoint
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/export` — Export Planned Units
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/fill` — Fill Demand Plan Version
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/import` — Import Planned Units
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/plan-both` — Plan Successor and Predecessor
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/publish` — Publish Demand Plan Version
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/publish-preview` — Preview Demand Plan Publication
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/rows` — List Planned Units
- `POST /api/inventory-forecasting/demand-plans/versions/{version}/target-runs` — Propose Planned Units from a Target
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/targets` — List Demand Plan Targets
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/totals` — Get Demand Plan Totals
- `GET /api/inventory-forecasting/demand-plans/versions/{version}/warnings` — List Demand Plan Warnings
- `DELETE /api/inventory-forecasting/demand-plans/{plan}` — Delete Demand Plan
- `GET /api/inventory-forecasting/demand-plans/{plan}` — Get Demand Plan
- `PUT /api/inventory-forecasting/demand-plans/{plan}` — Update Demand Plan
- `POST /api/inventory-forecasting/demand-plans/{plan}/archive` — Archive Demand Plan
- `GET /api/inventory-forecasting/demand-plans/{plan}/compare` — Compare Demand Plan Versions
- `GET /api/inventory-forecasting/demand-plans/{plan}/publications` — List Demand Plan Publications
- `POST /api/inventory-forecasting/demand-plans/{plan}/unarchive` — Unarchive Demand Plan
- `POST /api/inventory-forecasting/demand-plans/{plan}/unpublish` — Unpublish Demand Plan
- `POST /api/inventory-forecasting/demand-plans/{plan}/versions` — Create Demand Plan Version
- `POST /api/inventory-forecasting/runs/{runId}/capacity-check` — Check Plan Supplier Capacity
- `POST /api/inventory-forecasting/supplier-capacity-check` — Check Supplier Capacity for Orders

### Lot Compliance
- `POST /api/v2/coa-extractions/{coaExtraction}/file` — Upload COA Document Again

### Pick Lists
- `PUT /api/v2/pick-list-lines/{pickListLine}/reopen` — Reopen Pick List Line

### Product Lifecycle
- `POST /api/v2/clearance-plans/{clearancePlan}/suggestions/restore` — Restore Clearance Suggestions

### Purchase Orders
- `GET /api/consignment/to-settle` — List Consignment Purchase Orders to Settle
- `GET /api/purchase-orders/{purchaseOrder}/capacity-check` — Check Purchase Order Supplier Capacity
- `PATCH /api/purchase-orders/{purchase_order}` — Add Products to Purchase Order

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
- `POST /api/v2/warehouse-locations/bulk-delete` — Bulk Delete Warehouse Locations
- `POST /api/v2/warehouse-locations/bulk-deprecate` — Bulk Deprecate Warehouse Locations
- `POST /api/v2/warehouse-locations/bulk-restore` — Bulk Restore Warehouse Locations
- `POST /api/v2/warehouse-locations/bulk-update` — Bulk Update Warehouse Locations
- `GET /api/v2/warehouse-locations/zones` — List Zones in a Warehouse

## Changed

### Adjustments & Transfers
- `PUT /api/inventory-adjustments/{inventory_adjustment}` — Update Inventory Adjustment
  - new response code(s): `400`

### Amazon
- `POST /api/amazon/unified/settlement-type-mappings/import` — Import Type Mappings
  - new response code(s): `400`
- `POST /api/amazon/{integrationInstance}/finances/settlement-data/type-mappings/import` — Import Settlement Types
  - new response code(s): `400`

### Customers
- `POST /api/customers/{customer}/store-credit` — Issue Store Credit
  - new response code(s): `409`

### Gift Cards
- `POST /api/gift-cards` — Issue Gift Card
  - new response code(s): `409`
- `POST /api/gift-cards/{giftCard}/reload` — Reload Gift Card
  - new response code(s): `409`

### House Accounts
- `POST /api/customers/{customer}/house-account/charge` — Charge House Account
  - new response code(s): `409`
- `POST /api/customers/{customer}/house-account/pay` — Record House Account Payment
  - new response code(s): `409`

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
