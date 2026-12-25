---
title: API changes — 2026-12-25
description: This release includes 80 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-25
---

This release includes 80 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inbound Freight
- `POST /api/container-fill/preview` — Preview Container Fill for Unsaved Lines
- `GET /api/purchase-orders/{purchase_order}/container-fill` — Get Purchase Order Container Fill
- `POST /api/purchase-orders/{purchase_order}/container-fill/apply` — Apply Container Fill to Purchase Order
- `POST /api/purchase-orders/{purchase_order}/container-fill/suggest` — Suggest Units to Fill Containers

### Inventory Intelligence
- `GET /api/inventory-forecasting/promo-calendar` — List Promo Calendar Windows
- `GET /api/inventory-forecasting/promo-calendar/stockouts` — List Promo Calendar Stockouts
- `GET /api/inventory-forecasting/stock-targets` — Get Stock Targets
- `PUT /api/inventory-forecasting/stock-targets` — Update Stock Targets
- `POST /api/inventory-forecasting/stock-targets/previews` — Start Stock Target Preview
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}` — Get Stock Target Preview
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}/lines` — List Stock Target Preview Lines

### Product Lifecycle
- `POST /api/v2/product-lifecycle/states/{state}/use-built-in` — Use Built-in Lifecycle State

### Products to Buy
- `GET /api/my-work/buy` — List Suppliers to Buy From
- `GET /api/my-work/buy/suppliers/{supplier}` — Get What to Buy From a Supplier
- `GET /api/my-work/buy/suppliers/{supplier}/products` — Search a Supplier's Products to Buy

### Purchase Order Shipments
- `POST /api/inbound-shipments/receive/{trackedJobLog}/lot-documents` — Attach Lot Document to Background Receive

### Purchase Orders
- `PUT /api/purchase-orders/{purchaseOrder}/draft-edit` — Edit Draft Purchase Order
- `POST /api/purchase-orders/{purchaseOrder}/draft-edit/preview` — Preview Draft Purchase Order Edit
- `GET /api/purchase-orders/{purchase_order}/supplier-reply-proposals` — List Supplier Reply Proposals
- `POST /api/purchase-orders/{purchase_order}/supplier-reply-proposals` — Read Supplier Reply
- `POST /api/purchase-orders/{purchase_order}/supplier-reply-proposals/{proposal}/accept` — Accept Supplier Reply Proposal
- `POST /api/purchase-orders/{purchase_order}/supplier-reply-proposals/{proposal}/dismiss` — Dismiss Supplier Reply Proposal

### Ready to Send
- `GET /api/my-work/batch` — Count Shipments by Ship Date
- `POST /api/my-work/batch/move` — Move Shipments to Another Ship Date
- `GET /api/my-work/batch/shipments` — List Shipments for a Ship Date
- `GET /api/my-work/ship` — List Shipments Ready to Send
- `POST /api/my-work/ship/send` — Send Shipments to a Warehouse
- `GET /api/my-work/ship/sent` — List Shipments I Sent Today

### Reporting
- `GET /api/reporting/inventory-planning/status-summary` — Get Stock Status Counts and Reorder Value

### Sales Orders
- `PUT /api/sales-orders/{salesOrder}/release-available-on-hold-date` — Update Sales Order Hold-Date Release

### ShipMonk
- `POST /api/shipmonk` — Create ShipMonk Connection
- `POST /api/shipmonk/test-connection` — Test ShipMonk Credentials
- `DELETE /api/shipmonk/{integrationInstance}` — Delete ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}` — Get ShipMonk Connection
- `PUT /api/shipmonk/{integrationInstance}` — Update ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}/activity-log` — List ShipMonk Activity
- `GET /api/shipmonk/{integrationInstance}/dashboard` — Get ShipMonk Dashboard
- `GET /api/shipmonk/{integrationInstance}/orders` — List ShipMonk Orders
- `POST /api/shipmonk/{integrationInstance}/orders/sync` — Sync ShipMonk Orders
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}` — Get ShipMonk Order
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}/raw` — Get Live ShipMonk Order
- `POST /api/shipmonk/{integrationInstance}/orders/{orderId}/refresh` — Refresh ShipMonk Order
- `POST /api/shipmonk/{integrationInstance}/orders/{orderId}/simulate-ship` — Simulate ShipMonk Shipment
- `GET /api/shipmonk/{integrationInstance}/products` — List ShipMonk Products
- `POST /api/shipmonk/{integrationInstance}/products/push` — Push Products to ShipMonk
- `GET /api/shipmonk/{integrationInstance}/products/pushable` — List Pushable Products
- `POST /api/shipmonk/{integrationInstance}/products/sync` — Sync ShipMonk Products
- `GET /api/shipmonk/{integrationInstance}/products/{productId}` — Get ShipMonk Product
- `GET /api/shipmonk/{integrationInstance}/receivings` — List ShipMonk Receivings
- `POST /api/shipmonk/{integrationInstance}/receivings/sync` — Sync ShipMonk Receivings
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}` — Get ShipMonk Receiving
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}/raw` — Get Live ShipMonk Receiving
- `POST /api/shipmonk/{integrationInstance}/receivings/{receivingId}/refresh` — Refresh ShipMonk Receiving
- `POST /api/shipmonk/{integrationInstance}/receivings/{receivingId}/simulate-receive` — Simulate ShipMonk Receipt
- `GET /api/shipmonk/{integrationInstance}/returns` — List ShipMonk Returns
- `POST /api/shipmonk/{integrationInstance}/returns/sync` — Sync ShipMonk Returns
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}` — Get ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}/raw` — Get Live ShipMonk Return
- `POST /api/shipmonk/{integrationInstance}/returns/{returnId}/refresh` — Refresh ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/shipments` — List ShipMonk Shipments
- `POST /api/shipmonk/{integrationInstance}/shipments/sync` — Sync ShipMonk Shipments
- `GET /api/shipmonk/{integrationInstance}/shipments/{shipmentId}` — Get ShipMonk Shipment
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings` — List ShipMonk Shipping Method Mappings
- `POST /api/shipmonk/{integrationInstance}/shipping-method-mappings/auto-match` — Auto-Match ShipMonk Shipping Methods
- `PUT /api/shipmonk/{integrationInstance}/shipping-method-mappings/bulk` — Bulk Map ShipMonk Shipping Methods
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings/export` — Export ShipMonk Shipping Method Mappings
- `PUT /api/shipmonk/{integrationInstance}/shipping-method-mappings/{shippingMethod}` — Update ShipMonk Shipping Method Mapping
- `POST /api/shipmonk/{integrationInstance}/test-connection` — Test ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}/warehouses` — List ShipMonk Warehouses
- `POST /api/shipmonk/{integrationInstance}/warehouses/sync` — Sync ShipMonk Warehouses
- `PUT /api/shipmonk/{integrationInstance}/warehouses/{warehouseId}/map` — Map ShipMonk Warehouse
- `GET /api/shipmonk/{integrationInstance}/webhook-events` — List ShipMonk Webhook Events
- `GET /api/shipmonk/{integrationInstance}/webhook-events/{eventId}` — Get ShipMonk Webhook Event
- `POST /api/shipmonk/{integrationInstance}/webhook-events/{eventId}/reprocess` — Reprocess ShipMonk Webhook Event
- `GET /api/shipmonk/{integrationInstance}/webhooks` — Get ShipMonk Webhook Setup
- `POST /api/shipmonk/{integrationInstance}/webhooks/rotate-secret` — Rotate ShipMonk Webhook Secret
- `POST /webhooks/shipmonk/{webhookToken}/order-status` — Receive Order Status Change
- `POST /webhooks/shipmonk/{webhookToken}/receiving-status` — Receive Receiving Status Change
- `POST /webhooks/shipmonk/{webhookToken}/return-status` — Receive Return Status Change
- `POST /webhooks/shipmonk/{webhookToken}/shipment` — Receive Shipment Notification

## Changed

### Inbound Shipments
- `POST /api/inbound-shipments/{inbound_shipment}/receipts` — Create Receipt
  - new response code(s): `202`, `409`

_Spec version 1.0.0 → 1.0.0._
