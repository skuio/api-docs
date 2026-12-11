---
title: API changes — 2026-12-11
description: This release includes 48 additions, 3 changes, 12 deprecations.
authors: [product-team]
tags: [added, changed, deprecated]
date: 2026-12-11
---

This release includes 48 additions, 3 changes, 12 deprecations.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### CAPA
- `POST /api/v2/quality/capa/scar-responses/{scarResponse}/accept` — Accept Supplier Response
- `POST /api/v2/quality/capa/scar-responses/{scarResponse}/return` — Return Supplier Response
- `GET /api/v2/quality/capa/{capa}/scar-responses` — List Supplier Responses
- `POST /api/v2/quality/capa/{capa}/scar-responses` — Record Supplier Response
- `GET /api/v2/quality/capa/{capa}/scar-responses/documents/{document}/file` — Download Supplier Response Evidence
- `PUT /api/v2/quality/capa/{capa}/scar-shared-documents` — Share Documents With Supplier

### Checks
- `DELETE /api/v2/quality/checks/runs/{run}/items/{item}/photo` — Remove Check Run Photo

### Complaints
- `GET /api/v2/quality/complaints/prefill-from-rma/{rma}` — Get Complaint Prefill From RMA
- `GET /api/v2/quality/complaints/rmas/{rma}` — List Complaints for an RMA

### Corrective Actions
- `GET /api/supplier-portal/corrective-actions` — List Corrective Action Requests
- `GET /api/supplier-portal/corrective-actions/open-count` — Count Open Corrective Action Requests
- `GET /api/supplier-portal/corrective-actions/{scar}` — Get Corrective Action Request
- `GET /api/supplier-portal/corrective-actions/{scar}/documents/{document}/file` — Download Corrective Action File
- `PUT /api/supplier-portal/corrective-actions/{scar}/draft` — Save Corrective Action Draft
- `POST /api/supplier-portal/corrective-actions/{scar}/evidence` — Upload Corrective Action Evidence
- `DELETE /api/supplier-portal/corrective-actions/{scar}/evidence/{document}` — Delete Corrective Action Evidence
- `POST /api/supplier-portal/corrective-actions/{scar}/submit` — Submit Corrective Action Response

### Incidents
- `GET /api/v2/quality/incidents/{incident}/lots/{incidentLot}/dispositions` — Get Incident Lot Dispositions
- `POST /api/v2/quality/incidents/{incident}/lots/{incidentLot}/dispositions` — Execute Incident Lot Dispositions
- `POST /api/v2/quality/incidents/{incident}/lots/{incidentLot}/dispositions/{disposition}/retry` — Retry Incident Lot Disposition

### Merchandise Planning
- `GET /api/open-to-buy/vendor-budgets` — List Vendor Budgets For A Season
- `PUT /api/open-to-buy/vendor-budgets` — Update Vendor Budget
- `POST /api/open-to-buy/vendor-budgets/copy` — Copy Vendor Budgets From A Season
- `GET /api/open-to-buy/vendor-budgets/copy-preview` — Get Vendor Budget Copy Preview
- `GET /api/open-to-buy/vendor-budgets/settings` — Get Vendor Budget Settings
- `PUT /api/open-to-buy/vendor-budgets/settings` — Update Vendor Budget Settings

### Organization
- `GET /api/v2/product-types/duplicates` — List Possible Duplicate Product Types
- `DELETE /api/v2/product-types/{type}/aliases/{alias}` — Remove Product Type Alias

### Receiving Inspections
- `GET /api/v2/check-templates/receiving_inspection` — List Receiving Checklist Templates
- `POST /api/v2/check-templates/receiving_inspection` — Create Receiving Checklist Template
- `GET /api/v2/check-templates/receiving_inspection/meta` — Get Receiving Checklist Template Options
- `DELETE /api/v2/check-templates/receiving_inspection/{template}` — Delete Receiving Checklist Template
- `GET /api/v2/check-templates/receiving_inspection/{template}` — Get Receiving Checklist Template
- `PUT /api/v2/check-templates/receiving_inspection/{template}` — Update Receiving Checklist Template
- `POST /api/v2/check-templates/receiving_inspection/{template}/archive` — Archive Receiving Checklist Template
- `POST /api/v2/check-templates/receiving_inspection/{template}/publish` — Publish Receiving Checklist Template
- `POST /api/v2/check-templates/receiving_inspection/{template}/unarchive` — Unarchive Receiving Checklist Template
- `GET /api/v2/check-templates/receiving_inspection/{template}/versions` — List Receiving Checklist Template Versions

### Repairs & Warranty
- `GET /api/v2/check-templates/repair_inspection` — List Repair Inspection Templates
- `POST /api/v2/check-templates/repair_inspection` — Create Repair Inspection Template
- `GET /api/v2/check-templates/repair_inspection/meta` — Get Repair Inspection Template Options
- `DELETE /api/v2/check-templates/repair_inspection/{template}` — Delete Repair Inspection Template
- `GET /api/v2/check-templates/repair_inspection/{template}` — Get Repair Inspection Template
- `PUT /api/v2/check-templates/repair_inspection/{template}` — Update Repair Inspection Template
- `POST /api/v2/check-templates/repair_inspection/{template}/archive` — Archive Repair Inspection Template
- `POST /api/v2/check-templates/repair_inspection/{template}/publish` — Publish Repair Inspection Template
- `POST /api/v2/check-templates/repair_inspection/{template}/unarchive` — Unarchive Repair Inspection Template
- `GET /api/v2/check-templates/repair_inspection/{template}/versions` — List Repair Inspection Template Versions

## Changed

### Adjustments & Transfers
- `DELETE /api/inventory-adjustments/{inventory_adjustment}` — Delete Inventory Adjustment
  - new response code(s): `422`

### Checks
- `POST /api/v2/quality/checks/runs/{run}/items/{item}/photo` — Upload Check Run Photo
  - new response code(s): `409`

### Complaints
- `POST /api/v2/quality/complaints` — Log Complaint
  - new response code(s): `200`

## Deprecated

### Receiving Inspections
- `GET /api/receiving-checklists` — List Receiving Checklists
- `POST /api/receiving-checklists` — Create Receiving Checklist
- `DELETE /api/receiving-checklists/{checklist}` — Archive Receiving Checklist
- `GET /api/receiving-checklists/{checklist}` — Get Receiving Checklist
- `PUT /api/receiving-checklists/{checklist}` — Update Receiving Checklist

### Repairs & Warranty
- `GET /api/repairs/inspection-templates` — List Inspection Checklists
- `POST /api/repairs/inspection-templates` — Create Inspection Checklist
- `DELETE /api/repairs/inspection-templates/{template}` — Delete Inspection Checklist
- `GET /api/repairs/inspection-templates/{template}` — Get Inspection Checklist
- `PUT /api/repairs/inspection-templates/{template}` — Update Inspection Checklist
- `POST /api/repairs/inspection-templates/{template}/archive` — Archive Inspection Checklist
- `POST /api/repairs/inspection-templates/{template}/restore` — Restore Inspection Checklist

_Spec version 1.0.0 → 1.0.0._
