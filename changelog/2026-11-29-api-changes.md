---
title: API changes — 2026-11-29
description: This release includes 44 additions.
authors: [product-team]
tags: [added]
date: 2026-11-29
---

This release includes 44 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### BigCommerce
- `GET /api/big-commerce/{integrationInstance}/option-mappings` — Get Option Mappings
- `PUT /api/big-commerce/{integrationInstance}/option-mappings` — Update Option Mappings
- `POST /api/big-commerce/{integrationInstance}/option-mappings/backfill` — Backfill Variant Options

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/inventory/close-breakdown` — Get Inventory Close Breakdown

### Network Valuation
- `POST /api/network-valuation/checks/{check}/accept` — Accept Network Valuation Difference
- `GET /api/network-valuation/checks/{check}/accept-preview` — Preview Network Valuation Difference Acceptance
- `GET /api/network-valuation/events/{event}/sold-without-cost` — Get Network Sale Sold Without Cost
- `GET /api/network-valuation/inbox` — List Network Valuation Items Needing Review
- `GET /api/network-valuation/postings-pending` — Get Network Valuation Postings Pending
- `GET /api/network-valuation/warehouses` — List Network Valuation Warehouses
- `GET /api/network-valuation/warehouses/{warehouse}/events` — List Network Valuation Events
- `GET /api/network-valuation/warehouses/{warehouse}/events/export` — Export Network Valuation Events
- `PUT /api/network-valuation/warehouses/{warehouse}/inventory-account` — Update Network Warehouse Inventory Account
- `GET /api/network-valuation/warehouses/{warehouse}/layers` — List Network Valuation Layers
- `GET /api/network-valuation/warehouses/{warehouse}/layers/export` — Export Network Valuation Layers
- `GET /api/network-valuation/warehouses/{warehouse}/reconciliation` — Get Network Valuation Reconciliation
- `POST /api/network-valuation/warehouses/{warehouse}/start` — Start Network Valuation
- `POST /api/network-valuation/warehouses/{warehouse}/start-preview` — Preview Network Valuation Start
- `GET /api/network-valuation/warehouses/{warehouse}/summary` — Get Network Valuation Warehouse Summary

### Organization
- `GET /api/v2/attribute-suggestions/attributes` — List Suggestible Attributes
- `GET /api/v2/attributes/size-review` — Get Size Review
- `POST /api/v2/attributes/size-review/apply` — Apply Size Review Fixes
- `DELETE /api/v2/attributes/size-scale-sizes/{sizeScaleSize}` — Delete Size Scale Size
- `PUT /api/v2/attributes/size-scale-sizes/{sizeScaleSize}` — Update Size Scale Size
- `GET /api/v2/attributes/size-scale/flow` — Get Size Flow
- `GET /api/v2/attributes/size-scale/product-types` — List Product Type Size Scales
- `PUT /api/v2/attributes/size-scale/product-types` — Update Product Type Size Scales
- `GET /api/v2/attributes/size-scale/templates` — List Size Scale Templates
- `POST /api/v2/attributes/size-scale/templates/{template}/apply` — Apply Size Scale Template
- `POST /api/v2/attributes/size-scales` — Create Size Scale
- `PUT /api/v2/attributes/size-scales/order` — Reorder Size Scales
- `DELETE /api/v2/attributes/size-scales/{sizeScale}` — Delete Size Scale
- `PUT /api/v2/attributes/size-scales/{sizeScale}` — Update Size Scale
- `POST /api/v2/attributes/size-scales/{sizeScale}/sizes` — Add Size to Size Scale
- `PUT /api/v2/attributes/size-scales/{sizeScale}/sizes/order` — Reorder Sizes on Size Scale
- `GET /api/v2/attributes/templates` — List Attribute Templates
- `POST /api/v2/attributes/templates/{template}/apply` — Apply Attribute Template

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/channel-attribute-mappings/values` — List Channel Attribute Values

### Shopify
- `GET /api/shopify/{integrationInstance}/option-mappings` — Get Option Mappings
- `PUT /api/shopify/{integrationInstance}/option-mappings` — Update Option Mappings
- `POST /api/shopify/{integrationInstance}/option-mappings/backfill` — Backfill Variant Options

### WooCommerce
- `GET /api/woo-commerce/{integrationInstance}/option-mappings` — Get Option Mappings
- `PUT /api/woo-commerce/{integrationInstance}/option-mappings` — Update Option Mappings
- `POST /api/woo-commerce/{integrationInstance}/option-mappings/backfill` — Backfill Variant Options

_Spec version 1.0.0 → 1.0.0._
