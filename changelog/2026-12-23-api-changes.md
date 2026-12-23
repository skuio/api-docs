---
title: API changes — 2026-12-23
description: This release includes 39 additions.
authors: [product-team]
tags: [added]
date: 2026-12-23
---

This release includes 39 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Adjustments & Transfers
- `GET /api/warehouse-transfers/{warehouseTransfer}/management-costs` — List Warehouse Transfer Management Costs
- `POST /api/warehouse-transfers/{warehouseTransfer}/management-costs` — Create Warehouse Transfer Management Cost
- `POST /api/warehouse-transfers/{warehouseTransfer}/management-costs/preview` — Preview Warehouse Transfer Management Cost

### AI Price Recommendations
- `GET /api/v2/ai-pricing/recommendations` — List AI Price Recommendations
- `POST /api/v2/ai-pricing/recommendations/bulk-decide` — Bulk Decide AI Price Recommendations
- `GET /api/v2/ai-pricing/recommendations/summary` — Get AI Price Recommendation Summary
- `GET /api/v2/ai-pricing/recommendations/{recommendation}` — Get AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/approve` — Approve AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/reject` — Reject AI Price Recommendation
- `POST /api/v2/ai-pricing/recommendations/{recommendation}/revert` — Revert AI Price Recommendation
- `GET /api/v2/ai-pricing/runs` — List AI Pricing Runs
- `GET /api/v2/ai-pricing/strategies` — List AI Pricing Strategies
- `GET /api/v2/ai-pricing/strategies/{integrationInstance}` — Get AI Pricing Strategy
- `PUT /api/v2/ai-pricing/strategies/{integrationInstance}` — Save AI Pricing Strategy
- `PUT /api/v2/ai-pricing/strategies/{integrationInstance}/listings` — Replace AI Pricing Strategy Listings
- `POST /api/v2/ai-pricing/strategies/{integrationInstance}/run` — Start AI Pricing Run

### Amazon
- `GET /api/amazon/unified/awd/re-anchor/holds` — List Held AWD Departures
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/keep` — Keep AWD Re-anchor Write-down
- `POST /api/amazon/unified/awd/re-anchor/holds/{hold}/release` — Deduct Held AWD Departure

### Costing
- `POST /api/cost-entries/{costEntry}/allocate/warehouse/{warehouse}` — Allocate Cost Entry to Location
- `GET /api/management-cost-rates` — List Management Cost Rates
- `POST /api/management-cost-rates` — Create Management Cost Rate
- `DELETE /api/management-cost-rates/{managementCostRate}` — Delete Management Cost Rate
- `GET /api/management-cost-rates/{managementCostRate}` — Get Management Cost Rate
- `PUT /api/management-cost-rates/{managementCostRate}` — Update Management Cost Rate
- `POST /api/management-cost-rates/{managementCostRate}/archive` — Archive Management Cost Rate
- `POST /api/management-cost-rates/{managementCostRate}/unarchive` — Unarchive Management Cost Rate

### Ledger (Accounting v2)
- `POST /api/ledger/reconciliation/import-document` — Import Provider Invoice as Sales Order
- `GET /api/ledger/reconciliation/import-preview` — Preview Provider Invoice Import

### Purchase Orders
- `GET /api/purchase-order-lines/{purchase_order_line}/short-close-events` — List PO Line Short-Closes
- `GET /api/purchase-orders/{purchase_order}/bill-deliveries` — List Purchase Order Bill Deliveries
- `GET /api/purchase-orders/{purchase_order}/freight-weight-basis` — Get Purchase Order Freight Weight Basis
- `POST /api/purchase-orders/{purchase_order}/freight-weight-basis` — Apply Converted Freight Weights to Purchase Order
- `POST /api/purchase-orders/{purchase_order}/receiving-costs` — Get PO Receiving Costs
- `GET /api/supplier-portal/purchase-orders/{purchaseOrder}/revisions/{revision}/pdf` — Download Purchase Order Revision PDF

### Reporting
- `GET /api/reporting/contribution-margin/by-warehouse` — Get Contribution Margin by Location

### Sales Orders
- `GET /api/sales-orders/{salesOrder}/charge-weight-basis` — Get Sales Order Charge Weight Basis
- `POST /api/sales-orders/{salesOrder}/charge-weight-basis` — Apply Converted Charge Weights to Sales Order

### Team
- `GET /api/supplier-portal/users/roles` — List Portal Roles

_Spec version 1.0.0 → 1.0.0._
