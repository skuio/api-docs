---
title: API changes — 2026-12-27
description: This release includes 8 additions, 3 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-27
---

This release includes 8 additions, 3 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Product Lifecycle
- `GET /api/v2/product-series` — List Product Series
- `GET /api/v2/product-series/{product}` — Get Product Series
- `PUT /api/v2/product-series/{product}/name` — Rename Product Series
- `PUT /api/v2/product-successions/split` — Save Product Split
- `POST /api/v2/product-successions/split/suggest` — Suggest Product Split
- `GET /api/v2/product-successions/split/{product}` — Get Product Split
- `DELETE /api/v2/products/{product}/launch-rule` — Stop Waiting for Sell-out

### Sales Invoices
- `GET /api/sales-orders/{salesOrder}/payment-requests/preview` — Preview Payment Request

## Changed

### Export
- `GET /api/export/v2/profitability-drilldown` — Export Profitability Drilldown
  - new parameter(s): `display_rate_end_date`, `display_rate_start_date`, `filter[search]`, `search_columns`, `search_strict_columns`, `sort`

### Product Lifecycle
- `GET /api/v2/product-successions` — List Product Successors
  - new parameter(s): `filter[demand_share_pct.less_than]`, `filter[succession_type]`

### Reporting
- `GET /api/reporting/profitability/drilldown` — Get Profitability Drilldown
  - new parameter(s): `filter[search]`, `page`, `per_page`, `search_columns`, `search_strict_columns`, `sort`

_Spec version 1.0.0 → 1.0.0._
