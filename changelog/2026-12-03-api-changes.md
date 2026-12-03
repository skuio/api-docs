---
title: API changes — 2026-12-03
description: This release includes 40 additions, 1 change, 33 removals. 33 breaking changes — action required.
authors: [product-team]
tags: [added, changed, removed, breaking]
date: 2026-12-03
---

This release includes 40 additions, 1 change, 33 removals. 33 breaking changes — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Removed endpoints

#### BigCommerce
- **Removed** `GET /api/big-commerce/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date Orders
- **Removed** `POST /api/big-commerce/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Orders
- **Removed** `GET /api/big-commerce/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date Orders

#### eBay
- **Removed** `GET /api/ebay/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date eBay Orders
- **Removed** `POST /api/ebay/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date eBay Orders
- **Removed** `GET /api/ebay/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date eBay Orders

#### Etsy
- **Removed** `GET /api/etsy/instances/{integrationInstance}/orders/pre-start-date` — Query Pre-Start-Date Etsy Orders
- **Removed** `POST /api/etsy/instances/{integrationInstance}/orders/pre-start-date/import` — Import Pre-Start-Date Etsy Orders

#### Faire
- **Removed** `GET /api/faire/instances/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date Orders
- **Removed** `POST /api/faire/instances/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Orders

#### NuORDER
- **Removed** `GET /api/nuorder/instances/{integrationInstance}/orders/pre-start-date` — Query NuORDER Pre-Start-Date Orders
- **Removed** `POST /api/nuorder/instances/{integrationInstance}/orders/pre-start-date/import` — Import NuORDER Pre-Start-Date Orders

#### Orders
- **Removed** `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/orders/import-pre-start-date` — Pre-Start-Date Orders — Import
- **Removed** `POST /api/magento2/integration-instances/{magento2IntegrationInstance}/orders/pre-start-date-search` — Pre-Start-Date Orders — Search Specific Order

#### Reporting
- **Removed** `GET /api/reports/factory-packaging-reconciliation` — Get Factory Packaging Reconciliation
- **Removed** `GET /api/reports/factory-packaging-reconciliation/drilldown` — Get Factory Packaging Reconciliation Drilldown

#### Shopify
- **Removed** `GET /api/shopify/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date Orders
- **Removed** `POST /api/shopify/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Orders
- **Removed** `GET /api/shopify/{integrationInstance}/pre-start-date-orders/results/{trackedJobLogId}` — Get Pre-Start-Date Order Search Results
- **Removed** `GET /api/shopify/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date Orders
- **Removed** `POST /api/shopify/{integrationInstance}/pre-start-date-orders/search-all` — Search All Pre-Start-Date Orders (Async)

#### Temu
- **Removed** `GET /api/temu/{integrationInstance}/pre-start-date-orders` — Query Pre-Start-Date Orders
- **Removed** `POST /api/temu/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Orders
- **Removed** `GET /api/temu/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date Order

#### TikTok Shop
- **Removed** `GET /api/tiktok-shop/integration-instances/{integration_instance_id}/pre-start-date-orders` — Query Pre-Start-Date Orders
- **Removed** `POST /api/tiktok-shop/integration-instances/{integration_instance_id}/pre-start-date-orders/import` — Import Pre-Start-Date Orders
- **Removed** `GET /api/tiktok-shop/integration-instances/{integration_instance_id}/pre-start-date-orders/search` — Search Pre-Start-Date Orders

#### Walmart
- **Removed** `GET /api/walmart/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date Walmart Orders
- **Removed** `POST /api/walmart/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Walmart Orders
- **Removed** `GET /api/walmart/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date Walmart Orders

#### WooCommerce
- **Removed** `GET /api/woo-commerce/{integrationInstance}/pre-start-date-orders` — List Pre-Start-Date Orders
- **Removed** `POST /api/woo-commerce/{integrationInstance}/pre-start-date-orders/import` — Import Pre-Start-Date Orders
- **Removed** `GET /api/woo-commerce/{integrationInstance}/pre-start-date-orders/search` — Search Pre-Start-Date Orders

## Added

### Accounting
- `POST /api/accounting/contractor-inventory-reclass` — Post Contractor Inventory Reclassification
- `GET /api/accounting/contractor-inventory-reclass/preview` — Preview Contractor Inventory Reclassification

### Channel Order History
- `GET /api/v2/integration-instances/{integrationInstance}/order-history` — Get Order History Summary
- `GET /api/v2/integration-instances/{integrationInstance}/order-history/open-orders` — List Open Pre-Start Orders
- `POST /api/v2/integration-instances/{integrationInstance}/order-history/open-orders/scan` — Scan Open Pre-Start Orders
- `GET /api/v2/integration-instances/{integrationInstance}/order-history/quote` — Get Order History Quote
- `GET /api/v2/integration-instances/{integrationInstance}/order-history/runs` — List Order History Runs
- `POST /api/v2/integration-instances/{integrationInstance}/order-history/runs` — Start Order History Run

### Contractor Supply
- `GET /api/manufacturing/contractor-supply/components` — Get Contractor Components for Manufacturing Order
- `GET /api/manufacturing/contractor-supply/leftovers` — Get Contractor Leftovers for Manufacturing Order
- `GET /api/manufacturing/contractor-supply/needs` — Get Contractor Supply Needs
- `POST /api/manufacturing/contractor-supply/return` — Return Components from Contractor
- `POST /api/manufacturing/contractor-supply/send` — Send Components to Contractor
- `POST /api/manufacturing/contractor-supply/write-off` — Write Off Contractor Leftovers

### Contractors
- `DELETE /api/manufacturing/contractor-counts/{contractorStockCount}` — Delete Contractor Stock Count
- `GET /api/manufacturing/contractor-counts/{contractorStockCount}` — Get Contractor Stock Count
- `PUT /api/manufacturing/contractor-counts/{contractorStockCount}` — Update Contractor Stock Count
- `POST /api/manufacturing/contractor-counts/{contractorStockCount}/import` — Import Contractor Stock Count
- `POST /api/manufacturing/contractor-counts/{contractorStockCount}/post` — Post Contractor Stock Count
- `GET /api/manufacturing/contractors/{supplier}/counts` — List Contractor Stock Counts
- `POST /api/manufacturing/contractors/{supplier}/counts` — Create Contractor Stock Count
- `GET /api/manufacturing/contractors/{supplier}/stock` — Get Contractor Stock

### Customers
- `GET /api/customers/{customer}/performance` — Get Customer Performance
- `GET /api/customers/{customer}/scorecard` — Get Customer Scorecard
- `GET /api/customers/{customer}/scorecard/{dimension}` — Get Customer Scorecard Drilldown

### Manufacturing Orders
- `GET /api/manufacturing/manufacturing-orders/{manufacturingOrder}/losses` — List Manufacturing Order Losses
- `POST /api/manufacturing/manufacturing-orders/{manufacturingOrder}/record-production/preview-losses` — Preview Record Production Losses

### Order History
- `GET /api/v2/order-history/overview` — Get Order History Overview

### Purchase Orders
- `GET /api/purchase-orders/contractor-destination-hints` — List Contractor Destination Hints for Purchase Order Products

### Reporting
- `GET /api/reports/contractor-stock-reconciliation` — Get Contractor Stock Reconciliation
- `GET /api/reports/contractor-stock-reconciliation/drilldown` — Get Contractor Stock Reconciliation Drilldown
- `GET /api/reports/contractor-stock-reconciliation/export` — Export Contractor Stock Reconciliation
- `GET /api/reports/contractor-wip` — Get Stock & WIP at Contractors
- `GET /api/reports/contractor-wip/checks` — Get Contractor Month-End Checks
- `GET /api/reports/contractor-wip/export` — Export Stock & WIP at Contractors

### Runs
- `GET /api/v2/order-history/runs/{orderHistoryRun}` — Get Order History Run
- `POST /api/v2/order-history/runs/{orderHistoryRun}/cancel` — Cancel Order History Run
- `GET /api/v2/order-history/runs/{orderHistoryRun}/failures.csv` — Download Order History Run Failures
- `POST /api/v2/order-history/runs/{orderHistoryRun}/resume` — Resume Order History Run
- `POST /api/v2/order-history/runs/{orderHistoryRun}/retry-failed` — Retry Failed Order History Orders

## Changed

### Outsourced Production
- `GET /api/manufacturing/manufacturing-orders/{manufacturingOrder}/backflush-preview` — Get Backflush Preview
  - new response code(s): `422`

_Spec version 1.0.0 → 1.0.0._
