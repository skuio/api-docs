---
title: API changes — 2026-12-21
description: This release includes 17 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-21
---

This release includes 17 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inventory Intelligence
- `GET /api/inventory-aging/products/{product}/keep-vs-pull` — Get Product Keep vs Pull (Report Path)
- `GET /api/inventory-aging/removal-candidates` — List Removal Candidates
- `GET /api/inventory-aging/removal-candidates/fee-rates` — List Learned Removal Fee Rates
- `GET /api/inventory-aging/removal-candidates/pull-notices` — List Pull Notices
- `POST /api/inventory-aging/removal-candidates/pull-notices` — Draft Pull Notice
- `GET /api/inventory-aging/removal-candidates/pull-notices/{notice}` — Get Pull Notice
- `PATCH /api/inventory-aging/removal-candidates/pull-notices/{notice}` — Update Pull Notice
- `POST /api/inventory-aging/removal-candidates/pull-notices/{notice}/cancel` — Cancel Pull Notice
- `POST /api/inventory-aging/removal-candidates/pull-notices/{notice}/send` — Send Pull Notice
- `POST /api/inventory-aging/removal-candidates/pull-notices/{notice}/settle` — Settle Pull Notice Send
- `GET /api/inventory-aging/removal-candidates/{product}` — Get Product Keep vs Pull Breakdown
- `POST /api/inventory-aging/removal-candidates/{product}/mark-disposed` — Mark Removal Candidate Disposed
- `POST /api/inventory-aging/removal-candidates/{product}/removal-intents` — Start Removal for Removal Candidate
- `POST /api/inventory-aging/removal-candidates/{product}/wfs-removal` — Prepare WFS Removal for Removal Candidate
- `GET /api/inventory-aging/removal-intents` — List Removal Intents
- `POST /api/inventory-aging/removal-intents/{removalIntent}/cancel` — Cancel Removal Intent
- `POST /api/inventory-aging/removal-intents/{removalIntent}/complete` — Complete Removal Intent

## Changed

### Amazon
- `POST /api/amazon/{integrationInstance}/removal-intents` — Create Removal Intent
  - new response code(s): `200`, `409`

### Inventory Intelligence
- `PUT /api/inventory-aging/actions/{product}` — Record Product Aging Action
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
