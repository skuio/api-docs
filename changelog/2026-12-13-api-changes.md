---
title: API changes — 2026-12-13
description: This release includes 42 additions.
authors: [product-team]
tags: [added]
date: 2026-12-13
---

This release includes 42 additions.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Checks
- `GET /api/v2/floor/checks/offline-pack` — Get Offline Pack
- `POST /api/v2/floor/checks/offline-photos` — Upload Offline Check Photo
- `POST /api/v2/floor/checks/sync` — Sync Offline Check Run
- `GET /api/v2/floor/checks/sync/{clientUuid}` — Get Offline Sync Result
- `GET /api/v2/quality/checks/offline-syncs` — List Offline Syncs
- `POST /api/v2/quality/checks/offline-syncs/bulk-resolve` — Bulk Resolve Offline Syncs
- `GET /api/v2/quality/checks/offline-syncs/{sync}` — Get Offline Sync
- `GET /api/v2/quality/checks/offline-syncs/{sync}/photos/{document}` — Get Offline Sync Photo
- `POST /api/v2/quality/checks/offline-syncs/{sync}/resolve` — Resolve Offline Sync
- `POST /api/v2/quality/checks/runs/{run}/void` — Void Check Run
- `POST /api/v2/quality/lab-results` — Submit Lab Results
- `GET /api/v2/quality/lab-results/imports` — List Lab Results Imports
- `POST /api/v2/quality/lab-results/imports` — Upload Lab Results File
- `GET /api/v2/quality/lab-results/imports/{import}` — Get Lab Results Import
- `POST /api/v2/quality/lab-results/imports/{import}/apply` — Apply Lab Results Import
- `POST /api/v2/quality/lab-results/imports/{import}/discard` — Discard Lab Results Import
- `GET /api/v2/quality/lab-results/imports/{import}/file` — Download Lab Results Import File
- `POST /api/v2/quality/lab-results/imports/{import}/lots/{lot}/retry` — Retry Lab Results Import Lot
- `PUT /api/v2/quality/lab-results/imports/{import}/mapping` — Set Lab Results Import Mapping
- `GET /api/v2/quality/lab-results/imports/{import}/problems.csv` — Download Lab Results Import Problems CSV
- `POST /api/v2/quality/lab-results/imports/{import}/resolve` — Resolve Lab Results Import Rows
- `GET /api/v2/quality/lab-results/imports/{import}/rows` — List Lab Results Import Rows
- `GET /api/v2/quality/lab-results/waiting` — List Lab Results Waiting for Their Lot
- `POST /api/v2/quality/lab-results/waiting/resolve` — Resolve Waiting Lab Results
- `GET /api/v2/quality/labs` — List Labs
- `POST /api/v2/quality/labs` — Create Lab
- `GET /api/v2/quality/labs/{lab}` — Get Lab
- `PUT /api/v2/quality/labs/{lab}` — Update Lab
- `PUT /api/v2/quality/labs/{lab}/aliases` — Replace Lab Analyte Aliases
- `POST /api/v2/quality/labs/{lab}/archive` — Archive Lab
- `POST /api/v2/quality/labs/{lab}/unarchive` — Unarchive Lab

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/field-mappings` — Get Channel Field Mapping
- `PUT /api/integration-instances/{integrationInstance}/field-mappings/target` — Set Channel Field Source
- `PUT /api/integration-instances/{integrationInstance}/field-mappings/transforms` — Set Channel Field Transforms

### Receiving Inspections
- `GET /api/receiving-inspections/offline-settings` — Get Offline Inspection Settings
- `PUT /api/receiving-inspections/offline-settings` — Update Offline Inspection Settings
- `GET /api/receiving-inspections/offline-syncs` — List Offline Inspection Syncs
- `GET /api/receiving-inspections/offline-syncs/{sync}` — Get Offline Inspection Sync
- `GET /api/receiving-inspections/offline-syncs/{sync}/photos/{document}` — Get Offline Inspection Sync Photo
- `POST /api/receiving-inspections/offline-syncs/{sync}/resolve` — Resolve Offline Inspection Sync

### Sales Channel Product Templates
- `GET /api/v2/sales-channels/{salesChannel}/categories/used` — List Sales Channel Categories Used by Products
- `GET /api/v2/sales-channels/{salesChannel}/core-fields` — Get Sales Channel Core Fields

_Spec version 1.0.0 → 1.0.0._
