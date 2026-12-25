---
title: API changes — 2026-12-25
description: 155 endpoints added and 9 changed. The reference now also shows the optional filters and parameters of 2,238 endpoints.
authors: [product-team]
tags: [added, changed]
date: 2026-12-25
---

This release adds 155 endpoints and changes 9.

The API reference also shows more than before: the optional filters and parameters of 2,238 endpoints, which were already listed in Postman. That is a documentation change only. The API did not change for them, and you do not need to do anything.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inbound Freight
- `POST /api/container-fill/preview` — Preview Container Fill for Unsaved Lines
- `GET /api/purchase-orders/{purchase_order}/container-fill` — Get Purchase Order Container Fill

### Intercompany
- `GET /api/intercompany/accounts` — List Intercompany Accounts
- `POST /api/intercompany/accounts/accept-suggestions` — Accept Suggested Intercompany Accounts
- `GET /api/intercompany/allocation-rules` — List Shared Cost Rules
- `POST /api/intercompany/allocation-rules` — Create Shared Cost Rule
- `DELETE /api/intercompany/allocation-rules/{id}` — Delete Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}` — Get Shared Cost Rule
- `POST /api/intercompany/allocation-rules/{id}/preview` — Preview Shared Cost Run
- `POST /api/intercompany/allocation-rules/{id}/run` — Run Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}/runs` — List Shared Cost Runs
- `GET /api/intercompany/allocation-runs/{id}` — Get Shared Cost Run
- `POST /api/intercompany/allocation-runs/{id}/approve` — Approve Shared Cost Run
- `POST /api/intercompany/allocation-runs/{id}/undo` — Undo Shared Cost Run
- `GET /api/intercompany/balances` — List Intercompany Balances
- `GET /api/intercompany/balances/{pair}` — Get Intercompany Balance
- `POST /api/intercompany/balances/{pair}/check` — Check Intercompany Balance
- `POST /api/intercompany/differences/{id}/accept` — Accept Balance Difference
- `POST /api/intercompany/differences/{id}/reopen` — Reopen Balance Difference
- `GET /api/intercompany/orders` — List Paired Orders
- `POST /api/intercompany/orders/pair` — Pair Existing Orders
- `GET /api/intercompany/orders/pair-candidates` — List Orders to Pair
- `GET /api/intercompany/orders/{id}` — Get Paired Order
- `POST /api/intercompany/orders/{id}/change-price` — Change Transfer Price on Paired Order
- `POST /api/intercompany/orders/{id}/close-remaining` — Close Rest of Paired Order
- `POST /api/intercompany/orders/{id}/correct-price` — Correct Price on Issued Invoice
- `POST /api/intercompany/orders/{id}/goods-stay` — Set Whether Goods Stay
- `POST /api/intercompany/orders/{id}/match-payment` — Match Intercompany Payment
- `POST /api/intercompany/orders/{id}/order-extra` — Order Extra Units Separately
- `GET /api/intercompany/orders/{id}/payment-matches` — List Matching Intercompany Payments
- `POST /api/intercompany/orders/{id}/retry` — Retry Paired Order
- `POST /api/intercompany/orders/{id}/settle-receipt` — Settle Short Receipt
- `POST /api/intercompany/orders/{id}/settle-return` — Settle Intercompany Return
- `POST /api/intercompany/orders/{id}/unlink` — Unlink Paired Order
- `GET /api/intercompany/partners` — List Intercompany Partners
- `GET /api/intercompany/price-rules` — List Transfer Price Rules
- `POST /api/intercompany/price-rules` — Create Transfer Price Rule
- `GET /api/intercompany/price-rules/export` — Export Transfer Price Rules
- `POST /api/intercompany/price-rules/test` — Test Transfer Price
- `DELETE /api/intercompany/price-rules/{id}` — Delete Transfer Price Rule
- `GET /api/intercompany/price-rules/{id}` — Get Transfer Price Rule
- `GET /api/intercompany/recharges` — List Recharges
- `POST /api/intercompany/recharges` — Create Recharge
- `GET /api/intercompany/recharges/bill-line` — Get Bill Line Split
- `POST /api/intercompany/recharges/bill-line` — Split Bill Line Between Legal Entities
- `POST /api/intercompany/recharges/bill-line/preview` — Preview Bill Line Split
- `POST /api/intercompany/recharges/preview` — Preview Recharge
- `DELETE /api/intercompany/recharges/{id}` — Withdraw Recharge
- `GET /api/intercompany/recharges/{id}` — Get Recharge
- `GET /api/intercompany/relationships` — List Intercompany Relationships
- `POST /api/intercompany/relationships` — Create Intercompany Relationship
- `GET /api/intercompany/relationships/{id}` — Get Intercompany Relationship
- `GET /api/intercompany/reviews` — List Intercompany Reviews
- `GET /api/intercompany/reviews/{id}` — Get Intercompany Review
- `POST /api/intercompany/reviews/{id}/accept` — Accept Intercompany Review
- `GET /api/intercompany/settlements` — List Intercompany Settlements
- `GET /api/intercompany/settlements/open-items` — List Open Items to Settle
- `DELETE /api/intercompany/settlements/{id}` — Delete Intercompany Settlement
- `GET /api/intercompany/settlements/{id}` — Get Intercompany Settlement
- `GET /api/intercompany/settlements/{id}/statement` — Download Settlement Statement
- `GET /api/intercompany/unsold-profit` — List Unsold Intercompany Profit

### Inventory Intelligence
- `GET /api/inventory-forecasting/promo-calendar` — List Promo Calendar Windows
- `GET /api/inventory-forecasting/promo-calendar/stockouts` — List Promo Calendar Stockouts
- `GET /api/inventory-forecasting/stock-targets` — Get Stock Targets
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}` — Get Stock Target Preview
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}/lines` — List Stock Target Preview Lines

### Products to Buy
- `GET /api/my-work/buy` — List Suppliers to Buy From
- `GET /api/my-work/buy/suppliers/{supplier}` — Get What to Buy From a Supplier
- `GET /api/my-work/buy/suppliers/{supplier}/products` — Search a Supplier's Products to Buy

### Purchase Order Shipments
- `POST /api/inbound-shipments/receive/{trackedJobLog}/lot-documents` — Attach Lot Document to Background Receive

### Purchase Orders
- `GET /api/purchase-orders/{purchase_order}/supplier-reply-proposals` — List Supplier Reply Proposals

### Ready to Send
- `GET /api/my-work/batch` — Count Shipments by Ship Date
- `GET /api/my-work/batch/shipments` — List Shipments for a Ship Date
- `GET /api/my-work/ship` — List Shipments Ready to Send
- `GET /api/my-work/ship/sent` — List Shipments I Sent Today

### Reporting
- `GET /api/reporting/inventory-planning/status-summary` — Get Stock Status Counts and Reorder Value

### ShipMonk
- `DELETE /api/shipmonk/{integrationInstance}` — Delete ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}` — Get ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}/activity-log` — List ShipMonk Activity
- `GET /api/shipmonk/{integrationInstance}/dashboard` — Get ShipMonk Dashboard
- `GET /api/shipmonk/{integrationInstance}/orders` — List ShipMonk Orders
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}` — Get ShipMonk Order
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}/raw` — Get Live ShipMonk Order
- `GET /api/shipmonk/{integrationInstance}/products` — List ShipMonk Products
- `GET /api/shipmonk/{integrationInstance}/products/pushable` — List Pushable Products
- `GET /api/shipmonk/{integrationInstance}/products/{productId}` — Get ShipMonk Product
- `GET /api/shipmonk/{integrationInstance}/receivings` — List ShipMonk Receivings
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}` — Get ShipMonk Receiving
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}/raw` — Get Live ShipMonk Receiving
- `GET /api/shipmonk/{integrationInstance}/returns` — List ShipMonk Returns
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}` — Get ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}/raw` — Get Live ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/shipments` — List ShipMonk Shipments
- `GET /api/shipmonk/{integrationInstance}/shipments/{shipmentId}` — Get ShipMonk Shipment
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings` — List ShipMonk Shipping Method Mappings
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings/export` — Export ShipMonk Shipping Method Mappings
- `GET /api/shipmonk/{integrationInstance}/warehouses` — List ShipMonk Warehouses
- `GET /api/shipmonk/{integrationInstance}/webhook-events` — List ShipMonk Webhook Events
- `GET /api/shipmonk/{integrationInstance}/webhook-events/{eventId}` — Get ShipMonk Webhook Event
- `GET /api/shipmonk/{integrationInstance}/webhooks` — Get ShipMonk Webhook Setup

_…plus 55 more (see the API reference)._

## Changed

### Customers
- `DELETE /api/customers` — Bulk Delete Customers
  - new response code(s): `422`
- `DELETE /api/customers/{customer}` — Delete Customer
  - new response code(s): `422`
- `DELETE /api/customers/{customer}/addresses/{address}` — Delete Customer Address
  - new response code(s): `422`

### Data Imports
- `GET /api/v2/data-imports/template` — Download Import Template
  - removed response code(s): `200`

### Fulfillments
- `DELETE /api/sales-order-fulfillments/{salesOrderFulfillment}` — Void Shipment
  - new response code(s): `422`

### Inbound Shipments
- `POST /api/inbound-shipments/{inbound_shipment}/receipts` — Create Receipt
  - new response code(s): `202`, `409`
- `POST /api/inbound-shipments/{inbound_shipment}/receive` — Receive Shipment
  - new response code(s): `409`

### Suppliers
- `DELETE /api/suppliers` — Bulk Delete Suppliers
  - new response code(s): `422`
- `DELETE /api/suppliers/{supplier}` — Delete Supplier
  - new response code(s): `422`

## Documentation

Optional query parameters, such as filters, sorting and paging, are now listed on 2,238 endpoint pages. Before, the reference left them out, although the API accepted them and our Postman collection listed them. They are all optional, so existing requests keep working as they are.

For example, see [List Products](/docs/api/get-api-v-2-products) and [List Sales Orders](/docs/api/get-api-sales-orders-list).

_Spec version 1.0.0 → 1.0.0._
