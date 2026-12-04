---
title: API changes — 2026-12-04
description: This release includes 180 additions, 1 change, 1 removal. 1 breaking change — action required.
authors: [product-team]
tags: [added, changed, removed, breaking]
date: 2026-12-04
---

This release includes 180 additions, 1 change, 1 removal. 1 breaking change — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Removed endpoints

#### Misc
- **Removed** `POST /api/password/change` — Change Password

## Added

### Appstle Subscriptions
- `GET /api/appstle/connections` — List Appstle Connections
- `POST /api/appstle/connections` — Create Appstle Connection
- `DELETE /api/appstle/connections/{instance}` — Delete Appstle Connection
- `GET /api/appstle/connections/{instance}` — Get Appstle Connection
- `PATCH /api/appstle/connections/{instance}/settings` — Update Appstle Connection Settings
- `POST /api/appstle/connections/{instance}/sync` — Sync Appstle Demand
- `GET /api/appstle/connections/{instance}/variants` — List Appstle Variants
- `POST /api/appstle/test` — Test Appstle API Key

### Bills
- `POST /api/bills/class-split-preview` — Preview Bill Line Split by Class
- `GET /api/bills/line-dimensions` — Get Bill Line Classes

### EDI Trading Partners
- `GET /api/edi/trading-partners` — List EDI Trading Partners
- `GET /api/edi/trading-partners/{tradingPartner}` — Get EDI Trading Partner
- `POST /api/edi/trading-partners/{tradingPartner}/refresh` — Refresh EDI Trading Partner

### Floor Builds
- `GET /api/v2/floor/build/orders` — List Open Build Orders
- `GET /api/v2/floor/build/orders/{manufacturingOrder}` — Get Build Order
- `GET /api/v2/floor/build/resolve` — Resolve Build Scan

### Ledger (Accounting v2)
- `GET /api/ledger/prepaid-revenue/orders/{salesOrder}` — Get Sales Order Prepaid Plans
- `GET /api/ledger/prepaid-revenue/preview` — List Prepaid Plan Detection Preview
- `GET /api/ledger/prepaid-revenue/rollforward` — Get Prepaid Revenue Roll-Forward
- `GET /api/ledger/prepaid-revenue/rollforward/export` — Export Prepaid Revenue Roll-Forward
- `POST /api/ledger/prepaid-revenue/schedules` — Create Prepaid Plan
- `DELETE /api/ledger/prepaid-revenue/schedules/{schedule}` — Delete Prepaid Plan
- `POST /api/ledger/prepaid-revenue/schedules/{schedule}/cancel` — Cancel Prepaid Plan
- `POST /api/ledger/prepaid-revenue/schedules/{schedule}/close` — Close Prepaid Plan
- `POST /api/ledger/prepaid-revenue/schedules/{schedule}/links` — Link Order to Prepaid Plan
- `DELETE /api/ledger/prepaid-revenue/schedules/{schedule}/links/{salesOrder}` — Unlink Order from Prepaid Plan
- `GET /api/ledger/prepaid-revenue/settings` — Get Prepaid Plan Settings

### Lingo
- `GET /api/lingo/fulfillments/{fulfillment}/shipment` — Get Lingo Shipment
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/combine` — Combine Lingo Shipments
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/labels` — Generate Lingo Carton Labels
- `GET /api/lingo/fulfillments/{fulfillment}/shipment/labels/{document}` — Download Lingo Carton Label
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/routing-request` — Send Lingo Routing Request
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/send` — Send Lingo Ship Notice
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/send-corrected` — Send Corrected Lingo Ship Notice
- `POST /api/lingo/fulfillments/{fulfillment}/shipment/validate` — Validate Lingo Shipment
- `GET /api/lingo/integrations` — List Lingo Connections
- `POST /api/lingo/integrations` — Create Lingo Connection
- `POST /api/lingo/integrations/test-connection` — Test Lingo Credentials
- `DELETE /api/lingo/integrations/{instance}` — Delete Lingo Connection
- `GET /api/lingo/integrations/{instance}` — Get Lingo Connection
- `GET /api/lingo/integrations/{instance}/attention` — List Lingo Documents Needing Attention
- `GET /api/lingo/integrations/{instance}/documents` — List Lingo Documents
- `POST /api/lingo/integrations/{instance}/documents/bulk` — Bulk Update Lingo Documents
- `GET /api/lingo/integrations/{instance}/documents/export` — Export Lingo Documents
- `GET /api/lingo/integrations/{instance}/documents/{document}` — Get Lingo Document
- `GET /api/lingo/integrations/{instance}/documents/{document}/download` — Download Lingo Document
- `GET /api/lingo/integrations/{instance}/documents/{document}/print` — Print Lingo Document
- `POST /api/lingo/integrations/{instance}/documents/{document}/release` — Release Lingo Document
- `POST /api/lingo/integrations/{instance}/documents/{document}/reprocess` — Reprocess Lingo Document
- `GET /api/lingo/integrations/{instance}/duplicates` — List Lingo Duplicate Orders
- `GET /api/lingo/integrations/{instance}/health` — Get Lingo Connection Health
- `GET /api/lingo/integrations/{instance}/items` — List Lingo Items
- `GET /api/lingo/integrations/{instance}/items/unmapped-counts` — Get Lingo Unmapped Item Counts
- `GET /api/lingo/integrations/{instance}/purchase-orders` — List Lingo Purchase Orders
- `GET /api/lingo/integrations/{instance}/purchase-orders/{purchaseOrder}` — Get Lingo Purchase Order
- `GET /api/lingo/integrations/{instance}/readiness` — Get Lingo Go-Live Readiness
- `GET /api/lingo/integrations/{instance}/readiness/export` — Export Lingo Go-Live Readiness
- `GET /api/lingo/sales-orders/{salesOrder}/acknowledgment` — Get Lingo Order Acknowledgment
- `GET /api/lingo/sales-orders/{salesOrder}/edi` — Get Sales Order EDI Status

### Loop Subscriptions
- `GET /api/loop-subscriptions/connections` — List Loop Subscriptions Connections
- `DELETE /api/loop-subscriptions/connections/{instance}` — Delete Loop Subscriptions Connection
- `GET /api/loop-subscriptions/connections/{instance}` — Get Loop Subscriptions Connection
- `PATCH /api/loop-subscriptions/connections/{instance}/settings` — Update Loop Subscriptions Connection Settings
- `GET /api/loop-subscriptions/connections/{instance}/variants` — List Loop Subscriptions Variants

### Quotes
- `GET /api/quotes/next-number-preview` — Preview Next Quote Number

### Recharge
- `GET /api/recharge/connections` — List Recharge Connections
- `DELETE /api/recharge/connections/{instance}` — Delete Recharge Connection
- `GET /api/recharge/connections/{instance}` — Get Recharge Connection
- `PATCH /api/recharge/connections/{instance}/settings` — Update Recharge Connection Settings
- `GET /api/recharge/connections/{instance}/variants` — List Recharge Variants

### Sales Orders
- `GET /api/sales-orders/{salesOrder}/ship-with-box-hold` — Get Ship With Box Hold

### ShipStation
- `GET /api/shipstation/integration-instances/{integration_instance}/inventory-uploads` — List Inventory Uploads

### Skio
- `GET /api/skio/connections` — List Skio Connections
- `DELETE /api/skio/connections/{instance}` — Delete Skio Connection
- `GET /api/skio/connections/{instance}` — Get Skio Connection
- `PATCH /api/skio/connections/{instance}/settings` — Update Skio Connection Settings
- `GET /api/skio/connections/{instance}/variants` — List Skio Variants

### Subscriptions
- `GET /api/subscription-box/demand` — Get Upcoming Subscription Demand
- `GET /api/subscription-box/demand/freshness` — Get Subscription Demand Freshness
- `GET /api/subscription-box/demand/imports` — List Subscription Demand Imports
- `GET /api/subscription-box/demand/imports/presets` — List Subscription Demand CSV Formats
- `GET /api/subscription-box/demand/imports/template` — Download Subscription Demand CSV Template
- `DELETE /api/subscription-box/demand/lines` — Delete Subscription Demand Lines
- `GET /api/subscription-box/demand/lines` — List Subscription Demand Lines
- `GET /api/subscription-box/edition-closeout` — List Ended Editions With Leftover Stock
- `GET /api/subscription-box/edition-closeout/{edition}` — Get Edition Close-out
- `GET /api/subscription-box/edition-plans` — List Edition Plans
- `GET /api/subscription-box/edition-plans/destination-warehouses` — List Destination Warehouses
- `DELETE /api/subscription-box/edition-plans/{editionPlan}` — Delete Edition Plan
- `GET /api/subscription-box/edition-plans/{editionPlan}` — Get Edition Plan
- `GET /api/subscription-box/edition-plans/{editionPlan}/export` — Export Edition Plan
- `GET /api/subscription-box/renewal-reservation/offerings/{subscription_offering}` — Get Renewal Reservation Settings
- `GET /api/subscription-box/renewal-reservation/offerings/{subscription_offering}/status` — Get Renewal Reservation Status
- `GET /api/subscription-box/wave-plans` — List Wave Plans
- `DELETE /api/subscription-box/wave-plans/{wavePlan}` — Delete Wave Plan
- `GET /api/subscription-box/wave-plans/{wavePlan}` — Get Wave Plan
- `GET /api/subscription-box/wave-plans/{wavePlan}/orders` — List Wave Plan Orders
- `GET /api/subscription-box/wave-plans/{wavePlan}/preview` — Preview Wave Plan
- `GET /api/subscription-box/wave-plans/{wavePlan}/waves` — List Wave Plan Waves
- `GET /api/subscription-box/wave-release-settings` — Get Wave Release Settings

_…plus 80 more (see the API reference)._

## Changed

### Amazon
- `POST /api/amazon/{integrationInstance}/products/{product}/create-sku-product` — Create SKU.io Product from Amazon Product
  - new response code(s): `400`

_Spec version 1.0.0 → 1.0.0._
