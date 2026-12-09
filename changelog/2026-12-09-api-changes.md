---
title: API changes — 2026-12-09
description: This release includes 140 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-09
---

This release includes 140 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### 3PL Inventory Comparison
- `POST /api/3pl-inventory/source-stock-check` — Check Inbound Source Stock Against 3PL

### Amazon
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}` — Get AWD 3PL Portal Order
- `POST /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}/acknowledge` — Confirm AWD 3PL Portal Order Received
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}/labels` — Download AWD 3PL Portal Case Labels
- `POST /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}/ship-details` — Submit AWD 3PL Portal Ship Details
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/{awd_inbound_order}/three-pl` — Get AWD Inbound Order 3PL Email
- `POST /api/amazon/{integrationInstance}/awd/inbound-orders/{awd_inbound_order}/three-pl/preview` — Preview AWD Inbound Order 3PL Email
- `POST /api/amazon/{integrationInstance}/awd/inbound-orders/{awd_inbound_order}/three-pl/send` — Send AWD Inbound Order to 3PL
- `GET /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}/capacity` — Check Draft Plan FBA Capacity
- `POST /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}/capacity/move-excess-to-awd` — Move Draft Plan Excess to AWD
- `POST /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}/capacity/shrink-to-fit` — Shrink Draft Plan to Fit

### Authorization Links
- `GET /api/integration-authorization-links/supported` — List Integrations Supporting Authorization Links

### CommerceHub OrderStream
- `POST /api/commercehub/fulfillments/{fulfillment}/ship-notice` — Send CommerceHub Ship Confirmation
- `GET /api/commercehub/integrations` — List CommerceHub OrderStream Connections
- `POST /api/commercehub/integrations` — Create CommerceHub OrderStream Connection
- `POST /api/commercehub/integrations/test-connection` — Test CommerceHub OrderStream Credentials
- `DELETE /api/commercehub/integrations/{instance}` — Delete CommerceHub OrderStream Connection
- `GET /api/commercehub/integrations/{instance}` — Get CommerceHub OrderStream Connection
- `GET /api/commercehub/integrations/{instance}/documents` — List CommerceHub Documents
- `GET /api/commercehub/integrations/{instance}/documents/counts` — Count CommerceHub Documents
- `GET /api/commercehub/integrations/{instance}/documents/{document}` — Get CommerceHub Document
- `GET /api/commercehub/integrations/{instance}/documents/{document}/download` — Download CommerceHub Document
- `POST /api/commercehub/integrations/{instance}/documents/{document}/resend` — Resend CommerceHub Document
- `GET /api/commercehub/integrations/{instance}/health` — Get CommerceHub OrderStream Connection Health
- `DELETE /api/commercehub/integrations/{instance}/item-mappings` — Bulk Delete CommerceHub Item Mappings
- `GET /api/commercehub/integrations/{instance}/item-mappings` — List CommerceHub Item Mappings
- `GET /api/commercehub/integrations/{instance}/item-mappings/customers` — List CommerceHub Item Mapping Customers
- `DELETE /api/commercehub/integrations/{instance}/item-mappings/{mapping}` — Delete CommerceHub Item Mapping
- `GET /api/commercehub/integrations/{instance}/items` — List CommerceHub Partner Items
- `GET /api/commercehub/integrations/{instance}/items/unmapped-counts` — Count Unmapped CommerceHub Items
- `GET /api/commercehub/integrations/{instance}/orders` — List CommerceHub Purchase Orders
- `GET /api/commercehub/integrations/{instance}/orders/counts` — Count CommerceHub Purchase Orders
- `POST /api/commercehub/integrations/{instance}/orders/paste` — Import Pasted CommerceHub File
- `GET /api/commercehub/integrations/{instance}/orders/{purchaseOrder}` — Get CommerceHub Purchase Order
- `POST /api/commercehub/integrations/{instance}/orders/{purchaseOrder}/discard` — Discard CommerceHub Purchase Order
- `POST /api/commercehub/integrations/{instance}/orders/{purchaseOrder}/import-as-normal` — Import CommerceHub Purchase Order Without Drop-Ship
- `POST /api/commercehub/integrations/{instance}/orders/{purchaseOrder}/reprocess` — Reprocess CommerceHub Purchase Order
- `GET /api/commercehub/integrations/{instance}/partners` — List CommerceHub Retailers
- `POST /api/commercehub/integrations/{instance}/partners` — Add CommerceHub Retailer
- `POST /api/commercehub/integrations/{instance}/partners/{partner}/discontinued-test-feed` — Send CommerceHub Discontinued Test Feed
- `POST /api/commercehub/integrations/{instance}/partners/{partner}/inventory` — Send CommerceHub Inventory Feed
- `GET /api/commercehub/integrations/{instance}/partners/{partner}/onboarding` — Get CommerceHub Retailer Certification Checklist
- `POST /api/commercehub/integrations/{instance}/poll` — Check CommerceHub OrderStream Folder
- `POST /api/commercehub/integrations/{instance}/test` — Test CommerceHub OrderStream Connection
- `GET /api/commercehub/profiles` — List CommerceHub Retailer Profiles
- `POST /api/commercehub/sales-invoices/{salesInvoice}/invoice` — Send CommerceHub Invoice
- `POST /api/commercehub/sales-orders/{salesOrder}/acknowledge` — Send CommerceHub Order Acceptance
- `POST /api/commercehub/sales-orders/{salesOrder}/cancel` — Cancel CommerceHub Order Lines
- `GET /api/commercehub/sales-orders/{salesOrder}/cancellable` — List Cancellable CommerceHub Order Lines
- `POST /api/commercehub/sales-orders/{salesOrder}/changes/{document}/apply` — Apply CommerceHub Order Change
- `POST /api/commercehub/sales-orders/{salesOrder}/changes/{document}/dismiss` — Dismiss CommerceHub Order Change

### eBay
- `GET /api/ebay/best-offer-rules` — List eBay Best Offer Rules
- `DELETE /api/ebay/best-offer-rules/{rule}` — Delete eBay Best Offer Rule
- `GET /api/ebay/best-offer-settings` — Get eBay Best Offer Settings
- `GET /api/ebay/best-offers` — List eBay Best Offers
- `GET /api/ebay/best-offers/listings` — List eBay Best Offer Listings
- `GET /api/ebay/best-offers/summary` — Get eBay Best Offer Summary
- `GET /api/ebay/best-offers/{offer}` — Get eBay Best Offer
- `GET /api/ebay/compatibility/category-policy` — Get eBay Compatibility Category Policy
- `GET /api/ebay/compatibility/defaults` — Get eBay Compatibility Defaults
- `GET /api/ebay/compatibility/properties` — Get eBay Compatibility Properties
- `GET /api/ebay/compatibility/values` — List eBay Compatibility Values

### Ledger (Accounting v2)
- `GET /api/ledger/history/channel-cogs` — List History COGS by Channel
- `GET /api/ledger/history/channel-cogs/{month}` — List History COGS Month Lines
- `GET /api/ledger/history/coverage` — Get History Coverage
- `GET /api/ledger/history/journal-preview` — Preview History Journal
- `GET /api/ledger/history/settings` — Get History Settings

### Products
- `GET /api/fitment-sets` — List Fitment Sets
- `DELETE /api/fitment-sets/{fitmentSet}` — Delete Fitment Set
- `GET /api/fitment-sets/{fitmentSet}` — Get Fitment Set
- `GET /api/fitment/vocabulary` — Get Fitment Vocabulary
- `GET /api/fitment/vocabulary/attributes` — Get Fitment Vocabulary Attributes
- `GET /api/fitment/vocabulary/values` — List Fitment Vocabulary Values
- `GET /api/products/{product}/fitment` — Get Product Fitment
- `GET /api/products/{product}/fitment/channels` — List Product Fitment Channels
- `GET /api/products/{product}/fitment/channels/{channel}/import/preview` — Preview Product Fitment Import from Channel
- `GET /api/products/{product}/fitment/expanded` — List Product Fitment Vehicles
- `GET /api/products/{product}/fitment/export` — Export Product Fitment

### Rithum DSCO
- `GET /api/dsco/{integrationInstance}/invoices` — List Rithum DSCO Invoices
- `POST /api/dsco/{integrationInstance}/invoices/bulk-retry` — Bulk Retry Rithum DSCO Invoices
- `GET /api/dsco/{integrationInstance}/invoices/{invoice}` — Get Rithum DSCO Invoice
- `POST /api/dsco/{integrationInstance}/invoices/{invoice}/retry` — Retry Rithum DSCO Invoice
- `POST /api/dsco/{integrationInstance}/orders/{order}/invoice` — Send Rithum DSCO Order Invoice
- `POST /api/dsco/{integrationInstance}/trading-partners/{partnerId}/sscc-preview` — Preview Rithum DSCO Retailer SSCC

### Sales Order Lines
- `GET /api/sales-orders/{salesOrder}/retailer-cancellation` — Get Retailer Cancellation Options

### Send Planner
- `GET /api/send-planner/capacity/headroom` — Get Network Capacity Headroom
- `GET /api/send-planner/listing-choices` — List Listing Choices
- `DELETE /api/send-planner/networks/{warehouse}/products/{product}/listings` — Clear Product Listing Choice
- `GET /api/send-planner/networks/{warehouse}/products/{product}/listings` — Get Product Listing Choices
- `DELETE /api/send-plans/{sendPlan}/lines/{line}/listing` — Clear Send Plan Line Listing
- `GET /api/send-plans/{sendPlan}/lines/{line}/listing` — Get Send Plan Line Listing

### WooCommerce
- `GET /api/woo-commerce/payout-lines` — List WooCommerce Payout Lines
- `GET /api/woo-commerce/payout-mappings/fallback-settings` — Get WooCommerce Payout Fallback Settings
- `GET /api/woo-commerce/payout-mappings/groups` — List WooCommerce Payout Mapping Groups
- `DELETE /api/woo-commerce/payout-mappings/groups/{wooCommercePayoutMappingGroup}` — Delete WooCommerce Payout Mapping Group
- `GET /api/woo-commerce/payout-mappings/type-mappings` — List WooCommerce Payout Type Mappings
- `GET /api/woo-commerce/payout-mappings/type-mappings/export` — Export WooCommerce Payout Type Mappings
- `GET /api/woo-commerce/payouts` — List WooCommerce Payouts
- `GET /api/woo-commerce/payouts/{wooCommercePayout}` — Get WooCommerce Payout
- `GET /api/woo-commerce/{integrationInstance}/finance-settings` — Get WooCommerce Finance Settings

_…plus 40 more (see the API reference)._

## Changed

### Amazon
- `PUT /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}` — Update Draft Inbound Plan
  - new response code(s): `409`

### Ledger (Accounting v2)
- `POST /api/ledger/history/imports` — Import History
  - new response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
