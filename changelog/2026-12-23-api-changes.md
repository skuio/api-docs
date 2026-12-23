---
title: API changes — 2026-12-23
description: This release includes 5 additions.
authors: [product-team]
tags: [added]
date: 2026-12-23
---

This release includes 5 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Amazon
- `GET /api/amazon/unified/awd/re-anchor/holds` — List Held AWD Departures
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/keep` — Keep AWD Re-anchor Write-down
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/release` — Deduct Held AWD Departure

### Purchase Orders
- `GET /api/purchase-order-lines/{purchase_order_line}/short-close-events` — List PO Line Short-Closes

### Team
- `GET /api/supplier-portal/users/roles` — List Portal Roles

_Spec version 1.0.0 → 1.0.0._
