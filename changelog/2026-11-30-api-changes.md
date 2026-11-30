---
title: API changes — 2026-11-30
description: This release includes 21 additions.
authors: [product-team]
tags: [added]
date: 2026-11-30
---

This release includes 21 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Inbound Shipments
- `GET /api/inbound-shipment-receipts/{receipt}/attachments` — List Receipt Attachments
- `POST /api/inbound-shipment-receipts/{receipt}/attachments` — Upload Receipt Attachment
- `DELETE /api/inbound-shipment-receipts/{receipt}/attachments/{attachment}` — Delete Receipt Attachment
- `GET /api/inbound-shipment-receipts/{receipt}/attachments/{attachment}/download` — Download Receipt Attachment
- `GET /api/inbound-shipment-receipts/{receipt}/attachments/{attachment}/view` — View Receipt Attachment

### Ledger (Accounting v2)
- `POST /api/ledger/settings/generation/network-history` — Answer Network History Posting

### Supplier Packing Slip OCR
- `GET /api/supplier-packing-slips/ocr-settings` — Get Packing Slip OCR Settings
- `PUT /api/supplier-packing-slips/ocr-settings` — Update Packing Slip OCR Settings
- `POST /api/supplier-packing-slips/ocr-settings/test-connection` — Test Packing Slip OCR Connection
- `POST /api/supplier-packing-slips/ocr/upload` — Upload Supplier Packing Slip
- `DELETE /api/supplier-packing-slips/ocr/{extraction}` — Delete Packing Slip Extraction
- `GET /api/supplier-packing-slips/ocr/{extraction}` — Get Packing Slip Extraction
- `POST /api/supplier-packing-slips/ocr/{extraction}/attach-to-receipt` — Attach Packing Slip to Receipt
- `POST /api/supplier-packing-slips/ocr/{extraction}/continue` — Continue Packing Slip Against Another Purchase Order
- `POST /api/supplier-packing-slips/ocr/{extraction}/create-receipt` — Create Receipt from Packing Slip
- `POST /api/supplier-packing-slips/ocr/{extraction}/force-continue` — Continue Duplicate Packing Slip
- `GET /api/supplier-packing-slips/ocr/{extraction}/pdf` — Get Packing Slip Document
- `POST /api/supplier-packing-slips/ocr/{extraction}/purchase-order` — Set Packing Slip Purchase Order
- `GET /api/supplier-packing-slips/ocr/{extraction}/receipts` — List Receipts for Packing Slip Purchase Order
- `POST /api/supplier-packing-slips/ocr/{extraction}/rescan` — Rescan Packing Slip
- `POST /api/supplier-packing-slips/ocr/{extraction}/supplier` — Set Packing Slip Supplier

_Spec version 1.0.0 → 1.0.0._
