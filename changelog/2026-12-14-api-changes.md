---
title: API changes — 2026-12-14
description: This release includes 45 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-14
---

This release includes 45 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inspections
- `GET /api/v2/inspections` — List Inspections
- `POST /api/v2/inspections/bulk-assign` — Bulk Assign Inspections
- `GET /api/v2/inspections/checklists` — List Inspection Checklists
- `GET /api/v2/inspections/export` — Export Inspections
- `GET /api/v2/inspections/in-use` — Get Inspections In Use
- `POST /api/v2/inspections/photos` — Upload Inspection Photo
- `GET /api/v2/inspections/photos/{document}` — Get Inspection Photo
- `POST /api/v2/inspections/preview` — Preview Operation Inspections
- `GET /api/v2/inspections/{run}` — Get Inspection
- `POST /api/v2/inspections/{run}/amend` — Amend Inspection
- `PUT /api/v2/inspections/{run}/answers` — Save Inspection Answers
- `POST /api/v2/inspections/{run}/submit` — Submit Inspection

### KPIs
- `GET /api/v2/quality/kpis/cost` — List KPI Cost of Poor Quality
- `GET /api/v2/quality/kpis/cost/breakdown` — Get KPI Cost Breakdown
- `GET /api/v2/quality/kpis/cost/export` — Export KPI Cost of Poor Quality
- `GET /api/v2/quality/kpis/cost/trend` — Get KPI Cost Trend
- `GET /api/v2/quality/kpis/defects` — List KPI Defects
- `GET /api/v2/quality/kpis/defects/export` — Export KPI Defects
- `GET /api/v2/quality/kpis/defects/pareto` — Get KPI Defect Pareto
- `GET /api/v2/quality/kpis/holds` — List KPI Holds
- `GET /api/v2/quality/kpis/holds/breakdown` — Get KPI Hold Breakdown
- `GET /api/v2/quality/kpis/holds/export` — Export KPI Holds
- `GET /api/v2/quality/kpis/inspections` — List KPI Inspections
- `GET /api/v2/quality/kpis/inspections/breakdown` — Get KPI Inspection Breakdown
- `GET /api/v2/quality/kpis/inspections/export` — Export KPI Inspections
- `GET /api/v2/quality/kpis/inspections/trend` — Get KPI Inspection Trend
- `GET /api/v2/quality/kpis/options` — Get Quality KPI Options
- `GET /api/v2/quality/kpis/rejects` — List KPI Rejects
- `GET /api/v2/quality/kpis/rejects/breakdown` — Get KPI Reject Breakdown
- `GET /api/v2/quality/kpis/rejects/export` — Export KPI Rejects
- `GET /api/v2/quality/kpis/summary` — Get Quality KPI Summary

### Lot Compliance
- `GET /api/v2/coa-extraction-settings` — Get COA Reading Settings
- `PUT /api/v2/coa-extraction-settings` — Update COA Reading Settings
- `GET /api/v2/coa-extractions` — List COA Readings
- `POST /api/v2/coa-extractions` — Upload COA for Reading
- `DELETE /api/v2/coa-extractions/{coaExtraction}` — Delete COA Reading
- `GET /api/v2/coa-extractions/{coaExtraction}` — Get COA Reading
- `PATCH /api/v2/coa-extractions/{coaExtraction}` — Update COA Reading Review
- `POST /api/v2/coa-extractions/{coaExtraction}/accept` — Accept COA Reading
- `POST /api/v2/coa-extractions/{coaExtraction}/assign-lot` — Assign Lot to COA Reading
- `GET /api/v2/coa-extractions/{coaExtraction}/file` — Download COA Reading File
- `POST /api/v2/coa-extractions/{coaExtraction}/preview` — Preview COA Reading Acceptance
- `POST /api/v2/coa-extractions/{coaExtraction}/reject` — Reject COA Reading
- `POST /api/v2/coa-extractions/{coaExtraction}/retry` — Retry COA Reading
- `POST /api/v2/fifo-layers/{fifoLayer}/documents/{document}/coa-extraction` — Read Lot COA Document

## Changed

### Lot Compliance
- `PUT /api/v2/fifo-layers/{fifoLayer}/coa-results` — Record Lot COA Results
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
