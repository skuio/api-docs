---
title: API changes — 2026-12-12
description: This release includes 84 additions.
authors: [product-team]
tags: [added]
date: 2026-12-12
---

This release includes 84 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Amazon Vendor Central
- `POST /api/amazon-vendor/df-orders/{purchaseOrder}/acknowledge` — Acknowledge Amazon Direct Fulfillment Order
- `PUT /api/amazon-vendor/fulfillments/{fulfillment}/carton-tracking` — Assign Amazon Vendor Carton Tracking
- `POST /api/amazon-vendor/fulfillments/{fulfillment}/df-label` — Create Amazon Direct Fulfillment Shipping Label
- `GET /api/amazon-vendor/fulfillments/{fulfillment}/df-packing-slip` — Get Amazon Direct Fulfillment Packing Slip
- `DELETE /api/amazon-vendor/fulfillments/{fulfillment}/pickup` — Cancel Amazon Vendor Shipment Pickup
- `POST /api/amazon-vendor/fulfillments/{fulfillment}/pickup` — Request Amazon Vendor Shipment Pickup
- `GET /api/amazon-vendor/fulfillments/{fulfillment}/shipment` — Get Amazon Vendor Shipment
- `POST /api/amazon-vendor/fulfillments/{fulfillment}/shipment/replace` — Replace Amazon Vendor Shipment ASN
- `POST /api/amazon-vendor/fulfillments/{fulfillment}/shipment/send` — Send Amazon Vendor Shipment ASNs
- `PUT /api/amazon-vendor/fulfillments/{fulfillment}/shipment/settings` — Update Amazon Vendor Shipment Settings
- `GET /api/amazon-vendor/integrations` — List Amazon Vendor Central Connections
- `POST /api/amazon-vendor/integrations` — Create Amazon Vendor Central Connection
- `DELETE /api/amazon-vendor/integrations/{instance}` — Delete Amazon Vendor Central Connection
- `GET /api/amazon-vendor/integrations/{instance}` — Get Amazon Vendor Central Connection
- `PUT /api/amazon-vendor/integrations/{instance}` — Update Amazon Vendor Central Connection
- `GET /api/amazon-vendor/integrations/{instance}/authorization-url` — Get Amazon Vendor Central Authorization URL
- `GET /api/amazon-vendor/integrations/{instance}/dashboard` — Get Amazon Vendor Dashboard
- `GET /api/amazon-vendor/integrations/{instance}/deduction-categories` — Get Amazon Vendor Deduction Categories
- `PUT /api/amazon-vendor/integrations/{instance}/deduction-categories` — Save Amazon Vendor Deduction Categories
- `GET /api/amazon-vendor/integrations/{instance}/deductions` — List Amazon Vendor Deductions
- `PATCH /api/amazon-vendor/integrations/{instance}/deductions/{item}/dispute` — Update Amazon Vendor Deduction Dispute
- `POST /api/amazon-vendor/integrations/{instance}/direct-fulfillment/inventory/send` — Send Amazon Direct Fulfillment Inventory
- `GET /api/amazon-vendor/integrations/{instance}/direct-fulfillment/orders` — List Amazon Direct Fulfillment Orders
- `POST /api/amazon-vendor/integrations/{instance}/direct-fulfillment/sandbox/test-orders` — Generate Amazon Direct Fulfillment Sandbox Test Orders
- `GET /api/amazon-vendor/integrations/{instance}/direct-fulfillment/settings` — Get Amazon Direct Fulfillment Settings
- `PUT /api/amazon-vendor/integrations/{instance}/direct-fulfillment/settings` — Update Amazon Direct Fulfillment Settings
- `POST /api/amazon-vendor/integrations/{instance}/discover` — Discover Amazon Vendor Codes
- `GET /api/amazon-vendor/integrations/{instance}/documents` — List Amazon Vendor Documents
- `GET /api/amazon-vendor/integrations/{instance}/documents/{document}` — Get Amazon Vendor Document
- `GET /api/amazon-vendor/integrations/{instance}/documents/{document}/download` — Download Amazon Vendor Document
- `POST /api/amazon-vendor/integrations/{instance}/documents/{document}/refresh-status` — Refresh Amazon Vendor Document Status
- `POST /api/amazon-vendor/integrations/{instance}/documents/{document}/resend` — Resend Amazon Vendor Document
- `POST /api/amazon-vendor/integrations/{instance}/documents/{document}/retry` — Retry Amazon Vendor Document
- `GET /api/amazon-vendor/integrations/{instance}/health` — Get Amazon Vendor Central Connection Health
- `POST /api/amazon-vendor/integrations/{instance}/import-open-orders` — Import Open Amazon Purchase Orders
- `GET /api/amazon-vendor/integrations/{instance}/invoices` — List Amazon Vendor Invoices
- `DELETE /api/amazon-vendor/integrations/{instance}/item-mappings` — Delete Amazon Vendor Item Mappings
- `GET /api/amazon-vendor/integrations/{instance}/item-mappings` — List Amazon Vendor Item Mappings
- `DELETE /api/amazon-vendor/integrations/{instance}/item-mappings/{mapping}` — Delete Amazon Vendor Item Mapping
- `PUT /api/amazon-vendor/integrations/{instance}/item-mappings/{mapping}` — Update Amazon Vendor Item Mapping
- `GET /api/amazon-vendor/integrations/{instance}/items` — List Amazon Vendor Ordered Items
- `GET /api/amazon-vendor/integrations/{instance}/items/export` — Export Amazon Vendor Ordered Items
- `POST /api/amazon-vendor/integrations/{instance}/items/import` — Import Amazon Vendor Item Mappings
- `PUT /api/amazon-vendor/integrations/{instance}/items/map` — Map Amazon Vendor Item to Product
- `POST /api/amazon-vendor/integrations/{instance}/items/match-by-barcode` — Match Amazon Vendor Items by Barcode
- `GET /api/amazon-vendor/integrations/{instance}/metrics` — Get Amazon Vendor Prevention Metrics
- `GET /api/amazon-vendor/integrations/{instance}/partners` — List Amazon Vendor Codes
- `PATCH /api/amazon-vendor/integrations/{instance}/partners/{partner}` — Update Amazon Vendor Code
- `POST /api/amazon-vendor/integrations/{instance}/poll` — Poll Amazon Vendor Purchase Orders
- `GET /api/amazon-vendor/integrations/{instance}/purchase-orders` — List Amazon Vendor Purchase Orders
- `POST /api/amazon-vendor/integrations/{instance}/purchase-orders/fetch` — Import Amazon Vendor Purchase Order By Number
- `GET /api/amazon-vendor/integrations/{instance}/purchase-orders/{purchaseOrder}` — Get Amazon Vendor Purchase Order
- `POST /api/amazon-vendor/integrations/{instance}/purchase-orders/{purchaseOrder}/reprocess` — Reprocess Amazon Vendor Purchase Order
- `POST /api/amazon-vendor/integrations/{instance}/receiving-status/poll` — Poll Amazon Vendor Receiving Status
- `GET /api/amazon-vendor/integrations/{instance}/remittance-items/review` — List Amazon Vendor Payment Lines To Review
- `POST /api/amazon-vendor/integrations/{instance}/remittance-items/{item}/ignore` — Ignore Amazon Vendor Payment Line
- `POST /api/amazon-vendor/integrations/{instance}/remittance-items/{item}/link` — Link Amazon Vendor Payment Line To Invoice
- `POST /api/amazon-vendor/integrations/{instance}/remittance-items/{item}/record-as-other` — Record Amazon Vendor Payment Line As Other
- `GET /api/amazon-vendor/integrations/{instance}/remittances` — List Amazon Vendor Payments
- `POST /api/amazon-vendor/integrations/{instance}/remittances/pull` — Pull Amazon Vendor Payments
- `GET /api/amazon-vendor/integrations/{instance}/remittances/{remittance}` — Get Amazon Vendor Payment
- `POST /api/amazon-vendor/integrations/{instance}/reports/pull` — Pull Amazon Vendor Reports
- `GET /api/amazon-vendor/integrations/{instance}/reports/status` — Get Amazon Vendor Reports Status
- `POST /api/amazon-vendor/integrations/{instance}/roles/check` — Check Amazon Vendor Central Roles
- `PUT /api/amazon-vendor/integrations/{instance}/ship-from-codes` — Save Amazon Ship-From Codes
- `GET /api/amazon-vendor/integrations/{instance}/shipments` — List Amazon Vendor Shipments
- `GET /api/amazon-vendor/integrations/{instance}/shortages` — List Amazon Vendor Shortages
- `GET /api/amazon-vendor/products/{product}/metrics` — Get Amazon Vendor Product Metrics
- `POST /api/amazon-vendor/purchase-orders/{purchaseOrder}/acknowledge` — Acknowledge Amazon Vendor Purchase Order
- `GET /api/amazon-vendor/purchase-orders/{purchaseOrder}/acknowledgment-plan` — Get Amazon Vendor Purchase Order Acknowledgment Plan
- `POST /api/amazon-vendor/purchase-orders/{purchaseOrder}/changes/accept` — Accept Amazon Vendor Purchase Order Changes
- `POST /api/amazon-vendor/sales-credits/{credit}/send-credit-note` — Send Amazon Vendor Credit Note
- `GET /api/amazon-vendor/sales-invoices/{invoice}/document` — Get Amazon Vendor Invoice Document
- `POST /api/amazon-vendor/sales-invoices/{invoice}/send` — Send Amazon Vendor Invoice
- `POST /api/amazon-vendor/sales-invoices/{invoice}/use-acknowledged-cost` — Use Amazon Acknowledged Cost on Vendor Invoice

### Organization
- `GET /api/v2/attributes/value-sources` — List Attribute Value Sources

### Product Listings
- `PUT /api/integration-instances/{integrationInstance}/channel-attribute-mappings/destination` — Set Channel Field Destination
- `PATCH /api/integration-instances/{integrationInstance}/channel-attribute-mappings/ignored-tags` — Change Ignored Tags

### Products
- `GET /api/products/{product}/3d-models` — List Product 3D Models
- `POST /api/products/{product}/3d-models` — Upload Product 3D Model
- `DELETE /api/products/{product}/3d-models/{model}` — Delete Product 3D Model
- `PATCH /api/products/{product}/3d-models/{model}` — Update Product 3D Model
- `GET /api/products/{product}/3d-models/{model}/download` — Download Product 3D Model

### SPS Commerce
- `GET /api/spscommerce/fulfillments/{salesOrderFulfillment}/packing/labels` — Download GS1 Shipping Labels

_Spec version 1.0.0 → 1.0.0._
