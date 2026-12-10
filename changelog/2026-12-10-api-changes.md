---
title: API changes — 2026-12-10
description: This release includes 40 additions, 17 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-10
---

This release includes 40 additions, 17 changes.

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
- `POST /api/listing-mapping/order-only-products/revenue-mapping` — Map Products Sold On Orders As Revenue Lines
- `GET /api/listing-mapping/order-only-products/suggestions` — Suggest SKU Products For A Product Sold On Orders
- `GET /api/listing-mapping/past-lines` — List A Listing's Past Order Changes
- `POST /api/listing-mapping/past-lines` — Start Moving A Listing's Past Order Lines
- `GET /api/listing-mapping/past-lines/preview` — Preview Moving A Listing's Past Order Lines
- `GET /api/listing-mapping/past-lines/{id}` — Get A Past Order Change
- `GET /api/listing-mapping/past-lines/{id}/lines` — List A Past Order Change's Lines
- `POST /api/listing-mapping/past-lines/{id}/resume` — Resume A Past Order Change
- `POST /api/listing-mapping/past-lines/{id}/undo` — Undo A Past Order Change

### Organization
- `PUT /api/v2/attributes/applies-to` — Update Attribute Applies-To Rules
- `GET /api/v2/attributes/applies-to/health` — Get Attribute Health
- `PUT /api/v2/attributes/applies-to/health-attributes` — Update Attribute Health Attributes
- `GET /api/v2/attributes/applies-to/matrix` — Get Applies-To Matrix
- `GET /api/v2/attributes/applies-to/options` — List Applies-To Values
- `GET /api/v2/attributes/applies-to/products/{product_id}` — Get Product Attribute Applicability
- `GET /api/v2/attributes/{attribute_id}/applies-to` — Get Attribute Applies-To Rule
- `POST /api/v2/attributes/{attribute_id}/applies-to/preview` — Preview Attribute Applies-To Rule

### Purchase Orders
- `POST /api/purchase-orders/{purchaseOrder}/apply-supplier-promotions` — Apply Supplier Promotions to Lines

### Send Planner
- `GET /api/send-planner/listing-defaults` — List Listing Defaults

### Suppliers
- `GET /api/suppliers/{supplier}/promotions` — List Supplier Promotions
- `POST /api/suppliers/{supplier}/promotions` — Create Supplier Promotion
- `POST /api/suppliers/{supplier}/promotions/bulk` — Bulk End or Delete Supplier Promotions
- `POST /api/suppliers/{supplier}/promotions/import` — Import Supplier Promotions
- `POST /api/suppliers/{supplier}/promotions/import/preview` — Preview Supplier Promotion Import
- `GET /api/suppliers/{supplier}/promotions/import/template` — Download Supplier Promotion Import Template
- `POST /api/suppliers/{supplier}/promotions/preview` — Preview Supplier Promotion
- `GET /api/suppliers/{supplier}/promotions/summary` — Get Supplier Promotion Summary
- `DELETE /api/suppliers/{supplier}/promotions/{supplierPromotion}` — Delete Supplier Promotion
- `GET /api/suppliers/{supplier}/promotions/{supplierPromotion}` — Get Supplier Promotion
- `PUT /api/suppliers/{supplier}/promotions/{supplierPromotion}` — Update Supplier Promotion
- `POST /api/suppliers/{supplier}/promotions/{supplierPromotion}/apply-to-draft-purchase-orders` — Apply Supplier Promotion to Draft Purchase Orders
- `GET /api/suppliers/{supplier}/promotions/{supplierPromotion}/draft-purchase-orders` — List Draft Purchase Orders for Supplier Promotion
- `POST /api/suppliers/{supplier}/promotions/{supplierPromotion}/end` — End Supplier Promotion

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
