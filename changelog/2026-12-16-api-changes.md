---
title: API changes — 2026-12-16
description: This release includes 60 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-16
---

This release includes 60 additions, 1 change.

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

### CRM
- `GET /api/v2/customers/{customer}/marketing-consent` — Get Customer Marketing Consent
- `GET /api/v2/customers/{customer}/marketing-consent/history` — List Customer Marketing Consent History
- `POST /api/v2/customers/{customer}/marketing-consent/reset-link` — Reset Customer Preference Link
- `PUT /api/v2/customers/{customer}/marketing-consent/{channel}` — Update Customer Marketing Consent
- `GET /api/v2/customers/{customer}/privacy-requests` — List Customer Privacy Requests
- `POST /api/v2/marketing-consent/bulk` — Bulk Update Marketing Consent
- `POST /api/v2/marketing-consent/by-identifier` — Record Marketing Consent by Email or Phone
- `GET /api/v2/privacy-requests` — List Privacy Requests
- `POST /api/v2/privacy-requests` — Create Privacy Request
- `GET /api/v2/privacy-requests/{privacyRequest}` — Get Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/assign` — Assign Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/cancel` — Cancel Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/complete` — Complete Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/erase` — Erase Privacy Request Customer
- `POST /api/v2/privacy-requests/{privacyRequest}/erasure-preview` — Preview Privacy Request Erasure
- `POST /api/v2/privacy-requests/{privacyRequest}/export` — Generate Privacy Request Export
- `GET /api/v2/privacy-requests/{privacyRequest}/export/download` — Download Privacy Request Export
- `POST /api/v2/privacy-requests/{privacyRequest}/export/send` — Send Privacy Request Export
- `POST /api/v2/privacy-requests/{privacyRequest}/extend` — Extend Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/link-customer` — Link Customer to Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/reject` — Reject Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/verify` — Verify Privacy Request Identity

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

### Sales Orders
- `POST /api/sales-orders/source/bulk` — Bulk Set Sales Order Source
- `DELETE /api/sales-orders/{salesOrder}/source` — Reset Sales Order Source
- `GET /api/sales-orders/{salesOrder}/source` — Get Sales Order Source
- `PUT /api/sales-orders/{salesOrder}/source` — Set Sales Order Source

## Changed

### Sales Orders
- `POST /api/sales-orders/import` — Import Sales Orders
  - new response code(s): `202`
  - removed response code(s): `201`

_Spec version 1.0.0 → 1.0.0._
