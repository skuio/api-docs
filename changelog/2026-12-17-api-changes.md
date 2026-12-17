---
title: API changes — 2026-12-17
description: This release includes 53 additions, 5 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-17
---

This release includes 53 additions, 5 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Checks
- `POST /api/v2/check-readings/lookup` — Look Up Check Readings
- `GET /api/v2/check-results/{result}/history` — Get Check Answer History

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

### Inventory Intelligence
- `GET /api/v2/cash-flow/settings` — Get Cash Flow Settings
- `PUT /api/v2/cash-flow/settings` — Update Cash Flow Settings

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

### Sales Orders
- `DELETE /api/sales-orders/{salesOrder}/tax-relief` — Charge Tax on Sales Order Again
- `GET /api/sales-orders/{salesOrder}/tax-relief` — Get Sales Order Tax Relief
- `POST /api/sales-orders/{salesOrder}/tax-relief` — Exempt Sales Order from Tax
- `GET /api/sales-orders/{salesOrder}/tax-relief/file` — Download Sales Order Tax Relief File
- `POST /api/sales-orders/{salesOrder}/tax-relief/preview` — Preview Sales Order Tax Relief
- `PUT /api/sales-orders/{salesOrder}/tax-relief/rates` — Set Sales Order Tax Relief Rates

### Sensors
- `GET /api/v2/quality/sensors/devices/{device}/check-items` — List Sensor Check Questions

## Changed

### Etsy
- `POST /api/etsy/instances/{integrationInstance}/fulfillments/{salesOrderFulfillment}/submit` — Send Etsy Fulfillment Tracking
  - new response code(s): `409`
- `POST /api/etsy/instances/{integrationInstance}/orders/{receipt}/submit-tracking` — Submit Etsy Order Tracking
  - new response code(s): `409`

### Inventory Intelligence
- `GET /api/v2/cash-flow/month` — Get Cash Flow Month
  - new response code(s): `422`
- `GET /api/v2/cash-flow/projection` — Get Cash Flow Projection
  - new response code(s): `422`

### Sales Rep Targets
- `DELETE /api/sales-rep-targets/{salesRepTarget}` — Delete Sales Rep Target
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
