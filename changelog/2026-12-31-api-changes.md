---
title: API changes — 2026-12-31
description: This release includes 74 additions, 5 changes, 1 removal. 1 breaking change — action required.
authors: [product-team]
tags: [added, changed, removed, breaking]
date: 2026-12-31
---

This release includes 74 additions, 5 changes, 1 removal. 1 breaking change — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Removed endpoints

#### Suppliers
- **Removed** `GET /api/supplier-inventories/{id}/export` — Export Supplier Inventories

## Added

### Customers
- `POST /api/customer-messages/{message}/add-to-order` — Add Message Attachment To Sales Order
- `PUT /api/customer-messages/{message}/link` — Link Customer Message To Document
- `GET /api/customers/{customer}/conversation/linkable-documents` — List Linkable Documents For Customer

### Ledger (Accounting v2)
- `POST /api/ledger/batches/{batch}/imported-journal-answers` — Answer Whether the Imported Journal Has a Document
- `DELETE /api/ledger/batches/{batch}/imported-journal-answers/{answerId}` — Take Back an Answer About the Imported Journal
- `GET /api/ledger/entries/needs-attention/cancelled-orders/marked` — List Cancelled Orders Marked as Entered or Reversed
- `GET /api/ledger/reconciliation/bills-settled-only-in-xero` — List Bills Settled Only in Xero
- `GET /api/ledger/reconciliation/payments/import-preview` — Preview Provider Payment Import
- `GET /api/ledger/settings/channel-sync/{integrationInstance}/cancelled-order-credits` — List Cancelled Order Credits for a Sales Channel

### Lot Compliance
- `POST /api/v2/retention-sample-destinations` — Create Sample Destination
- `PATCH /api/v2/retention-sample-destinations/{destination}` — Update Sample Destination
- `POST /api/v2/retention-sample-library-setup` — Set Up Sample Library
- `POST /api/v2/retention-sample-locations` — Create Sample Storage Location
- `PATCH /api/v2/retention-sample-locations/{location}` — Update Sample Storage Location
- `POST /api/v2/retention-sample-types` — Create Sample Type
- `PATCH /api/v2/retention-sample-types/{type}` — Update Sample Type
- `POST /api/v2/retention-samples` — Create Sample Outside Stock
- `GET /api/v2/retention-samples/for-purchase-order/{purchase_order}` — List Samples For Purchase Order
- `GET /api/v2/retention-samples/for-sales-order/{sales_order}` — List Samples For Sales Order
- `GET /api/v2/retention-samples/options` — Get Sample Options
- `DELETE /api/v2/retention-samples/{sample}` — Delete Sample
- `GET /api/v2/retention-samples/{sample}` — Get Sample
- `PATCH /api/v2/retention-samples/{sample}` — Update Sample
- `POST /api/v2/retention-samples/{sample}/photos` — Upload Sample Photo
- `DELETE /api/v2/retention-samples/{sample}/photos/{photo}` — Delete Sample Photo
- `PATCH /api/v2/retention-samples/{sample}/photos/{photo}` — Make Sample Photo The Main Picture
- `GET /api/v2/retention-samples/{sample}/submissions` — List Sample Submissions
- `POST /api/v2/retention-samples/{sample}/submissions` — Create Sample Submission
- `DELETE /api/v2/retention-samples/{sample}/submissions/{submission}` — Delete Sample Submission
- `PATCH /api/v2/retention-samples/{sample}/submissions/{submission}` — Update Sample Submission

### Merged Shipments
- `POST /api/sales-orders/{salesOrder}/payment-disputes/{paymentDispute}/ask-again` — Ask the Customer Again After a Lost Dispute (Order)

### Payment Check
- `GET /api/paid-there-questions` — List Bills Paid in the Accounting Software

### PayPal
- `POST /api/public/paypal/pay/{token}/check` — Check a PayPal Payment

### QuickBooks Online
- `GET /api/qbo/bill-payments/from-before` — Preview Previous QuickBooks Bill Payments

### Sales Invoices
- `POST /api/sales-invoices/{salesInvoice}/payment-disputes/{paymentDispute}/ask-again` — Ask the Customer Again After a Lost Dispute (Invoice)
- `PUT /api/sales-payment-requests/{salesPaymentRequest}/handed-over` — Mark Payment Request as Handed Over

### Sales Order Lines
- `GET /api/v2/sales-order-lines/{salesOrderLine}/serial-suggestion` — Suggest Serial Numbers for a Line

### Sales Orders
- `GET /api/sales-orders/{salesOrder}/files` — List Sales Order Files
- `POST /api/sales-orders/{salesOrder}/files` — Upload Sales Order File
- `DELETE /api/sales-orders/{salesOrder}/files/{document}` — Remove Sales Order File
- `PATCH /api/sales-orders/{salesOrder}/files/{document}` — Update Sales Order File
- `GET /api/sales-orders/{salesOrder}/files/{document}/file` — Download Sales Order File
- `GET /api/v2/sales-orders/{salesOrder}/proofs` — List Sales Order Proofs
- `POST /api/v2/sales-orders/{salesOrder}/proofs` — Send Sales Order Proof
- `GET /api/v2/sales-orders/{salesOrder}/proofs/reusable` — List Reusable Proof Approvals
- `POST /api/v2/sales-orders/{salesOrder}/proofs/reuse` — Reuse Proof Approval
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/cancel` — Cancel Proof
- `GET /api/v2/sales-orders/{salesOrder}/proofs/{proof}/purchase-order-lines` — List Purchase Order Lines for Proof
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/purchase-order-lines` — Add Proof to Purchase Order Line
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/rounds` — Send New Proof Version
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/rounds/{round}/decision` — Record Proof Answer
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/rounds/{round}/resend` — Resend Proof Link
- `POST /api/v2/sales-orders/{salesOrder}/proofs/{proof}/rounds/{round}/turn-off` — Turn Off Proof Link

### Suppliers
- `GET /api/supplier-inventories/{supplier}/export` — Export Supplier Inventories

### USPS
- `GET /api/stamps-endicia/instances` — List Stamps.com / Endicia Accounts
- `POST /api/stamps-endicia/instances` — Create Stamps.com / Endicia Account
- `DELETE /api/stamps-endicia/instances/{integrationInstance}` — Delete Stamps.com / Endicia Account
- `PUT /api/stamps-endicia/instances/{integrationInstance}` — Update Stamps.com / Endicia Account
- `POST /api/stamps-endicia/instances/{integrationInstance}/authorize` — Authorize Stamps.com / Endicia Account
- `POST /api/stamps-endicia/instances/{integrationInstance}/test` — Test Stamps.com / Endicia Account
- `GET /api/usps/instances` — List USPS Business Accounts
- `POST /api/usps/instances` — Create USPS Business Account
- `DELETE /api/usps/instances/{integrationInstance}` — Delete USPS Business Account
- `PUT /api/usps/instances/{integrationInstance}` — Update USPS Business Account
- `PUT /api/usps/instances/{integrationInstance}/account` — Save USPS Account Numbers
- `POST /api/usps/instances/{integrationInstance}/authorize` — Authorize USPS Business Account
- `POST /api/usps/instances/{integrationInstance}/test` — Test USPS Business Account

### Walmart
- `GET /api/walmart/{integrationInstance}/deals` — List Deals
- `PUT /api/walmart/{integrationInstance}/deals/listings/{productListingId}/override` — Set Deal Override for a Listing
- `POST /api/walmart/{integrationInstance}/deals/preview` — Preview Deal Rules
- `PUT /api/walmart/{integrationInstance}/deals/rules` — Save Deal Rules
- `POST /api/walmart/{integrationInstance}/deals/sync` — Check Walmart for Deals
- `POST /api/walmart/{integrationInstance}/deals/{deal}/join` — Join Deal
- `POST /api/walmart/{integrationInstance}/deals/{deal}/leave` — Leave Deal

## Changed

### Freight
- `GET /api/freight/shipments` — List Freight Loads
  - new parameter(s): `filter[purchase_order_id]`

### Fulfillment Orders
- `GET /api/fulfillment-orders/list` — List Fulfillment Orders
  - new parameter(s): `filter[slip_status]`

### Integration Instances
- `GET /api/integration-instances/{integration_instance}/cutover/preview` — Preview Provider Cutover
  - new parameter(s): `filter[boundary_at]`, `filter[sales_channel_id]`, `filter[stage]`

### Lot Compliance
- `GET /api/v2/retention-samples` — List Retention Samples
  - new parameter(s): `filter[customer_id]`, `filter[overdue]`, `filter[purchase_order_id]`, `filter[sales_order_id]`, `filter[sample_type_id]`
- `GET /api/v2/retention-samples/export` — Export Retention Samples
  - new parameter(s): `filter[customer_id]`, `filter[overdue]`, `filter[purchase_order_id]`, `filter[sales_order_id]`, `filter[sample_type_id]`

_Spec version 1.0.0 → 1.0.0._
