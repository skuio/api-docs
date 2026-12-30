---
title: API changes — 2026-12-30
description: This release includes 27 additions, 38 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-30
---

This release includes 27 additions, 38 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### BILL.com
- `DELETE /api/billcom/payments/allocations/{allocation}/recorded-as` — Unlink Recorded Payment from BILL Payment
- `PUT /api/billcom/payments/allocations/{allocation}/recorded-as` — Link Recorded Payment to BILL Payment
- `PUT /api/billcom/payments/recorded/{payment}/made-by-bill` — Say Whether BILL Made a Payment

### Integration Instances
- `GET /api/integration-instances/{integration_instance}/order-start-hours` — Get Left Out Order Start Hours
- `POST /api/integration-instances/{integration_instance}/order-start-hours` — Fetch Left Out Order Start Hours

### Ledger (Accounting v2)
- `GET /api/ledger/entries/{entry}/rebuild` — Preview Rebuild of a Journal Entry
- `POST /api/ledger/entries/{entry}/rebuild/work-out` — Work Out the Rebuild List of a Journal Entry
- `GET /api/ledger/payments-left-in-accounting` — List Payments Left in Accounting
- `POST /api/ledger/payments-left-in-accounting/{payment}/dismiss` — Dismiss a Payment Left in Accounting
- `POST /api/ledger/payments-left-in-accounting/{payment}/retry` — Remove a Payment Left in Accounting Again
- `GET /api/ledger/purchase-orders/{purchaseOrder}/rebuild` — Preview Rebuild of a Purchase Order
- `POST /api/ledger/purchase-orders/{purchaseOrder}/rebuild` — Rebuild a Purchase Order
- `GET /api/ledger/purchase-orders/{purchaseOrder}/rebuild/needed` — Check Whether a Purchase Order Needs a Rebuild
- `POST /api/ledger/purchase-orders/{purchaseOrder}/rebuild/up-to-date` — Mark a Purchase Order as Up to Date
- `POST /api/ledger/purchase-orders/{purchaseOrder}/rebuild/work-out` — Work Out the Rebuild List of a Purchase Order

### Mercury
- `POST /api/mercury/payment-requests/{request}/send-again` — Send a Mercury Payment Again

### Merged Shipments
- `PUT /api/sales-orders/{salesOrder}/channel-payment-matches/{channelPaymentMatch}` — Decide Whether Two Payments Are the Same

### Payment Runs
- `POST /api/payment-runs/{id}/items/{itemId}/take-out` — Take Bill Out of Payment Run

### Product Lifecycle
- `POST /api/v2/clearance-plans/{id}/confirm-sold-units` — Confirm Sold Units

### Sales Orders
- `GET /api/v2/sales-orders/{salesOrder}/product-prices` — Get Product Prices for Sales Order

### Shipments
- `GET /api/magento2/integration-instances/{magento2IntegrationInstance}/open-charges` — List Open Charges
- `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/open-charges/{salesOrderFulfillment}/charge` — Charge Customer for Shipment
- `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/open-charges/{salesOrderFulfillment}/check` — Check Open Charge
- `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/open-charges/{salesOrderFulfillment}/close` — Mark Open Charge as Paid
- `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/open-charges/{salesOrderFulfillment}/take-back-paid` — Take Back Already Paid

### ShipMyOrders
- `GET /api/shipmyorders/invoices/process-all` — Count Open ShipMyOrders Invoices

### Worldpay
- `POST /api/worldpay/transactions/{id}/refund-outcome` — Record Worldpay Refund Outcome

## Changed

### Adjustments & Transfers
- `DELETE /api/warehouses/transfers` — Bulk Delete Warehouse Transfers
  - removed response code(s): `400`

### API Shipping Provider
- `DELETE /api/api-shipping-providers/inbound-events/bulk-delete` — Bulk Delete Events
  - new response code(s): `422`

### BigCommerce
- `DELETE /api/big-commerce/{integrationInstance}/orders/{order}` — Delete Order
  - new response code(s): `422`

### BILL.com
- `POST /api/billcom/push/{payableType}/{payableId}` — Push Payable To BILL
  - new response code(s): `409`

### Bills
- `DELETE /api/bills/{id}/payments/{id2}` — Delete Bill Payment
  - new response code(s): `422`

### Data Imports
- `POST /api/v2/data-imports/{dataImport}/execute` — Execute Data Import
  - new response code(s): `409`

### eBay
- `DELETE /api/ebay/{integrationInstance}/orders/{order}/sku-order` — Delete Linked Sales Order
  - new response code(s): `422`

### Etsy
- `DELETE /api/etsy/instances/{integrationInstance}/orders/{receipt}/sku-order` — Delete SKU.io Sales Order for Etsy Order
  - new response code(s): `422`

### Faire
- `DELETE /api/faire/instances/{integrationInstance}/orders/{order}/sku-order` — Delete Linked Sales Order
  - new response code(s): `422`

### Fulfillment Orders
- `POST /api/fulfillment-orders/{fulfillmentOrder}/record-shipment` — Record Shipment
  - new response code(s): `409`

### Fulfillments
- `DELETE /api/sales-order-fulfillments/{salesOrderFulfillment}` — Void Shipment
  - new parameter(s): `ask_carrier_again`
- `POST /api/v2/sales-order-fulfillments/{salesOrderFulfillment}/submit-to-channel` — Submit to Sales Channel
  - new response code(s): `409`

### Ledger (Accounting v2)
- `DELETE /api/ledger/entries/{entry}/nominal-overrides` — Remove Nominal Override
  - new response code(s): `422`

### Magento 1
- `DELETE /api/magento1/instances/{integrationInstance}/orders/{order}/sku-order` — Delete SKU Order
  - new response code(s): `422`

### Mirakl
- `POST /api/mirakl/instances/{integrationInstance}/messages/threads/{thread}/reply` — Reply to Mirakl Message Thread
  - new response code(s): `409`
- `DELETE /api/mirakl/instances/{integrationInstance}/orders/{order}/sku-order` — Delete SKU Order of Mirakl Order
  - new response code(s): `422`
- `POST /api/mirakl/instances/{integrationInstance}/orders/{order}/threads` — Create Mirakl Order Message Thread
  - new response code(s): `409`

### NuORDER
- `DELETE /api/nuorder/instances/{integrationInstance}/orders/{order}/sku-order` — Delete NuORDER SKU Order
  - new response code(s): `422`

### Orders
- `DELETE /api/square/orders/{squareOrder}/sku-order` — Delete Single SKU Order (unlink)
  - new response code(s): `422`

### Products
- `DELETE /api/products` — Bulk Delete Products
  - new response code(s): `422`
- `GET /api/v2/products/{product}/pricing` — Get Product Pricing
  - new parameter(s): `currency_code`

### Purchase Invoices
- `DELETE /api/purchase-invoices/{purchaseInvoiceId}/payments/{payment}` — Delete Payment
  - new response code(s): `422`

### Purchase Order Shipments
- `DELETE /api/inbound-shipments/receipts/{receipt}` — Delete Receipt
  - new response code(s): `422`

### Purchase Orders
- `DELETE /api/purchase-orders` — Bulk Delete Purchase Orders
  - new response code(s): `422`

### Returns & RMAs
- `DELETE /api/return-receipts/lines/{returnReceiptLine}` — Delete Return Receipt Line (standalone)
  - new response code(s): `422`
- `DELETE /api/return-receipts/{returnReceipt}/lines/{returnReceiptLine}` — Remove Line from Return Receipt
  - new response code(s): `422`
- `DELETE /api/return-receipts/{return_receipt}` — Delete Return Receipt
  - new response code(s): `422`

### Sales Orders
- `DELETE /api/sales-orders` — Bulk Delete Sales Orders
  - new response code(s): `422`
- `DELETE /api/sales-orders/tracked` — Bulk Delete Sales Orders (Tracked)
  - new response code(s): `422`
- `PUT /api/sales-orders/{salesOrder}` — Update Sales Order
  - new response code(s): `400`
- `POST /api/v2/sales-orders/backorder/create-po` — Create PO from Backorder
  - new response code(s): `409`

### Shopify
- `DELETE /api/shopify/{integrationInstance}/orders/{order}` — Delete Single Order
  - new response code(s): `422`

### Store Email Templates
- `POST /api/store-email-templates/send` — Send Templated Email
  - new response code(s): `409`

### Temu
- `DELETE /api/temu/{integrationInstance}/orders/{order}/sku-order` — Delete Linked SKU Order
  - new response code(s): `422`

### TikTok Shop
- `DELETE /api/tiktok-shop/integration-instances/{integration_instance_id}/orders/{order_id}/sku-order` — Delete Linked SKU Order
  - new response code(s): `422`

### Vendor Credits
- `POST /api/vendor-credits/{vendorCredit}/ocr-apply` — Apply OCR Results to Vendor Credit
  - new response code(s): `409`

### Vendor Deposits
- `GET /api/vendor-deposits/supplier-statement/{supplierId}` — Supplier Statement
  - new response code(s): `200`

### WooCommerce
- `DELETE /api/woo-commerce/{integrationInstance}/orders/{order}/sku-order` — Delete Linked SKU.io Order
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
