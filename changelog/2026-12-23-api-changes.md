---
title: API changes — 2026-12-23
description: This release includes 82 additions, 17 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-23
---

This release includes 82 additions, 17 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Adjustments & Transfers
- `GET /api/inventory-adjustment-reasons` — List Inventory Adjustment Reasons
- `POST /api/inventory-adjustment-reasons` — Create Inventory Adjustment Reason
- `DELETE /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}` — Delete Inventory Adjustment Reason
- `GET /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}` — Get Inventory Adjustment Reason
- `PUT /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}` — Update Inventory Adjustment Reason
- `PUT /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}/archive` — Archive Inventory Adjustment Reason
- `GET /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}/is-deletable` — Check Inventory Adjustment Reason Deletable
- `PUT /api/inventory-adjustment-reasons/{inventoryAdjustmentReason}/unarchive` — Unarchive Inventory Adjustment Reason
- `GET /api/inventory-adjustments/resolve-offset-account` — Preview Inventory Adjustment Posting Account
- `GET /api/warehouse-transfers/{warehouseTransfer}/management-costs` — List Warehouse Transfer Management Costs
- `POST /api/warehouse-transfers/{warehouseTransfer}/management-costs` — Create Warehouse Transfer Management Cost
- `POST /api/warehouse-transfers/{warehouseTransfer}/management-costs/preview` — Preview Warehouse Transfer Management Cost

### AI Price Recommendations
- `GET /api/v2/ai-pricing/recommendations` — List AI Price Recommendations
- `POST /api/v2/ai-pricing/recommendations/bulk-decide` — Bulk Decide AI Price Recommendations
- `GET /api/v2/ai-pricing/recommendations/summary` — Get AI Price Recommendation Summary
- `GET /api/v2/ai-pricing/recommendations/{recommendation}` — Get AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/approve` — Approve AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/reject` — Reject AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/revert` — Revert AI Price Recommendation
- `GET /api/v2/ai-pricing/runs` — List AI Pricing Runs
- `GET /api/v2/ai-pricing/strategies` — List AI Pricing Strategies
- `GET /api/v2/ai-pricing/strategies/{integrationInstance}` — Get AI Pricing Strategy
- `PUT /api/v2/ai-pricing/strategies/{integrationInstance}` — Save AI Pricing Strategy
- `PUT /api/v2/ai-pricing/strategies/{integrationInstance}/listings` — Replace AI Pricing Strategy Listings
- `POST /api/v2/ai-pricing/strategies/{integrationInstance}/run` — Start AI Pricing Run

### Amazon
- `GET /api/amazon/removal-submissions` — List Removal Orders Placed
- `POST /api/amazon/removal-submissions` — Place Removal Orders
- `POST /api/amazon/removal-submissions/preview` — Preview Removal Orders
- `GET /api/amazon/removal-submissions/{submission}` — Get Removal Order Placed
- `POST /api/amazon/removal-submissions/{submission}/cancel` — Cancel Removal Order
- `GET /api/amazon/removal-submissions/{submission}/file` — Download Removal Order File
- `POST /api/amazon/removal-submissions/{submission}/mark-not-created` — Mark Removal Order Not Created
- `POST /api/amazon/removal-submissions/{submission}/resend` — Resend Removal Order
- `GET /api/amazon/unified/awd/re-anchor/holds` — List Held AWD Departures
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/keep` — Keep AWD Re-anchor Write-down
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/release` — Deduct Held AWD Departure

### Channel Order History
- `GET /api/woo-commerce/{integrationInstance}/order-history/statuses` — List WooCommerce Custom Order Statuses
- `PUT /api/woo-commerce/{integrationInstance}/order-history/statuses` — Update WooCommerce Custom Order Statuses

### Costing
- `POST /api/cost-entries/{costEntry}/allocate/warehouse/{warehouse}` — Allocate Cost Entry to Location
- `GET /api/management-cost-rates` — List Management Cost Rates
- `POST /api/management-cost-rates` — Create Management Cost Rate
- `DELETE /api/management-cost-rates/{managementCostRate}` — Delete Management Cost Rate
- `GET /api/management-cost-rates/{managementCostRate}` — Get Management Cost Rate
- `PUT /api/management-cost-rates/{managementCostRate}` — Update Management Cost Rate
- `POST /api/management-cost-rates/{managementCostRate}/archive` — Archive Management Cost Rate
- `POST /api/management-cost-rates/{managementCostRate}/unarchive` — Unarchive Management Cost Rate

### Google Sheets
- `POST /api/v2/google/sheets/export-product-data` — Export Product Data to Google Sheets

### Inventory
- `GET /api/v2/inventory/levels` — List Inventory Levels

### Ledger (Accounting v2)
- `POST /api/ledger/reconciliation/import-document` — Import Provider Invoice as Sales Order
- `GET /api/ledger/reconciliation/import-preview` — Preview Provider Invoice Import

### Manufacturing Orders
- `POST /api/manufacturing/manufacturing-orders/{manufacturingOrder}/component-lines` — Add Part to Manufacturing Order
- `DELETE /api/manufacturing/mo-component-lines/{id}` — Remove Part from Manufacturing Order
- `PATCH /api/manufacturing/mo-component-lines/{id}` — Update Manufacturing Order Component Line
- `POST /api/manufacturing/mo-component-lines/{moComponentLine}/not-used` — Mark Manufacturing Order Part Not Used
- `POST /api/manufacturing/mo-component-lines/{moComponentLine}/swap` — Swap Manufacturing Order Part

### Purchase Invoices
- `POST /api/purchase-invoices/duplicate-check` — Check Supplier Invoice for Duplicates

### Purchase Orders
- `GET /api/purchase-order-lines/{purchase_order_line}/short-close-events` — List PO Line Short-Closes
- `GET /api/purchase-orders/{purchase_order}/bill-deliveries` — List Purchase Order Bill Deliveries
- `GET /api/purchase-orders/{purchase_order}/freight-weight-basis` — Get Purchase Order Freight Weight Basis
- `POST /api/purchase-orders/{purchase_order}/freight-weight-basis` — Apply Converted Freight Weights to Purchase Order
- `POST /api/purchase-orders/{purchase_order}/receiving-costs` — Get PO Receiving Costs
- `GET /api/supplier-portal/purchase-orders/{purchaseOrder}/revisions/{revision}/pdf` — Download Purchase Order Revision PDF

### Reporting
- `GET /api/reporting/contribution-margin/by-warehouse` — Get Contribution Margin by Location
- `GET /api/reporting/sales-tax/gst-hst-return` — Get GST/HST Return (Canada)
- `GET /api/reporting/sales-tax/gst-hst-return/documents` — List GST/HST Return Documents
- `GET /api/reports/days-of-stock-held` — Get Days of Stock Held

### Sales Orders
- `POST /api/sales-orders/before-tracking/cancel` — Cancel Sales Orders From Before Tracking
- `GET /api/sales-orders/before-tracking/review` — Get Open Sales Orders From Before Tracking
- `GET /api/sales-orders/{salesOrder}/charge-weight-basis` — Get Sales Order Charge Weight Basis
- `POST /api/sales-orders/{salesOrder}/charge-weight-basis` — Apply Converted Charge Weights to Sales Order

### Settle
- `GET /api/settle/bill-payments` — List Settle Bill Payments
- `GET /api/settle/bills` — List Settle Bills
- `GET /api/settle/instances` — List Settle Instances
- `POST /api/settle/instances` — Connect Settle Instance
- `POST /api/settle/instances/verify` — Verify Settle Access Token
- `DELETE /api/settle/instances/{instance}` — Disconnect Settle Instance
- `POST /api/settle/instances/{instance}/sync` — Sync Settle Instance
- `POST /api/settle/instances/{instance}/test` — Test Settle Connection
- `GET /api/settle/vendors` — List Settle Vendors
- `PUT /api/settle/vendors/{vendor}/supplier` — Match Settle Vendor To Supplier

### Setup & Readiness
- `GET /api/integration-permissions` — List Integration Permissions

### Team
- `GET /api/supplier-portal/users/roles` — List Portal Roles

## Changed

### Adjustments & Transfers
- `GET /api/v2/inventory-allocations` — List Allocations
  - new response code(s): `422`
- `GET /api/v2/warehouse-transfers` — List Warehouse Transfers
  - new response code(s): `422`
- `DELETE /api/warehouses/transfers/{transfer}/shipments/{shipment}` — Delete Warehouse Transfer Shipment
  - new response code(s): `422`
  - removed response code(s): `500`

### Amazon
- `GET /api/amazon/unified/fifo-inventory-valuation/max-date` — Get Max Report Date
  - new response code(s): `200`

### Customers
- `GET /api/v2/customers` — List Customers
  - new response code(s): `422`

### Financials
- `GET /api/v2/financials/sales-order-lines` — Sales Order Line Financials
  - new response code(s): `422`

### Fulfillments
- `GET /api/v2/sales-order-fulfillments` — List Fulfillments
  - new response code(s): `422`

### Inventory Movements
- `GET /api/v2/inventory-movements` — List Inventory Movements
  - new response code(s): `422`

### Listings
- `GET /api/v2/listings` — List Listings
  - new response code(s): `422`

### Products
- `GET /api/v2/products` — List Products
  - new response code(s): `422`

### Purchase Orders
- `GET /api/purchase-orders/list` — List Purchase Orders (List)
  - new response code(s): `422`

### Returns & RMAs
- `POST /api/return-receipts` — Create Return Receipt
  - new response code(s): `409`
- `GET /api/rmas` — List RMAs
  - new response code(s): `422`
- `POST /api/rmas/{rma}/receipts` — Create Return Receipt from RMA
  - new response code(s): `409`

### Sales Orders
- `GET /api/sales-orders/list` — List Sales Orders
  - new response code(s): `422`

### Suppliers
- `GET /api/v2/suppliers` — List Suppliers
  - new response code(s): `422`

### Warehouses
- `GET /api/v2/warehouses` — List Warehouses
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
