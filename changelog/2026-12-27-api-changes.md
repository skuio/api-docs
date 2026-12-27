---
title: API changes — 2026-12-27
description: This release includes 39 additions, 6 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-27
---

This release includes 39 additions, 6 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### eBay
- `POST /api/ebay/{integrationInstance}/orders/bulk-delete-sku-orders` — Bulk Delete SKU Orders

### Enter an Order
- `GET /api/my-work/order` — Get the Order Entry Options
- `GET /api/my-work/order/customers/{customer}` — Get a Customer's Order Defaults
- `GET /api/my-work/order/duplicate` — Check for a Duplicate Customer PO
- `GET /api/my-work/order/products` — Search Products to Order

### Network Valuation
- `GET /api/network-valuation/warehouses/{warehouse}/events/period` — Get Network Valuation Events Period

### POS / Register
- `GET /api/pos/register-sessions/{registerSession}/customers/{customer}/prices` — Get Customer Prices at Register

### Product Lifecycle
- `GET /api/v2/product-series` — List Product Series
- `GET /api/v2/product-series/{product}` — Get Product Series
- `PUT /api/v2/product-series/{product}/name` — Rename Product Series
- `PUT /api/v2/product-successions/split` — Save Product Split
- `POST /api/v2/product-successions/split/suggest` — Suggest Product Split
- `GET /api/v2/product-successions/split/{product}` — Get Product Split
- `DELETE /api/v2/products/{product}/launch-rule` — Stop Waiting for Sell-out

### Sales Invoices
- `GET /api/sales-orders/{salesOrder}/payment-requests/preview` — Preview Payment Request

### Stock Takes
- `POST /api/stock-takes/{stockTake}/scans` — Add Scanned Units to Stock Take

### Suppliers
- `GET /api/purchase-orders/{purchaseOrder}/rebates` — Get Supplier Rebates of a Purchase Order
- `PUT /api/supplier-rebate-periods/{period}` — Update Rebate Period
- `POST /api/supplier-rebate-periods/{period}/close` — Close Rebate Period
- `GET /api/supplier-rebate-periods/{period}/credit-suggestions` — List Credits to Link to a Rebate Period
- `POST /api/supplier-rebate-periods/{period}/credits` — Link Credit to Rebate Period
- `DELETE /api/supplier-rebate-periods/{period}/credits/{credit}` — Unlink Credit from Rebate Period
- `GET /api/supplier-rebate-periods/{period}/documents` — List Documents of a Rebate Period
- `POST /api/supplier-rebate-periods/{period}/not-paid` — Mark Rebate Period Not Paid
- `POST /api/supplier-rebate-periods/{period}/record-credit` — Record Rebate Credit
- `POST /api/supplier-rebate-periods/{period}/reopen` — Reopen Rebate Period
- `GET /api/supplier-rebates` — List All Supplier Rebates
- `GET /api/supplier-rebates/export` — Export Supplier Rebates
- `GET /api/supplier-rebates/summary` — Get Supplier Rebates Summary
- `GET /api/suppliers/{supplier}/rebates` — List Rebates of a Supplier
- `POST /api/suppliers/{supplier}/rebates` — Create Supplier Rebate
- `GET /api/suppliers/{supplier}/rebates/defaults` — Get Supplier Rebate Defaults
- `POST /api/suppliers/{supplier}/rebates/order-preview` — Preview Order Against Supplier Rebates
- `POST /api/suppliers/{supplier}/rebates/preview` — Preview Supplier Rebate
- `DELETE /api/suppliers/{supplier}/rebates/{rebate}` — Delete Supplier Rebate
- `GET /api/suppliers/{supplier}/rebates/{rebate}` — Get Supplier Rebate
- `PUT /api/suppliers/{supplier}/rebates/{rebate}` — Update Supplier Rebate
- `POST /api/suppliers/{supplier}/rebates/{rebate}/end` — End Supplier Rebate

### Vendor Credits
- `PATCH /api/vendor-credits/{vendor_credit}/lines/{vendor_credit_line}` — Update Vendor Credit Line

## Changed

### Export
- `GET /api/export/v2/profitability-drilldown` — Export Profitability Drilldown
  - new parameter(s): `display_rate_end_date`, `display_rate_start_date`, `filter[search]`, `search_columns`, `search_strict_columns`, `sort`

### Inventory
- `GET /api/v2/inventory/location-quantities/export` — Export Location Quantities
  - new parameter(s): `filter[with_stock]`

### Orders
- `POST /api/square/orders/{squareOrder}/refresh` — Refresh Single Square Order
  - new response code(s): `409`

### Product Lifecycle
- `GET /api/v2/product-successions` — List Product Successors
  - new parameter(s): `filter[demand_share_pct.less_than]`, `filter[succession_type]`

### Reporting
- `GET /api/reporting/profitability/drilldown` — Get Profitability Drilldown
  - new parameter(s): `filter[search]`, `page`, `per_page`, `search_columns`, `search_strict_columns`, `sort`

### Sales Orders
- `PUT /api/sales-orders/{salesOrder}/archive` — Archive Sales Order
  - removed response code(s): `400`

_Spec version 1.0.0 → 1.0.0._
