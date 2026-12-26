---
title: API changes — 2026-12-25
description: 205 endpoints added and 49 changed. The reference now also shows the optional filters and parameters of 2,238 endpoints.
authors: [product-team]
tags: [added, changed]
date: 2026-12-25
---

This release adds 205 endpoints and changes 49.

The API reference also shows more than before: the optional filters and parameters of 2,238 endpoints, which were already listed in Postman. That is a documentation change only. The API did not change for them, and you do not need to do anything.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Custom Report Builder
- `GET /odata/v1/GroupTrialBalance` — List OData Group Trial Balance

### Group Statements
- `GET /api/consolidation/entries/{entry}` — Get Group Entry
- `GET /api/consolidation/entries/{entry}/file` — Download Group Entry File
- `GET /api/consolidation/exports/download` — Download Group Statement Export
- `GET /api/consolidation/groups` — List Consolidation Groups
- `DELETE /api/consolidation/groups/{group}` — Archive Consolidation Group
- `GET /api/consolidation/groups/{group}` — Get Consolidation Group
- `GET /api/consolidation/groups/{group}/accounts` — List Group Accounts
- `GET /api/consolidation/groups/{group}/entries` — List Group Entries
- `GET /api/consolidation/groups/{group}/mappings` — List Account Mappings
- `GET /api/consolidation/groups/{group}/mappings/export` — Export Account Mappings
- `GET /api/consolidation/groups/{group}/ownership` — Get Group Ownership
- `GET /api/consolidation/groups/{group}/rates` — Get Group Rates
- `GET /api/consolidation/groups/{group}/readers` — List Users Without Group Total
- `GET /api/consolidation/groups/{group}/rules` — List Elimination Rules
- `GET /api/consolidation/groups/{group}/runs` — List Group Months
- `GET /api/consolidation/groups/{group}/sources` — List Balance Sources
- `DELETE /api/consolidation/rules/{rule}` — Delete Elimination Rule
- `GET /api/consolidation/runs/{run}/checks` — Get Group Month Checks
- `GET /api/consolidation/runs/{run}/disposal/{legalEntityId}` — Get Proposed Disposal Entry
- `GET /api/consolidation/runs/{run}/drill` — Get Group Amount Details
- `GET /api/consolidation/runs/{run}/eliminations` — List Group Eliminations
- `GET /api/consolidation/runs/{run}/statement` — Get Group Statement

### Inbound Freight
- `GET /api/purchase-orders/{purchase_order}/container-fill` — Get Purchase Order Container Fill

### Intercompany
- `GET /api/intercompany/accounts` — List Intercompany Accounts
- `GET /api/intercompany/allocation-rules` — List Shared Cost Rules
- `DELETE /api/intercompany/allocation-rules/{id}` — Delete Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}` — Get Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}/runs` — List Shared Cost Runs
- `GET /api/intercompany/allocation-runs/{id}` — Get Shared Cost Run
- `GET /api/intercompany/balances` — List Intercompany Balances
- `GET /api/intercompany/balances/{pair}` — Get Intercompany Balance
- `GET /api/intercompany/orders` — List Paired Orders
- `GET /api/intercompany/orders/pair-candidates` — List Orders to Pair
- `GET /api/intercompany/orders/{id}` — Get Paired Order
- `GET /api/intercompany/orders/{id}/payment-matches` — List Matching Intercompany Payments
- `GET /api/intercompany/partners` — List Intercompany Partners
- `GET /api/intercompany/price-rules` — List Transfer Price Rules
- `GET /api/intercompany/price-rules/export` — Export Transfer Price Rules
- `DELETE /api/intercompany/price-rules/{id}` — Delete Transfer Price Rule
- `GET /api/intercompany/price-rules/{id}` — Get Transfer Price Rule
- `GET /api/intercompany/recharges` — List Recharges
- `GET /api/intercompany/recharges/bill-line` — Get Bill Line Split
- `DELETE /api/intercompany/recharges/{id}` — Withdraw Recharge
- `GET /api/intercompany/recharges/{id}` — Get Recharge
- `GET /api/intercompany/relationships` — List Intercompany Relationships
- `GET /api/intercompany/relationships/{id}` — Get Intercompany Relationship
- `GET /api/intercompany/reviews` — List Intercompany Reviews
- `GET /api/intercompany/reviews/{id}` — Get Intercompany Review
- `GET /api/intercompany/settlements` — List Intercompany Settlements
- `GET /api/intercompany/settlements/open-items` — List Open Items to Settle
- `DELETE /api/intercompany/settlements/{id}` — Delete Intercompany Settlement
- `GET /api/intercompany/settlements/{id}` — Get Intercompany Settlement
- `GET /api/intercompany/settlements/{id}/statement` — Download Settlement Statement
- `GET /api/intercompany/unsold-profit` — List Unsold Intercompany Profit

### Inventory Intelligence
- `GET /api/inventory-forecasting/promo-calendar` — List Promo Calendar Windows
- `GET /api/inventory-forecasting/promo-calendar/stockouts` — List Promo Calendar Stockouts
- `GET /api/inventory-forecasting/stock-targets` — Get Stock Targets
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}` — Get Stock Target Preview
- `GET /api/inventory-forecasting/stock-targets/previews/{preview}/lines` — List Stock Target Preview Lines

### Products
- `DELETE /api/products/{product}/style-minimums` — Delete Product Style Minimum
- `GET /api/products/{product}/style-minimums` — List Product Style Minimums

### Products to Buy
- `GET /api/my-work/buy` — List Suppliers to Buy From
- `GET /api/my-work/buy/suppliers/{supplier}` — Get What to Buy From a Supplier
- `GET /api/my-work/buy/suppliers/{supplier}/products` — Search a Supplier's Products to Buy

### Purchase Orders
- `GET /api/purchase-orders/{purchaseOrder}/style-minimums` — Get Purchase Order Style Minimums
- `GET /api/purchase-orders/{purchase_order}/supplier-reply-proposals` — List Supplier Reply Proposals

### Ready to Send
- `GET /api/my-work/batch` — Count Shipments by Ship Date
- `GET /api/my-work/batch/shipments` — List Shipments for a Ship Date
- `GET /api/my-work/ship` — List Shipments Ready to Send
- `GET /api/my-work/ship/sent` — List Shipments I Sent Today

### Reporting
- `GET /api/reporting/between-legal-entities` — Get Amounts Between Legal Entities
- `GET /api/reporting/inventory-planning/status-summary` — Get Stock Status Counts and Reorder Value
- `GET /api/reporting/inventory-valuation/group-profit` — Get Profit Between Legal Entities in Stock

### ShipMonk
- `DELETE /api/shipmonk/{integrationInstance}` — Delete ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}` — Get ShipMonk Connection
- `GET /api/shipmonk/{integrationInstance}/activity-log` — List ShipMonk Activity
- `GET /api/shipmonk/{integrationInstance}/dashboard` — Get ShipMonk Dashboard
- `GET /api/shipmonk/{integrationInstance}/orders` — List ShipMonk Orders
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}` — Get ShipMonk Order
- `GET /api/shipmonk/{integrationInstance}/orders/{orderId}/raw` — Get Live ShipMonk Order
- `GET /api/shipmonk/{integrationInstance}/products` — List ShipMonk Products
- `GET /api/shipmonk/{integrationInstance}/products/pushable` — List Pushable Products
- `GET /api/shipmonk/{integrationInstance}/products/{productId}` — Get ShipMonk Product
- `GET /api/shipmonk/{integrationInstance}/receivings` — List ShipMonk Receivings
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}` — Get ShipMonk Receiving
- `GET /api/shipmonk/{integrationInstance}/receivings/{receivingId}/raw` — Get Live ShipMonk Receiving
- `GET /api/shipmonk/{integrationInstance}/returns` — List ShipMonk Returns
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}` — Get ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/returns/{returnId}/raw` — Get Live ShipMonk Return
- `GET /api/shipmonk/{integrationInstance}/shipments` — List ShipMonk Shipments
- `GET /api/shipmonk/{integrationInstance}/shipments/{shipmentId}` — Get ShipMonk Shipment
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings` — List ShipMonk Shipping Method Mappings
- `GET /api/shipmonk/{integrationInstance}/shipping-method-mappings/export` — Export ShipMonk Shipping Method Mappings
- `GET /api/shipmonk/{integrationInstance}/warehouses` — List ShipMonk Warehouses
- `GET /api/shipmonk/{integrationInstance}/webhook-events` — List ShipMonk Webhook Events
- `GET /api/shipmonk/{integrationInstance}/webhook-events/{eventId}` — Get ShipMonk Webhook Event
- `GET /api/shipmonk/{integrationInstance}/webhooks` — Get ShipMonk Webhook Setup

### Supply Map
- `GET /api/v2/supply-map` — Get Supply Map
- `GET /api/v2/supply-map/products-without-supplier` — List Products Without A Supplier

_…plus 105 more (see the API reference)._

## Changed

### Accounts
- `GET /api/admin/portal/accounts` — List Portal Accounts
  - new parameter(s): `filter[search]`, `search_columns`

### BOMs
- `GET /api/manufacturing/boms` — List BOMs
  - new parameter(s): `filter[component_product_id]`

### Catalogs
- `GET /api/admin/portal/catalogs` — List Catalogs
  - new parameter(s): `filter[search]`, `per_page`, `search_columns`, `sort`

### Contractors
- `GET /api/manufacturing/contractors/{supplier}/counts` — List Contractor Stock Counts
  - new parameter(s): `filter[search]`, `search_columns`

### CRM
- `GET /api/crm/reorder-reminders` — List Reorder Reminders
  - new parameter(s): `search_columns`

### Customers
- `DELETE /api/customers` — Bulk Delete Customers
  - new response code(s): `422`
- `GET /api/customers/lookup` — Customer Lookup (Quick Search)
  - new parameter(s): `filter[include_legal_entities]`
- `DELETE /api/customers/{customer}` — Delete Customer
  - new response code(s): `422`
- `DELETE /api/customers/{customer}/addresses/{address}` — Delete Customer Address
  - new response code(s): `422`
- `GET /api/v2/customers` — List Customers
  - new parameter(s): `filter[include_legal_entities]`
- `GET /api/v2/customers/export` — Export Customers
  - new parameter(s): `filter[include_legal_entities]`

### Dashboards
- `GET /api/v2/dashboard/widget/{key}/data` — Get Widget Data
  - new parameter(s): `group_id`, `months`

### Data Imports
- `GET /api/v2/data-imports/template` — Download Import Template
  - removed response code(s): `200`

### Demand Suggestions
- `GET /api/manufacturing/demand-suggestions` — List Demand Suggestions
  - new parameter(s): `filter[id]`, `filter[search]`, `search_columns`, `sort`

### Financials
- `GET /api/v2/financials/sales-order-lines` — Sales Order Line Financials
  - new parameter(s): `filter[date_from]`, `filter[date_to]`

### Fulfillment Orders
- `GET /api/fulfillment-orders/list` — List Fulfillment Orders
  - new parameter(s): `filter[on_open_pick_list]`, `with_open_pick_lists`

### Fulfillments
- `DELETE /api/sales-order-fulfillments/{salesOrderFulfillment}` — Void Shipment
  - new response code(s): `422`

### Inbound Shipments
- `POST /api/inbound-shipments/{inbound_shipment}/receipts` — Create Receipt
  - new response code(s): `202`, `409`
- `POST /api/inbound-shipments/{inbound_shipment}/receive` — Receive Shipment
  - new response code(s): `409`

### Inventory Intelligence
- `GET /api/inventory-forecasting/promo-windows` — List Promo Windows
  - new parameter(s): `for_product_ids[]`
- `GET /api/inventory-forecasting/promo-windows/{id}` — Get Promo Window
  - new parameter(s): `for_product_ids[]`
- `GET /api/inventory-forecasting/runs/{runId}/lines` — List Plan Lines
  - new parameter(s): `filter[stock_status]`

### Manufacturing Orders
- `GET /api/manufacturing/manufacturing-orders/{id}/inventory-movements` — List MO Inventory Movements
  - new parameter(s): `search_columns`
- `GET /api/manufacturing/manufacturing-orders/{id}/production-iterations` — List MO Production Iterations
  - new parameter(s): `search_columns`
- `GET /api/manufacturing/mo-output-lines/{id}/fifo-layers` — List Output Line FIFO Layers
  - new parameter(s): `search_columns`
- `GET /api/manufacturing/mo-output-lines/{id}/inventory-movements` — List Output Line Inventory Movements
  - new parameter(s): `search_columns`
- `GET /api/manufacturing/production-iterations/{id}/fifo-layers` — List Production Iteration FIFO Layers
  - new parameter(s): `search_columns`
- `GET /api/manufacturing/production-iterations/{id}/inventory-movements` — List Production Iteration Inventory Movements
  - new parameter(s): `search_columns`

### MRP Planning
- `GET /api/manufacturing/mrp/runs/{mrpRun}/planned-orders` — List Run Planned Orders
  - new parameter(s): `sort`

### Pricing
- `GET /api/admin/portal/pricing/customer-overrides` — List Price Overrides
  - new parameter(s): `search_columns`

### Products
- `GET /api/v2/products` — List Products
  - new parameter(s): `filter[planning_status]`

### Purchase Orders
- `GET /api/purchase-orders/list` — List Purchase Orders (List)
  - new parameter(s): `filter[email_status][is]`, `filter[intercompany]`
- `GET /api/purchase-orders/{purchase_order}/lines` — Get PO Lines
  - new parameter(s): `filter[open_lines]`

### Reporting
- `GET /api/reporting/financials-by-brand` — Get Financials by Brand
  - new parameter(s): `ranked_over`
- `GET /api/reporting/financials-by-product-type` — Get Financials by Product Type
  - new parameter(s): `ranked_over`
- `GET /api/reporting/financials-by-sales-channel` — Get Financials by Sales Channel
  - new parameter(s): `ranked_over`
- `GET /api/reporting/financials-by-sku` — Get Financials by SKU
  - new parameter(s): `ranked_over`
- `GET /api/reporting/financials-by-sub-sales-channel` — Get Financials by Sub-Sales Channel
  - new parameter(s): `ranked_over`
- `GET /api/reporting/financials-by-supplier` — Get Financials by Supplier
  - new parameter(s): `ranked_over`
- `GET /api/reports/assortment-explorer` — Get Assortment Explorer Report
  - new parameter(s): `legal_entity_id`, `ranked_over`

### Sales Orders
- `GET /api/sales-orders/list` — List Sales Orders
  - new parameter(s): `filter[intercompany]`

### Supplier Promotions
- `GET /api/supplier-promotions` — List Supplier Promotions
  - new parameter(s): `search_columns`

### Suppliers
- `DELETE /api/suppliers` — Bulk Delete Suppliers
  - new response code(s): `422`
- `GET /api/suppliers` — List Suppliers
  - new parameter(s): `filter[include_legal_entities]`
- `DELETE /api/suppliers/{supplier}` — Delete Supplier
  - new response code(s): `422`
- `GET /api/suppliers/{supplier}/promotions` — List Supplier Promotions
  - new parameter(s): `search_columns`
- `GET /api/v2/suppliers` — List Suppliers
  - new parameter(s): `filter[include_legal_entities]`
- `GET /api/v2/suppliers/export` — Export Suppliers
  - new parameter(s): `filter[include_legal_entities]`

### Traceability Events
- `GET /api/traceability/events` — List Traceability Events
  - new parameter(s): `search_columns`

## Documentation

Optional query parameters, such as filters, sorting and paging, are now listed on 2,238 endpoint pages. Before, the reference left them out, although the API accepted them and our Postman collection listed them. They are all optional, so existing requests keep working as they are.

For example, see [List Products](/docs/api/get-api-v-2-products) and [List Sales Orders](/docs/api/get-api-sales-orders-list).

The search parameter of `GET /api/manufacturing/units-of-measure` is now listed under its correct name, `filter[search]`. The reference called it `search` before, which did not filter the list. The API did not change.

_Spec version 1.0.0 → 1.0.0._
