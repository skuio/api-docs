---
title: API changes — 2026-12-06
description: This release includes 154 additions.
authors: [product-team]
tags: [added]
date: 2026-12-06
---

This release includes 154 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### A2X
- `POST /api/a2x/accounts/{account}/cogs-confirm` — Confirm A2X COGS Off
- `GET /api/a2x/cost-pushes/{push}` — Get A2X Cost Push
- `GET /api/a2x/cost-pushes/{push}/lines` — List A2X Cost Push Lines
- `GET /api/a2x/instances` — List A2X Connections
- `POST /api/a2x/instances` — Connect A2X
- `DELETE /api/a2x/instances/{instance}` — Disconnect A2X
- `GET /api/a2x/instances/{instance}` — Get A2X Connection
- `GET /api/a2x/instances/{instance}/accounts` — List A2X Accounts
- `POST /api/a2x/instances/{instance}/accounts/preview` — Preview A2X Account Mappings
- `GET /api/a2x/instances/{instance}/cost-push/preview` — Preview A2X Cost Push
- `GET /api/a2x/instances/{instance}/cost-pushes` — List A2X Cost Pushes
- `POST /api/a2x/instances/{instance}/cost-pushes` — Start A2X Cost Push
- `GET /api/a2x/instances/{instance}/gl-account-maps` — List A2X GL Account Maps
- `GET /api/a2x/instances/{instance}/health-summary` — Get A2X Health Summary
- `GET /api/a2x/instances/{instance}/history` — Get A2X Revenue History
- `POST /api/a2x/instances/{instance}/history-import` — Import A2X History
- `GET /api/a2x/instances/{instance}/order-coverage` — List A2X Orders Missing in SKU.io
- `GET /api/a2x/instances/{instance}/reconciliations` — List A2X Reconciliations
- `POST /api/a2x/instances/{instance}/reconciliations/refresh` — Refresh A2X Reconciliations
- `PATCH /api/a2x/instances/{instance}/settings` — Update A2X Settings
- `GET /api/a2x/instances/{instance}/settlements` — List A2X Settlement Reconciliation Rows
- `POST /api/a2x/instances/{instance}/settlements/refresh` — Refresh A2X Settlements
- `GET /api/a2x/instances/{instance}/subledger` — Get A2X Subledger Status
- `POST /api/a2x/instances/{instance}/test` — Test A2X Connection
- `GET /api/a2x/instances/{instance}/tracking-suggestions` — List A2X Tracking Suggestions
- `GET /api/a2x/reconciliations/{reconciliation}` — Get A2X Reconciliation
- `GET /api/a2x/reconciliations/{reconciliation}/export` — Export A2X Reconciliation Lines
- `GET /api/a2x/reconciliations/{reconciliation}/lines` — List A2X Reconciliation Lines

### Amazon
- `POST /api/amazon/{integrationInstance}/inbound/shipments/{shipment}/correct-and-process` — Correct and Process Inbound
- `GET /api/amazon/{integrationInstance}/inbound/shipments/{shipment}/correct-and-process-preview` — Preview Correct and Process Inbound
- `GET /api/amazon/{integrationInstance}/virtual-bundles/bundle-drafts/fba-available` — Get FBA Stock for Bundle Draft Components

### Authorization Links
- `GET /api/integration-authorization-links` — List Authorization Links
- `GET /api/integration-authorization-links/{integrationAuthorizationLink}` — Get Authorization Link

### BOMs
- `PATCH /api/manufacturing/boms/{bom}/component-lines/{bomComponentLine}/packaging` — Update BOM Component Line Packaging
- `GET /api/manufacturing/boms/{bom}/cost-sheet` — Get BOM Cost Sheet

### Channel Order History
- `GET /api/v2/integration-instances/{integrationInstance}/order-history/open-orders/ignored` — List Ignored Open Pre-Start Orders

### Customers
- `DELETE /api/customers/{customer}/shelf-life-rules` — Bulk Delete Customer Shelf Life Rules
- `GET /api/customers/{customer}/shelf-life-rules` — List Customer Shelf Life Rules
- `POST /api/customers/{customer}/shelf-life-rules` — Create Customer Shelf Life Rule
- `GET /api/customers/{customer}/shelf-life-rules/default` — Get Customer Default Shelf Life Rule
- `DELETE /api/customers/{customer}/shelf-life-rules/{rule}` — Delete Customer Shelf Life Rule

### Fulfillments
- `GET /api/v2/labels/sales-order-fulfillments/{salesOrderFulfillment}` — Get Shipment Label Items

### Growing Locations
- `GET /api/growing-locations` — List Growing Locations
- `POST /api/growing-locations` — Create Growing Location
- `GET /api/growing-locations/export` — Export Growing Locations
- `GET /api/growing-locations/options` — List Growing Location Options
- `DELETE /api/growing-locations/{growingLocation}` — Delete Growing Location
- `GET /api/growing-locations/{growingLocation}` — Get Growing Location

### Harvest Receipts
- `GET /api/harvest-receipts` — List Harvest Receipts
- `GET /api/harvest-receipts/export` — Export Harvest Receipts
- `GET /api/harvest-receipts/settings` — Get Harvest Settings
- `GET /api/harvest-receipts/{harvestReceipt}` — Get Harvest Receipt
- `PATCH /api/harvest-receipts/{harvestReceipt}` — Update Harvest Receipt

### Lot Genealogy
- `GET /api/manufacturing/lot-genealogy/by-growing-location` — Trace by Growing Location
- `GET /api/manufacturing/lot-genealogy/by-growing-location/affected-sales-orders` — List Affected Sales Orders by Growing Location
- `GET /api/manufacturing/lot-genealogy/by-growing-location/affected-sales-orders/export` — Export Affected Sales Orders by Growing Location

### Manufacturing Orders
- `GET /api/v2/labels/production-iterations/{moProductionIteration}` — Get Production Run Label Items

### Mercury
- `DELETE /api/mercury/instances/{instance}/payment-token` — Remove Mercury Payment Token

### Products
- `GET /api/products/{product}/traceability-settings` — Get Product Food Traceability Settings
- `GET /api/v2/products/{product}/label-profile` — Get Product Label Details

### Recalls
- `GET /api/v2/recall-cases/{recallCase}/evidence` — Download Recall Case Evidence Pack

### Receiving Inspections
- `GET /api/purchase-orders/{purchaseOrder}/receiving-checklists` — Get Purchase Order Receiving Checklists
- `GET /api/receiving-checklists` — List Receiving Checklists
- `DELETE /api/receiving-checklists/{checklist}` — Archive Receiving Checklist
- `GET /api/receiving-checklists/{checklist}` — Get Receiving Checklist
- `GET /api/receiving-inspections` — List Receiving Inspection Lines
- `GET /api/receiving-inspections/export` — Export Receiving Inspections
- `GET /api/receiving-inspections/in-use` — Receiving Inspection In Use
- `GET /api/receiving-inspections/photos/{document}` — Get Receiving Inspection Photo
- `DELETE /api/receiving-inspections/{inspection}` — Discard Receiving Inspection
- `GET /api/receiving-inspections/{inspection}` — Get Receiving Inspection
- `GET /api/v2/fifo-layers/{fifoLayer}/receiving-inspection` — Get Lot Receiving Inspection
- `GET /api/v2/products/{product}/receiving-checklist` — Get Product Receiving Checklist

### Reporting
- `GET /api/reports/yield-shrink` — List Yield & Shrink Rows
- `GET /api/reports/yield-shrink/export` — Export Yield & Shrink
- `GET /api/reports/yield-shrink/summary` — Get Yield & Shrink Summary

### Surpass
- `GET /api/surpass/integrations` — List Surpass Connections
- `DELETE /api/surpass/integrations/{instance}` — Delete Surpass Connection
- `GET /api/surpass/integrations/{instance}` — Get Surpass Connection
- `GET /api/surpass/integrations/{instance}/documents` — List Surpass Documents
- `GET /api/surpass/integrations/{instance}/documents/counts` — Count Surpass Documents
- `GET /api/surpass/integrations/{instance}/documents/{document}` — Get Surpass Document
- `GET /api/surpass/integrations/{instance}/documents/{document}/download` — Download Surpass Document
- `GET /api/surpass/integrations/{instance}/health` — Get Surpass Connection Health
- `DELETE /api/surpass/integrations/{instance}/item-mappings` — Bulk Delete Surpass Item Mappings
- `GET /api/surpass/integrations/{instance}/item-mappings` — List Surpass Item Mappings
- `GET /api/surpass/integrations/{instance}/item-mappings/customers` — List Surpass Item Mapping Customers
- `DELETE /api/surpass/integrations/{instance}/item-mappings/{mapping}` — Delete Surpass Item Mapping
- `GET /api/surpass/integrations/{instance}/items` — List Surpass Partner Items
- `GET /api/surpass/integrations/{instance}/items/unmapped-counts` — Count Unmapped Surpass Items
- `GET /api/surpass/integrations/{instance}/orders` — List Surpass Purchase Orders
- `GET /api/surpass/integrations/{instance}/orders/counts` — Count Surpass Purchase Orders
- `GET /api/surpass/integrations/{instance}/orders/{purchaseOrder}` — Get Surpass Purchase Order
- `GET /api/surpass/integrations/{instance}/partners` — List Surpass Trading Partners

### Traceability Events
- `GET /api/traceability/config` — Get Traceability Config
- `GET /api/traceability/events` — List Traceability Events
- `GET /api/traceability/events/export` — Export Traceability Events
- `DELETE /api/traceability/lot-codes` — Reset Traceability Lot Code
- `GET /api/traceability/lot-codes` — Get Traceability Lot Code
- `GET /api/traceability/sfcr` — Get SFCR Record

_…plus 54 more (see the API reference)._

_Spec version 1.0.0 → 1.0.0._
