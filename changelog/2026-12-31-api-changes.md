---
title: API changes — 2026-12-31
description: This release includes 34 additions, 5 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-31
---

This release includes 34 additions, 5 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/bills-settled-only-in-xero` — List Bills Settled Only in Xero
- `GET /api/ledger/reconciliation/payments/import-preview` — Preview Provider Payment Import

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

### Payment Check
- `GET /api/paid-there-questions` — List Bills Paid in the Accounting Software

### PayPal
- `POST /api/public/paypal/pay/{token}/check` — Check a PayPal Payment

### Sales Invoices
- `PUT /api/sales-payment-requests/{salesPaymentRequest}/handed-over` — Mark Payment Request as Handed Over

### Sales Order Lines
- `GET /api/v2/sales-order-lines/{salesOrderLine}/serial-suggestion` — Suggest Serial Numbers for a Line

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
