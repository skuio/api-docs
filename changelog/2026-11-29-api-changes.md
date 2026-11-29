---
title: API changes — 2026-11-29
description: This release includes 19 additions.
authors: [product-team]
tags: [added]
date: 2026-11-29
---

This release includes 19 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Ledger (Accounting v2)
- `GET /api/ledger/reconciliation/inventory/close-breakdown` — Get Inventory Close Breakdown

### Organization
- `GET /api/v2/attribute-suggestions/attributes` — List Suggestible Attributes
- `GET /api/v2/attributes/size-review` — Get Size Review
- `POST /api/v2/attributes/size-review/apply` — Apply Size Review Fixes
- `DELETE /api/v2/attributes/size-scale-sizes/{sizeScaleSize}` — Delete Size Scale Size
- `PUT /api/v2/attributes/size-scale-sizes/{sizeScaleSize}` — Update Size Scale Size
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

_Spec version 1.0.0 → 1.0.0._
