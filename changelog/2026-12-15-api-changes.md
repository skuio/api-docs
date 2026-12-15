---
title: API changes — 2026-12-15
description: This release includes 232 additions, 5 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-15
---

This release includes 232 additions, 5 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Configurable Products
- `GET /api/configurable-products/bundle-components` — List Bundle Component Details

### Customers
- `GET /api/communication-snippets` — List Saved Replies
- `DELETE /api/communication-snippets/{snippet}` — Delete Saved Reply
- `GET /api/communications/voice/preferences` — Get Voice Preferences
- `GET /api/communications/voice/transfer-targets` — List Call Transfer Targets
- `GET /api/communications/whatsapp-templates` — List WhatsApp Templates
- `GET /api/crm/inbox` — List Inbox Conversations
- `GET /api/crm/inbox/counts` — Get Inbox Counts
- `GET /api/customer-calls/lookup` — Find Customer Call By Twilio Call SID
- `GET /api/customer-calls/{call}` — Get Customer Call
- `GET /api/customer-calls/{call}/recording` — Get Customer Call Recording
- `GET /api/customer-map` — Get Customer Map
- `GET /api/customer-map/customers` — List Customer Map Customers
- `GET /api/customer-map/customers/{customer}` — Get Customer Map Customer
- `DELETE /api/customer-map/customers/{customer}/pin` — Delete Customer Map Pin
- `GET /api/customers/{customer}/children` — List Customer Branches
- `GET /api/customers/{customer}/conversation` — Get Customer Conversation
- `GET /api/customers/{customer}/conversation/assignable-users` — List Conversation Assignees
- `GET /api/customers/{customer}/conversation/items` — List Customer Conversation Items
- `GET /api/customers/{customer}/conversation/snippet-context` — Get Saved Reply Token Values
- `GET /api/customers/{customer}/invoice-recipient` — Get Customer Invoice Recipient
- `GET /api/v2/customers/export/mailing/download` — Download Customer Mailing File
- `GET /api/v2/customers/{customer}/owned-products` — List Customer Owned Products
- `GET /api/v2/customers/{customer}/owned-products/summary` — Get Customer Owned Products Summary

### Documents
- `DELETE /api/documents/{document}/link` — Remove Document from Record

### Payment Runs
- `GET /api/payment-runs` — List Payment Runs
- `GET /api/payment-runs/candidates` — List Payment Run Candidates
- `GET /api/payment-runs/channels` — List Payment Run Channels
- `GET /api/payment-runs/status-counts` — Get Payment Run Status Counts
- `DELETE /api/payment-runs/{id}` — Delete Payment Run
- `GET /api/payment-runs/{id}` — Get Payment Run
- `GET /api/payment-runs/{id}/files/{fileId}/download` — Download Payment Run File
- `DELETE /api/payment-runs/{id}/items/{itemId}` — Remove Bill from Payment Run
- `GET /api/payment-types/{paymentType}/bank-details` — Get Pay-From Bank Details
- `GET /api/settings/payment-runs` — Get Payment Run Settings

### Products
- `GET /api/products/{product}/warranty` — Get Product Warranty
- `GET /api/v2/products/{product}/revenue-split` — Get Bundle Revenue Split

### Promotions
- `GET /api/promotions` — List Promotions
- `DELETE /api/promotions/{promotion}` — Delete Promotion
- `GET /api/promotions/{promotion}` — Get Promotion
- `GET /api/promotions/{promotion}/activity` — List Promotion Activity
- `GET /api/promotions/{promotion}/codes/export` — Export Promotion Codes
- `GET /api/promotions/{promotion}/redemptions` — List Promotion Redemptions

### Purchase Orders
- `GET /api/purchase-orders/import/history-batches` — List Purchase Order History Import Batches
- `DELETE /api/purchase-orders/import/history-batches/{batchId}` — Undo Purchase Order History Import Batch
- `GET /api/purchase-orders/{purchase_order}/line-files` — List PO Line Files
- `GET /api/supplier-portal/purchase-orders/{purchaseOrder}/samples` — List Purchase Order Samples
- `GET /api/supplier-portal/purchase-orders/{purchaseOrder}/samples/photos/{photo}/{variant}` — Download Sample Photo
- `GET /api/supplier-portal/samples/needs-action-count` — Get Samples Needing Action Count
- `GET /api/v2/purchase-orders/{purchase_order}/sample-hold` — Get Purchase Order Sample Hold
- `GET /api/v2/purchase-orders/{purchase_order}/samples` — List Purchase Order Samples
- `GET /api/v2/purchase-orders/{purchase_order}/samples/message-photos` — List Sample Photos from Supplier Messages
- `GET /api/v2/purchase-orders/{purchase_order}/samples/photos/{photo}/{variant}` — Download Purchase Order Sample Photo

### Returns & RMAs
- `GET /api/return-policies` — List Return Windows
- `DELETE /api/return-policies/{policy}` — Archive Return Window
- `GET /api/return-policies/{policy}` — Get Return Window
- `GET /api/sales-credits/{salesCredit}/exchange-summary` — Get Sales Credit Exchange Summary
- `GET /api/sales-orders/{salesOrder}/exchange-funding` — Get Sales Order Exchange Funding
- `GET /api/sales-orders/{salesOrder}/exchange-lines` — List Sales Order Exchange Lines
- `GET /api/sales-orders/{salesOrder}/exchange-products` — List Sales Order Exchange Products
- `GET /api/sales-orders/{salesOrder}/return-windows` — List Sales Order Return Windows

### Roles & Permissions
- `GET /api/permissions/surfaces` — List Grantable Surfaces
- `GET /api/warehouses/{warehouse}/access` — Get Warehouse Access

### Sales Credits
- `GET /api/sales-credit-emails/confirmation-workflow` — Get Credit Note Confirmation Workflow
- `GET /api/sales-credits/{salesCredit}/email` — Get Sales Credit Email Details

### Sales Invoices
- `GET /api/sales-invoices/{salesInvoice}/charge-stored-method` — Get Sales Invoice Card Charge Options
- `GET /api/sales-invoices/{salesInvoice}/commercial-invoice` — Download Sales Invoice Commercial Invoice
- `GET /api/sales-invoices/{salesInvoice}/early-settlement` — Get Sales Invoice Early Settlement Discount
- `GET /api/sales-invoices/{salesInvoice}/recipient` — Get Sales Invoice Recipient

### Sales Orders
- `GET /api/sales-orders/{salesOrder}/commercial-invoice` — Download Sales Order Commercial Invoice
- `DELETE /api/sales-orders/{salesOrder}/promotion-codes/{code}` — Remove Promotion Code from Sales Order
- `GET /api/sales-orders/{salesOrder}/promotions` — Get Sales Order Promotions
- `GET /api/v2/sales-orders/{salesOrder}/bundle-splits` — List Sales Order Bundle Splits

### Shiptheory
- `GET /api/shiptheory/{integration_instance}/rating-couriers` — Get Shiptheory Rating Couriers

### Suppliers
- `GET /api/suppliers/{supplier}/bank-accounts` — List Supplier Bank Accounts
- `DELETE /api/suppliers/{supplier}/bank-accounts/{account}` — Delete Supplier Bank Account

### Time Clock
- `GET /api/v2/time-clock/employees` — List Time Clock Employees
- `GET /api/v2/time-clock/me` — Get My Clock
- `GET /api/v2/time-clock/me/timesheet` — Get My Timesheet
- `GET /api/v2/time-clock/on-the-clock` — List Who Is on the Clock
- `GET /api/v2/time-clock/periods` — List Pay Periods
- `GET /api/v2/time-clock/settings` — Get Time Clock Settings
- `GET /api/v2/time-clock/shifts` — List Shifts
- `GET /api/v2/time-clock/shifts/{shift}` — Get Shift
- `GET /api/v2/time-clock/timesheets` — Get Timesheets
- `GET /api/v2/time-clock/timesheets/export` — Export Timesheets

### Trackstar
- `GET /api/trackstar/integration-instances/{integration_instance}/capabilities` — Get Integration Capabilities

### Worldpay
- `GET /api/public/worldpay/pay/{token}` — Get Worldpay Public Pay Page
- `GET /api/sales-orders/{salesOrder}/worldpay/transactions` — List Sales Order Worldpay Transactions
- `GET /api/worldpay/integrations` — List Worldpay Connections
- `DELETE /api/worldpay/integrations/{id}` — Delete Worldpay Connection
- `GET /api/worldpay/integrations/{id}` — Get Worldpay Connection
- `GET /api/worldpay/integrations/{id}/checkout-config` — Get Worldpay Checkout Config
- `GET /api/worldpay/integrations/{id}/settlements` — List Worldpay Settlements
- `GET /api/worldpay/integrations/{id}/settlements/summary` — Get Worldpay Settlements Summary
- `GET /api/worldpay/integrations/{id}/sync-status` — Get Worldpay Sync Status
- `GET /api/worldpay/integrations/{id}/transactions` — List Worldpay Transactions
- `GET /api/worldpay/integrations/{id}/webhook-events` — List Worldpay Webhook Events
- `GET /api/worldpay/payment-links` — List Worldpay Payment Links
- `GET /api/worldpay/settlement-lines/{line}/candidates` — List Worldpay Settlement Line Match Candidates

_…plus 132 more (see the API reference)._

## Changed

### Customers
- `GET /api/customers/{customer}/documents` — List Customer Documents
  - new response code(s): `422`
- `GET /api/v2/customers/export` — Export Customers
  - new response code(s): `202`, `422`

### Fulfillment Orders
- `GET /api/fulfillment-orders/{fulfillmentOrder}/move-preview` — Preview Fulfillment Order Move (Coverage)
  - new response code(s): `422`

### Returns & RMAs
- `POST /api/rmas` — Create RMA
  - new response code(s): `200`
  - removed response code(s): `201`
- `POST /api/rmas/{rma}/lines` — Add Line to RMA
  - new response code(s): `200`
  - removed response code(s): `201`

_Spec version 1.0.0 → 1.0.0._
