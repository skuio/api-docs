---
title: API changes — 2026-12-24
description: This release includes 23 additions.
authors: [product-team]
tags: [added]
date: 2026-12-24
---

This release includes 23 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Sales Orders
- `GET /api/sales-order-lines/{salesOrderLine}/cancellations` — List Sales Order Line Cancellations
- `GET /api/sales-orders/{salesOrder}/cancellations` — List Sales Order Cancellations

### ShippingEasy
- `POST /api/shippingeasy` — Create ShippingEasy Integration
- `POST /api/shippingeasy/test-connection` — Test ShippingEasy Connection
- `DELETE /api/shippingeasy/{integrationInstance}` — Delete ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}` — Get ShippingEasy Integration
- `PUT /api/shippingeasy/{integrationInstance}` — Update ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}/activity-log` — List ShippingEasy Activity
- `GET /api/shippingeasy/{integrationInstance}/dashboard` — Get ShippingEasy Dashboard
- `GET /api/shippingeasy/{integrationInstance}/orders` — List ShippingEasy Orders
- `POST /api/shippingeasy/{integrationInstance}/orders/sync` — Sync ShippingEasy Orders
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}` — Get ShippingEasy Order
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}/raw` — Get ShippingEasy Order Raw Data
- `POST /api/shippingeasy/{integrationInstance}/orders/{orderId}/refresh` — Refresh ShippingEasy Order
- `GET /api/shippingeasy/{integrationInstance}/shipments` — List ShippingEasy Shipments
- `POST /api/shippingeasy/{integrationInstance}/shipments/sync` — Sync ShippingEasy Shipments
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}` — Get ShippingEasy Shipment
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}/raw` — Get ShippingEasy Shipment Raw Data
- `GET /api/shippingeasy/{integrationInstance}/stores` — List ShippingEasy Stores
- `POST /api/shippingeasy/{integrationInstance}/stores/sync` — Sync ShippingEasy Stores
- `POST /api/shippingeasy/{integrationInstance}/test-connection` — Test Saved ShippingEasy Connection
- `GET /api/shippingeasy/{integrationInstance}/warehouses` — List ShippingEasy Warehouse Mappings
- `PUT /api/shippingeasy/{integrationInstance}/warehouses/{warehouseId}/mapping` — Map Warehouse to ShippingEasy Store

_Spec version 1.0.0 → 1.0.0._
