---
title: API changes — 2026-12-24
description: This release includes 200 additions, 6 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-24
---

This release includes 200 additions, 6 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Adjustments & Transfers
- `GET /api/v2/floor/adjust/products/{productId}/available-lots` — List Lots for Scanned Adjustment
- `GET /api/v2/floor/send/products/{productId}/available-lots` — List Lots for Scanned Transfer

### Assemblies
- `GET /api/assemblies/assemble-impact` — Preview Assembly Impact

### Custom Report Builder
- `GET /api/odata/connector` — Download Power BI Connector

### Google Sheets
- `GET /api/v2/google/spreadsheets` — List Google Spreadsheets
- `GET /api/v2/google/spreadsheets/{spreadsheet}` — Get Google Spreadsheet

### Held Sales
- `GET /api/held-sales` — List Held Sales

### Integration Instances
- `GET /api/integration-instances/{integrationInstance}/hold-short-sales` — Get Hold Short Sales Setting

### Inventory
- `GET /api/stock-checks` — List Stock Checks
- `GET /api/stock-ownership-changes` — List Stock Ownership Changes
- `GET /api/stock-ownership-changes/export` — Export Stock Ownership Changes
- `GET /api/stock-ownership-changes/{stockOwnershipChange}` — Get Stock Ownership Change
- `GET /api/v2/floor/stock-owners` — List Stock Owners of a Floor Warehouse

### Inventory Debt
- `GET /api/inventory/debt/claims/{claim}/sister-stock` — Get Sister Stock for Inventory Debt Claim

### Ledger (Accounting v2)
- `GET /api/accounting-connections` — List Accounting Companies
- `GET /api/accounting-connections/{connection}/deletion-check` — Check Company Disconnection
- `GET /api/accounting-connections/{connection}/mappings` — Get Unmapped Counts
- `GET /api/accounting-connections/{connection}/mappings/copy` — Preview Mapping Copy
- `GET /api/accounting-connections/{connection}/preview` — Preview First Sending
- `GET /api/accounting-connections/{connection}/sharing` — Get Company Sharing
- `GET /api/legal-entities/accounting-assignments` — List Accounting Assignments
- `DELETE /api/legal-entities/{legalEntity}/accounting-assignment/change-company` — Cancel Accounting Company Change
- `GET /api/legal-entities/{legalEntity}/accounting-assignment/documents-to-void` — List Documents to Void

### Legal Entities
- `GET /api/bills/{bill}/legal-entity` — Preview Bill Legal Entity Change
- `GET /api/cost-entries/{costEntry}/legal-entity` — Preview Cost Entry Legal Entity Change
- `GET /api/customers/{customer}/legal-entity-availability` — Get Customer Legal Entity Availability
- `GET /api/customers/{customer}/legal-entity-settings` — Get Customer Legal Entity Settings
- `GET /api/integration-instances/{integrationInstance}/store-mappings` — List Sales Channel Store Mappings
- `GET /api/legal-entities` — List Legal Entities
- `GET /api/legal-entities/context` — Get Legal Entity Context
- `DELETE /api/legal-entities/{legalEntity}` — Delete Legal Entity
- `GET /api/legal-entities/{legalEntity}` — Get Legal Entity
- `GET /api/legal-entities/{legalEntity}/access` — List Legal Entity Access
- `GET /api/legal-entities/{legalEntity}/account-mappings` — List Legal Entity Account Mappings
- `GET /api/legal-entities/{legalEntity}/activity` — List Legal Entity Activity
- `GET /api/legal-entities/{legalEntity}/bank-accounts` — List Legal Entity Bank Accounts
- `DELETE /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Delete Legal Entity Bank Account
- `GET /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Get Legal Entity Bank Account
- `GET /api/legal-entities/{legalEntity}/deactivation-check` — Check Legal Entity Deactivation
- `DELETE /api/legal-entities/{legalEntity}/logo` — Delete Legal Entity Logo
- `GET /api/legal-entities/{legalEntity}/number-series` — List Legal Entity Number Series
- `GET /api/legal-entities/{legalEntity}/readiness` — Get Legal Entity Readiness
- `GET /api/legal-entities/{legalEntity}/tax-registrations` — List Legal Entity Tax Registrations
- `DELETE /api/legal-entities/{legalEntity}/tax-registrations/{taxRegistration}` — Delete Legal Entity Tax Registration
- `GET /api/legal-entities/{legalEntity}/tax-registrations/{taxRegistration}` — Get Legal Entity Tax Registration
- `GET /api/manufacturing-orders/{manufacturingOrder}/legal-entity` — Preview Manufacturing Order Legal Entity Change
- `GET /api/products/{product}/legal-entity-availability` — Get Product Legal Entity Availability
- `GET /api/products/{product}/legal-entity-settings` — Get Product Legal Entity Settings
- `GET /api/purchase-orders/{purchaseOrder}/legal-entity` — Preview Purchase Order Legal Entity Change
- `GET /api/purchase-rfqs/{purchaseRFQ}/legal-entity` — Preview Purchase RFQ Legal Entity Change
- `GET /api/quotes/{quote}/legal-entity` — Preview Quote Legal Entity Change
- `GET /api/sales-orders/{salesOrder}/legal-entity` — Preview Sales Order Legal Entity Change
- `GET /api/standing-orders/{standingOrder}/legal-entity` — Preview Standing Order Legal Entity Change
- `GET /api/stores/{store}/legal-entity` — Get Store Legal Entity
- `GET /api/suppliers/{supplier}/legal-entity-availability` — Get Supplier Legal Entity Availability
- `GET /api/suppliers/{supplier}/legal-entity-settings` — Get Supplier Legal Entity Settings

### Packing
- `GET /api/v2/pack/fulfillment-orders/{fulfillmentOrder}/packing-slip` — Get Pack Packing Slip

### Products
- `GET /api/products/{product}/owner-planning-settings` — Get Planning Levels by Legal Entity

### Purchase Receipts
- `GET /api/v2/floor/receivables/inbound-shipments/{inboundShipment}` — Get Receivable Inbound Shipment
- `GET /api/v2/floor/receivables/inspections/decisions/{decision}/requirement` — Get a Receivable Inspection Requirement
- `DELETE /api/v2/floor/receivables/inspections/{inspection}` — Discard a Receivable Inspection
- `GET /api/v2/floor/receivables/purchase-orders/{purchaseOrder}` — Get Receivable Purchase Order
- `GET /api/v2/floor/receivables/purchase-orders/{purchaseOrder}/checklists` — List Receivable Purchase Order Checklists
- `GET /api/v2/floor/receivables/purchase-orders/{purchaseOrder}/lines` — List Receivable Purchase Order Lines
- `GET /api/v2/floor/receivables/purchase-orders/{purchaseOrder}/plan` — Get Receivable Purchase Order Receiving Plan
- `GET /api/v2/floor/receivables/warehouse-transfers/{warehouseTransfer}` — Get Receivable Warehouse Transfer

### Sales Orders
- `GET /api/sales-order-lines/{salesOrderLine}/cancellations` — List Sales Order Line Cancellations
- `GET /api/sales-orders/{salesOrder}/cancellations` — List Sales Order Cancellations
- `GET /api/sales-orders/{salesOrder}/line-items` — Get Sales Order Line Summary

### ShippingEasy
- `DELETE /api/shippingeasy/{integrationInstance}` — Delete ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}` — Get ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}/activity-log` — List ShippingEasy Activity
- `GET /api/shippingeasy/{integrationInstance}/dashboard` — Get ShippingEasy Dashboard
- `GET /api/shippingeasy/{integrationInstance}/orders` — List ShippingEasy Orders
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}` — Get ShippingEasy Order
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}/raw` — Get ShippingEasy Order Raw Data
- `GET /api/shippingeasy/{integrationInstance}/shipments` — List ShippingEasy Shipments
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}` — Get ShippingEasy Shipment
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}/raw` — Get ShippingEasy Shipment Raw Data
- `GET /api/shippingeasy/{integrationInstance}/stores` — List ShippingEasy Stores
- `GET /api/shippingeasy/{integrationInstance}/warehouses` — List ShippingEasy Warehouse Mappings

### Supplier Promotions
- `GET /api/supplier-promotions` — List Supplier Promotions
- `GET /api/supplier-promotions/summary` — Get Supplier Promotion Counts

### Suppliers
- `GET /api/purchase-orders/{purchase_order}/delivery-timeline` — Get Purchase Order Delivery Timeline
- `GET /api/supplier-connection-order-fields` — List Supplier Order Fields
- `GET /api/supplier-connection-runs/{supplier_connection_run}` — Get Supplier Connection Run
- `GET /api/supplier-connection-runs/{supplier_connection_run}/report` — Download Supplier Connection Run Report
- `GET /api/supplier-connection-runs/{supplier_connection_run}/report-rows` — List Supplier Connection Run Report Rows
- `GET /api/supplier-connections` — List Supplier Connections
- `GET /api/supplier-connections/attention-summary` — Get Supplier Connections Attention Summary
- `GET /api/supplier-connections/templates` — List Supplier Connection Templates
- `DELETE /api/supplier-connections/{supplier_connection}` — Delete Supplier Connection
- `GET /api/supplier-connections/{supplier_connection}` — Get Supplier Connection
- `GET /api/supplier-connections/{supplier_connection}/received-email` — Check Supplier Feed Test Email
- `GET /api/supplier-connections/{supplier_connection}/runs` — List Supplier Connection Runs
- `GET /api/supplier-order-deliveries/held` — List Held Supplier Order Deliveries
- `GET /api/supplier-order-deliveries/{supplier_order_delivery}/file` — Download Supplier Order Delivery File
- `GET /api/suppliers/{supplier}/connections-overview` — Get Supplier Connections Overview

### Warehouses
- `GET /api/v2/warehouse-locations/pick-plan` — Get Pick Plan
- `GET /api/v2/warehouse-locations/put-away-suggestion` — Get Put-Away Suggestion

_…plus 100 more (see the API reference)._

## Changed

### Ledger (Accounting v2)
- `POST /api/ledger/reconciliation/dismiss` — Dismiss Provider Document
  - new response code(s): `404`
- `POST /api/ledger/reconciliation/restore` — Restore Provider Document
  - new response code(s): `404`

### Purchase Orders
- `PUT /api/purchase-orders/{purchase_order}/submit` — Submit PO to Supplier
  - new response code(s): `409`

### Reporting
- `GET /api/reporting/inventory-valuation/drilldown/category` — Get Inventory Valuation Drilldown by Category
  - new parameter(s): `product_id`, `warehouse_id`

### TikTok Shop
- `POST /api/tiktok-shop/integration-instances/{integration_instance_id}/orders/refresh-one` — Refresh Single Order
  - new response code(s): `502`

### Vendor Deposits
- `GET /api/vendor-deposits/{vendorDepositId}/attachments` — List Vendor Deposit Attachments
  - new response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
