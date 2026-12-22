---
title: API changes — 2026-12-22
description: This release includes 40 additions, 1 change. 1 breaking change — action required.
authors: [product-team]
tags: [added, changed, breaking]
date: 2026-12-22
---

This release includes 40 additions, 1 change. 1 breaking change — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Incompatible changes

#### Adjustments & Transfers
- **Changed** `GET /api/v2/warehouse-transfers/{warehouseTransfer}/browse-products` — Browse Products
  - removed parameter(s): `in_stock_only`, `limit`, `query`

## Added

### Adjustments & Transfers
- `POST /api/v2/floor/adjust/adjustments` — Create Scanned Inventory Adjustment
- `GET /api/v2/floor/adjust/products/{product}` — Get Product for Scanned Adjustment
- `GET /api/v2/floor/send/destinations` — List Scan-Out Destinations
- `GET /api/v2/floor/send/transfers` — List Transfers to Scan Out
- `POST /api/v2/floor/send/transfers` — Create Transfer to Scan Out
- `GET /api/v2/floor/send/transfers/{transfer}` — Get Transfer to Scan Out
- `POST /api/v2/floor/send/transfers/{transfer}/lines` — Add Product to Transfer to Scan Out
- `POST /api/v2/floor/send/transfers/{transfer}/preview-impact` — Preview Scanned Transfer Shipment Impact
- `POST /api/v2/floor/send/transfers/{transfer}/ship` — Ship Scanned Transfer

### Inventory Intelligence
- `POST /api/inventory-forecasting/runs/{runId}/pallet-comparison` — Compare Pallets for a Supplier Order
- `POST /api/inventory-forecasting/runs/{runId}/storage-check` — Check Plan Storage
- `GET /api/inventory-forecasting/stock-levels/{product}` — Get Product Stock Levels
- `PUT /api/inventory-forecasting/stock-levels/{product}` — Update Product Stock Levels

### Ledger (Accounting v2)
- `GET /api/ledger/true-up-corrections` — List Corrections
- `POST /api/ledger/true-up-corrections/apply` — Apply Corrections
- `POST /api/ledger/true-up-corrections/compare` — Compare Corrections
- `POST /api/ledger/true-up-corrections/keep` — Leave As Posted
- `GET /api/ledger/true-up-corrections/summary` — Get Correction Summary

### Packing
- `GET /api/v2/pack/print-jobs/{printerJob}` — Get Print Job
- `POST /api/v2/pack/print-jobs/{printerJob}/cancel` — Cancel Print Job
- `GET /api/v2/pack/printers` — List Pack Printers
- `POST /api/v2/pack/printers/{warehousePrinter}/jobs` — Print Document

### PayPal
- `POST /api/paypal/integrations/{id}/transactions/rematch` — Match PayPal Transactions to Orders

### Pick Lists
- `POST /api/v2/pick-lists/{pickList}/trolley` — Assign Trolley To Pick List

### Products
- `GET /api/v2/products/{product}/case-barcodes` — List Product Case Barcodes
- `POST /api/v2/products/{product}/case-barcodes` — Create Product Case Barcode
- `DELETE /api/v2/products/{product}/case-barcodes/{caseBarcode}` — Delete Product Case Barcode
- `PUT /api/v2/products/{product}/case-barcodes/{caseBarcode}` — Update Product Case Barcode

### Purchase Orders
- `GET /api/purchase-orders/{purchaseOrder}/storage-check` — Check Purchase Order Storage
- `GET /api/v2/receiving/purchase-orders/{purchaseOrder}` — Get Purchase Order for Receiving

### Warehouses
- `GET /api/products/{product}/storage-type` — Get Product Storage Type
- `PUT /api/products/{product}/storage-type` — Update Product Storage Type
- `GET /api/storage-types` — List Storage Types
- `POST /api/storage-types` — Create Storage Type
- `DELETE /api/storage-types/{storageType}` — Delete Storage Type
- `PUT /api/storage-types/{storageType}` — Update Storage Type
- `PUT /api/storage-types/{storageType}/products` — Assign Products to Storage Type
- `GET /api/v2/warehouses/transfer-partners` — List Transfer Partner Warehouses
- `GET /api/warehouses/{warehouse}/storage-limits` — Get Warehouse Storage Limits
- `PUT /api/warehouses/{warehouse}/storage-limits` — Update Warehouse Storage Limits

_Spec version 1.0.0 → 1.0.0._
