---
title: API changes — 2026-12-04
description: This release includes 3 additions, 1 removal. 1 breaking change — action required.
authors: [product-team]
tags: [added, removed, breaking]
date: 2026-12-04
---

This release includes 3 additions, 1 removal. 1 breaking change — action required.

:::danger Breaking changes — action required
This release removes endpoints or tightens request requirements. Review the **Breaking changes** section below before upgrading your integration.
:::

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## ⚠️ Breaking changes

### Removed endpoints

#### Misc
- **Removed** `POST /api/password/change` — Change Password

## Added

### Bills
- `POST /api/bills/class-split-preview` — Preview Bill Line Split by Class
- `GET /api/bills/line-dimensions` — Get Bill Line Classes

### Purchase Invoices
- `POST /api/purchase-invoices/{purchaseInvoice}/qc-override` — Override Purchase Invoice QC Hold for Payment

_Spec version 1.0.0 → 1.0.0._
