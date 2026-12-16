---
title: API changes — 2026-12-16
description: This release includes 8 additions.
authors: [product-team]
tags: [added]
date: 2026-12-16
---

This release includes 8 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Configurable Products
- `GET /api/configurable-products/{id}/shipped-lines` — List A Configured SKU's Shipped-Line Changes
- `POST /api/configurable-products/{id}/shipped-lines` — Start Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/preview` — Preview Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/{move}` — Get A Configured SKU Shipped-Line Change
- `GET /api/configurable-products/{id}/shipped-lines/{move}/lines` — List A Configured SKU Shipped-Line Change's Lines
- `POST /api/configurable-products/{id}/shipped-lines/{move}/resume` — Resume A Configured SKU Shipped-Line Change
- `POST /api/configurable-products/{id}/shipped-lines/{move}/undo` — Undo A Configured SKU Shipped-Line Change

### Customers
- `GET /api/communications/voice/outcomes` — List Call Outcomes

_Spec version 1.0.0 → 1.0.0._
