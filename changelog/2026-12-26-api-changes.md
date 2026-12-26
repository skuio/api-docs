---
title: API changes — 2026-12-26
description: This release includes 5 additions.
authors: [product-team]
tags: [added]
date: 2026-12-26
---

This release includes 5 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Assemblies
- `POST /api/assemblies/bulk-delete-impact` — Preview Bulk Delete Impact

### Lot Compliance
- `POST /api/v2/coa-extractions/{coaExtraction}/file` — Upload COA Document Again

### Purchase Orders
- `GET /api/consignment/to-settle` — List Consignment Purchase Orders to Settle

### Sales Invoices
- `PUT /api/sales-invoices/{salesInvoice}/notes/{noteId}` — Update Sales Invoice Note

### Vendor Deposits
- `GET /api/vendor-deposits/po-by-shipping-stage/unscheduled` — List Purchase Orders Without a Payment Schedule

_Spec version 1.0.0 → 1.0.0._
