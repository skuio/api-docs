---
title: API changes — 2026-12-24
description: This release includes 161 additions, 6 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-24
---

This release includes 161 additions, 6 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Google Sheets
- `GET /api/v2/google/spreadsheets` — List Google Spreadsheets
- `GET /api/v2/google/spreadsheets/{spreadsheet}` — Get Google Spreadsheet

### Held Sales
- `GET /api/held-sales` — List Held Sales
- `POST /api/held-sales/post` — Bulk Post Held Sales
- `POST /api/held-sales/{heldSale}/cancel` — Cancel Held Sale
- `POST /api/held-sales/{heldSale}/post` — Post Held Sale

### Integration Instances
- `GET /api/integration-instances/{integrationInstance}/hold-short-sales` — Get Hold Short Sales Setting
- `PATCH /api/integration-instances/{integrationInstance}/hold-short-sales` — Update Hold Short Sales Setting

### Ledger (Accounting v2)
- `GET /api/accounting-connections` — List Accounting Companies
- `POST /api/accounting-connections/authorize` — Start Company Sign-In
- `GET /api/accounting-connections/{connection}/deletion-check` — Check Company Disconnection
- `GET /api/accounting-connections/{connection}/mappings` — Get Unmapped Counts
- `GET /api/accounting-connections/{connection}/mappings/copy` — Preview Mapping Copy
- `POST /api/accounting-connections/{connection}/mappings/copy` — Copy Mappings
- `POST /api/accounting-connections/{connection}/organisation` — Choose Xero Organisation
- `POST /api/accounting-connections/{connection}/pause` — Pause Sending
- `GET /api/accounting-connections/{connection}/preview` — Preview First Sending
- `GET /api/accounting-connections/{connection}/sharing` — Get Company Sharing
- `POST /api/accounting-connections/{connection}/start` — Start Sending
- `POST /api/ledger/close/periods/{period}/start-all` — Start Period Close For All Legal Entities
- `GET /api/legal-entities/accounting-assignments` — List Accounting Assignments
- `DELETE /api/legal-entities/{legalEntity}/accounting-assignment/change-company` — Cancel Accounting Company Change
- `POST /api/legal-entities/{legalEntity}/accounting-assignment/change-company` — Change Accounting Company
- `GET /api/legal-entities/{legalEntity}/accounting-assignment/documents-to-void` — List Documents to Void
- `POST /api/legal-entities/{legalEntity}/accounting-assignment/void-left` — Void Documents Left Behind

### Legal Entities
- `GET /api/bills/{bill}/legal-entity` — Preview Bill Legal Entity Change
- `GET /api/cost-entries/{costEntry}/legal-entity` — Preview Cost Entry Legal Entity Change
- `GET /api/customers/{customer}/legal-entity-availability` — Get Customer Legal Entity Availability
- `GET /api/customers/{customer}/legal-entity-settings` — Get Customer Legal Entity Settings
- `GET /api/integration-instances/{integrationInstance}/store-mappings` — List Sales Channel Store Mappings
- `POST /api/integration-instances/{integrationInstance}/store-mappings/refresh` — Refresh Sales Channel Store Mappings
- `GET /api/legal-entities` — List Legal Entities
- `POST /api/legal-entities` — Create Legal Entity
- `GET /api/legal-entities/context` — Get Legal Entity Context
- `DELETE /api/legal-entities/{legalEntity}` — Delete Legal Entity
- `GET /api/legal-entities/{legalEntity}` — Get Legal Entity
- `GET /api/legal-entities/{legalEntity}/access` — List Legal Entity Access
- `GET /api/legal-entities/{legalEntity}/account-mappings` — List Legal Entity Account Mappings
- `POST /api/legal-entities/{legalEntity}/activate` — Activate Legal Entity
- `GET /api/legal-entities/{legalEntity}/activity` — List Legal Entity Activity
- `GET /api/legal-entities/{legalEntity}/bank-accounts` — List Legal Entity Bank Accounts
- `POST /api/legal-entities/{legalEntity}/bank-accounts` — Create Legal Entity Bank Account
- `DELETE /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Delete Legal Entity Bank Account
- `GET /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Get Legal Entity Bank Account
- `POST /api/legal-entities/{legalEntity}/cancel-activation` — Cancel Legal Entity Activation
- `POST /api/legal-entities/{legalEntity}/cancel-deactivation` — Cancel Legal Entity Deactivation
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
- `GET /api/vendor-credits/{vendorCredit}/legal-entity` — Preview Vendor Credit Legal Entity Change
- `GET /api/vendor-deposits/{vendorDeposit}/legal-entity` — Preview Vendor Deposit Legal Entity Change
- `GET /api/warehouse-transfers/{warehouseTransfer}/legal-entity` — Preview Warehouse Transfer Legal Entity Change
- `GET /api/warehouses/{warehouse}/legal-entity` — Get Warehouse Legal Entity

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

_…plus 61 more (see the API reference)._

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
