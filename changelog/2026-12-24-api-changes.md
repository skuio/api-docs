---
title: API changes — 2026-12-24
description: This release includes 100 additions.
authors: [product-team]
tags: [added]
date: 2026-12-24
---

This release includes 100 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Ledger (Accounting v2)
- `POST /api/ledger/close/periods/{period}/start-all` — Start Period Close For All Legal Entities

### Legal Entities
- `GET /api/bills/{bill}/legal-entity` — Preview Bill Legal Entity Change
- `PUT /api/bills/{bill}/legal-entity` — Change Bill Legal Entity
- `GET /api/cost-entries/{costEntry}/legal-entity` — Preview Cost Entry Legal Entity Change
- `PUT /api/cost-entries/{costEntry}/legal-entity` — Change Cost Entry Legal Entity
- `PUT /api/customers/legal-entity-availability/bulk` — Bulk Update Customer Legal Entity Availability
- `GET /api/customers/{customer}/legal-entity-availability` — Get Customer Legal Entity Availability
- `PUT /api/customers/{customer}/legal-entity-availability` — Update Customer Legal Entity Availability
- `GET /api/customers/{customer}/legal-entity-settings` — Get Customer Legal Entity Settings
- `PUT /api/customers/{customer}/legal-entity-settings/{legalEntity}` — Update Customer Legal Entity Settings
- `GET /api/integration-instances/{integrationInstance}/store-mappings` — List Sales Channel Store Mappings
- `PUT /api/integration-instances/{integrationInstance}/store-mappings` — Update Sales Channel Store Mappings
- `POST /api/integration-instances/{integrationInstance}/store-mappings/refresh` — Refresh Sales Channel Store Mappings
- `GET /api/legal-entities` — List Legal Entities
- `POST /api/legal-entities` — Create Legal Entity
- `GET /api/legal-entities/context` — Get Legal Entity Context
- `DELETE /api/legal-entities/{legalEntity}` — Delete Legal Entity
- `GET /api/legal-entities/{legalEntity}` — Get Legal Entity
- `PUT /api/legal-entities/{legalEntity}` — Update Legal Entity
- `GET /api/legal-entities/{legalEntity}/access` — List Legal Entity Access
- `GET /api/legal-entities/{legalEntity}/account-mappings` — List Legal Entity Account Mappings
- `PUT /api/legal-entities/{legalEntity}/account-mappings` — Update Legal Entity Account Mappings
- `POST /api/legal-entities/{legalEntity}/activate` — Activate Legal Entity
- `GET /api/legal-entities/{legalEntity}/activity` — List Legal Entity Activity
- `GET /api/legal-entities/{legalEntity}/bank-accounts` — List Legal Entity Bank Accounts
- `POST /api/legal-entities/{legalEntity}/bank-accounts` — Create Legal Entity Bank Account
- `DELETE /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Delete Legal Entity Bank Account
- `GET /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Get Legal Entity Bank Account
- `PUT /api/legal-entities/{legalEntity}/bank-accounts/{bankAccount}` — Update Legal Entity Bank Account
- `POST /api/legal-entities/{legalEntity}/cancel-activation` — Cancel Legal Entity Activation
- `POST /api/legal-entities/{legalEntity}/cancel-deactivation` — Cancel Legal Entity Deactivation
- `POST /api/legal-entities/{legalEntity}/deactivate` — Deactivate Legal Entity
- `GET /api/legal-entities/{legalEntity}/deactivation-check` — Check Legal Entity Deactivation
- `DELETE /api/legal-entities/{legalEntity}/logo` — Delete Legal Entity Logo
- `POST /api/legal-entities/{legalEntity}/logo` — Upload Legal Entity Logo
- `POST /api/legal-entities/{legalEntity}/make-default` — Set Default Legal Entity
- `GET /api/legal-entities/{legalEntity}/number-series` — List Legal Entity Number Series
- `PUT /api/legal-entities/{legalEntity}/number-series` — Update Legal Entity Number Series
- `POST /api/legal-entities/{legalEntity}/reactivate` — Reactivate Legal Entity
- `GET /api/legal-entities/{legalEntity}/readiness` — Get Legal Entity Readiness
- `GET /api/legal-entities/{legalEntity}/tax-registrations` — List Legal Entity Tax Registrations
- `POST /api/legal-entities/{legalEntity}/tax-registrations` — Create Legal Entity Tax Registration
- `DELETE /api/legal-entities/{legalEntity}/tax-registrations/{taxRegistration}` — Delete Legal Entity Tax Registration
- `GET /api/legal-entities/{legalEntity}/tax-registrations/{taxRegistration}` — Get Legal Entity Tax Registration
- `PUT /api/legal-entities/{legalEntity}/tax-registrations/{taxRegistration}` — Update Legal Entity Tax Registration
- `GET /api/manufacturing-orders/{manufacturingOrder}/legal-entity` — Preview Manufacturing Order Legal Entity Change
- `PUT /api/manufacturing-orders/{manufacturingOrder}/legal-entity` — Change Manufacturing Order Legal Entity
- `PUT /api/products/legal-entity-availability/bulk` — Bulk Update Product Legal Entity Availability
- `GET /api/products/{product}/legal-entity-availability` — Get Product Legal Entity Availability
- `PUT /api/products/{product}/legal-entity-availability` — Update Product Legal Entity Availability
- `GET /api/products/{product}/legal-entity-settings` — Get Product Legal Entity Settings
- `PUT /api/products/{product}/legal-entity-settings/{legalEntity}` — Update Product Legal Entity Settings
- `GET /api/purchase-orders/{purchaseOrder}/legal-entity` — Preview Purchase Order Legal Entity Change
- `PUT /api/purchase-orders/{purchaseOrder}/legal-entity` — Change Purchase Order Legal Entity
- `GET /api/purchase-rfqs/{purchaseRFQ}/legal-entity` — Preview Purchase RFQ Legal Entity Change
- `PUT /api/purchase-rfqs/{purchaseRFQ}/legal-entity` — Change Purchase RFQ Legal Entity
- `GET /api/quotes/{quote}/legal-entity` — Preview Quote Legal Entity Change
- `PUT /api/quotes/{quote}/legal-entity` — Change Quote Legal Entity
- `GET /api/sales-orders/{salesOrder}/legal-entity` — Preview Sales Order Legal Entity Change
- `PUT /api/sales-orders/{salesOrder}/legal-entity` — Change Sales Order Legal Entity
- `GET /api/standing-orders/{standingOrder}/legal-entity` — Preview Standing Order Legal Entity Change
- `PUT /api/standing-orders/{standingOrder}/legal-entity` — Change Standing Order Legal Entity
- `GET /api/stores/{store}/legal-entity` — Get Store Legal Entity
- `PUT /api/stores/{store}/legal-entity` — Set Store Legal Entity
- `PUT /api/suppliers/legal-entity-availability/bulk` — Bulk Update Supplier Legal Entity Availability
- `GET /api/suppliers/{supplier}/legal-entity-availability` — Get Supplier Legal Entity Availability
- `PUT /api/suppliers/{supplier}/legal-entity-availability` — Update Supplier Legal Entity Availability
- `GET /api/suppliers/{supplier}/legal-entity-settings` — Get Supplier Legal Entity Settings
- `PUT /api/suppliers/{supplier}/legal-entity-settings/{legalEntity}` — Update Supplier Legal Entity Settings
- `GET /api/vendor-credits/{vendorCredit}/legal-entity` — Preview Vendor Credit Legal Entity Change
- `PUT /api/vendor-credits/{vendorCredit}/legal-entity` — Change Vendor Credit Legal Entity
- `GET /api/vendor-deposits/{vendorDeposit}/legal-entity` — Preview Vendor Deposit Legal Entity Change
- `PUT /api/vendor-deposits/{vendorDeposit}/legal-entity` — Change Vendor Deposit Legal Entity
- `GET /api/warehouse-transfers/{warehouseTransfer}/legal-entity` — Preview Warehouse Transfer Legal Entity Change
- `PUT /api/warehouse-transfers/{warehouseTransfer}/legal-entity` — Change Warehouse Transfer Legal Entity
- `GET /api/warehouses/{warehouse}/legal-entity` — Get Warehouse Legal Entity
- `PUT /api/warehouses/{warehouse}/legal-entity` — Set Warehouse Legal Entity

### Sales Orders
- `GET /api/sales-order-lines/{salesOrderLine}/cancellations` — List Sales Order Line Cancellations
- `GET /api/sales-orders/{salesOrder}/cancellations` — List Sales Order Cancellations

### ShippingEasy
- `POST /api/shippingeasy` — Create ShippingEasy Integration
- `POST /api/shippingeasy/test-connection` — Test ShippingEasy Connection
- `DELETE /api/shippingeasy/{integrationInstance}` — Delete ShippingEasy Integration
- `GET /api/shippingeasy/{integrationInstance}` — Get ShippingEasy Integration
- `PUT /api/shippingeasy/{integrationInstance}` — Update ShippingEasy Integration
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
- `PUT /api/shippingeasy/{integrationInstance}/warehouses/{warehouseId}/mapping` — Map Warehouse to ShippingEasy Store

_Spec version 1.0.0 → 1.0.0._
