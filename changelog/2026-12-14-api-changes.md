---
title: API changes — 2026-12-14
description: This release includes 227 additions, 1 change.
authors: [product-team]
tags: [added, changed]
date: 2026-12-14
---

This release includes 227 additions, 1 change.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Amazon
- `GET /api/amazon/{integrationInstance}/draft-inbound-plans/{draftInboundPlan}/shipments/{planShipment}/box-map.csv` — Download Shipment Box Map CSV

### Customers
- `GET /api/v2/customers/dedup-decisions` — List Customer Not-Duplicate Decisions
- `DELETE /api/v2/customers/dedup-decisions/{decision}` — Delete Customer Not-Duplicate Decision
- `GET /api/v2/customers/duplicates` — List Customer Duplicates
- `GET /api/v2/customers/duplicates/summary` — Get Customer Duplicates Summary
- `GET /api/v2/customers/merge-logs` — List Customer Merge Logs

### Inspections
- `GET /api/supplier-portal/inspections` — List Inspections
- `GET /api/supplier-portal/inspections/needs-action-count` — Get Inspections Needing Action Count
- `GET /api/supplier-portal/inspections/{inspection}` — Get Inspection
- `GET /api/supplier-portal/inspections/{inspection}/documents/{document}` — Download Inspection Document
- `GET /api/v2/inspections` — List Inspections
- `GET /api/v2/inspections/checklists` — List Inspection Checklists
- `GET /api/v2/inspections/export` — Export Inspections
- `GET /api/v2/inspections/in-use` — Get Inspections In Use
- `GET /api/v2/inspections/photos/{document}` — Get Inspection Photo
- `GET /api/v2/inspections/{run}` — Get Inspection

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

### Lot Compliance
- `GET /api/v2/coa-extraction-settings` — Get COA Reading Settings
- `GET /api/v2/coa-extractions` — List COA Readings
- `DELETE /api/v2/coa-extractions/{coaExtraction}` — Delete COA Reading
- `GET /api/v2/coa-extractions/{coaExtraction}` — Get COA Reading
- `GET /api/v2/coa-extractions/{coaExtraction}/file` — Download COA Reading File

### Mirakl
- `GET /api/mirakl/instances` — List Mirakl Integration Instances
- `DELETE /api/mirakl/instances/{integrationInstance}` — Delete Mirakl Integration Instance
- `GET /api/mirakl/instances/{integrationInstance}` — Get Mirakl Integration Instance
- `GET /api/mirakl/instances/{integrationInstance}/activity-log` — List Mirakl Activity Log
- `GET /api/mirakl/instances/{integrationInstance}/carriers` — List Mirakl Carriers and Mappings
- `GET /api/mirakl/instances/{integrationInstance}/catalog/categories` — List Mirakl Catalog Categories
- `GET /api/mirakl/instances/{integrationInstance}/catalog/categories/{categoryCode}/attributes` — Get Mirakl Category Attributes
- `GET /api/mirakl/instances/{integrationInstance}/catalog/submissions` — List Mirakl Published Products
- `GET /api/mirakl/instances/{integrationInstance}/catalog/submissions/summary` — Get Mirakl Published Products Summary
- `GET /api/mirakl/instances/{integrationInstance}/catalog/submissions/{submission}` — Get Mirakl Published Product
- `GET /api/mirakl/instances/{integrationInstance}/catalog/summary` — Get Mirakl Catalog Summary
- `GET /api/mirakl/instances/{integrationInstance}/catalog/value-lists` — List Mirakl Value Lists
- `GET /api/mirakl/instances/{integrationInstance}/catalog/value-lists/{code}` — Get Mirakl Value List
- `GET /api/mirakl/instances/{integrationInstance}/customers` — List Mirakl Customers
- `GET /api/mirakl/instances/{integrationInstance}/dashboard` — Get Mirakl Dashboard
- `GET /api/mirakl/instances/{integrationInstance}/fulfillments` — List Mirakl Fulfillments
- `GET /api/mirakl/instances/{integrationInstance}/fulfillments/summary` — Mirakl Fulfillments Summary
- `GET /api/mirakl/instances/{integrationInstance}/fulfillments/{salesOrderFulfillment}/preflight` — Preview Mirakl Fulfillment Submission
- `GET /api/mirakl/instances/{integrationInstance}/inventory` — List Mirakl Inventory
- `GET /api/mirakl/instances/{integrationInstance}/inventory/summary` — Get Mirakl Inventory Summary
- `GET /api/mirakl/instances/{integrationInstance}/listings` — List Mirakl Listings
- `GET /api/mirakl/instances/{integrationInstance}/listings/export` — Export Mirakl Listings
- `GET /api/mirakl/instances/{integrationInstance}/listings/{listing}` — Get Mirakl Listing
- `DELETE /api/mirakl/instances/{integrationInstance}/listings/{listing}/map` — Unmap Mirakl Listing
- `GET /api/mirakl/instances/{integrationInstance}/listings/{listing}/orders` — List Mirakl Listing Orders
- `GET /api/mirakl/instances/{integrationInstance}/listings/{listing}/raw` — Get Mirakl Listing Raw Data
- `GET /api/mirakl/instances/{integrationInstance}/mappings` — Get Mirakl Field Mappings
- `GET /api/mirakl/instances/{integrationInstance}/messages/attachments/{attachmentId}` — Download Mirakl Message Attachment
- `GET /api/mirakl/instances/{integrationInstance}/messages/summary` — Get Mirakl Messages Summary
- `GET /api/mirakl/instances/{integrationInstance}/messages/threads` — List Mirakl Message Threads
- `GET /api/mirakl/instances/{integrationInstance}/messages/threads/{thread}` — Get Mirakl Message Thread
- `GET /api/mirakl/instances/{integrationInstance}/offer-imports` — List Mirakl Offer Imports
- `GET /api/mirakl/instances/{integrationInstance}/offer-imports/summary` — Get Mirakl Offer Imports Summary
- `GET /api/mirakl/instances/{integrationInstance}/offer-imports/{offerImport}` — Get Mirakl Offer Import
- `GET /api/mirakl/instances/{integrationInstance}/offer-imports/{offerImport}/reports/{report}` — Download Mirakl Product Import Report
- `GET /api/mirakl/instances/{integrationInstance}/orders` — List Mirakl Orders
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}` — Get Mirakl Order
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/activity-log` — List Mirakl Order Activity
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/payout-lines` — List Mirakl Order Payout Lines
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/raw` — Get Mirakl Order Raw Data
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/returns` — List Mirakl Order Returns
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/shipments` — List Mirakl Order Shipments
- `DELETE /api/mirakl/instances/{integrationInstance}/orders/{order}/sku-order` — Delete SKU Order of Mirakl Order
- `GET /api/mirakl/instances/{integrationInstance}/orders/{order}/threads` — List Mirakl Order Message Threads
- `GET /api/mirakl/instances/{integrationInstance}/payout-finance-settings` — Get Mirakl Payout Finance Settings
- `GET /api/mirakl/instances/{integrationInstance}/payout-mapping-groups` — List Mirakl Payout Mapping Groups
- `DELETE /api/mirakl/instances/{integrationInstance}/payout-mapping-groups/{payoutMappingGroup}` — Delete Mirakl Payout Mapping Group
- `GET /api/mirakl/instances/{integrationInstance}/payout-transactions` — List Mirakl Payout Transactions
- `GET /api/mirakl/instances/{integrationInstance}/payout-transactions/filter-options` — Get Mirakl Payout Transaction Filter Options
- `GET /api/mirakl/instances/{integrationInstance}/payout-transactions/summary` — Get Mirakl Payout Transaction Summary
- `GET /api/mirakl/instances/{integrationInstance}/payout-type-mappings` — List Mirakl Payout Type Mappings
- `GET /api/mirakl/instances/{integrationInstance}/payout-type-mappings/export` — Export Mirakl Payout Type Mappings
- `GET /api/mirakl/instances/{integrationInstance}/payout-type-mappings/lookups` — Get Mirakl Payout Type Mapping Lookups
- `GET /api/mirakl/instances/{integrationInstance}/payouts` — List Mirakl Payouts
- `GET /api/mirakl/instances/{integrationInstance}/payouts/filter-options` — Get Mirakl Payout Filter Options
- `GET /api/mirakl/instances/{integrationInstance}/payouts/summary` — Get Mirakl Payout Summary
- `GET /api/mirakl/instances/{integrationInstance}/payouts/{payout}` — Get Mirakl Payout
- `GET /api/mirakl/instances/{integrationInstance}/payouts/{payout}/documents/{documentId}/download` — Download Mirakl Payout Document
- `GET /api/mirakl/instances/{integrationInstance}/reasons` — List Mirakl Reason Codes
- `GET /api/mirakl/instances/{integrationInstance}/returns` — List Mirakl Returns
- `GET /api/mirakl/instances/{integrationInstance}/returns/summary` — Get Mirakl Returns Summary
- `GET /api/mirakl/instances/{integrationInstance}/returns/{return}` — Get Mirakl Return
- `GET /api/mirakl/instances/{integrationInstance}/shipping-types` — List Mirakl Shipping Types
- `GET /api/mirakl/operators` — List Mirakl Operators
- `GET /api/mirakl/payout-mapping-groups` — List Mirakl Payout Mapping Groups (All Instances)
- `DELETE /api/mirakl/payout-mapping-groups/{payoutMappingGroup}` — Delete Mirakl Payout Mapping Group (All Instances)

### Pre-shipment Inspections
- `DELETE /api/v2/quality/pre-shipment-inspections/requirements/{requirement}` — Delete Pre-shipment Inspection Requirement

_…plus 127 more (see the API reference)._

## Changed

### Lot Compliance
- `PUT /api/v2/fifo-layers/{fifoLayer}/coa-results` — Record Lot COA Results
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
