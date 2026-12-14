---
title: API changes — 2026-12-14
description: This release includes 95 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-14
---

This release includes 95 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inspections
- `GET /api/supplier-portal/inspections` — List Inspections
- `GET /api/supplier-portal/inspections/needs-action-count` — Get Inspections Needing Action Count
- `GET /api/supplier-portal/inspections/{inspection}` — Get Inspection
- `POST /api/supplier-portal/inspections/{inspection}/acknowledge` — Acknowledge Inspection Result
- `POST /api/supplier-portal/inspections/{inspection}/confirm` — Confirm Inspection
- `GET /api/supplier-portal/inspections/{inspection}/documents/{document}` — Download Inspection Document
- `POST /api/supplier-portal/inspections/{inspection}/rebook` — Request Inspection Rebook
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

### Pre-shipment Inspections
- `GET /api/v2/quality/pre-shipment-inspections` — List Pre-shipment Inspections
- `POST /api/v2/quality/pre-shipment-inspections` — Book Pre-shipment Inspection
- `GET /api/v2/quality/pre-shipment-inspections/agencies` — List Inspection Agencies
- `POST /api/v2/quality/pre-shipment-inspections/agencies` — Create Inspection Agency
- `PUT /api/v2/quality/pre-shipment-inspections/agencies/{agency}` — Update Inspection Agency
- `POST /api/v2/quality/pre-shipment-inspections/agencies/{agency}/archive` — Archive Inspection Agency
- `POST /api/v2/quality/pre-shipment-inspections/agencies/{agency}/unarchive` — Unarchive Inspection Agency
- `GET /api/v2/quality/pre-shipment-inspections/inbound-shipments/{inboundShipment}/gate` — Get Inbound Shipment Inspection Gate
- `POST /api/v2/quality/pre-shipment-inspections/inbound-shipments/{inboundShipment}/override` — Override Inbound Shipment Inspection Gate
- `GET /api/v2/quality/pre-shipment-inspections/purchase-orders/{purchaseOrder}` — Get Purchase Order Pre-shipment Inspections
- `GET /api/v2/quality/pre-shipment-inspections/purchase-orders/{purchaseOrder}/coverage` — Get Purchase Order Inspection Coverage
- `GET /api/v2/quality/pre-shipment-inspections/requirements` — List Pre-shipment Inspection Requirements
- `POST /api/v2/quality/pre-shipment-inspections/requirements` — Create Pre-shipment Inspection Requirement
- `POST /api/v2/quality/pre-shipment-inspections/requirements/reorder` — Reorder Pre-shipment Inspection Requirements
- `GET /api/v2/quality/pre-shipment-inspections/requirements/test` — Test Pre-shipment Inspection Requirements
- `DELETE /api/v2/quality/pre-shipment-inspections/requirements/{requirement}` — Delete Pre-shipment Inspection Requirement
- `PUT /api/v2/quality/pre-shipment-inspections/requirements/{requirement}` — Update Pre-shipment Inspection Requirement
- `GET /api/v2/quality/pre-shipment-inspections/sampling-plans` — List Sampling Plans for Inspections
- `POST /api/v2/quality/pre-shipment-inspections/sampling-plans/preview` — Preview Sampling Plan for Inspections
- `GET /api/v2/quality/pre-shipment-inspections/sampling-plans/{plan}` — Get Sampling Plan for Inspections
- `GET /api/v2/quality/pre-shipment-inspections/settings` — Get Pre-shipment Inspection Settings
- `PUT /api/v2/quality/pre-shipment-inspections/settings` — Update Pre-shipment Inspection Settings
- `GET /api/v2/quality/pre-shipment-inspections/stats` — Get Pre-shipment Inspection Stats
- `GET /api/v2/quality/pre-shipment-inspections/{psi}` — Get Pre-shipment Inspection
- `PUT /api/v2/quality/pre-shipment-inspections/{psi}` — Update Pre-shipment Inspection
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/cancel` — Cancel Pre-shipment Inspection
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/confirm` — Confirm Pre-shipment Inspection
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/decision` — Record Pre-shipment Inspection Decision
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/decision/void` — Void Pre-shipment Inspection Decision
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/documents` — Upload Pre-shipment Inspection Document
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/fee-vendor-credit` — Create Pre-shipment Inspection Fee Vendor Credit
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/missed` — Mark Pre-shipment Inspection Missed
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/raise-incident` — Raise Pre-shipment Inspection Incident
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/rebook/accept` — Accept Rebook Request
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/rebook/decline` — Decline Rebook Request
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/reschedule` — Reschedule Pre-shipment Inspection
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/resend` — Resend Pre-shipment Inspection
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/result` — Record Pre-shipment Inspection Result
- `PUT /api/v2/quality/pre-shipment-inspections/{psi}/result` — Update Pre-shipment Inspection Result
- `GET /api/v2/quality/pre-shipment-inspections/{psi}/result-form` — Get Pre-shipment Inspection Result Form
- `PUT /api/v2/quality/pre-shipment-inspections/{psi}/result/draft` — Save Pre-shipment Inspection Result Draft
- `POST /api/v2/quality/pre-shipment-inspections/{psi}/send` — Send Pre-shipment Inspection

### Vendor Deposits
- `POST /api/v2/vendor-deposits/{vendorDepositId}/qc-override` — Allow Vendor Deposit Payment Before QC

## Changed

### Lot Compliance
- `PUT /api/v2/fifo-layers/{fifoLayer}/coa-results` — Record Lot COA Results
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
