---
title: API changes — 2026-12-27
description: This release includes 2 changes.
authors: [product-team]
tags: [changed]
date: 2026-12-27
---

This release includes 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Changed

### Export
- `GET /api/export/v2/profitability-drilldown` — Export Profitability Drilldown
  - new parameter(s): `display_rate_end_date`, `display_rate_start_date`, `filter[search]`, `search_columns`, `search_strict_columns`, `sort`

### Reporting
- `GET /api/reporting/profitability/drilldown` — Get Profitability Drilldown
  - new parameter(s): `filter[search]`, `page`, `per_page`, `search_columns`, `search_strict_columns`, `sort`

_Spec version 1.0.0 → 1.0.0._
