---
title: API changes — 2026-12-09
description: This release includes 685 additions, 2 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-09
---

This release includes 685 additions, 2 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Allergens
- `DELETE /api/v2/food-safety/allergens/policies/{policy}` — Delete Warehouse Allergen Policy
- `DELETE /api/v2/food-safety/allergens/{allergen}` — Delete Allergen

### Amazon
- `GET /api/amazon/unified/fnsku-products/unmap-preview-by-asin` — Preview ASIN Unmap
- `GET /api/amazon/unified/fnsku-products/{fnskuProduct}/linked-listings` — List FNSKU Linked Listings
- `GET /api/amazon/unified/fnsku-products/{fnskuProduct}/unmap-preview` — Preview FNSKU Unmap
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}` — Get AWD 3PL Portal Order
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/portal/{token}/labels` — Download AWD 3PL Portal Case Labels
- `GET /api/amazon/{integrationInstance}/awd/inbound-orders/{awd_inbound_order}/three-pl` — Get AWD Inbound Order 3PL Email
- `GET /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}/capacity` — Check Draft Plan FBA Capacity

### Audits
- `DELETE /api/v2/quality/audits/external/{audit}` — Delete External Audit
- `DELETE /api/v2/quality/audits/external/{audit}/findings/{finding}` — Delete External Audit Finding
- `DELETE /api/v2/quality/audits/internal/programs/{program}` — Delete Internal Audit Program
- `DELETE /api/v2/quality/audits/internal/programs/{program}/clauses/{clause}` — Remove Internal Audit Clause

### Authorization Links
- `GET /api/integration-authorization-links/supported` — List Integrations Supporting Authorization Links

### Campaigns
- `GET /api/advertising/tiktok-ads/campaigns/{campaign}/videos` — List TikTok GMV Max Campaign Videos

### CAPA
- `DELETE /api/v2/quality/capa/{capa}/actions/{capaAction}` — Remove CAPA Action
- `DELETE /api/v2/quality/capa/{capa}/documents/{document}` — Remove CAPA Document

### Checks
- `DELETE /api/v2/quality/checks/schedules/{schedule}` — Delete Check Schedule

### CommerceHub OrderStream
- `GET /api/commercehub/integrations` — List CommerceHub OrderStream Connections
- `DELETE /api/commercehub/integrations/{instance}` — Delete CommerceHub OrderStream Connection
- `GET /api/commercehub/integrations/{instance}` — Get CommerceHub OrderStream Connection
- `GET /api/commercehub/integrations/{instance}/documents` — List CommerceHub Documents
- `GET /api/commercehub/integrations/{instance}/documents/counts` — Count CommerceHub Documents
- `GET /api/commercehub/integrations/{instance}/documents/{document}` — Get CommerceHub Document
- `GET /api/commercehub/integrations/{instance}/documents/{document}/download` — Download CommerceHub Document
- `GET /api/commercehub/integrations/{instance}/health` — Get CommerceHub OrderStream Connection Health
- `DELETE /api/commercehub/integrations/{instance}/item-mappings` — Bulk Delete CommerceHub Item Mappings
- `GET /api/commercehub/integrations/{instance}/item-mappings` — List CommerceHub Item Mappings
- `GET /api/commercehub/integrations/{instance}/item-mappings/customers` — List CommerceHub Item Mapping Customers
- `DELETE /api/commercehub/integrations/{instance}/item-mappings/{mapping}` — Delete CommerceHub Item Mapping
- `GET /api/commercehub/integrations/{instance}/items` — List CommerceHub Partner Items
- `GET /api/commercehub/integrations/{instance}/items/unmapped-counts` — Count Unmapped CommerceHub Items
- `GET /api/commercehub/integrations/{instance}/orders` — List CommerceHub Purchase Orders
- `GET /api/commercehub/integrations/{instance}/orders/counts` — Count CommerceHub Purchase Orders
- `GET /api/commercehub/integrations/{instance}/orders/{purchaseOrder}` — Get CommerceHub Purchase Order
- `GET /api/commercehub/integrations/{instance}/partners` — List CommerceHub Retailers
- `GET /api/commercehub/integrations/{instance}/partners/{partner}/onboarding` — Get CommerceHub Retailer Certification Checklist
- `GET /api/commercehub/profiles` — List CommerceHub Retailer Profiles
- `GET /api/commercehub/sales-orders/{salesOrder}/cancellable` — List Cancellable CommerceHub Order Lines

### Complaints
- `DELETE /api/v2/quality/complaints/{complaint}/documents/{document}` — Delete Complaint Document

### Connections
- `DELETE /api/v2/integrations/bartender/connections/{bartenderConnection}` — Archive BarTender Connection

### Documents
- `DELETE /api/v2/quality/documents/{id}/links/{id2}` — Delete Document Link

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

### Environmental Monitoring
- `DELETE /api/v2/food-safety/environmental-monitoring/pest/reports/{report}` — Delete Pest Contractor Report
- `DELETE /api/v2/food-safety/environmental-monitoring/sampling-plans/{samplingPlan}` — Delete Sampling Plan

### Equipment & Maintenance
- `DELETE /api/v2/quality/equipment/downtime/{downtime}` — Delete Equipment Downtime
- `DELETE /api/v2/quality/equipment/pm-plans/{pmPlan}` — Delete PM Plan
- `DELETE /api/v2/quality/equipment/work-orders/{workOrder}/labour/{labour}` — Delete Work Order Labour
- `DELETE /api/v2/quality/equipment/work-orders/{workOrder}/parts/{part}` — Delete Work Order Part
- `DELETE /api/v2/quality/equipment/work-orders/{workOrder}/services/{service}` — Delete Work Order Service
- `DELETE /api/v2/quality/equipment/{equipment}` — Delete Equipment
- `DELETE /api/v2/quality/equipment/{equipment}/procedures/{document}` — Unlink Equipment Procedure

### Equipment Hazards
- `DELETE /api/v2/food-safety/equipment/hazards/{equipmentHazard}` — Remove Equipment Hazard

### Field Mappings
- `DELETE /api/v2/integrations/bartender/mappings/{bartenderLabelMapping}` — Delete Field Mapping

### FSVP
- `DELETE /api/v2/food-safety/fsvp/{record}` — Delete FSVP Record

### Hub
- `DELETE /api/v2/quality/hub/teams/{id}` — Delete Team
- `DELETE /api/v2/quality/hub/teams/{id}/members` — Remove Team Members
- `DELETE /api/v2/quality/hub/workers/{id}/badge` — Revoke Worker Badge
- `DELETE /api/v2/quality/hub/workers/{id}/pin` — Clear Worker Signing PIN

### Incidents
- `DELETE /api/v2/quality/incidents/templates/{incidentTemplate}` — Delete Incident Template
- `DELETE /api/v2/quality/incidents/{incident}/documents/{document}` — Remove Incident Document
- `DELETE /api/v2/quality/incidents/{incident}/lots/{incidentLot}` — Remove Incident Lot

### Ledger (Accounting v2)
- `GET /api/ledger/history/channel-cogs` — List History COGS by Channel
- `GET /api/ledger/history/channel-cogs/{month}` — List History COGS Month Lines
- `GET /api/ledger/history/coverage` — Get History Coverage

### Plans
- `DELETE /api/v2/food-safety/plans/{plan}` — Delete Food Safety Plan
- `DELETE /api/v2/food-safety/plans/{plan}/analyses/{analysis}` — Delete Hazard Analysis
- `DELETE /api/v2/food-safety/plans/{plan}/ccps/{ccp}` — Delete CCP
- `DELETE /api/v2/food-safety/plans/{plan}/controls/{control}` — Delete Preventive Control
- `DELETE /api/v2/food-safety/plans/{plan}/steps/{step}` — Delete Process Step
- `DELETE /api/v2/food-safety/plans/{plan}/validations/{validation}` — Delete Control Validation

### Products
- `GET /api/fitment-sets` — List Fitment Sets
- `DELETE /api/fitment-sets/{fitmentSet}` — Delete Fitment Set
- `GET /api/fitment-sets/{fitmentSet}` — Get Fitment Set
- `GET /api/fitment/vocabulary` — Get Fitment Vocabulary
- `GET /api/fitment/vocabulary/attributes` — Get Fitment Vocabulary Attributes
- `GET /api/fitment/vocabulary/values` — List Fitment Vocabulary Values

### Rithum DSCO
- `GET /api/dsco/{integrationInstance}/invoices` — List Rithum DSCO Invoices
- `GET /api/dsco/{integrationInstance}/invoices/{invoice}` — Get Rithum DSCO Invoice

### Send Planner
- `DELETE /api/send-planner/networks/{warehouse}/products/{product}/listings` — Clear Product Listing Choice
- `DELETE /api/send-plans/{sendPlan}/lines/{line}/listing` — Clear Send Plan Line Listing

### Sensors
- `DELETE /api/v2/quality/sensors/thresholds/{threshold}` — Delete Sensor Threshold

### Suppliers
- `DELETE /api/v2/quality/suppliers/certificate-types/{certificateType}` — Delete Certificate Type
- `DELETE /api/v2/quality/suppliers/{supplier}/approved-items/{item}` — Delete Supplier Approved Item
- `DELETE /api/v2/quality/suppliers/{supplier}/certificate-requirements/{requirement}` — Delete Supplier Certificate Requirement

### Training
- `DELETE /api/v2/quality/training/action-items/{id}` — Delete Meeting Action Item
- `DELETE /api/v2/quality/training/courses/{id}/requirements/{id2}` — Delete Training Requirement
- `DELETE /api/v2/quality/training/sessions/{id}` — Delete Training Session
- `DELETE /api/v2/quality/training/sessions/{id}/attendees/{id2}` — Remove Training Session Attendee

### WooCommerce
- `DELETE /api/woo-commerce/payout-mappings/groups/{wooCommercePayoutMappingGroup}` — Delete WooCommerce Payout Mapping Group

_…plus 585 more (see the API reference)._

## Changed

### Amazon
- `PUT /api/amazon/{integrationInstance}/draft-inbound-plans/{draft_inbound_plan}` — Update Draft Inbound Plan
  - new response code(s): `409`

### Ledger (Accounting v2)
- `POST /api/ledger/history/imports` — Import History
  - new response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
