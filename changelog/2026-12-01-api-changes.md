---
title: API changes — 2026-12-01
description: This release includes 57 additions, 2 changes, 4 removals. 4 breaking changes — action required.
authors: [product-team]
tags: [added, changed, removed, breaking]
date: 2026-12-01
---

This release includes 57 additions, 2 changes, 4 removals. 4 breaking changes — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Removed endpoints

#### eBay
- **Removed** `POST /api/ebay/{integrationInstance}/legacy-products/build-payload` — Build Payload
- **Removed** `POST /api/ebay/{integrationInstance}/legacy-products/publish` — Publish Listings
- **Removed** `POST /api/ebay/{integrationInstance}/products/hydrate-product-template` — Hydrate eBay Listing Template
- **Removed** `POST /api/ebay/{integrationInstance}/products/sync-inventory` — Sync eBay Listing Inventory

## Added

### Account Visibility
- `GET /api/account-visibility` — Get Account Visibility Settings
- `GET /api/account-visibility/log` — List Account Visibility Changes
- `GET /api/account-visibility/me` — Get My Account Visibility
- `GET /api/account-visibility/preview` — Preview Statement As User
- `GET /api/account-visibility/users` — List Account Visibility By User

### Adjustments & Transfers
- `DELETE /api/warehouses/transfers/{transfer}/bills/{bill}` — Delete Warehouse Transfer Bill
- `GET /api/warehouses/transfers/{transfer}/bills/{bill}/available-lines` — List Warehouse Transfer Bill Available Lines
- `POST /api/warehouses/transfers/{transfer}/bills/{bill}/generate-accounting-transaction` — Generate Warehouse Transfer Bill Accounting Transaction
- `PATCH /api/warehouses/transfers/{transfer}/bills/{bill}/lines` — Update Warehouse Transfer Bill Lines
- `PUT /api/warehouses/transfers/{transfer}/bills/{bill}/with-lines` — Save Warehouse Transfer Bill with Lines

### eBay
- `POST /api/ebay/{integrationInstance}/listings/migrate` — Move eBay Listings to the Inventory API
- `GET /api/ebay/{integrationInstance}/listings/migration-summary` — Get eBay Listing Move Summary

### Guardrails
- `GET /api/advertising/products/ids` — List Matching Ad Health Product Ids
- `GET /api/advertising/stock-suppliers` — List Always-In-Stock Suppliers
- `PUT /api/advertising/suppliers/{supplier}/ignore-stock` — Update Supplier Ignore Stock

### Inbound Shipments
- `GET /api/inbound-shipments/{inbound_shipment}/bills/{bill}/available-lines` — List Inbound Shipment Bill Available Lines
- `POST /api/inbound-shipments/{inbound_shipment}/bills/{bill}/generate-accounting-transaction` — Generate Inbound Shipment Bill Accounting Transaction
- `PATCH /api/inbound-shipments/{inbound_shipment}/bills/{bill}/lines` — Update Inbound Shipment Bill Lines
- `PUT /api/inbound-shipments/{inbound_shipment}/bills/{bill}/with-lines` — Save Inbound Shipment Bill with Lines

### Inventory Debt
- `GET /api/inventory/debt/used-before-receipt` — List Stock Used Before Receipt for a Document

### Ledger (Accounting v2)
- `GET /api/ledger/accounts/roles` — List Account Roles
- `GET /api/ledger/provider-activity-copy` — Get Provider Activity Copy Status
- `POST /api/ledger/provider-activity-copy/disable` — Disable Provider Activity Copy
- `POST /api/ledger/provider-activity-copy/enable` — Enable Provider Activity Copy
- `POST /api/ledger/provider-activity-copy/preview` — Preview Provider Activity Copy
- `POST /api/ledger/provider-activity-copy/{activity}/release` — Release Held Provider Journal

### Lot Compliance
- `GET /api/v2/coa-shares` — List Public COA Pages
- `DELETE /api/v2/coa-shares/{lotCoaShare}` — Revoke Public COA Page
- `GET /api/v2/compliance-documents/awaiting-coa` — List Lots Awaiting COA
- `GET /api/v2/compliance-documents/awaiting-coa/summary` — Get Awaiting COA Summary
- `POST /api/v2/fifo-layers/{fifoLayer}/coa-hold/release` — Release Lot Without COA
- `DELETE /api/v2/fifo-layers/{fifoLayer}/coa-share` — Revoke Lot Public COA Page
- `GET /api/v2/fifo-layers/{fifoLayer}/coa-share` — Get Lot Public COA Page
- `POST /api/v2/fifo-layers/{fifoLayer}/coa-share` — Share Lot Public COA Page
- `GET /api/v2/fifo-layers/{fifoLayer}/coa-share/qr.png` — Download Lot Public COA Page QR Code (PNG)
- `GET /api/v2/fifo-layers/{fifoLayer}/coa-share/qr.svg` — Download Lot Public COA Page QR Code (SVG)
- `POST /api/v2/fifo-layers/{fifoLayer}/coa-share/replace-link` — Replace Lot Public COA Page Link
- `PATCH /api/v2/fifo-layers/{fifoLayer}/documents/{document}/public` — Set Lot Document Public
- `GET /api/v2/products/{product}/quality-settings` — Get Product Quality Settings
- `PUT /api/v2/products/{product}/quality-settings` — Update Product Quality Settings
- `GET /api/v2/settings/coa-sharing` — Get Public COA Page Settings
- `PUT /api/v2/settings/coa-sharing` — Update Public COA Page Settings

### Planning
- `GET /api/advertising/anomalies/settings` — Get Anomaly Settings
- `PUT /api/advertising/anomalies/settings` — Update Anomaly Settings

### Product Listings
- `PUT /api/v2/listing-drafts/{draft}/channel-options` — Update Draft Channel Options

### Products
- `GET /api/products/{product}/ship-restrictions` — Get Product Ship-to Restrictions
- `PUT /api/products/{product}/ship-restrictions` — Update Product Ship-to Restrictions

### Purchase Orders
- `DELETE /api/purchase-orders/{purchase_order}/bills/{bill}` — Delete Purchase Order Bill
- `GET /api/purchase-orders/{purchase_order}/bills/{bill}/available-lines` — List Purchase Order Bill Available Lines
- `POST /api/purchase-orders/{purchase_order}/bills/{bill}/generate-accounting-transaction` — Generate Purchase Order Bill Accounting Transaction
- `PATCH /api/purchase-orders/{purchase_order}/bills/{bill}/lines` — Update Purchase Order Bill Lines
- `PUT /api/purchase-orders/{purchase_order}/bills/{bill}/with-lines` — Save Purchase Order Bill with Lines

### Sales Orders
- `POST /api/sales-orders/{salesOrder}/ship-restriction-hold/recheck` — Re-check Sales Order Ship-to Restriction Hold
- `POST /api/sales-orders/{salesOrder}/ship-restriction-hold/release` — Release Sales Order Ship-to Restriction Hold
- `POST /api/ship-restrictions/check` — Check Ship-to Restrictions For Order Lines
- `GET /api/ship-restrictions/regions` — List Ship-to Restriction Regions

### Shipfusion
- `GET /api/shipfusion/integration-instances/{integration_instance}/activity-log` — Get Activity Log

## Changed

### eBay
- `GET /api/ebay/{integrationInstance}/legacy-products` — List Legacy Products (Integration)
  - new response code(s): `422`

### WooCommerce
- `POST /api/woo-commerce/{integration_instance}/products/sync-inventory` — Sync Inventory to WooCommerce
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
