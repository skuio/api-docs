---
title: API changes — 2027-01-01
description: This release includes 8 additions, 3 changes.
authors: [product-team]
tags: [added, changed]
date: 2027-01-01
---

This release includes 8 additions, 3 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Customers
- `PUT /api/customers/{customer}/order-hold` — Update Customer Order Hold
- `GET /api/customers/{customer}/order-hold/preview` — Preview Customer Order Hold

### Manufacturing Orders
- `POST /api/manufacturing/manufacturing-orders/bulk-print` — Bulk Print Work Orders

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/content-sync/comparison-results` — List Content Sync Comparison Results

### Reporting
- `GET /api/reports/shipping-rate-savings` — Get Shipping Rate Savings Report
- `GET /api/reports/shipping-rate-savings/shipments` — List Compared Shipments
- `GET /api/reports/shipping-rate-savings/shipments/{itemId}/quotes` — Get Shipment Quote Snapshot

### Sales Orders
- `POST /api/sales-orders/{salesOrder}/release-customer-hold` — Release Customer Order Hold

## Changed

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/inventory/accounts` — Inventory Recon Accounts (Earmark Suggestions)
  - new parameter(s): `connection_id`
  - new response code(s): `422`

### Sales Orders
- `GET /api/sales-orders/list` — List Sales Orders
  - new parameter(s): `filter[customer_hold_status]`, `filter[hold_reason]`

### Shopify
- `GET /api/shopify/{integrationInstance}/products` — List Products
  - new parameter(s): `filter[metafield:custom.vendor_name.is_empty]`

_Spec version 1.0.0 → 1.0.0._
