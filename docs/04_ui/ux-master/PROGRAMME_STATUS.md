---
document_id: AIX-UI-MASTER-001-STS
title: AIX-UI-MASTER-001 — Current Programme Status
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Current status, coverage metrics and architecture dependencies of the AIX-UI-MASTER-001 programme
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-29
supersedes: none
baseline_commit: 561f76f
---

# AIX-UI-MASTER-001 — Current Programme Status

> A status summary never overrides its sources (root `CLAUDE.md` §2). Where this file disagrees with `DOCUMENT_REGISTER.md`, `OPEN_FINDINGS.md`, `DECISION_LOG.md`, an acceptance record or a preserved report, the source wins. Update this file at every programme checkpoint ([PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 1).

**As of:** 2026-11-29 · **Repository baseline:** protected `main` = `561f76fcc804dd84a7a22c7309246a4987b4632b` (PR #26 merge; tree `022573fe667656f2aea20a938c677bf41242fdde`, identical to `18abf61`) — VERIFIED in this checkpoint. **Recorded on branch** `docs/AIX-UI-MASTER-001-DOC-001` (local, not pushed, not merged).

## 1. Status of programme elements

| Element | Status | Evidence |
|---|---|---|
| AIX-UI-MASTER-001 (programme) | **IN_PROGRESS (Wave 00) / NOT_ACCEPTED** | Master mandate §62, §65; nothing accepted |
| Master execution mandate v1.0 | **PROPOSED** consolidated execution mandate (self-described "Proposed for owner-authorised execution"; "file reconstruction"); not a verbatim export of the original conversation; its content is not accepted architecture | [mandate/AIX-UI-MASTER-001.md](mandate/AIX-UI-MASTER-001.md) |
| Wave 00 | **IN_PROGRESS / NOT_ACCEPTED** | [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §1 |
| Wave 00 initial planning report | **INCOMPLETE / NOT_ACCEPTED**. Several counts were corrected by C-01 (§3 below); those corrections are themselves reported, not independently verified. | [planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED**. Not run in a fresh or independent session (N-12). | [planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) |
| AIX-UI-MASTER-001-DOC-001 (this checkpoint) | **REVIEW_REQUIRED / NOT_ACCEPTED**. Local documentation-only commit `dc79de1`. Independent review 2026-11-29: **REMEDIATE** (0 BLOCKER, 0 HIGH, 3 MEDIUM, 4 LOW, 3 INFO). Remediation round 1 (DOC-001-R1) reported in a second local commit; **independent delta review and owner acceptance pending**; no finding closed. | [`tasks/AIX-UI-MASTER-001-DOC-001/`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/02-implementation-report.md) |
| C-02a … C-18 | **PROPOSED — not started**. C-03a is the next substantive task, not yet authorised. | [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §2, §7 |
| UXM-01 … UXM-08 canonical deliverables | **PROPOSED — not created**. ID scheme OPEN (OD-UXM-15). Ownership mapped to C-tasks (PROPOSED, DOC-001-R1) | Master §57; Wave 00 §V; [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §10 |
| Waves 01 – 13 | **PROPOSED — not authorised** | Master §56, §63 |
| Wave 14 backend integration | Outside current authorisation | Master §56 |

**Completed tasks (reported):** Wave 00 first session (incomplete by its own statement); C-01. **Accepted tasks within the programme:** none. **Unaccepted:** Wave 00, the Wave 00 report, C-01, DOC-001 (including its remediation round 1).

**Pre-programme accepted foundation:** `V2-SHELL-01` — ACCEPTED (owner technical acceptance; provisional visual acceptance; session-relayed), merged by PR #26. Routes `/v2`, `/v2/client`, `/v2/ops`, `/v2/admin`; typed synthetic fixtures; no authentication, session, API or server action. Carry-forwards R4 and R5. This is a separate task and is not programme acceptance. Evidence: [`tasks/V2-SHELL-01/task.json`](../../03_implementation/tasks/V2-SHELL-01/task.json).

## 2. Architecture dependency status (as reported in C-01 §D; DEC headings re-checked in DOC-001)

| Item | Status | Consequence for the UI programme |
|---|---|---|
| DEC-010 … DEC-014 | ACCEPTED (each within its stated limits; DEC-010 production pre-auth policy NOT APPROVED) | Governing decisions |
| DEC-015 (`STR-04` v0.4) | **PROPOSED — NOT_ACCEPTED**; Round-4 review pending | Banking, virtual account, custody, settlement and safeguarding screens have no accepted architecture (OD-UXM-08) |
| ACC-01 v0.10, AST-01 v1.8 | Blueprint review ACCEPT only; **branch-only, not human-accepted, `PLAN_READY` not set** | Account hierarchy and classification UI provisional (OD-UXM-09) |
| 18 modules with no blueprint | TRE, FEE, PAY, OMS, MKD, LQD, EXE, SUR, RWA-01…04, API, RPT, EXM, EXO, EXC, EXP | Product screens over unresolved architecture |
| IAM-02 | Implementation accepted (source); operational gates OPEN; multi-approver not implemented | Backend-backed approvals cannot be claimed (N-08) |
| AML-01 | Accepted through Phase 3E; Travel Rule, wallet and transaction scope excluded | No Travel Rule capability is implemented |
| Masters 07–11 | APPROVED v1.2, knowingly stale (CAN WAIT) | Data-flow and security constraints unverified for the simulation (Y-18) |
| UI-01 … UI-04 | DRAFT | UI governance baseline is draft |

## 3. Coverage metrics (master §60)

Values are as reported by the Wave 00 report §W.1, **with the C-01 §E corrections applied** (C-01 values are not independently verified). Each dimension is reported separately; no combined percentage is given; no dimension is claimed complete beyond classification. "—" = not applicable.

| Dimension | Denominator (source) | Analysed | Designed | Implemented | Indep. tested | Owner-accepted |
|---|---|---|---|---|---|---|
| Modules | 37 (Module Index v1.4 §6–§16A) | 37 classified (provisional primary class 30 DIRECT / 3 SHARED / 3 INDIRECT / 1 SYSTEM_ONLY); 0 at screen or field level | 0 | 0 | 0 | 0 |
| Workflow groups | 35 = 34 applicable + WF-29 exclusion | 35 classified; WF-17 state-mapped only | 0 | 0 | 0 | 0 |
| Workflow lifecycle-state entries | 386 (383 unique pairs; 247 names) — C-01 (Wave 00 said 370) | 9 (WF-17) mapped to experiences | 0 | 0 | 0 | 0 |
| Workflow transitions | **UNKNOWN** (only 2 explicit edges in source) | 0 | 0 | 0 | 0 | 0 |
| Client roles | 14 | 14 assigned to proposed workspaces; 0 fully specified | 0 | 0 | 0 | 0 |
| Staff roles | 22 | 22 assigned; 0 fully specified | 0 | 0 | 0 | 0 |
| System roles | 4 | 4 classified (no UI, no login) | — | — | — | — |
| Other actors | **UNKNOWN** (no authoritative enumeration); planner candidate list of 20 or more | Classified only | 0 | 0 | 0 | 0 |
| Permission action rows | 177 (Role Matrix §7–§21) + 8 portal, 39 maker-checker, 20 SoD, 29 sensitive, 22 prohibited/gated rows, 47 prohibited permission IDs, 39 dependency items | About 72 rows read in Wave 00 (INFERRED) | 0 | 0 | 0 | 0 |
| SRS requirement IDs | 185 | Family level only | 0 | 0 | 0 | 0 |
| System rule IDs | 85 — C-01 (Wave 00 said 86) | 2 read | 0 | 0 | 0 | 0 |
| Journeys | 77 taxonomy (54 mandatory + 23 added) | Taxonomy only; 0 specified | 0 | 0 | 0 | 0 |
| Screens | About 300 candidate routable patterns (top-down, ±15%, INFERRED) | Names, routes, roles and readiness only | 0 | 4 pre-programme V2 shell pages (V2-SHELL-01) | V2-SHELL-01 tests only | 4 (V2-SHELL-01 provisional visual acceptance; not programme acceptance) |
| Interaction states | Not counted (screens × 22 states) | 0 | 0 | — | — | — |
| Cross-workspace handoffs | Not counted | 0 | 0 | 0 | 0 | 0 |
| Exceptions | 60 listed in mandate §43 + 56 error codes | Preliminary classification (Wave 00 §X.2) | 0 | 0 | 0 | 0 |
| Input fields / validations | Not counted | 0 | 0 | 0 | 0 | 0 |
| Business rules / financial calculations | Not counted | 0 | 0 | 0 | 0 | 0 |
| Documents / integration events / simulation events | Not counted | 0 | 0 | 0 | 0 | 0 |
| Audit events / error codes | 47 / 56 (WF Map §36 / §37) | Error codes mapped at category level | 0 | 0 | 0 | 0 |
| Undefined policy values | 35 (System Rules §30) | Identified | — | — | — | — |
| Regulatory open questions | 20 + R-MODEL-C (Doc 00 §23) | Preserved unanswered | — | — | — | — |
| Prohibitions | Doc 00 §8 (38) + §20.6 (8) + Module Index §17.1 (7); Role Matrix §22 (22 rows) and §27 (47 IDs) | Accounted for as exclusions at class level | — | — | — | — |
| Owner decisions | 23 programme (1 resolved by evidence, 22 OPEN, 0 approved) + STATE-006 D-1…D-5 OPEN | Identified; §64A.G attribute gaps marked explicitly for all 23 (register §6: 23 of 23 have at least one NOT_STATED_IN_SOURCE or UNRESOLVED attribute) | — | — | — | — |
| Advanced operational items (§64A.F) | 40 items (11 bullets of master §64A.F, itemised in roadmap §9) | 40 allocated to C-tasks (PROPOSED, DOC-001-R1); 0 with applicability determined | 0 | 0 | 0 | 0 |
| UXM deliverables | 8 (UXM-01…08, master §57) | 8 mapped to primary and contributing tasks (PROPOSED, DOC-001-R1) | 0 | 0 | 0 | 0 |
| Research benchmarks | About 40 named | 12 located at snippet level; 0 read at primary-page level | — | — | — | — |
| Acceptance-test mapping | Not established | 0 | 0 | 0 | 0 | 0 |

## 4. Governance restrictions in force

- Serial development: one controlled repository writer, one task per session. The `AIX-PAR-001` parallel pilot is **WITHDRAWN** (2026-11-28) and must not be activated.
- Licence boundaries (root `CLAUDE.md` §3): MB Spot internal matching, an AIX order book for MB Spot, crossing, market making, principal dealing and principal liquidity are permanently prohibited in every environment. Exchange, RWA securities capabilities, Pay beyond baseline and Model B routing are build-authorised and production-gated. The out-of-scope list keeps the "where currently prohibited" qualifiers exactly.
- `assertNoExchangeRuntime` active and unweakened; `MIG-001` specified, not authorised. No runtime guard, capability gate, seeded lock or sealed hash may be changed.
- `DEC-015` NOT_ACCEPTED. Internet exposure prohibited (IMP-02; `FND-FIND-001`). External demonstration of Exchange/RWA fails closed until R6-Q1 is answered.
- Human approval required for acceptance, merge, push, migrations, guards, architecture decisions, `DECISION_LOG.md` edits and status-vocabulary changes (root `CLAUDE.md` §5).
- The repository is independently developed software; no document may state or imply a licensed entity or a regulatory approval (root `CLAUDE.md` §1).
- Synthetic demonstration only: no real execution, provider call, credential, client data, regulatory submission or production activation (master §52).

- **Model use:** STATE-004 "Model selection" applies as written; see [HANDOVER.md](HANDOVER.md) §12 for the exact text. No model exception is approved. The C-03a model must be selected explicitly by the owner before C-03a.
- **Discoverability:** until GA-01…03 are implemented, programme task instructions must name `docs/04_ui/ux-master/README.md` and `docs/04_ui/ux-master/HANDOVER.md` ([HANDOVER.md](HANDOVER.md) §0).

## 5. Related records

[README.md](README.md) · [HANDOVER.md](HANDOVER.md) · [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) · [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) · [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) · [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md)
