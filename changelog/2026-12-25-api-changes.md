---
title: API changes — 2026-12-25
description: This release includes 155 additions, 2216 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-25
---

This release includes 155 additions, 2216 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inbound Freight
- `POST /api/container-fill/preview` — Preview Container Fill for Unsaved Lines
- `GET /api/purchase-orders/{purchase_order}/container-fill` — Get Purchase Order Container Fill

### Intercompany
- `GET /api/intercompany/accounts` — List Intercompany Accounts
- `POST /api/intercompany/accounts/accept-suggestions` — Accept Suggested Intercompany Accounts
- `GET /api/intercompany/allocation-rules` — List Shared Cost Rules
- `POST /api/intercompany/allocation-rules` — Create Shared Cost Rule
- `DELETE /api/intercompany/allocation-rules/{id}` — Delete Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}` — Get Shared Cost Rule
- `POST /api/intercompany/allocation-rules/{id}/preview` — Preview Shared Cost Run
- `POST /api/intercompany/allocation-rules/{id}/run` — Run Shared Cost Rule
- `GET /api/intercompany/allocation-rules/{id}/runs` — List Shared Cost Runs
- `GET /api/intercompany/allocation-runs/{id}` — Get Shared Cost Run
- `POST /api/intercompany/allocation-runs/{id}/approve` — Approve Shared Cost Run
- `POST /api/intercompany/allocation-runs/{id}/undo` — Undo Shared Cost Run
- `GET /api/intercompany/balances` — List Intercompany Balances
- `GET /api/intercompany/balances/{pair}` — Get Intercompany Balance
- `POST /api/intercompany/balances/{pair}/check` — Check Intercompany Balance
- `POST /api/intercompany/differences/{id}/accept` — Accept Balance Difference
- `POST /api/intercompany/differences/{id}/reopen` — Reopen Balance Difference
- `GET /api/intercompany/orders` — List Paired Orders
- `POST /api/intercompany/orders/pair` — Pair Existing Orders
- `GET /api/intercompany/orders/pair-candidates` — List Orders to Pair
- `GET /api/intercompany/orders/{id}` — Get Paired Order
- `POST /api/intercompany/orders/{id}/change-price` — Change Transfer Price on Paired Order
- `POST /api/intercompany/orders/{id}/close-remaining` — Close Rest of Paired Order
- `POST /api/intercompany/orders/{id}/correct-price` — Correct Price on Issued Invoice
- `POST /api/intercompany/orders/{id}/goods-stay` — Set Whether Goods Stay
- `POST /api/intercompany/orders/{id}/match-payment` — Match Intercompany Payment
- `POST /api/intercompany/orders/{id}/order-extra` — Order Extra Units Separately
- `GET /api/intercompany/orders/{id}/payment-matches` — List Matching Intercompany Payments
- `POST /api/intercompany/orders/{id}/retry` — Retry Paired Order
- `POST /api/intercompany/orders/{id}/settle-receipt` — Settle Short Receipt
- `POST /api/intercompany/orders/{id}/settle-return` — Settle Intercompany Return
- `POST /api/intercompany/orders/{id}/unlink` — Unlink Paired Order
- `GET /api/intercompany/partners` — List Intercompany Partners
- `GET /api/intercompany/price-rules` — List Transfer Price Rules
- `POST /api/intercompany/price-rules` — Create Transfer Price Rule
- `GET /api/intercompany/price-rules/export` — Export Transfer Price Rules
- `POST /api/intercompany/price-rules/test` — Test Transfer Price
- `DELETE /api/intercompany/price-rules/{id}` — Delete Transfer Price Rule
- `GET /api/intercompany/price-rules/{id}` — Get Transfer Price Rule
- `GET /api/intercompany/recharges` — List Recharges
- `POST /api/intercompany/recharges` — Create Recharge
- `GET /api/intercompany/recharges/bill-line` — Get Bill Line Split
- `POST /api/intercompany/recharges/bill-line` — Split Bill Line Between Legal Entities
- `POST /api/intercompany/recharges/bill-line/preview` — Preview Bill Line Split
- `POST /api/intercompany/recharges/preview` — Preview Recharge
- `DELETE /api/intercompany/recharges/{id}` — Withdraw Recharge
- `GET /api/intercompany/recharges/{id}` — Get Recharge
- `GET /api/intercompany/relationships` — List Intercompany Relationships
- `POST /api/intercompany/relationships` — Create Intercompany Relationship
- `GET /api/intercompany/relationships/{id}` — Get Intercompany Relationship
- `GET /api/intercompany/reviews` — List Intercompany Reviews
- `GET /api/intercompany/reviews/{id}` — Get Intercompany Review
- `POST /api/intercompany/reviews/{id}/accept` — Accept Intercompany Review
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

### Products to Buy
- `GET /api/my-work/buy` — List Suppliers to Buy From
- `GET /api/my-work/buy/suppliers/{supplier}` — Get What to Buy From a Supplier
- `GET /api/my-work/buy/suppliers/{supplier}/products` — Search a Supplier's Products to Buy

### Purchase Order Shipments
- `POST /api/inbound-shipments/receive/{trackedJobLog}/lot-documents` — Attach Lot Document to Background Receive

### Purchase Orders
- `GET /api/purchase-orders/{purchase_order}/supplier-reply-proposals` — List Supplier Reply Proposals

### Ready to Send
- `GET /api/my-work/batch` — Count Shipments by Ship Date
- `GET /api/my-work/batch/shipments` — List Shipments for a Ship Date
- `GET /api/my-work/ship` — List Shipments Ready to Send
- `GET /api/my-work/ship/sent` — List Shipments I Sent Today

### Reporting
- `GET /api/reporting/inventory-planning/status-summary` — Get Stock Status Counts and Reorder Value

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

_…plus 55 more (see the API reference)._

## Changed

### 3PL
- `GET /api/3pl/orders/cancelled` — List Cancelled Orders
  - new parameter(s): `filter[cancelled_since]`, `filter[order_number]`, `page`, `per_page`, `sort`

### 3PL Inventory Comparison
- `GET /api/3pl-inventory/integration-instances/{integrationInstance}/snapshots` — List 3PL Inventory Snapshots
  - new parameter(s): `page`, `per_page`
- `GET /api/3pl-inventory/integration-instances/{integrationInstance}/snapshots/{snapshot}/lines` — List 3PL Inventory Comparison Lines
  - new parameter(s): `filter[accepted]`, `filter[difference.less_than]`, `filter[min_abs_difference]`, `filter[min_abs_value_difference]`, `filter[product_id]`, `filter[product_type]`, `filter[search]`, `filter[status]`, `filter[warehouse_id]`, `filter_groups`, `page`, `per_page`, `sort`
- `GET /api/3pl-inventory/integration-instances/{integrationInstance}/summary` — Get 3PL Inventory Comparison Summary
  - new parameter(s): `snapshot_id`, `warehouse_id`

### A2X
- `GET /api/a2x/cost-pushes/{push}/lines` — List A2X Cost Push Lines
  - new parameter(s): `filter[a2x_type]`, `filter[problem]`, `filter[search]`, `filter_groups`, `page`, `per_page`, `sort`
- `GET /api/a2x/instances/{instance}/cost-push/preview` — Preview A2X Cost Push
  - new parameter(s): `basis`, `period`
- `GET /api/a2x/instances/{instance}/cost-pushes` — List A2X Cost Pushes
  - new parameter(s): `filter[basis]`, `filter[month]`, `filter[search]`, `filter[status]`, `filter[target]`, `filter_groups`, `page`, `per_page`, `sort`
- `GET /api/a2x/instances/{instance}/order-coverage` — List A2X Orders Missing in SKU.io
  - new parameter(s): `filter[account]`, `filter[delta.greater_than]`, `filter[key.contains]`, `filter[month]`, `filter[search]`, `filter[status]`, `filter_groups`, `page`, `per_page`, `sort`
- `GET /api/a2x/instances/{instance}/reconciliations` — List A2X Reconciliations
  - new parameter(s): `from`, `to`
- `GET /api/a2x/instances/{instance}/settlements` — List A2X Settlement Reconciliation Rows
  - new parameter(s): `filter[account]`, `filter[delta.greater_than]`, `filter[key.contains]`, `filter[month]`, `filter[search]`, `filter[status]`, `filter_groups`, `page`, `per_page`, `sort`
- `GET /api/a2x/instances/{instance}/subledger` — Get A2X Subledger Status
  - new parameter(s): `refresh`
- `GET /api/a2x/reconciliations/{reconciliation}/export` — Export A2X Reconciliation Lines
  - new parameter(s): `filter[gl_account]`, `filter[kind]`, `filter[search]`, `filter[sku]`, `filter[status]`, `filter_groups`, `sort`
- `GET /api/a2x/reconciliations/{reconciliation}/lines` — List A2X Reconciliation Lines
  - new parameter(s): `filter[gl_account]`, `filter[kind]`, `filter[search]`, `filter[sku]`, `filter[status]`, `filter_groups`, `page`, `per_page`, `sort`

### Account Visibility
- `GET /api/account-visibility/log` — List Account Visibility Changes
  - new parameter(s): `filter[date_from]`, `filter[date_to]`, `filter[search]`, `page`, `per_page`
- `GET /api/account-visibility/preview` — Preview Statement As User
  - new parameter(s): `as_of_date`, `filter[end_date]`, `filter[start_date]`, `period`, `profile_id`
- `GET /api/account-visibility/users` — List Account Visibility By User
  - new parameter(s): `filter[restriction]`, `filter[search]`, `page`, `per_page`

### Accounting
- `GET /api/accounting/bill-sync` — Get Bill Sync Settings
  - new parameter(s): `connection_id`, `legal_entity_id`
- `GET /api/accounting/bill-sync/duplicates` — List Waiting Bill Duplicates
  - new parameter(s): `connection_id`
- `GET /api/accounting/bill-sync/rules` — List Bill Sync Supplier Rules
  - new parameter(s): `connection_id`
- `GET /api/accounting/contractor-inventory-reclass/preview` — Preview Contractor Inventory Reclassification
  - new parameter(s): `date`, `from_nominal_code_id`, `legal_entity_id`
- `GET /api/accounting/sync-settings` — Get Sync Settings
  - new parameter(s): `legal_entity_id`

### Accounts
- `GET /api/admin/portal/accounts` — List Portal Accounts
  - new parameter(s): `filter[search]`, `filter[store_id]`, `filter_groups`, `search_columns`

### Amazon
- `DELETE /api/amazon/unified/fba-loss-events/{lossEvent}/links/{link}` — Delete FBA Loss Event Link
  - new parameter(s): `force`

### Applications
- `GET /api/admin/portal/applications` — List Applications
  - new parameter(s): `filter[invite_code_id]`, `filter[search]`, `filter_groups`, `search_columns`, `status`
- `GET /api/admin/portal/applications/approval-defaults` — Get Approval Defaults
  - new parameter(s): `application_id`

### Audits
- `DELETE /api/v2/quality/audits/internal/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Internal Audit Worksheet Sign-off
  - new parameter(s): `base_updated_at`

### Automation Settings
- `GET /api/advertising/automation-settings` — Get Ad Automation Settings
  - new parameter(s): `ad_account_id`

### BigCommerce
- `DELETE /api/big-commerce/{integrationInstance}/orders/{order}/sku-order` — Delete Linked SKU.io Order
  - new parameter(s): `archive_order`

### Bills
- `GET /api/accounting/provider-bills/review` — List Provider Bills to Review
  - new parameter(s): `connection_id`, `from`, `to`
- `GET /api/accounting/provider-bills/review/documents` — List Unmatched Provider Bill Invoices
  - new parameter(s): `connection_id`
- `GET /api/accounting/provider-bills/review/purchase-orders` — List Purchase Orders for a Provider Bill Supplier
  - new parameter(s): `connection_id`
- `GET /api/accounting/provider-bills/review/summary` — Get Provider Bill Review Summary
  - new parameter(s): `connection_id`
- `GET /api/accounting/provider-bills/review/{remoteId}` — Get Provider Bill
  - new parameter(s): `connection_id`

### Branding
- `GET /api/admin/portal/branding` — Get Portal Branding
  - new parameter(s): `store_id`
- `DELETE /api/admin/portal/branding/assets/{type}` — Remove Branding Image
  - new parameter(s): `store_id`

### Bulk Actions & Bulksheets
- `GET /api/advertising/bulksheets/export` — Export Advertising Bulksheet
  - new parameter(s): `date_from`, `date_to`, `file_type`, `filter[ad_account_id]`, `filter[id]`, `filter[label_ids]`, `filter[name.contains]`, `filter[platform]`, `filter[search]`, `filter[state.is_one_of]`, `format`, `sort`
- `GET /api/advertising/bulksheets/imports` — List Bulksheet Imports
  - new parameter(s): `page`, `per_page`

### Campaigns
- `GET /api/advertising/campaigns` — List Campaigns
  - new parameter(s): `date_from`, `date_to`, `filter[account.contains]`, `filter[ad_account_id]`, `filter[at_risk]`, `filter[bidding_strategy]`, `filter[campaign_type]`, `filter[created_at.past_month]`, `filter[daily_budget.greater_than]`, `filter[external_id]`, `filter[id]`, `filter[label_ids]`, `filter[name.contains]`, `filter[platform]`, `filter[poas.less_than]`, `filter[portfolio_id]`, `filter[products_at_risk.greater_than]`, `filter[search]`, `filter[spend.greater_than]`, `filter[state.is_one_of]`, `filter[target_value.is_not_empty]`, `filter[targeting_type]`, `page`, `per_page`, `sort`
- `GET /api/advertising/campaigns/{campaign}/ad-groups` — List Campaign Ad Groups
  - new parameter(s): `date_from`, `date_to`, `filter[ad_group_id]`, `filter[default_bid.less_than]`, `filter[name.contains]`, `filter[search]`, `filter[spend.greater_than]`, `filter[state.is_one_of]`, `page`, `per_page`, `sort`
- `GET /api/advertising/campaigns/{campaign}/items` — List Campaign Items
  - new parameter(s): `date_from`, `date_to`, `filter[ad_group_id]`, `filter[bid.greater_than]`, `filter[product_id]`, `filter[search]`, `filter[seller_sku.starts_with]`, `filter[spend.greater_than]`, `filter[state.is_one_of]`, `page`, `per_page`, `sort`
- `GET /api/advertising/campaigns/{campaign}/targets` — List Campaign Targets
  - new parameter(s): `date_from`, `date_to`, `filter[ad_group_id]`, `filter[bid.greater_than]`, `filter[is_negative]`, `filter[match_type.is]`, `filter[search]`, `filter[spend.greater_than]`, `filter[state.is_one_of]`, `filter[target_type]`, `page`, `per_page`, `sort`

### Catalogs
- `GET /api/admin/portal/catalogs` — List Catalogs
  - new parameter(s): `filter[search]`, `per_page`, `search_columns`, `sort`

### Change Sets
- `GET /api/advertising/change-sets` — List Change Sets
  - new parameter(s): `ad_account_id`, `date_from`, `date_to`, `page`, `per_page`, `platform`, `product_id`, `source`, `status`

### Checks
- `DELETE /api/v2/floor/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Floor Check Worksheet Sign-off
  - new parameter(s): `base_updated_at`
- `DELETE /api/v2/quality/checks/runs/{run}/items/{item}/photo` — Remove Check Run Photo
  - new parameter(s): `base_updated_at`, `subject_line_id`
- `DELETE /api/v2/quality/checks/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Check Run Worksheet Sign-off
  - new parameter(s): `base_updated_at`

### Connections
- `GET /api/advertising/accounts` — List Ad Accounts
  - new parameter(s): `integration_instance_id`, `is_selected`, `page`, `per_page`, `platform`, `search`
- `GET /api/advertising/connections/{platform}/authorization-url` — Get Ad Platform Authorization URL
  - new parameter(s): `integration_instance_id`

### Cost Categories
- `DELETE /api/cost-categories/{cost_category}` — Delete Cost Category
  - new parameter(s): `force`

### CRM
- `DELETE /api/crm/activities/{activity}` — Delete Activity
  - new parameter(s): `scope`
- `DELETE /api/crm/trips/{trip}` — Delete Trip
  - new parameter(s): `keep_visits`

### Customers
- `DELETE /api/customer-map/customers/{customer}/pin` — Delete Customer Map Pin
  - new parameter(s): `date_from`, `date_to`
- `DELETE /api/customers` — Bulk Delete Customers
  - new response code(s): `422`
- `DELETE /api/customers/{customer}` — Delete Customer
  - new response code(s): `422`
- `DELETE /api/customers/{customer}/addresses/{address}` — Delete Customer Address
  - new response code(s): `422`

### Decisions
- `GET /api/advertising/decisions` — List Advertising Decisions
  - new parameter(s): `ad_account_ids`, `brand_ids`, `date_from`, `date_to`, `include_cleared`, `limit`, `platform`, `platforms`, `supplier_ids`, `type`
- `GET /api/advertising/decisions/{type}/{id}/evidence` — Get Decision Evidence
  - new parameter(s): `product_id`

### Dropship Webhooks
- `GET /api/admin/portal/accounts/{customer}/webhooks/{webhook}/deliveries` — List Dropship Webhook Deliveries
  - new parameter(s): `page`, `per_page`

### eBay
- `DELETE /api/ebay/{integrationInstance}/orders/{order}/sku-order` — Delete Linked Sales Order
  - new parameter(s): `archive_order`

### Etsy
- `DELETE /api/etsy/instances/{integrationInstance}/orders/{receipt}/sku-order` — Delete SKU.io Sales Order for Etsy Order
  - new parameter(s): `archive`

### Faire
- `DELETE /api/faire/instances/{integrationInstance}/orders/{order}/sku-order` — Delete Linked Sales Order
  - new parameter(s): `archive_faire_order`

### Feature Adoption
- `DELETE /api/feature-adoption/preferences/{featureKey}` — Restore Feature
  - new parameter(s): `window`

### Floor Work Steps
- `DELETE /api/v2/floor/steps/runs/{run}/results/{result}/entries/{entry}/sign` — Clear Work Step Check Worksheet Sign-off
  - new parameter(s): `base_updated_at`

### Fulfillments
- `DELETE /api/sales-order-fulfillments/{salesOrderFulfillment}` — Void Shipment
  - new parameter(s): `check-deletable`, `void_provider_label`
  - new response code(s): `422`

### Goals
- `GET /api/advertising/goal-suggestions` — List Goal Suggestions
  - new parameter(s): `ad_account_id`, `page`, `per_page`, `product_id`, `status`, `suggested_goal`
- `GET /api/advertising/goals` — List Product Goals
  - new parameter(s): `ad_account_id`, `goal`, `page`, `per_page`, `product_id`, `set_by`
- `DELETE /api/advertising/goals/products/{product}` — Reset Product Goal
  - new parameter(s): `ad_account_id`

### Guardrails
- `GET /api/advertising/guardrail-policies` — List Guardrail Policies
  - new parameter(s): `filter[mode]`, `filter[scope_type]`
- `GET /api/advertising/guardrail-policies/resolve` — Resolve Guardrail Policy
  - new parameter(s): `ad_account_id`, `campaign_id`, `product_id`

### Inspections
- `DELETE /api/v2/inspections/{run}/results/{result}/entries/{entry}/sign` — Clear Inspection Worksheet Sign-off
  - new parameter(s): `base_updated_at`

### Inventory Intelligence
- `DELETE /api/inventory-forecasting/configurations/{configuration}` — Delete Configuration
  - new parameter(s): `force`

### Invite Codes
- `GET /api/admin/portal/invite-codes` — List Invite Codes
  - new parameter(s): `filter[approval_mode]`, `filter[archived]`, `filter[code.contains]`, `filter[customer_id]`, `filter[expires_at.before]`, `filter[product_pricing_tier_id]`, `filter[search]`, `filter[status]`, `filter[target]`, `filter[uses_count.greater_than]`, `filter_groups`, `page`, `per_page`, `search_columns`, `sort`
- `GET /api/admin/portal/invite-codes/{inviteCode}/redemptions` — List Invite Code Redemptions
  - new parameter(s): `page`, `per_page`

### Labels & Portfolios
- `GET /api/advertising/labels` — List Ad Labels
  - new parameter(s): `page`, `per_page`, `search`

### Magento 1
- `DELETE /api/magento1/instances/{integrationInstance}/orders/{order}/sku-order` — Delete SKU Order
  - new parameter(s): `archive_magento1_order`

### Metric Preference & Profit Signals
- `GET /api/advertising/accounts/{adAccount}/profit-signals/uploads` — List Ad Account Profit Signal Uploads
  - new parameter(s): `page`, `per_page`, `sales_order_id`, `signal_type`, `status`

### Misc
- `GET /api/activity` — List Activity
  - new parameter(s): `filter[search]`, `filter[subject_id]`, `filter[subject_type]`

### PDF Templates
- `DELETE /api/pdf-template-assets/{id}` — Delete Template Asset
  - new parameter(s): `force`

### Planning
- `GET /api/advertising/anomalies` — List Anomalies
  - new parameter(s): `filter[ad_account_id]`, `filter[metric]`, `filter[product_id]`, `filter[status]`, `page`, `per_page`
- `GET /api/advertising/budget-plans` — List Budget Plans
  - new parameter(s): `filter[month]`, `filter[status]`, `page`, `per_page`
- `GET /api/advertising/experiments` — List Experiments
  - new parameter(s): `filter[control_share.less_than]`, `filter[created_at.past_month]`, `filter[ends_on.before]`, `filter[id]`, `filter[name.contains]`, `filter[search]`, `filter[starts_on.after]`, `filter[status]`, `filter[treatment_type]`, `filter_groups`, `page`, `per_page`, `sort`

### Pricing
- `GET /api/admin/portal/pricing/customer-overrides` — List Price Overrides
  - new parameter(s): `filter[search]`, `filter[type]`, `filter_groups`, `search_columns`, `sort`
- `GET /api/admin/portal/pricing/quantity-break-products` — List Products With Quantity Breaks
  - new parameter(s): `filter[search]`, `filter_groups`, `page`, `per_page`, `sort`

### Product Lifecycle
- `DELETE /api/v2/product-lifecycle/states/{state}` — Delete Lifecycle State
  - new parameter(s): `reassign_to`
- `DELETE /api/v2/seasons/{season}` — Delete Season
  - new parameter(s): `detach`

### Purchase Orders
- `DELETE /api/purchase-orders/{purchase_order}` — Delete Purchase Order
  - new parameter(s): `cancel_inspections`

### Receiving Inspections
- `DELETE /api/receiving-checklists/{checklist}` — Archive Receiving Checklist
  - new parameter(s): `id_type`

### Repairs & Warranty
- `DELETE /api/repairs/inspection-runs/{run}/results/{result}/entries/{entry}/sign` — Clear Repair Inspection Worksheet Sign-off
  - new parameter(s): `base_updated_at`
- `DELETE /api/repairs/inspection-templates/{template}` — Delete Inspection Checklist
  - new parameter(s): `id_type`
- `DELETE /api/repairs/registrations/{registration}` — Void Warranty Registration
  - new parameter(s): `reason`

### SPS Commerce
- `DELETE /api/spscommerce/{integrationInstance}/purchase-orders` — Delete Purchase Orders
  - new parameter(s): `filter[buyer_name]`

### Storefront
- `GET /api/admin/portal/storefront/link-targets` — List Storefront Link Targets
  - new parameter(s): `search`
- `DELETE /api/storefront/instances/{id}/orders/{id2}/sku-order` — Delete SKU Order
  - new parameter(s): `archive_order`

### Suppliers
- `DELETE /api/suppliers` — Bulk Delete Suppliers
  - new response code(s): `422`
- `DELETE /api/suppliers/{supplier}` — Delete Supplier
  - new response code(s): `422`

### TikTok Shop
- `DELETE /api/tiktok-shop/integration-instances/{integration_instance_id}/orders/{order_id}/sku-order` — Delete Linked SKU Order
  - new parameter(s): `archive_tiktok_shop_order`
- `DELETE /api/tiktok-shop/webhook-events` — Delete All Webhook Events
  - new parameter(s): `integration_instance_ids`

### Walmart
- `DELETE /api/walmart/{integrationInstance}/wfs/inbound-shipments/{shipment}/abandon` — Restore Abandoned Inbound Shipment
  - new parameter(s): `confirm_ship`
- `DELETE /api/walmart/{integrationInstance}/wfs/inbound-shipments/{shipment}/carrier-rate-quote` — Void WFS Inbound Carrier Rate Quote
  - new parameter(s): `mode`

### WooCommerce
- `DELETE /api/woo-commerce/{integrationInstance}/orders/{order}/sku-order` — Delete Linked SKU.io Order
  - new parameter(s): `archive_order`

_…plus 2116 more (see the API reference)._

_Spec version 1.0.0 → 1.0.0._
