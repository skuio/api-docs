---
title: API changes — 2026-12-10
description: This release includes 7 additions, 17 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-10
---

This release includes 7 additions, 17 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Amazon
- `GET /api/amazon/settlement-history` — List Settlement History
- `DELETE /api/amazon/settlement-history/settlements/{settlement}` — Delete History Settlement
- `POST /api/amazon/settlement-history/{integrationInstance}/load` — Load Recent Settlement Reports
- `POST /api/amazon/settlement-history/{integrationInstance}/upload` — Upload Settlement Flat File

### Listing Mapping
- `GET /api/listing-mapping/order-only-products` — List Products Sold On Orders But Not In The Catalog
- `POST /api/listing-mapping/order-only-products` — Add Products Sold On Orders To The Catalog
- `POST /api/listing-mapping/order-only-products/refresh` — Recount Products Sold On Orders But Not In The Catalog

## Changed

### Hub
- `POST /api/v2/quality/hub/teams` — Create Team
  - new response code(s): `201`
  - removed response code(s): `200`
- `POST /api/v2/quality/hub/workers` — Create Worker
  - new response code(s): `201`
  - removed response code(s): `200`
- `POST /api/v2/quality/hub/workers/{id}/badge` — Issue Worker Badge
  - new response code(s): `201`
  - removed response code(s): `200`

### Incidents
- `POST /api/v2/quality/incidents` — Create Incident
  - new response code(s): `201`
  - removed response code(s): `200`
- `GET /api/v2/quality/incidents/lots-made-on-line` — List Lots Made On A Work Center
  - new response code(s): `422`
- `POST /api/v2/quality/incidents/templates` — Create Incident Template
  - new response code(s): `201`
  - removed response code(s): `200`
- `POST /api/v2/quality/incidents/{incident}/documents` — Attach Incident Document
  - new response code(s): `201`
  - removed response code(s): `200`
- `DELETE /api/v2/quality/incidents/{incident}/documents/{document}` — Remove Incident Document
  - new response code(s): `422`

### Plans
- `POST /api/v2/food-safety/hazards` — Create Hazard
  - new response code(s): `201`
  - removed response code(s): `200`
- `GET /api/v2/food-safety/hazards/match` — Match Hazards
  - new response code(s): `422`
- `POST /api/v2/food-safety/hazards/{hazard}/copy` — Copy Hazard
  - new response code(s): `201`
  - removed response code(s): `200`

### Sensors
- `POST /api/public/quality/sensors/{deviceUlid}/readings` — Post Sensor Readings
  - new response code(s): `202`, `401`, `403`
  - removed response code(s): `200`
- `POST /api/v2/quality/sensors/devices` — Create Sensor
  - new response code(s): `201`
  - removed response code(s): `200`
- `POST /api/v2/quality/sensors/devices/{device}/readings` — Record Sensor Reading
  - new response code(s): `201`
  - removed response code(s): `200`
- `GET /api/v2/quality/sensors/temperature-log` — Download Temperature Log (PDF)
  - new response code(s): `422`
- `POST /api/v2/quality/sensors/thresholds` — Create Sensor Threshold
  - new response code(s): `201`
  - removed response code(s): `200`
- `DELETE /api/v2/quality/sensors/thresholds/{threshold}` — Delete Sensor Threshold
  - new response code(s): `204`
  - removed response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
