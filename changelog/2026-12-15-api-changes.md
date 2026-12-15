---
title: API changes — 2026-12-15
description: This release includes 42 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-15
---

This release includes 42 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Customers
- `GET /api/v2/customers/export/mailing/download` — Download Customer Mailing File

### MO Operations
- `POST /api/manufacturing/mo-operations/{moOperation}/pause` — Pause Operation Timer
- `POST /api/manufacturing/mo-operations/{moOperation}/resume` — Resume Operation Timer

### Payment Runs
- `GET /api/payment-runs` — List Payment Runs
- `POST /api/payment-runs` — Create Payment Run
- `GET /api/payment-runs/candidates` — List Payment Run Candidates
- `GET /api/payment-runs/channels` — List Payment Run Channels
- `GET /api/payment-runs/status-counts` — Get Payment Run Status Counts
- `DELETE /api/payment-runs/{id}` — Delete Payment Run
- `GET /api/payment-runs/{id}` — Get Payment Run
- `PUT /api/payment-runs/{id}` — Update Payment Run
- `POST /api/payment-runs/{id}/cancel` — Cancel Payment Run
- `POST /api/payment-runs/{id}/complete` — Complete Payment Run
- `POST /api/payment-runs/{id}/disburse` — Pay Payment Run
- `POST /api/payment-runs/{id}/exceptions/{key}/override` — Override Payment Run Exception
- `GET /api/payment-runs/{id}/files/{fileId}/download` — Download Payment Run File
- `PUT /api/payment-runs/{id}/groups/{groupId}` — Update Payment Run Supplier
- `POST /api/payment-runs/{id}/items` — Add Bills to Payment Run
- `DELETE /api/payment-runs/{id}/items/{itemId}` — Remove Bill from Payment Run
- `PUT /api/payment-runs/{id}/items/{itemId}` — Update Payment Run Bill Amount
- `POST /api/payment-runs/{id}/mark-sent` — Mark Payment Run Sent
- `POST /api/payment-runs/{id}/recalculate` — Recalculate Payment Run
- `POST /api/payment-runs/{id}/submit` — Submit Payment Run for Approval
- `POST /api/payment-runs/{id}/withdraw` — Withdraw Payment Run
- `GET /api/payment-types/{paymentType}/bank-details` — Get Pay-From Bank Details
- `PUT /api/payment-types/{paymentType}/bank-details` — Update Pay-From Bank Details
- `GET /api/settings/payment-runs` — Get Payment Run Settings
- `PUT /api/settings/payment-runs` — Update Payment Run Settings

### Purchase Invoice OCR
- `POST /api/purchase-invoices/ocr/{extraction}/dismiss-bank-details` — Dismiss Invoice Bank Details
- `POST /api/purchase-invoices/ocr/{extraction}/save-bank-details` — Save Invoice Bank Details to Supplier

### Purchase Orders
- `POST /api/accounting/provider-documents/purchase-orders/backfill` — Send Open Purchase Orders to Provider
- `POST /api/logistics-tracking-field-values` — Set Logistics Tracking Field Value
- `GET /api/purchase-orders/import/history-batches` — List Purchase Order History Import Batches
- `DELETE /api/purchase-orders/import/history-batches/{batchId}` — Undo Purchase Order History Import Batch
- `POST /api/purchase-orders/{purchaseOrder}/provider-document/retry` — Retry Purchase Order Provider Document
- `PUT /api/supplier-portal/purchase-orders/{purchaseOrder}/milestones/{field}` — Update Purchase Order Milestone

### Suppliers
- `GET /api/suppliers/{supplier}/bank-accounts` — List Supplier Bank Accounts
- `POST /api/suppliers/{supplier}/bank-accounts` — Create Supplier Bank Account
- `DELETE /api/suppliers/{supplier}/bank-accounts/{account}` — Delete Supplier Bank Account
- `PUT /api/suppliers/{supplier}/bank-accounts/{account}` — Update Supplier Bank Account
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/unverify` — Unverify Supplier Bank Account
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/verify` — Verify Supplier Bank Account

## Changed

### Customers
- `GET /api/v2/customers/export` — Export Customers
  - new response code(s): `202`, `422`

_Spec version 1.0.0 → 1.0.0._
