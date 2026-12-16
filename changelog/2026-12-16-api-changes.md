---
title: API changes — 2026-12-16
description: This release includes 108 additions, 81 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-16
---

This release includes 108 additions, 81 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Actions
- `POST /api/integration-instances/{integrationInstance}/customer-sync/pause` — Pause Customer Sync
- `GET /api/integration-instances/{integrationInstance}/customer-sync/preview` — Get Customer Sync Preview
- `POST /api/integration-instances/{integrationInstance}/customer-sync/preview` — Start Customer Sync Preview
- `POST /api/integration-instances/{integrationInstance}/customer-sync/resume` — Resume Customer Sync
- `POST /api/integration-instances/{integrationInstance}/customer-sync/start` — Start Customer Sync

### Activity
- `GET /api/integration-instances/{integrationInstance}/customer-sync/events` — List Customer Sync Activity

### Configurable Products
- `GET /api/configurable-products/{id}/shipped-lines` — List A Configured SKU's Shipped-Line Changes
- `POST /api/configurable-products/{id}/shipped-lines` — Start Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/preview` — Preview Moving A Configured SKU's Shipped Lines
- `GET /api/configurable-products/{id}/shipped-lines/{move}` — Get A Configured SKU Shipped-Line Change
- `GET /api/configurable-products/{id}/shipped-lines/{move}/lines` — List A Configured SKU Shipped-Line Change's Lines
- `POST /api/configurable-products/{id}/shipped-lines/{move}/resume` — Resume A Configured SKU Shipped-Line Change
- `POST /api/configurable-products/{id}/shipped-lines/{move}/undo` — Undo A Configured SKU Shipped-Line Change

### CRM
- `GET /api/v2/customers/{customer}/marketing-consent` — Get Customer Marketing Consent
- `GET /api/v2/customers/{customer}/marketing-consent/history` — List Customer Marketing Consent History
- `POST /api/v2/customers/{customer}/marketing-consent/reset-link` — Reset Customer Preference Link
- `GET /api/v2/customers/{customer}/privacy-requests` — List Customer Privacy Requests
- `POST /api/v2/marketing-consent/bulk` — Bulk Update Marketing Consent
- `POST /api/v2/marketing-consent/by-identifier` — Record Marketing Consent by Email or Phone
- `GET /api/v2/privacy-requests` — List Privacy Requests
- `POST /api/v2/privacy-requests` — Create Privacy Request
- `GET /api/v2/privacy-requests/{privacyRequest}` — Get Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/assign` — Assign Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/cancel` — Cancel Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/complete` — Complete Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/erase` — Erase Privacy Request Customer
- `POST /api/v2/privacy-requests/{privacyRequest}/erasure-preview` — Preview Privacy Request Erasure
- `POST /api/v2/privacy-requests/{privacyRequest}/export` — Generate Privacy Request Export
- `GET /api/v2/privacy-requests/{privacyRequest}/export/download` — Download Privacy Request Export
- `POST /api/v2/privacy-requests/{privacyRequest}/export/send` — Send Privacy Request Export
- `POST /api/v2/privacy-requests/{privacyRequest}/extend` — Extend Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/link-customer` — Link Customer to Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/reject` — Reject Privacy Request
- `POST /api/v2/privacy-requests/{privacyRequest}/verify` — Verify Privacy Request Identity

### Customers
- `GET /api/communications/voice/outcomes` — List Call Outcomes
- `GET /api/customers/{customer}/sync` — Get Customer Sync Status
- `POST /api/customers/{customer}/sync` — Sync Customer Now

### dotdigital
- `POST /api/dotdigital/instances` — Connect dotdigital Account
- `DELETE /api/dotdigital/instances/{instance}` — Disconnect dotdigital Account
- `GET /api/dotdigital/instances/{instance}` — Get dotdigital Connection
- `PUT /api/dotdigital/instances/{instance}` — Update dotdigital Connection
- `PUT /api/dotdigital/instances/{instance}/credentials` — Replace dotdigital Credentials
- `GET /api/dotdigital/instances/{instance}/data-fields` — List dotdigital Data Fields
- `POST /api/dotdigital/instances/{instance}/data-fields` — Create dotdigital Data Field
- `GET /api/dotdigital/instances/{instance}/lists` — List dotdigital Lists
- `POST /api/dotdigital/instances/{instance}/lists/refresh` — Refresh dotdigital Lists
- `POST /api/dotdigital/instances/{instance}/test` — Test dotdigital Connection
- `GET /api/dotdigital/instances/{instance}/unmatched-contacts` — List Unmatched dotdigital Contacts
- `POST /api/dotdigital/instances/{instance}/unmatched-contacts/{contactId}/create-customer` — Create Customer from dotdigital Contact

### Floor Work Steps
- `GET /api/v2/floor/steps` — List Work Steps
- `GET /api/v2/floor/steps/resolve` — Resolve Work Step Scan
- `POST /api/v2/floor/steps/runs/{run}/photo` — Upload Work Step Check Photo
- `POST /api/v2/floor/steps/runs/{run}/recheck` — Recheck Work Step Check Run
- `POST /api/v2/floor/steps/runs/{run}/submit` — Submit Work Step Check Run
- `GET /api/v2/floor/steps/{moOperation}` — Get Work Step
- `POST /api/v2/floor/steps/{moOperation}/checks/{kind}` — Prepare Work Step Check Run
- `POST /api/v2/floor/steps/{moOperation}/complete` — Complete Work Step
- `POST /api/v2/floor/steps/{moOperation}/pause` — Pause Work Step
- `POST /api/v2/floor/steps/{moOperation}/resume` — Resume Work Step
- `POST /api/v2/floor/steps/{moOperation}/start` — Start Work Step

### Freight
- `GET /api/freight/connections/{id}/carriers` — List ShipEngine LTL Carrier Accounts
- `POST /api/freight/connections/{id}/carriers` — Connect ShipEngine LTL Carrier Account
- `GET /api/freight/connections/{id}/carriers/available` — List Available ShipEngine LTL Carriers
- `GET /api/freight/connections/{id}/carriers/requirements/{code}` — Get ShipEngine LTL Carrier Credential Requirements
- `POST /api/freight/connections/{id}/carriers/sync` — Sync ShipEngine LTL Carrier Accounts
- `PUT /api/freight/connections/{id}/carriers/{carrier}` — Update ShipEngine LTL Carrier Account
- `GET /api/freight/invoices` — List Freight Invoices
- `POST /api/freight/invoices` — Upload Freight Invoice
- `GET /api/freight/invoices/summary` — Get Freight Invoice Status Counts
- `DELETE /api/freight/invoices/{invoice}` — Delete Freight Invoice
- `GET /api/freight/invoices/{invoice}` — Get Freight Invoice
- `POST /api/freight/invoices/{invoice}/confirm-not-duplicate` — Confirm Freight Invoice Is Not a Duplicate
- `GET /api/freight/invoices/{invoice}/file` — Download Freight Invoice File
- `POST /api/freight/invoices/{invoice}/rescan` — Read Freight Invoice Again
- `POST /api/freight/invoices/{invoice}/variances/resolve` — Resolve Freight Invoice Differences
- `GET /api/freight/shipments/{id}/documents/{document}` — Download Freight Load Document
- `POST /api/freight/shipments/{id}/documents/{document}/audit` — Audit Freight Load Document as Invoice
- `GET /api/freight/shipments/{id}/invoices` — List Freight Load Invoices

### Linked Contacts
- `GET /api/integration-instances/{integrationInstance}/customer-sync/links` — List Linked Contacts
- `POST /api/integration-instances/{integrationInstance}/customer-sync/links/resync` — Resync Linked Contacts
- `DELETE /api/integration-instances/{integrationInstance}/customer-sync/links/{link}` — Unlink Contact
- `POST /api/integration-instances/{integrationInstance}/customer-sync/links/{link}/resolve` — Resolve Linked Contact

### Products
- `POST /api/v2/labels/bartender/products/{productIds}` — Send Product Labels to BarTender
- `GET /api/v2/labels/products/{productIds}` — Get Product Label Items
- `POST /api/v2/labels/products/{productIds}/preview` — Preview Product Labels
- `POST /api/v2/labels/products/{productIds}/print` — Print Product Labels

### Reporting
- `GET /api/reporting/sales-tax/layout` — Get Sales Tax Report Layout
- `GET /api/reporting/sales-tax/vat-return` — Get VAT Return
- `GET /api/reporting/sales-tax/vat-return/documents` — List VAT Return Box Documents

### Sales Orders
- `POST /api/sales-orders/source/bulk` — Bulk Set Sales Order Source
- `DELETE /api/sales-orders/{salesOrder}/source` — Reset Sales Order Source
- `GET /api/sales-orders/{salesOrder}/source` — Get Sales Order Source

### Settings
- `GET /api/customer-sync/fields` — List Customer Sync Fields
- `GET /api/integration-instances/{integrationInstance}/customer-sync/settings` — Get Customer Sync Settings

### Work Step Checks
- `POST /api/v2/manufacturing-orders/{manufacturingOrder}/output-hold/release` — Release Output Hold
- `GET /api/v2/mo-operations/{moOperation}/checks` — Get Work Step Checks
- `POST /api/v2/mo-operations/{moOperation}/checks/{kind}` — Prepare Work Step Check
- `GET /api/v2/work-step-checks/applicable` — List Applicable Work Step Checks
- `GET /api/v2/work-step-checks/routing-steps` — Search Routing Steps
- `POST /api/v2/work-step-checks/runs/{run}/recheck` — Recheck Work Step Check

_…plus 8 more (see the API reference)._

## Changed

### Amazon
- `GET /api/amazon/unified/fifo-inventory-valuation` — Get FIFO Inventory Valuation
  - removed response code(s): `200`
- `GET /api/amazon/unified/fifo-inventory-valuation/max-date` — Get Max Report Date
  - removed response code(s): `200`
- `GET /api/amazon/unified/fifo-layers/cogs` — List FIFO Layers
  - removed response code(s): `200`
- `GET /api/amazon/unified/fifo-layers/cogs/export` — Export FIFO Layers
  - removed response code(s): `200`
- `DELETE /api/amazon/unified/financial-event-groups/{financialEventGroup}/accounting-transactions` — Delete Accounting Transactions
  - removed response code(s): `200`
- `PUT /api/amazon/unified/financial-event-groups/{financialEventGroup}/base-currency-rate` — Update Base Currency Rate
  - removed response code(s): `200`
- `POST /api/amazon/unified/financial-event-groups/{financialEventGroup}/generate-accounting-transactions` — Generate Accounting Transactions
  - removed response code(s): `200`
- `GET /api/amazon/unified/valuation-snapshots` — List Valuation Snapshots
  - removed response code(s): `200`
- `GET /api/amazon/unified/valuation-snapshots/totals` — Get Valuation Totals
  - removed response code(s): `200`

### Export
- `GET /api/export/purchase-orders/{id}/export-lines` — Export Purchase Order Lines
  - removed response code(s): `200`
- `GET /api/export/purchase-orders/{purchase_order}/invoice/csv` — Download Purchase Order Invoice CSV
  - removed response code(s): `200`
- `GET /api/export/purchase-orders/{purchase_order}/invoice/pdf` — Download Purchase Order Invoice PDF
  - removed response code(s): `200`
- `GET /api/export/v2/sales-order-line-financials` — Export Sales Order Line Financials (V2)
  - removed response code(s): `200`

### Inventory Intelligence
- `GET /api/inventory-aging/export` — Export Inventory Aging to CSV
  - removed response code(s): `200`

### Landed Cost Breakdown
- `POST /api/reporting/landed-cost-breakdown` — Generate Landed Cost Breakdown Report
  - removed response code(s): `200`
- `GET /api/reporting/landed-cost-breakdown/export` — Export Landed Cost Breakdown (CSV)
  - removed response code(s): `200`

### Landed Cost Invoice OCR
- `PUT /api/cost-category-keyword-aliases` — Replace Cost Category Keyword Aliases
  - removed response code(s): `200`
- `POST /api/landed-cost-invoices/ocr/upload` — Upload Landed Cost Invoice PDF
  - removed response code(s): `200`
- `DELETE /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}` — Delete Extraction
  - removed response code(s): `200`
- `GET /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}` — Get Extraction
  - removed response code(s): `200`
- `POST /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}/apply` — Apply Extraction (Create Bills)
  - removed response code(s): `200`
- `PATCH /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}/draft` — Save Draft (Working State)
  - removed response code(s): `200`
- `GET /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}/pdf` — Stream Extraction PDF
  - removed response code(s): `200`
- `POST /api/landed-cost-invoices/ocr/{landed_cost_extraction_id}/rescan` — Re-scan Extraction
  - removed response code(s): `200`

### Ledger (Accounting v2)
- `GET /api/ledger/entries/export` — Export Journal Entries
  - removed response code(s): `200`
- `GET /api/ledger/history/documents/{document}/file` — Download History Document File
  - removed response code(s): `200`

### Purchase Invoice OCR
- `POST /api/purchase-invoices/ocr/upload` — Upload Supplier Invoice PDF
  - removed response code(s): `200`
- `DELETE /api/purchase-invoices/ocr/{purchase_extraction_id}` — Delete Extraction
  - removed response code(s): `200`
- `GET /api/purchase-invoices/ocr/{purchase_extraction_id}` — Get Invoice Extraction
  - removed response code(s): `200`
- `POST /api/purchase-invoices/ocr/{purchase_extraction_id}/attach-to-invoice` — Attach OCR Document to Existing Invoice
  - removed response code(s): `200`
- `POST /api/purchase-invoices/ocr/{purchase_extraction_id}/create-invoice` — Create Purchase Invoice from Extraction
  - removed response code(s): `200`
- `GET /api/purchase-invoices/ocr/{purchase_extraction_id}/pdf` — Stream Extraction PDF
  - removed response code(s): `200`
- `POST /api/purchase-invoices/ocr/{purchase_extraction_id}/reclassify-as-customer-po` — Reclassify as Customer PO
  - removed response code(s): `200`
- `POST /api/purchase-invoices/ocr/{purchase_extraction_id}/rescan` — Re-scan Extraction
  - removed response code(s): `200`

### Purchase Orders
- `GET /api/purchase-orders/from-document/{id}/file` — Download Original Order Document
  - removed response code(s): `200`

### QuickBooks Online
- `GET /api/qbo/bills/export` — Export Bills
  - removed response code(s): `200`
- `GET /api/qbo/bills/statistics` — Get Bill Statistics
  - removed response code(s): `200`

### Reporting
- `GET /api/reporting/accounting-cogs/export` — Export Accounting COGS
  - removed response code(s): `200`
- `GET /api/reporting/inventory-valuation/export` — Export Inventory Valuation
  - removed response code(s): `200`
- `GET /api/reporting/inventory-value-change/transactions/export` — Export Inventory Value Change Transactions
  - removed response code(s): `200`

### Sales Orders
- `POST /api/sales-orders/import` — Import Sales Orders
  - new response code(s): `202`
  - removed response code(s): `201`

### Vendor Credits
- `DELETE /api/vendor-credits` — Bulk Delete Vendor Credits
  - removed response code(s): `200`
- `PUT /api/vendor-credits/archive` — Bulk Archive Vendor Credits
  - removed response code(s): `200`
- `GET /api/vendor-credits/import/template` — Download Vendor Credit Import Template
  - removed response code(s): `200`
- `GET /api/vendor-credits/list/export` — Export Vendor Credits
  - removed response code(s): `200`
- `GET /api/vendor-credits/ocr/{extraction}/pdf` — Stream Vendor Credit Extraction PDF
  - removed response code(s): `200`
- `PUT /api/vendor-credits/unarchive` — Bulk Unarchive Vendor Credits
  - removed response code(s): `200`
- `GET /api/vendor-credits/{vendorCredit}/attachments/{attachment}/download` — Download Vendor Credit Attachment
  - removed response code(s): `200`
- `GET /api/vendor-credits/{vendorCredit}/attachments/{attachment}/view` — View Attachment Inline
  - removed response code(s): `200`
- `GET /api/vendor-credits/{vendorCredit}/notes` — List Vendor Credit Notes
  - removed response code(s): `200`
- `POST /api/vendor-credits/{vendorCredit}/notes` — Add Vendor Credit Note
  - removed response code(s): `200`
- `DELETE /api/vendor-credits/{vendorCredit}/notes/{noteId}` — Delete Vendor Credit Note
  - removed response code(s): `200`
- `DELETE /api/vendor-credits/{vendor_credit}` — Delete Vendor Credit
  - removed response code(s): `200`
- `GET /api/vendor-credits/{vendor_credit}` — Get Vendor Credit
  - removed response code(s): `200`
- `PUT /api/vendor-credits/{vendor_credit}` — Update Vendor Credit
  - removed response code(s): `200`
- `DELETE /api/vendor-credits/{vendor_credit}/allocations/{vendor_credit_allocation}` — Unallocate (Delete Allocation)
  - removed response code(s): `200`
- `PUT /api/vendor-credits/{vendor_credit}/archive` — Archive Vendor Credit
  - removed response code(s): `200`
- `POST /api/vendor-credits/{vendor_credit}/close` — Close Vendor Credit
  - removed response code(s): `200`
- `POST /api/vendor-credits/{vendor_credit}/generate-accounting-transaction` — Generate Accounting Transaction
  - removed response code(s): `200`
- `GET /api/vendor-credits/{vendor_credit}/pdf` — Get Vendor Credit PDF
  - removed response code(s): `200`
- `PUT /api/vendor-credits/{vendor_credit}/unarchive` — Unarchive Vendor Credit
  - removed response code(s): `200`
- `POST /api/vendor-credits/{vendor_credit}/void` — Void Vendor Credit
  - removed response code(s): `200`

### Vendor Deposits
- `DELETE /api/vendor-deposit-applications/{applicationId}` — Unapply Deposit Application
  - removed response code(s): `200`
- `GET /api/vendor-deposits/aging-report` — Get Vendor Deposit Aging Report
  - removed response code(s): `200`
- `POST /api/vendor-deposits/bulk-archive` — Bulk Archive Vendor Deposits
  - removed response code(s): `200`
- `POST /api/vendor-deposits/bulk-delete` — Bulk Delete Vendor Deposits
  - removed response code(s): `200`
- `POST /api/vendor-deposits/bulk-unarchive` — Bulk Unarchive Vendor Deposits
  - removed response code(s): `200`
- `GET /api/vendor-deposits/summary-stats` — Get Vendor Deposit Summary Stats
  - removed response code(s): `200`
- `GET /api/vendor-deposits/supplier-statement/{supplierId}` — Supplier Statement
  - removed response code(s): `200`
- `DELETE /api/vendor-deposits/{vendorDepositId}` — Delete Vendor Deposit
  - removed response code(s): `200`
- `GET /api/vendor-deposits/{vendorDepositId}/activity-log` — Get Vendor Deposit Activity Log
  - removed response code(s): `200`
- `GET /api/vendor-deposits/{vendorDepositId}/attachments` — List Vendor Deposit Attachments
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/attachments` — Upload Vendor Deposit Attachment
  - removed response code(s): `200`
- `DELETE /api/vendor-deposits/{vendorDepositId}/attachments/{attachmentId}` — Delete Vendor Deposit Attachment
  - removed response code(s): `200`
- `GET /api/vendor-deposits/{vendorDepositId}/attachments/{attachmentId}` — Download Vendor Deposit Attachment
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/cancel` — Cancel Vendor Deposit
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/duplicate` — Duplicate Vendor Deposit
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/refunds` — Refund Deposit
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/reject` — Reject Vendor Deposit
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/submit-for-approval` — Submit Vendor Deposit for Approval
  - removed response code(s): `200`
- `POST /api/vendor-deposits/{vendorDepositId}/write-off` — Write Off Vendor Deposit
  - removed response code(s): `200`

_Spec version 1.0.0 → 1.0.0._
