---
title: API changes — 2026-12-15
description: This release includes 122 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-15
---

This release includes 122 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Billing & Invoices
- `POST /api/portal/invoices/{invoice}/worldpay-checkout` — Pay Invoice on Worldpay's Hosted Page

### Cart
- `POST /api/portal/cart/promotions/preview` — Preview Cart Promotions

### Customers
- `GET /api/customers/{customer}/children` — List Customer Branches
- `POST /api/customers/{customer}/children` — Add Customer Branches
- `GET /api/customers/{customer}/invoice-recipient` — Get Customer Invoice Recipient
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
- `POST /api/payment-runs/{id}/cancel` — Cancel Payment Run
- `POST /api/payment-runs/{id}/complete` — Complete Payment Run
- `POST /api/payment-runs/{id}/disburse` — Pay Payment Run
- `POST /api/payment-runs/{id}/exceptions/{key}/override` — Override Payment Run Exception
- `GET /api/payment-runs/{id}/files/{fileId}/download` — Download Payment Run File
- `POST /api/payment-runs/{id}/items` — Add Bills to Payment Run
- `DELETE /api/payment-runs/{id}/items/{itemId}` — Remove Bill from Payment Run
- `POST /api/payment-runs/{id}/mark-sent` — Mark Payment Run Sent
- `POST /api/payment-runs/{id}/recalculate` — Recalculate Payment Run
- `POST /api/payment-runs/{id}/submit` — Submit Payment Run for Approval
- `POST /api/payment-runs/{id}/withdraw` — Withdraw Payment Run
- `GET /api/payment-types/{paymentType}/bank-details` — Get Pay-From Bank Details
- `GET /api/settings/payment-runs` — Get Payment Run Settings

### Pick Lists
- `POST /api/v2/pick-lists/bulk-assign` — Bulk Assign Pick Lists

### Products
- `GET /api/v2/products/{product}/revenue-split` — Get Bundle Revenue Split

### Promotions
- `GET /api/promotions` — List Promotions
- `POST /api/promotions` — Create Promotion
- `POST /api/promotions/bulk` — Bulk Update Promotion Status
- `POST /api/promotions/test` — Test Promotion on Sales Order
- `DELETE /api/promotions/{promotion}` — Delete Promotion
- `GET /api/promotions/{promotion}` — Get Promotion
- `GET /api/promotions/{promotion}/activity` — List Promotion Activity
- `GET /api/promotions/{promotion}/codes/export` — Export Promotion Codes
- `POST /api/promotions/{promotion}/codes/generate` — Generate Promotion Codes
- `POST /api/promotions/{promotion}/duplicate` — Duplicate Promotion
- `GET /api/promotions/{promotion}/redemptions` — List Promotion Redemptions

### Purchase Invoice OCR
- `POST /api/purchase-invoices/ocr/{extraction}/dismiss-bank-details` — Dismiss Invoice Bank Details
- `POST /api/purchase-invoices/ocr/{extraction}/save-bank-details` — Save Invoice Bank Details to Supplier

### Purchase Orders
- `POST /api/accounting/provider-documents/purchase-orders/backfill` — Send Open Purchase Orders to Provider
- `POST /api/logistics-tracking-field-values` — Set Logistics Tracking Field Value
- `GET /api/purchase-orders/import/history-batches` — List Purchase Order History Import Batches
- `DELETE /api/purchase-orders/import/history-batches/{batchId}` — Undo Purchase Order History Import Batch
- `POST /api/purchase-orders/{purchaseOrder}/provider-document/retry` — Retry Purchase Order Provider Document

### Roles & Permissions
- `GET /api/permissions/surfaces` — List Grantable Surfaces
- `GET /api/warehouses/{warehouse}/access` — Get Warehouse Access

### Sales Invoices
- `GET /api/sales-invoices/{salesInvoice}/commercial-invoice` — Download Sales Invoice Commercial Invoice
- `GET /api/sales-invoices/{salesInvoice}/early-settlement` — Get Sales Invoice Early Settlement Discount
- `POST /api/sales-invoices/{salesInvoice}/early-settlement-credit` — Create Sales Invoice Early Settlement Credit
- `GET /api/sales-invoices/{salesInvoice}/recipient` — Get Sales Invoice Recipient

### Sales Orders
- `POST /api/sales-orders/bulk-print-documents` — Bulk Print Sales Order Documents
- `GET /api/sales-orders/{salesOrder}/commercial-invoice` — Download Sales Order Commercial Invoice
- `POST /api/sales-orders/{salesOrder}/promotion-codes` — Apply Promotion Code to Sales Order
- `DELETE /api/sales-orders/{salesOrder}/promotion-codes/{code}` — Remove Promotion Code from Sales Order
- `GET /api/sales-orders/{salesOrder}/promotions` — Get Sales Order Promotions
- `POST /api/sales-orders/{salesOrder}/promotions/reevaluate` — Re-evaluate Sales Order Promotions
- `POST /api/sales-orders/{salesOrder}/promotions/{promotion}/gift` — Swap Promotion Gift on Sales Order
- `POST /api/sales-orders/{salesOrder}/promotions/{promotion}/remove` — Remove Promotion from Sales Order
- `POST /api/sales-orders/{salesOrder}/promotions/{promotion}/restore` — Restore Promotion on Sales Order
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
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/unverify` — Unverify Supplier Bank Account
- `POST /api/suppliers/{supplier}/bank-accounts/{account}/verify` — Verify Supplier Bank Account

### Trackstar
- `GET /api/trackstar/integration-instances/{integration_instance}/capabilities` — Get Integration Capabilities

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
- `GET /api/worldpay/integrations/{id}/checkout-config` — Get Worldpay Checkout Config
- `POST /api/worldpay/integrations/{id}/disconnect` — Disconnect Worldpay Account
- `POST /api/worldpay/integrations/{id}/recheck` — Re-check Worldpay Account
- `POST /api/worldpay/integrations/{id}/reconcile` — Reconcile Worldpay Account
- `GET /api/worldpay/integrations/{id}/settlements` — List Worldpay Settlements
- `POST /api/worldpay/integrations/{id}/settlements/import` — Import Worldpay Settlements
- `GET /api/worldpay/integrations/{id}/settlements/summary` — Get Worldpay Settlements Summary
- `GET /api/worldpay/integrations/{id}/sync-status` — Get Worldpay Sync Status
- `GET /api/worldpay/integrations/{id}/transactions` — List Worldpay Transactions
- `GET /api/worldpay/integrations/{id}/webhook-events` — List Worldpay Webhook Events
- `GET /api/worldpay/payment-links` — List Worldpay Payment Links
- `GET /api/worldpay/settlement-lines/{line}/candidates` — List Worldpay Settlement Line Match Candidates
- `GET /api/worldpay/settlements/{settlement}` — Get Worldpay Settlement
- `GET /api/worldpay/transactions/{id}` — Get Worldpay Transaction
- `GET /api/worldpay/transactions/{id}/refund-context` — Get Worldpay Refund Context
- `GET /api/worldpay/webhook-events/{id}` — Get Worldpay Webhook Event

_…plus 22 more (see the API reference)._

## Changed

### Customers
- `GET /api/v2/customers/export` — Export Customers
  - new response code(s): `202`, `422`

### Fulfillment Orders
- `GET /api/fulfillment-orders/{fulfillmentOrder}/move-preview` — Preview Fulfillment Order Move (Coverage)
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
