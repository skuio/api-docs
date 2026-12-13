---
title: API changes — 2026-12-13
description: This release includes 123 additions, 6 changes.
authors: [product-team]
tags: [added, changed]
date: 2026-12-13
---

This release includes 123 additions, 6 changes.

<!-- truncate -->

> 📖 Full endpoint details are in the [API reference](/docs/api/introduction).

## Added

### Board Stages
- `GET /api/v2/quality/board-stages` — List Board Stages
- `POST /api/v2/quality/board-stages` — Create Board Stage
- `POST /api/v2/quality/board-stages/reorder` — Reorder Board Stages
- `DELETE /api/v2/quality/board-stages/{stage}` — Delete Board Stage

### CAPA
- `GET /api/v2/quality/capa/board` — Get CAPA Board
- `GET /api/v2/quality/capa/board/columns/{stage}` — Get CAPA Board Column
- `POST /api/v2/quality/capa/{capa}/board-move` — Move CAPA on Board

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
- `GET /api/v2/quality/lab-results/imports/{import}/problems.csv` — Download Lab Results Import Problems CSV
- `POST /api/v2/quality/lab-results/imports/{import}/resolve` — Resolve Lab Results Import Rows
- `GET /api/v2/quality/lab-results/imports/{import}/rows` — List Lab Results Import Rows
- `GET /api/v2/quality/lab-results/waiting` — List Lab Results Waiting for Their Lot
- `POST /api/v2/quality/lab-results/waiting/resolve` — Resolve Waiting Lab Results
- `GET /api/v2/quality/labs` — List Labs
- `POST /api/v2/quality/labs` — Create Lab
- `GET /api/v2/quality/labs/{lab}` — Get Lab
- `POST /api/v2/quality/labs/{lab}/archive` — Archive Lab
- `POST /api/v2/quality/labs/{lab}/unarchive` — Unarchive Lab

### Incidents
- `GET /api/v2/quality/incidents/board` — Get Incident Board
- `GET /api/v2/quality/incidents/board/columns/{stage}` — Get Incident Board Column
- `POST /api/v2/quality/incidents/{incident}/board-move` — Move Incident on Board

### Process Control
- `GET /api/v2/quality/spc/characteristics` — List Process Characteristics
- `POST /api/v2/quality/spc/characteristics` — Create Process Characteristic
- `GET /api/v2/quality/spc/characteristics/export` — Export Process Characteristics
- `DELETE /api/v2/quality/spc/characteristics/{characteristic}` — Delete Process Characteristic
- `GET /api/v2/quality/spc/characteristics/{characteristic}` — Get Process Characteristic
- `POST /api/v2/quality/spc/characteristics/{characteristic}/archive` — Archive Process Characteristic
- `GET /api/v2/quality/spc/characteristics/{characteristic}/capability` — Get Process Capability
- `GET /api/v2/quality/spc/characteristics/{characteristic}/chart` — Get Control Chart
- `GET /api/v2/quality/spc/characteristics/{characteristic}/chart/export` — Export Control Chart
- `GET /api/v2/quality/spc/characteristics/{characteristic}/limit-sets` — List Control Limit Sets
- `POST /api/v2/quality/spc/characteristics/{characteristic}/limit-sets` — Lock Control Limits
- `POST /api/v2/quality/spc/characteristics/{characteristic}/limit-sets/trial` — Compute Trial Control Limits
- `POST /api/v2/quality/spc/characteristics/{characteristic}/pause` — Pause Process Characteristic
- `POST /api/v2/quality/spc/characteristics/{characteristic}/resume` — Resume Process Characteristic
- `POST /api/v2/quality/spc/characteristics/{characteristic}/unarchive` — Unarchive Process Characteristic
- `GET /api/v2/quality/spc/signals` — List Process Signals
- `GET /api/v2/quality/spc/signals/export` — Export Process Signals
- `GET /api/v2/quality/spc/signals/pareto` — Get Process Signal Pareto
- `GET /api/v2/quality/spc/signals/{signal}` — Get Process Signal
- `POST /api/v2/quality/spc/signals/{signal}/acknowledge` — Acknowledge Process Signal
- `POST /api/v2/quality/spc/signals/{signal}/raise-incident` — Raise Incident From Process Signal
- `POST /api/v2/quality/spc/signals/{signal}/resolve` — Resolve Process Signal
- `GET /api/v2/quality/spc/subgroups/{subgroup}` — Get Control Chart Point
- `POST /api/v2/quality/spc/subgroups/{subgroup}/exclude` — Exclude Control Chart Point
- `POST /api/v2/quality/spc/subgroups/{subgroup}/include` — Include Control Chart Point

### Product Listings
- `GET /api/integration-instances/{integrationInstance}/field-mappings` — Get Channel Field Mapping

### Receiving Inspections
- `GET /api/purchase-orders/{purchaseOrder}/receiving-plan` — Get Receiving Plan for a Purchase Order
- `POST /api/receiving-inspection-decisions/{decision}/inspect` — Inspect a Missed Receipt
- `POST /api/receiving-inspection-decisions/{decision}/override` — Override a Receiving Inspection Decision
- `GET /api/receiving-inspection-decisions/{decision}/requirement` — Get the Sample for a Receiving Decision
- `GET /api/receiving-inspections/decisions` — List Receiving Inspection Decisions
- `GET /api/receiving-inspections/missed` — List Missed Receiving Inspections
- `GET /api/receiving-inspections/offline-settings` — Get Offline Inspection Settings
- `GET /api/receiving-inspections/offline-syncs` — List Offline Inspection Syncs
- `GET /api/receiving-inspections/offline-syncs/{sync}` — Get Offline Inspection Sync
- `GET /api/receiving-inspections/offline-syncs/{sync}/photos/{document}` — Get Offline Inspection Sync Photo
- `POST /api/receiving-inspections/offline-syncs/{sync}/resolve` — Resolve Offline Inspection Sync
- `GET /api/v2/defect-categories` — List Defect Categories
- `POST /api/v2/defect-categories` — Create Defect Category
- `POST /api/v2/defect-categories/reorder` — Reorder Defect Categories
- `POST /api/v2/defect-categories/{category}/archive` — Archive Defect Category
- `POST /api/v2/defect-categories/{category}/unarchive` — Unarchive Defect Category
- `GET /api/v2/defects` — List Defects
- `POST /api/v2/defects` — Create Defect
- `POST /api/v2/defects/bulk` — Bulk Update Defects
- `POST /api/v2/defects/starter-list` — Add Starter Defects
- `GET /api/v2/defects/stats` — Get Defect Statistics
- `GET /api/v2/defects/{defect}` — Get Defect
- `POST /api/v2/defects/{defect}/archive` — Archive Defect
- `GET /api/v2/defects/{defect}/reference-photo` — Download Defect Reference Photo
- `POST /api/v2/defects/{defect}/reference-photo` — Upload Defect Reference Photo
- `POST /api/v2/defects/{defect}/unarchive` — Unarchive Defect
- `GET /api/v2/receiving-inspection-rules` — List Receiving Inspection Rules
- `POST /api/v2/receiving-inspection-rules` — Create Receiving Inspection Rule
- `DELETE /api/v2/receiving-inspection-rules/{rule}` — Delete Receiving Inspection Rule
- `GET /api/v2/sampling-plans` — List Sampling Plans
- `GET /api/v2/sampling-plans/{plan}` — Get Sampling Plan
- `GET /api/v2/sampling-states` — List Sampling States
- `GET /api/v2/sampling-states/{supplier}/{product}` — Get Sampling State
- `GET /api/v2/sampling/iso-2859-1/code-letter` — Get ISO 2859-1 Code Letter

### Sales Channel Product Templates
- `GET /api/v2/sales-channels/{salesChannel}/categories/used` — List Sales Channel Categories Used by Products
- `GET /api/v2/sales-channels/{salesChannel}/core-fields` — Get Sales Channel Core Fields

_…plus 23 more (see the API reference)._

## Changed

### CAPA
- `PUT /api/v2/quality/capa/{capa}` — Update CAPA
  - new response code(s): `409`
- `POST /api/v2/quality/capa/{capa}/cancel` — Cancel CAPA
  - new response code(s): `409`
- `POST /api/v2/quality/capa/{capa}/effectiveness-checks` — Record Effectiveness Check
  - new response code(s): `409`

### Incidents
- `PUT /api/v2/quality/incidents/{incident}` — Update Incident
  - new response code(s): `409`
- `POST /api/v2/quality/incidents/{incident}/close` — Close Incident
  - new response code(s): `409`
- `POST /api/v2/quality/incidents/{incident}/void` — Void Incident
  - new response code(s): `409`

_Spec version 1.0.0 → 1.0.0._
