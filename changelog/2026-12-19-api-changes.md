---
title: API changes — 2026-12-19
description: This release includes 11 additions, 14 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-19
---

This release includes 11 additions, 14 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Checks
- `GET /api/v2/quality/checks/runs/ad-hoc-warehouse` — Get Ad-hoc Check Warehouse

### Customers
- `GET /api/v2/customers/export/download` — Download Customer File

### Fulfillment Orders
- `GET /api/v2/check-templates/sales_fulfillment/equal-matches` — List Equally Matching Delivery Checklists

### Receiving Inspections
- `GET /api/v2/check-templates/receiving_inspection/equal-matches` — List Equally Matching Receiving Checklists

### Repairs & Warranty
- `GET /api/v2/check-templates/repair_inspection/equal-matches` — List Equally Matching Repair Inspection Templates

### Shopify
- `POST /api/shopify/{integrationInstance}/bundle-components/refresh` — Refresh Bundle Recipes
- `GET /api/shopify/{integrationInstance}/bundle-components/status` — Get Bundle Recipe Read Status
- `POST /api/shopify/{integrationInstance}/products/bulk/resolve-selection` — Resolve Bulk Selection
- `POST /api/shopify/{integrationInstance}/products/bundle-mark` — Mark Listings as Bundle or Kit
- `POST /api/shopify/{integrationInstance}/products/create-sku-products/preview` — Preview Create SKU Products
- `GET /api/shopify/{integrationInstance}/products/{product}/raw-order-lines` — Get Order Lines for Shopify Product

## Changed

### Audits
- `DELETE /api/v2/quality/audits/internal/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Internal Audit Worksheet Sign-off
  - new response code(s): `409`
- `POST /api/v2/quality/audits/internal/runs/{run}/submit` — Submit Internal Audit
  - new response code(s): `409`

### Checks
- `DELETE /api/v2/floor/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Floor Check Worksheet Sign-off
  - new response code(s): `409`
- `DELETE /api/v2/quality/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Check Run Worksheet Sign-off
  - new response code(s): `409`

### Floor Work Steps
- `DELETE /api/v2/floor/steps/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Work Step Check Worksheet Sign-off
  - new response code(s): `409`
- `POST /api/v2/floor/steps/runs/{run}/submit` — Submit Work Step Check Run
  - new response code(s): `409`

### Fulfillment Orders
- `POST /api/fulfillment-orders/{fulfillmentOrder}/labels` — Buy Fulfillment Order Label
  - new response code(s): `409`
- `PUT /api/fulfillment-orders/{fulfillmentOrder}/mark-picked-up` — Mark Fulfillment Order Picked Up
  - new response code(s): `409`

### Inspections
- `DELETE /api/v2/inspections/{run}/results/{result}/entries/{entry}/sign` — Clear Inspection Worksheet Sign-off
  - new response code(s): `409`

### MO Operations
- `POST /api/manufacturing/mo-operations/{moOperation}/complete` — Complete Operation Timer
  - new response code(s): `409`

### Plans
- `POST /api/v2/food-safety/food-defense/assessments/{assessment}/submit` — Submit an Assessment
  - new response code(s): `409`

### Repairs & Warranty
- `POST /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/photos` — Upload Repair Inspection Entry Photo
  - new response code(s): `409`
- `DELETE /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/sign` — Clear Repair Inspection Worksheet Sign-off
  - new response code(s): `409`
- `PUT /api/repairs/{repair}/lines/{line}/inspection` — Save Line Inspection
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
