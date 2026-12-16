---
title: API changes — 2026-12-16
description: This release includes 34 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-16
---

This release includes 34 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Configurable Products
- `GET /api/configurable-products/{id}/shipped-lines` — List A Configured SKU's Shipped-Line Changes
- `POST /api/configurable-products/{id}/shipped-lines` — Start Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/preview` — Preview Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/{move}` — Get A Configured SKU Shipped-Line Change
- `GET /api/configurable-products/{id}/shipped-lines/{move}/lines` — List A Configured SKU Shipped-Line Change's Lines
- `POST /api/configurable-products/{id}/shipped-lines/{move}/resume` — Resume A Configured SKU Shipped-Line Change
- `POST /api/configurable-products/{id}/shipped-lines/{move}/undo` — Undo A Configured SKU Shipped-Line Change

### Customers
- `GET /api/communications/voice/outcomes` — List Call Outcomes

### Freight
- `GET /api/freight/connections/{id}/carriers` — List ShipEngine LTL Carrier Accounts
- `POST /api/freight/connections/{id}/carriers` — Connect ShipEngine LTL Carrier Account
- `GET /api/freight/connections/{id}/carriers/available` — List Available ShipEngine LTL Carriers
- `GET /api/freight/connections/{id}/carriers/requirements/{code}` — Get ShipEngine LTL Carrier Credential Requirements
- `POST /api/freight/connections/{id}/carriers/sync` — Sync ShipEngine LTL Carrier Accounts
- `PUT /api/freight/connections/{id}/carriers/{carrier}` — Update ShipEngine LTL Carrier Account
- `PUT /api/freight/connections/{id}/carriers/{carrier}/credentials` — Update ShipEngine LTL Carrier Credentials
- `GET /api/freight/invoices` — List Freight Invoices
- `POST /api/freight/invoices` — Upload Freight Invoice
- `GET /api/freight/invoices/summary` — Get Freight Invoice Status Counts
- `DELETE /api/freight/invoices/{invoice}` — Delete Freight Invoice
- `GET /api/freight/invoices/{invoice}` — Get Freight Invoice
- `PUT /api/freight/invoices/{invoice}` — Update Freight Invoice
- `POST /api/freight/invoices/{invoice}/confirm-not-duplicate` — Confirm Freight Invoice Is Not a Duplicate
- `GET /api/freight/invoices/{invoice}/file` — Download Freight Invoice File
- `PUT /api/freight/invoices/{invoice}/match` — Match Freight Invoice to Load
- `POST /api/freight/invoices/{invoice}/rescan` — Read Freight Invoice Again
- `POST /api/freight/invoices/{invoice}/variances/resolve` — Resolve Freight Invoice Differences
- `GET /api/freight/shipments/{id}/documents/{document}` — Download Freight Load Document
- `POST /api/freight/shipments/{id}/documents/{document}/audit` — Audit Freight Load Document as Invoice
- `GET /api/freight/shipments/{id}/invoices` — List Freight Load Invoices
- `PUT /api/freight/shipments/{id}/pro` — Set Freight Load PRO Number

### Products
- `POST /api/v2/labels/bartender/products/{productIds}` — Send Product Labels to BarTender
- `GET /api/v2/labels/products/{productIds}` — Get Product Label Items
- `POST /api/v2/labels/products/{productIds}/preview` — Preview Product Labels
- `POST /api/v2/labels/products/{productIds}/print` — Print Product Labels

## Changed

### Sales Orders
- `POST /api/sales-orders/import` — Import Sales Orders
  - new response code(s): `202`
  - removed response code(s): `201`

_Spec version 1.0.0 → 1.0.0._
