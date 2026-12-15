---
title: API changes — 2026-12-15
description: This release includes 92 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-15
---

This release includes 92 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Billing & Invoices
- `POST /api/portal/invoices/{invoice}/worldpay-checkout` — Pay Invoice on Worldpay's Hosted Page

### Customers
- `GET /api/customers/{customer}/children` — List Customer Branches
- `POST /api/customers/{customer}/children` — Add Customer Branches
- `PUT /api/customers/{customer}/parent` — Set Customer Head Office
- `GET /api/v2/customers/export/mailing/download` — Download Customer Mailing File

### Etsy
- `POST /api/etsy/instances/{integrationInstance}/api-keys` — Connect Etsy Shop with App Keys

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

### Pick Lists
- `POST /api/v2/pick-lists/bulk-assign` — Bulk Assign Pick Lists
- `PUT /api/v2/pick-lists/{pickList}/assign` — Assign Pick List

### Products
- `GET /api/v2/products/{product}/revenue-split` — Get Bundle Revenue Split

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

### Sales Orders
- `GET /api/v2/sales-orders/{salesOrder}/bundle-splits` — List Sales Order Bundle Splits
- `POST /api/v2/sales-orders/{salesOrder}/bundle-splits/recalculate` — Recalculate Sales Order Bundle Splits

### Shiptheory
- `PATCH /api/shiptheory/{integration_instance}/delivery-services/{service}` — Update Shiptheory Delivery Service
- `GET /api/shiptheory/{integration_instance}/rating-couriers` — Get Shiptheory Rating Couriers

### Suppliers
- `POST /api/suppliers/bulk-set-owner` — Bulk Set Supplier Owner
- `GET /api/suppliers/{supplier}/bank-accounts` — List Supplier Bank Accounts
- `POST /api/suppliers/{supplier}/bank-accounts` — Create Supplier Bank Account
- `DELETE /api/suppliers/{supplier}/bank-accounts/{account}` — Delete Supplier Bank Account
- `PUT /api/suppliers/{supplier}/bank-accounts/{account}` — Update Supplier Bank Account
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/unverify` — Unverify Supplier Bank Account
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/verify` — Verify Supplier Bank Account

### Worldpay
- `GET /api/public/worldpay/pay/{token}` — Get Worldpay Public Pay Page
- `POST /api/public/worldpay/pay/{token}/confirm` — Confirm Worldpay Public Pay Page Payment
- `POST /api/public/worldpay/pay/{token}/session` — Start Worldpay Public Pay Page Session
- `GET /api/sales-orders/{salesOrder}/worldpay/transactions` — List Sales Order Worldpay Transactions
- `POST /api/webhooks/worldpay/{webhook_token}` — Receive Worldpay Event
- `GET /api/worldpay/integrations` — List Worldpay Connections
- `POST /api/worldpay/integrations` — Connect Worldpay Account
- `DELETE /api/worldpay/integrations/{id}` — Delete Worldpay Connection
- `GET /api/worldpay/integrations/{id}` — Get Worldpay Connection
- `PUT /api/worldpay/integrations/{id}` — Update Worldpay Connection
- `GET /api/worldpay/integrations/{id}/checkout-config` — Get Worldpay Checkout Config
- `POST /api/worldpay/integrations/{id}/disconnect` — Disconnect Worldpay Account
- `POST /api/worldpay/integrations/{id}/recheck` — Re-check Worldpay Account
- `POST /api/worldpay/integrations/{id}/reconcile` — Reconcile Worldpay Account
- `GET /api/worldpay/integrations/{id}/settlements` — List Worldpay Settlements
- `POST /api/worldpay/integrations/{id}/settlements/import` — Import Worldpay Settlements
- `POST /api/worldpay/integrations/{id}/settlements/preview` — Preview Worldpay Settlement Import
- `GET /api/worldpay/integrations/{id}/settlements/summary` — Get Worldpay Settlements Summary
- `GET /api/worldpay/integrations/{id}/sync-status` — Get Worldpay Sync Status
- `GET /api/worldpay/integrations/{id}/transactions` — List Worldpay Transactions
- `GET /api/worldpay/integrations/{id}/webhook-events` — List Worldpay Webhook Events
- `GET /api/worldpay/payment-links` — List Worldpay Payment Links
- `POST /api/worldpay/payment-links` — Create Worldpay Payment Link
- `POST /api/worldpay/payment-links/{id}/void` — Void Worldpay Payment Link
- `GET /api/worldpay/settlement-lines/{line}/candidates` — List Worldpay Settlement Line Match Candidates
- `POST /api/worldpay/settlement-lines/{line}/mark-external` — Mark Worldpay Settlement Line External
- `POST /api/worldpay/settlement-lines/{line}/match` — Match Worldpay Settlement Line
- `POST /api/worldpay/settlements/bulk-post` — Bulk Post Worldpay Settlements
- `GET /api/worldpay/settlements/{settlement}` — Get Worldpay Settlement
- `POST /api/worldpay/settlements/{settlement}/post` — Post Worldpay Settlement
- `POST /api/worldpay/settlements/{settlement}/unpost` — Unpost Worldpay Settlement
- `GET /api/worldpay/transactions/{id}` — Get Worldpay Transaction
- `POST /api/worldpay/transactions/{id}/recheck` — Re-check Worldpay Transaction
- `POST /api/worldpay/transactions/{id}/refund` — Refund Worldpay Payment
- `GET /api/worldpay/transactions/{id}/refund-context` — Get Worldpay Refund Context
- `GET /api/worldpay/webhook-events/{id}` — Get Worldpay Webhook Event
- `POST /api/worldpay/webhook-events/{id}/replay` — Replay Worldpay Webhook Event

## Changed

### Customers
- `GET /api/v2/customers/export` — Export Customers
  - new response code(s): `202`, `422`

_Spec version 1.0.0 → 1.0.0._
