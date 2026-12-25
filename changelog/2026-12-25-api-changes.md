---
title: API changes — 2026-12-25
description: This release includes 8 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-25
---

This release includes 8 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Purchase Order Shipments
- `POST /api/inbound-shipments/receive/{trackedJobLog}/lot-documents` — Attach Lot Document to Background Receive

### Ready to Send
- `GET /api/my-work/batch` — Count Shipments by Ship Date
- `POST /api/my-work/batch/move` — Move Shipments to Another Ship Date
- `GET /api/my-work/batch/shipments` — List Shipments for a Ship Date
- `GET /api/my-work/ship` — List Shipments Ready to Send
- `POST /api/my-work/ship/send` — Send Shipments to a Warehouse
- `GET /api/my-work/ship/sent` — List Shipments I Sent Today

### Sales Orders
- `PUT /api/sales-orders/{salesOrder}/release-available-on-hold-date` — Update Sales Order Hold-Date Release

## Changed

### Inbound Shipments
- `POST /api/inbound-shipments/{inbound_shipment}/receipts` — Create Receipt
  - new response code(s): `202`, `409`

_Spec version 1.0.0 → 1.0.0._
