---
title: API changes — 2026-12-17
description: This release includes 101 additions, 9 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-17
---

This release includes 101 additions, 9 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Audits
- `POST /api/v2/quality/audits/internal/runs/{run}/results/{result}/entries/{entry}/photos` — Upload Internal Audit Entry Photo
- `DELETE /api/v2/quality/audits/internal/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Internal Audit Worksheet Sign-off
- `POST /api/v2/quality/audits/internal/runs/{run}/results/{result}/entries/{entry}/sign` — Sign Internal Audit Worksheet Field

### Checks
- `POST /api/v2/check-readings/lookup` — Look Up Check Readings
- `GET /api/v2/check-results/{result}/history` — Get Check Answer History
- `POST /api/v2/floor/checks/runs/{run}/results/{result}/entries/{entry}/photos` — Upload Floor Check Entry Photo
- `DELETE /api/v2/floor/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Floor Check Worksheet Sign-off
- `POST /api/v2/floor/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Sign Floor Check Worksheet Field
- `POST /api/v2/quality/checks/runs/{run}/results/{result}/entries/{entry}/photos` — Upload Check Run Entry Photo
- `DELETE /api/v2/quality/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Check Run Worksheet Sign-off
- `POST /api/v2/quality/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Sign Check Run Worksheet Field
- `POST /api/v2/quality/checks/template-references` — Upload Check Template Reference Image

### Costing
- `POST /api/cost-entries/{costEntry}/allocate/category/{category}` — Allocate Cost Entry to Category

### Custom Report Builder
- `PUT /api/custom-reports/{customReport}/feed` — Publish Custom Report To Feed
- `GET /api/odata/pbids` — Download Power BI Data Source File
- `GET /api/odata/settings` — Get Power BI Feed Settings
- `GET /api/odata/starter-report` — Download Power BI Starter Report
- `GET /odata/v1` — Get OData Service Document
- `GET /odata/v1/$metadata` — Get OData Metadata
- `GET /odata/v1/SalesOrderLines` — List OData Sales Order Lines

### Customers
- `GET /api/tax-exemption-certificates/options` — Get Tax Exemption Certificate Options

### Floor Work Steps
- `GET /api/v2/floor/steps/runs/{run}` — Get Work Step Check Run
- `GET /api/v2/floor/steps/runs/{run}/photos/{document}` — Get Work Step Check Photo
- `POST /api/v2/floor/steps/runs/{run}/results/{result}/entries/{entry}/photos` — Upload Work Step Check Entry Photo
- `DELETE /api/v2/floor/steps/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Work Step Check Worksheet Sign-off
- `POST /api/v2/floor/steps/runs/{run}/results/{result}/entries/{entry}/sign` — Sign Work Step Check Worksheet Field
- `GET /api/v2/floor/steps/work-centers` — List Work Step Work Centers

### Fulfillment Orders
- `GET /api/v2/check-templates/sales_fulfillment` — List Delivery Checklist Templates
- `POST /api/v2/check-templates/sales_fulfillment` — Create Delivery Checklist Template
- `GET /api/v2/check-templates/sales_fulfillment/meta` — Get Delivery Checklist Template Options
- `DELETE /api/v2/check-templates/sales_fulfillment/{template}` — Delete Delivery Checklist Template
- `GET /api/v2/check-templates/sales_fulfillment/{template}` — Get Delivery Checklist Template
- `POST /api/v2/check-templates/sales_fulfillment/{template}/archive` — Archive Delivery Checklist Template
- `POST /api/v2/check-templates/sales_fulfillment/{template}/publish` — Publish Delivery Checklist Template
- `POST /api/v2/check-templates/sales_fulfillment/{template}/unarchive` — Unarchive Delivery Checklist Template
- `GET /api/v2/check-templates/sales_fulfillment/{template}/versions` — List Delivery Checklist Template Versions
- `GET /api/v2/fulfillment-orders/{fulfillmentOrder}/delivery-checks` — List Fulfillment Order Delivery Checks
- `GET /api/v2/fulfillment-orders/{fulfillmentOrder}/delivery-checks/preview` — Preview Fulfillment Order Delivery Checks
- `POST /api/v2/fulfillment-orders/{fulfillmentOrder}/delivery-checks/{template}/release` — Release Fulfillment Order Delivery Check
- `POST /api/v2/fulfillment-orders/{fulfillmentOrder}/delivery-checks/{template}/start` — Start Fulfillment Order Delivery Check

### Hub
- `POST /api/v2/e-sign/badge-lookup` — Look Up Signing Badge (Any Check)
- `POST /api/v2/e-sign/first-pin` — Set First Worker PIN With Badge (Any Check)

### Inspections
- `POST /api/v2/inspections/{run}/results/{result}/entries/{entry}/photos` — Upload Inspection Entry Photo
- `DELETE /api/v2/inspections/{run}/results/{result}/entries/{entry}/sign` — Clear Inspection Worksheet Sign-off
- `POST /api/v2/inspections/{run}/results/{result}/entries/{entry}/sign` — Sign Inspection Worksheet Field

### Inventory Intelligence
- `GET /api/v2/cash-flow/settings` — Get Cash Flow Settings
- `PUT /api/v2/cash-flow/settings` — Update Cash Flow Settings

### Ledger (Accounting v2)
- `DELETE /api/ledger/close/periods/{period}/fx-revaluation` — Undo FX Revaluation
- `GET /api/ledger/close/periods/{period}/fx-revaluation` — Get FX Revaluation
- `POST /api/ledger/close/periods/{period}/fx-revaluation` — Post FX Revaluation

### Products
- `GET /api/products/tax-rates` — Get Product Tax Rates

### QuickBooks Online
- `GET /api/qbo/term-mappings` — List Payment Term Mappings
- `GET /api/qbo/term-mappings/available-terms` — Get Available QuickBooks Terms
- `POST /api/qbo/term-mappings/bulk-update` — Bulk Update Payment Term Mappings
- `POST /api/qbo/term-mappings/refresh` — Refresh QuickBooks Terms

### Quotes
- `DELETE /api/quotes/{quote}/tax-relief` — Charge Tax on Quote Again
- `GET /api/quotes/{quote}/tax-relief` — Get Quote Tax Relief
- `POST /api/quotes/{quote}/tax-relief` — Exempt Quote from Tax
- `GET /api/quotes/{quote}/tax-relief/file` — Download Quote Tax Relief File
- `POST /api/quotes/{quote}/tax-relief/preview` — Preview Quote Tax Relief
- `PUT /api/quotes/{quote}/tax-relief/rates` — Set Quote Tax Relief Rates

### Receiving Inspections
- `POST /api/v2/check-templates/receiving_inspection/template-references` — Upload Receiving Checklist Reference Image

### Repairs & Warranty
- `POST /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/photos` — Upload Repair Inspection Entry Photo
- `DELETE /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/sign` — Clear Repair Inspection Worksheet Sign-off
- `POST /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/sign` — Sign Repair Inspection Worksheet Field
- `POST /api/v2/check-templates/repair_inspection/template-references` — Upload Repair Inspection Reference Image

### Reporting
- `GET /api/marketing-budget/export` — Export Marketing Budget
- `POST /api/marketing-budget/import` — Import Marketing Budget
- `GET /api/marketing-budget/lines` — Get Marketing Budget
- `PUT /api/marketing-budget/lines` — Save Marketing Budget Lines
- `GET /api/marketing-budget/pnl` — Get Marketing P&L
- `GET /api/marketing-budget/pnl/drilldown` — Get Marketing P&L Drilldown
- `POST /api/marketing-budget/seed` — Seed Marketing Budget Row
- `GET /api/marketing-budget/types/{costEntryType}/impact` — Get Marketing Type Impact
- `DELETE /api/reporting/suppliers/company/targets/{year}/{month}` — Clear Company Purchasing Budget Month
- `GET /api/reporting/suppliers/targets` — Get Purchasing Targets Matrix
- `PUT /api/reporting/suppliers/targets` — Save Purchasing Targets
- `POST /api/reporting/suppliers/targets/seed` — Preview Purchasing Target Seed
- `GET /api/reporting/suppliers/targets/settings` — Get Purchasing Target Settings
- `PUT /api/reporting/suppliers/targets/settings` — Update Purchasing Target Settings
- `GET /api/reporting/suppliers/{supplier}/targets/purchase-orders` — List Supplier Purchasing Target Purchase Orders
- `GET /api/reporting/suppliers/{supplier}/targets/summary` — Get Supplier Purchasing Target Summary
- `DELETE /api/reporting/suppliers/{supplier}/targets/{year}/{month}` — Clear Supplier Purchasing Target
- `PUT /api/sales-targets` — Save Sales Targets
- `GET /api/sales-targets/matrix` — Get Sales Targets Matrix
- `GET /api/sales-targets/performance` — Get Sales Target Performance
- `POST /api/sales-targets/seed` — Seed Sales Targets
- `POST /api/v2/exports/marketing-pnl` — Export Marketing P&L
- `GET /api/v2/reports/fx-gains-losses` — List Exchange Gains and Losses Entries
- `GET /api/v2/reports/fx-gains-losses/export` — Export Exchange Gains and Losses
- `GET /api/v2/reports/fx-gains-losses/summary` — Get Exchange Gains and Losses Summary

### Sales Orders
- `DELETE /api/sales-orders/{salesOrder}/tax-relief` — Charge Tax on Sales Order Again
- `GET /api/sales-orders/{salesOrder}/tax-relief` — Get Sales Order Tax Relief
- `POST /api/sales-orders/{salesOrder}/tax-relief` — Exempt Sales Order from Tax
- `GET /api/sales-orders/{salesOrder}/tax-relief/file` — Download Sales Order Tax Relief File
- `POST /api/sales-orders/{salesOrder}/tax-relief/preview` — Preview Sales Order Tax Relief
- `PUT /api/sales-orders/{salesOrder}/tax-relief/rates` — Set Sales Order Tax Relief Rates
- `GET /api/v2/sales-orders/{salesOrder}/delivery-checks` — List Sales Order Delivery Checks

### Sensors
- `GET /api/v2/quality/sensors/devices/{device}/check-items` — List Sensor Check Questions

### Work Step Checks
- `GET /api/v2/manufacturing-orders/{manufacturingOrder}/step-checks` — List Manufacturing Order Step Checks

_…plus 1 more (see the API reference)._

## Changed

### Etsy
- `POST /api/etsy/instances/{integrationInstance}/fulfillments/{salesOrderFulfillment}/submit` — Send Etsy Fulfillment Tracking
  - new response code(s): `409`
- `POST /api/etsy/instances/{integrationInstance}/orders/{receipt}/submit-tracking` — Submit Etsy Order Tracking
  - new response code(s): `409`

### Floor Work Steps
- `POST /api/v2/floor/steps/{moOperation}/start` — Start Work Step
  - new response code(s): `409`

### Inspections
- `POST /api/v2/inspections/{run}/amend` — Amend Inspection
  - new response code(s): `409`

### Inventory Intelligence
- `GET /api/v2/cash-flow/month` — Get Cash Flow Month
  - new response code(s): `422`
- `GET /api/v2/cash-flow/projection` — Get Cash Flow Projection
  - new response code(s): `422`

### MO Operations
- `POST /api/manufacturing/mo-operations/{moOperation}/start` — Start Operation Timer
  - new response code(s): `409`

### Sales Rep Targets
- `DELETE /api/sales-rep-targets/{salesRepTarget}` — Delete Sales Rep Target
  - new response code(s): `422`

### Work Step Checks
- `POST /api/v2/manufacturing-orders/{manufacturingOrder}/output-hold/release` — Release Output Hold
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
