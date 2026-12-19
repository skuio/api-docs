---
title: API changes — 2026-12-19
description: This release includes 5 additions.
authors: [product-team]
tags: [added]
date: 2026-12-19
---

This release includes 5 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Checks
- `GET /api/v2/quality/checks/runs/ad-hoc-warehouse` — Get Ad-hoc Check Warehouse

### Fulfillment Orders
- `GET /api/v2/check-templates/sales_fulfillment/equal-matches` — List Equally Matching Delivery Checklists

### Receiving Inspections
- `GET /api/v2/check-templates/receiving_inspection/equal-matches` — List Equally Matching Receiving Checklists

### Repairs & Warranty
- `GET /api/v2/check-templates/repair_inspection/equal-matches` — List Equally Matching Repair Inspection Templates

### Shopify
- `GET /api/shopify/{integrationInstance}/products/{product}/raw-order-lines` — Get Order Lines for Shopify Product

_Spec version 1.0.0 → 1.0.0._
