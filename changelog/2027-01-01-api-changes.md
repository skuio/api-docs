---
title: API changes — 2027-01-01
description: This release includes 28 additions, 7 changes.
authors: [product-team]
tags: [added, changed]
date: 2027-01-01
---

This release includes 28 additions, 7 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Customers
- `PUT /api/customers/{customer}/order-hold` — Update Customer Order Hold
- `GET /api/customers/{customer}/order-hold/preview` — Preview Customer Order Hold

### Label Batches
- `GET /api/shipping-label-batches/{shippingLabelBatch}/customs-forms` — Download Label Batch Customs Forms
- `POST /api/shipping-label-batches/{shippingLabelBatch}/items/{item}/found` — Adopt Found Carrier Labels
- `POST /api/shipping-label-batches/{shippingLabelBatch}/items/{item}/late-labels/{dropshipLabel}` — Settle Late Carrier Label

### Manufacturing Orders
- `POST /api/manufacturing/manufacturing-orders/bulk-print` — Bulk Print Work Orders

### Packing
- `GET /api/v2/pack/fulfillment-orders/{fulfillmentOrder}/customs-forms` — Download Pack Customs Forms

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/content-sync/comparison-results` — List Content Sync Comparison Results

### Purchase Orders
- `POST /api/dropship-labels/{dropshipLabel}/found` — Adopt Found Dropship Labels
- `POST /api/dropship-labels/{dropshipLabel}/late-label` — Settle Late Dropship Label

### Reporting
- `GET /api/reports/shipping-rate-savings` — Get Shipping Rate Savings Report
- `GET /api/reports/shipping-rate-savings/shipments` — List Compared Shipments
- `GET /api/reports/shipping-rate-savings/shipments/{itemId}/quotes` — Get Shipment Quote Snapshot

### Sales Orders
- `POST /api/sales-orders/{salesOrder}/release-customer-hold` — Release Customer Order Hold

### Shipping Pickups
- `GET /api/shipping-pickups` — Get End-of-Day UPS Pickups Overview
- `POST /api/shipping-pickups` — Book UPS Pickup
- `GET /api/shipping-pickups/driver-report` — Download UPS High-Value Driver Report
- `POST /api/shipping-pickups/quote` — Quote UPS Pickup
- `DELETE /api/shipping-pickups/{shippingPickup}` — Cancel UPS Pickup
- `POST /api/shipping-pickups/{shippingPickup}/refresh` — Refresh UPS Pickup Status

### UPS
- `GET /api/ups/instances` — List UPS Accounts
- `POST /api/ups/instances` — Connect UPS Account
- `DELETE /api/ups/instances/{integrationInstance}` — Disconnect UPS Account
- `PUT /api/ups/instances/{integrationInstance}` — Update UPS Account
- `PUT /api/ups/instances/{integrationInstance}/account` — Save UPS Account Number
- `POST /api/ups/instances/{integrationInstance}/authorize` — Re-authorize UPS Account
- `POST /api/ups/instances/{integrationInstance}/test` — Test UPS Account Connection
- `GET /api/ups/instances/{integrationInstance}/unscanned-labels` — List Unscanned UPS Labels

## Changed

### Amortization Schedules
- `DELETE /api/amortization-schedules/{amortizationSchedule}` — Delete Amortization Schedule
  - new response code(s): `422`

### Costing
- `DELETE /api/cost-entries/{costEntry}` — Delete Cost Entry
  - new response code(s): `422`
- `DELETE /api/cost-entries/{costEntry}/allocations` — Delete Cost Entry Allocations
  - new response code(s): `422`

### Ledger (Accounting v2)
- `GET /api/ledger/facilitator-tax/status` — Get Facilitator Tax Status
  - new parameter(s): `connection`
  - new response code(s): `422`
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
