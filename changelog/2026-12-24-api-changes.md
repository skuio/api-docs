---
title: API changes — 2026-12-24
description: This release includes 133 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-24
---

This release includes 133 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Google Sheets
- `GET /api/v2/google/spreadsheets` — List Google Spreadsheets
- `GET /api/v2/google/spreadsheets/{spreadsheet}` — Get Google Spreadsheet

### Ledger (Accounting v2)
- `POST /api/ledger/close/periods/{period}/start-all` — Start Period Close For All Legal Entities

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
- `POST /api/legal-entities/{legalEntity}/deactivate` — Deactivate Legal Entity
- `GET /api/legal-entities/{legalEntity}/deactivation-check` — Check Legal Entity Deactivation
- `DELETE /api/legal-entities/{legalEntity}/logo` — Delete Legal Entity Logo
- `POST /api/legal-entities/{legalEntity}/logo` — Upload Legal Entity Logo
- `POST /api/legal-entities/{legalEntity}/make-default` — Set Default Legal Entity
- `GET /api/legal-entities/{legalEntity}/number-series` — List Legal Entity Number Series
- `POST /api/legal-entities/{legalEntity}/reactivate` — Reactivate Legal Entity
- `GET /api/legal-entities/{legalEntity}/readiness` — Get Legal Entity Readiness
- `GET /api/legal-entities/{legalEntity}/tax-registrations` — List Legal Entity Tax Registrations
- `POST /api/legal-entities/{legalEntity}/tax-registrations` — Create Legal Entity Tax Registration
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

### ShippingEasy
- `POST /api/shippingeasy` — Create ShippingEasy Integration
- `POST /api/shippingeasy/test-connection` — Test ShippingEasy Connection
- `DELETE /api/shippingeasy/{integrationInstance}` — Delete ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}` — Get ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}/activity-log` — List ShippingEasy Activity
- `GET /api/shippingeasy/{integrationInstance}/dashboard` — Get ShippingEasy Dashboard
- `GET /api/shippingeasy/{integrationInstance}/orders` — List ShippingEasy Orders
- `POST /api/shippingeasy/{integrationInstance}/orders/sync` — Sync ShippingEasy Orders
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}` — Get ShippingEasy Order
- `GET /api/shippingeasy/{integrationInstance}/orders/{orderId}/raw` — Get ShippingEasy Order Raw Data
- `POST /api/shippingeasy/{integrationInstance}/orders/{orderId}/refresh` — Refresh ShippingEasy Order
- `GET /api/shippingeasy/{integrationInstance}/shipments` — List ShippingEasy Shipments
- `POST /api/shippingeasy/{integrationInstance}/shipments/sync` — Sync ShippingEasy Shipments
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}` — Get ShippingEasy Shipment
- `GET /api/shippingeasy/{integrationInstance}/shipments/{shipmentId}/raw` — Get ShippingEasy Shipment Raw Data
- `GET /api/shippingeasy/{integrationInstance}/stores` — List ShippingEasy Stores
- `POST /api/shippingeasy/{integrationInstance}/stores/sync` — Sync ShippingEasy Stores
- `POST /api/shippingeasy/{integrationInstance}/test-connection` — Test Saved ShippingEasy Connection
- `GET /api/shippingeasy/{integrationInstance}/warehouses` — List ShippingEasy Warehouse Mappings

### Suppliers
- `GET /api/purchase-orders/{purchase_order}/delivery-timeline` — Get Purchase Order Delivery Timeline
- `POST /api/purchase-orders/{purchase_order}/mark-sent` — Mark Purchase Order As Sent
- `POST /api/purchase-orders/{purchase_order}/retry-submission` — Retry Purchase Order Submission
- `GET /api/supplier-connection-order-fields` — List Supplier Order Fields
- `GET /api/supplier-connection-runs/{supplier_connection_run}` — Get Supplier Connection Run
- `GET /api/supplier-connection-runs/{supplier_connection_run}/report` — Download Supplier Connection Run Report
- `GET /api/supplier-connection-runs/{supplier_connection_run}/report-rows` — List Supplier Connection Run Report Rows
- `GET /api/supplier-connections` — List Supplier Connections
- `POST /api/supplier-connections` — Create Supplier Connection
- `GET /api/supplier-connections/attention-summary` — Get Supplier Connections Attention Summary
- `POST /api/supplier-connections/parse-sample` — Parse Supplier Feed Sample
- `GET /api/supplier-connections/templates` — List Supplier Connection Templates
- `DELETE /api/supplier-connections/{supplier_connection}` — Delete Supplier Connection
- `GET /api/supplier-connections/{supplier_connection}` — Get Supplier Connection
- `POST /api/supplier-connections/{supplier_connection}/activate` — Activate Supplier Connection
- `POST /api/supplier-connections/{supplier_connection}/dry-run` — Dry Run Supplier Connection
- `POST /api/supplier-connections/{supplier_connection}/duplicate` — Duplicate Supplier Connection
- `POST /api/supplier-connections/{supplier_connection}/pause` — Pause Supplier Connection
- `GET /api/supplier-connections/{supplier_connection}/received-email` — Check Supplier Feed Test Email
- `POST /api/supplier-connections/{supplier_connection}/retry` — Retry Supplier Connection
- `POST /api/supplier-connections/{supplier_connection}/run` — Run Supplier Connection
- `GET /api/supplier-connections/{supplier_connection}/runs` — List Supplier Connection Runs
- `POST /api/supplier-connections/{supplier_connection}/save-as-template` — Save Supplier Connection As Template
- `POST /api/supplier-connections/{supplier_connection}/test-connection` — Test Supplier Feed Connection
- `POST /api/supplier-connections/{supplier_connection}/test-order-export` — Test Supplier Order Export
- `GET /api/supplier-order-deliveries/held` — List Held Supplier Order Deliveries
- `GET /api/supplier-order-deliveries/{supplier_order_delivery}/file` — Download Supplier Order Delivery File
- `GET /api/suppliers/{supplier}/connections-overview` — Get Supplier Connections Overview

_…plus 33 more (see the API reference)._

## Changed

### Purchase Orders
- `PUT /api/purchase-orders/{purchase_order}/submit` — Submit PO to Supplier
  - new response code(s): `409`

### Vendor Deposits
- `GET /api/vendor-deposits/{vendorDepositId}/attachments` — List Vendor Deposit Attachments
  - new response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
