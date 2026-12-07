---
document_id: AIX-UI-MASTER-001-RDM
title: AIX-UI-MASTER-001 — Wave 00 Continuation Roadmap and Delivery Waves
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Programme roadmap — Wave 00 continuation tasks, dependencies, delivery waves and acceptance pipeline
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 9ac9bd9
---

# AIX-UI-MASTER-001 — Wave 00 Continuation Roadmap and Delivery Waves

> **Status: PROPOSED.** The task list (§2) is the owner-directed list in `AIX-UI-MASTER-001-DOC-001` §9. The dependency corrections, sub-slices and execution order (§4–§6) are the C-01 proposals (C-01 §J), which are REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING. **No task below is authorised by this file.** Each needs its own owner instruction.

## 1. Position in the master §62 pipeline

| Step (master §62) | Status |
|---|---|
| 1. Read-only comprehensive planning | **IN_PROGRESS** — Wave 00: first session (INCOMPLETE / NOT_ACCEPTED) and C-01 (REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING) done; C-02a…C-18 not started |
| 2. Owner planning review | Not started (after C-18) |
| 3. Resolve material scope and architecture decisions | Not started; 22 decisions OPEN ([OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md)) |
| 4. Separately authorised canonical documentation (UXM-01…08) | Not started. IDs OPEN (OD-UXM-15). |
| 5. Independent architecture and coverage review | Not started |
| 6. Remediation where required | Not started |
| 7. Explicit owner architecture acceptance | Not started |
| 8. Serial implementation of approved Waves 01–13 | Not authorised |
| 9. Independent implementation review | — |
| 10. Explicit owner acceptance | — |
| 11. Final cross-platform completeness review | — |
| 12. Separately authorised Wave 14 backend integration | Outside current authorisation |

**Where DOC-001 sits (INFERRED; for owner confirmation).** `AIX-UI-MASTER-001-DOC-001` is a documentation *preservation* checkpoint inserted by owner directive inside step 1, after C-01. It records the existing planning records in the repository. It is **not** step 4: it does not create or approve the canonical UXM deliverables.

## 2. Continuation task register (owner-directed list, DOC-001 §9)

Proposed output location for every task: `docs/04_ui/ux-master/planning/`. DOC-001 is owner-accepted and merged (PR #27), and each task still needs its own write authorisation under **GA-04R**, owner-approved 30 Nov 2026 ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5–§6). Scope, inputs and sub-slices are from C-01 §J.3. *(Previously recorded here, superseded: "subject to owner acceptance of DOC-001 and to each task's own write authorisation, GA-04". GA-04 is SUPERSEDED by GA-04R; R2-F05, corrected by GOV-001.)*

| Task | Title | Scope (C-01 §J.3) | Depends on (C-01 §J.1, §J.3) | Sub-slices | Status |
|---|---|---|---|---|---|
| C-01 | Baseline reconciliation | Baseline, tree and source-status reconciliation; denominators; Y/IR reassessment; decision register | — | — | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| C-02a | Applicable regulatory source research | Binding regulatory primary sources, read in full: Labuan FSA Travel Rule Guidelines, the DMB guidelines, the admissibility framework; binding vs non-binding register | Better after C-03 identifies which provisions the masters cite (C-01 §L); must precede C-07, C-08 | — | PROPOSED — not started |
| C-02b | Institutional benchmark research | Benchmark research (about 28 unresearched benchmarks plus primary-page reading of R-01…R-12) | Any time before C-14 | — | PROPOSED — not started |
| C-03 | Authoritative requirements and system rules | Masters 00–11 in full (Charter, SRS 185 requirements, System Rules 85, WF Map step tables, Role Matrix cells), DECISION_LOG DEC-001…014, the prohibition and exclusion register, the frontend-rule register | C-01 | **a** Doc 00 + Charter · **b** SRS · **c** System Rules · **d** WF Map · **e** Role Matrix · **f** masters 07–11 | PROPOSED — not started. **C-03a is the next intended programme discovery task** (§7): NOT_STARTED / NOT_AUTHORISED; it follows GOV-001 review, acceptance and publication. |
| C-04 | Roles and permissions | 40 roles × 14 attributes; the 177 action rows + 111 control rows; provisional cells for the 17 roles (OD-UXM-07); sensitive-data classification and masking register | C-03, C-06 | Client · staff · system | PROPOSED — not started |
| C-05 | Workflow states and transitions | 35 lifecycles / 386 state entries; transitions derived from step tables and blueprint state machines; actors and blocking conditions | C-03, C-06 | By workflow cluster | PROPOSED — not started |
| C-06 | Module architecture and dependencies | All 37 modules: 17 blueprint packs on `main`, 2 branch-only, 18 "no blueprint" records; STR-01…04C; STR-03; IMP-01/02; acceptance and review records | C-03 | By capability group (about 6 slices) | PROPOSED — not started |
| C-07 | Input fields and validation | Input-field and validation registry (§64A.A) | C-05, C-06, C-02a | By wave domain | PROPOSED — not started |
| C-08 | Business rules and financial calculations | Business-rule and financial-calculation registries; synthetic-parameter registry (IR-08) | C-03, C-06, C-02a | By domain | PROPOSED — not started |
| C-09 | Documents and external stakeholders | Document lifecycle and external-stakeholder registries (§64A.D/E) | C-06 | — | PROPOSED — not started |
| C-10 | Existing UI governance | UI-01…04, the 04_ui README, V2-SHELL-01 code and records, the `aix-ui-design` skill, Doc 00 §11 / §12.3 | C-03 | — | PROPOSED — not started |
| C-11 | Screen, route and component inventory | Complete inventory with all §45 attributes | C-04, C-05, C-06, C-10; OD-UXM-05 (§J.1). *§J.3 also lists C-07…C-09; see §4.1* | By workspace | PROPOSED — not started |
| C-12 | Complete user journeys | 77 journeys (+ any added) and handoffs | C-05, C-11 | By product | PROPOSED — not started |
| C-13 | Interactions, exceptions and recovery | State and interaction specification; error-code (56) → UI-state map; audit-event (47) → UI-evidence map; notification and communication registry | C-11, C-12, C-05, C-08 (§J.1). *§J.3 omits C-05; see §4.1* | By domain | PROPOSED — not started |
| C-14 | Design system and accessibility | Design system specification; contrast and accessibility criteria | C-10, C-02b, C-11; OD-UXM-16 | — | PROPOSED — not started |
| C-15 | Connected simulation architecture | Simulation, financial consistency, isolation, external-exposure / access-boundary architecture (IR-09), demo-isolation negative tests, synthetic-parameter registry | C-05, C-06, C-08; OD-UXM-18, OD-UXM-04 | — | PROPOSED — not started |
| C-16 | Acceptance tests and scenarios | Acceptance-test and scenario registry | C-11…C-15 | — | PROPOSED — not started |
| C-17 | Traceability and reverse coverage audit | Bidirectional traceability; reverse audit (§55); 20-dimension completeness verification (§64A.H) | All | — | PROPOSED — not started |
| C-18 | Consolidated Wave 00 planning report | Consolidated report and decision register | All | — | PROPOSED — not started |

## 3. Superseded numbering in the preserved Wave 00 report

The Wave 00 report §Z.4 proposed C-01…C-10 with different meanings. Its numbering is superseded by the owner-directed list above. The historical report is preserved unchanged. Approximate correspondence (INFERRED from scope text):

| Wave 00 §Z.4 | Now |
|---|---|
| C-01 baseline sync | C-01 |
| C-02 research | C-02a + C-02b |
| C-03 masters, SRS, rules, DECISION_LOG | C-03 |
| C-04 Role Matrix extraction | C-04 |
| C-05 workflow transitions | C-05 |
| C-06 module blueprints (12 named) | C-06 (widened to all 37 modules, IR-10) |
| C-07 input-field registry | C-07 |
| C-08 business rules and calculations | C-08 |
| C-09 documents and stakeholders | C-09 |
| C-10 full reverse audit and 20-dimension check | C-17 |
| unnumbered UI-documentation row | C-10 |
| (absent) | C-11 to C-16 and C-18 (IR-03…IR-06) |

## 4. Dependency corrections (C-01 §J.1, preserved)

1. **C-06 must precede C-04, C-05, C-07, C-08 and C-09.** Module blueprints carry the permission rules, state machines, database design, error handling and data classification that feed permissions, transitions, fields and rules.
2. **C-02 is split.** C-02a (binding regulatory sources, read in full) must precede C-07 and C-08 (Travel Rule fields and thresholds). C-02b (benchmarks) can run any time before C-14.
3. **C-10 must precede C-11 and C-14.**
4. **C-11** depends on C-04, C-05, C-06 and C-10. **C-12** on C-05 and C-11. **C-13** on C-11, C-12, C-05 and C-08. **C-15** on C-05, C-06, C-08 and OD-UXM-18. **C-16** on C-11…C-15. **C-17** on everything. **C-18** is last.
5. **The owner-decision register is maintained in every task** (append-only), not only in C-18.

### 4.1 Disclosed discrepancy between C-01 §J.1 and §J.3 (DOC-001-R1, review K-8)

The original DOC-001 roadmap followed §J.1 for C-11 and C-13 without saying that C-01 is internally inconsistent. The preserved C-01 report is not edited.

| Task | C-01 §J.1 item 4 | C-01 §J.3 "Inputs" | Difference |
|---|---|---|---|
| C-11 | C-04, C-05, C-06, C-10 | "C-04…C-10, OD-05" (a range that also covers C-07, C-08 and C-09) | §J.3 is wider by C-07, C-08 and C-09 |
| C-13 | C-11, C-12, C-05, C-08 | C-11, C-12, C-08 | §J.3 omits C-05 |

Two related differences that are not conflicts: §J.3 gives C-02a and C-02b no inputs ("—"), while §L prefers C-02a after C-03 and §J.1 requires C-02b before C-14. §2 records both.

**Proposed interpretation (PROPOSED; for owner confirmation).** Use the **union** of the two lists, which is the stricter reading:
- **C-11** depends on C-04, C-05, C-06, C-07, C-08, C-09 and C-10, and on OD-UXM-05.
- **C-13** depends on C-05, C-08, C-11 and C-12.

Why:
1. Omitting a real dependency risks a task running without its inputs. An extra dependency only constrains the order.
2. The §J.3 serial order already runs C-07, C-08 and C-09 before C-11 (orders 7–9 before 12), and C-05 before C-13. The union therefore needs no reordering of §6.
3. The screen inventory feeds UXM-02 and UXM-05, and master §57 says UXM-05 "includes fields, validation, rules, documents and recovery". Those come from C-07, C-08 and C-09 (INFERRED).
4. C-13 owns the state and interaction specification for workflow-driven states, which C-05 produces (INFERRED).

The §2 table keeps the §J.1 values and points here. It changes only if the owner confirms this interpretation.

**Owner decision (30 Nov 2026):** the union above is **APPROVED** as the planning dependency structure ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §9). It is not architecture acceptance, and GOV-001 does not change it.

**C-15: an additional disclosed difference (GOV-001; review R2-F03).** The preserved C-01 report also differs on C-15. The difference concerns a decision input, not a task:

| Task | C-01 §J.1 item 4 | C-01 §J.3 "Inputs" | Difference |
|---|---|---|---|
| C-15 | C-05, C-06, C-08 and OD-UXM-18 | C-05, C-06, C-08, OD-18, OD-04 | §J.3 also lists **OD-UXM-04** (demo hosting and audience boundary) |

The §2 table already uses the wider set (C-05, C-06, C-08; OD-UXM-18, OD-UXM-04), and so does §6 order 16. The approved dependency union is preserved; no task dependency changes. OD-UXM-04 is a decision input, not a task edge, so it adds no ordering constraint between C-tasks.

**Acyclicity (GOV-001, VERIFIED by script).** The explicit task dependencies have 19 tasks and 74 edges. They comprise:
- the §2 "Depends on" column, with the §4.1 union for C-11 and C-13 and the C-15 set above;
- §4 items 1–4;
- C-02a after C-03 (C-01 §L, included as the stricter reading);
- C-16 on C-11…C-15, C-17 on every other task, and C-18 last.

They form an acyclic graph, and no edge runs against the §6 serial order. The "Contributing" columns of §9 and §10 are **not** dependencies (§9 definition) and are excluded.

## 5. Missing deliverables added by C-01 (§J.2, preserved) and by DOC-001-R1

The "Source requirement" column and the labels **G-01** and **R-01** were omitted by DOC-001; they are restored from C-01 §J.2 (review K-8).

| Added to | Deliverable | Source requirement (C-01 §J.2) |
|---|---|---|
| C-03 | Prohibition and exclusion register (Doc 00 §8.1/§8.2/§8.3, §11.2, §20.6; Module Index §17; Role Matrix §22, §27; WF-29) with UI treatment per item | Master §46, §54 PROHIBITED |
| C-03 | Frontend-rule register (Doc 00 §12.3, §11.1–§11.3) | N-01 |
| C-04 | Sensitive-data classification and masking register per role (with C-09) | §45, §64A.A |
| C-13 | Error-code (56) → UI-state map; audit-event (47) → UI-evidence map; notification and communication registry | §36, §37, §40, §46 |
| C-15 | External-exposure / access-boundary architecture (IR-09) and demo-isolation negative tests | §52, Doc 00 §1.E |
| C-15 | Synthetic-parameter registry (IR-08) | §64A.B/C |
| C-17 | 20-dimension completeness verification (§64A.H) as an explicit output | §64A.H |
| Separate, outside the C-series | **G-01** governance reconciliation of V2-SHELL-01 (OD-UXM-20) | N-07 |
| After C-18 (master §62 steps 2–7) | Owner planning review → decisions → separately authorised canonical documentation (UXM / UI-05…12) → **R-01** independent architecture and coverage review in a separate session → remediation → owner acceptance | §62 |

**Added by DOC-001-R1 (PROPOSED; not from C-01):**

| Added to | Deliverable | Source requirement |
|---|---|---|
| C-03 (each sub-slice, for the decisions its masters bear on) | Owner-decision attribute check: existing position, missing information, reason required and regulatory impact, per [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §6 | §64A.G; review K-1 |
| C-18 | Owner-decision attribute consolidation: every NSS or UNR attribute in register §6 supplied, or explained as not applicable, before the owner planning review | §64A.G, §65; review K-1 |
| Tasks named in §9 | §64A.F advanced operational coverage: applicability determination and allocation of all 40 items | §64A.F; review K-2 |
| C-17 | Reverse audit also verifies the §9 allocation and the §10 UXM mapping | §64A.H; review K-2, K-9 |

**Recorded by GOV-001 (confirming an approved carry-forward; not a new scope decision):**

| Added to | Deliverable | Source requirement |
|---|---|---|
| C-18 | **Inventory of existing documents that may eventually require an approved update.** Master §57 says: "Identify existing documents that may eventually require an approved update." C-18 owns the inventory. It lists candidate documents and the reasons; it amends none of them. Each amendment needs its own approval under the governance of the document concerned. | Master §57; review R2-F04 (carry-forward to C-18, owner-approved in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8) |

**G-01 (V2-SHELL-01 governance reconciliation, OD-UXM-20) — partial progress.** GOV-001 reconciled the `CURRENT_STATE.md` statements on V2-SHELL-01 and `CI-FIND-001` (GA-03). It did not change `DOCUMENT_REGISTER.md`, `MODULE_STATUS.md`, the tasks README or the V2-SHELL-01 content of `docs/04_ui/README.md`. OD-UXM-20 stays OPEN.

## 6. Execution order (serial; one session each; sub-slices where marked)

From C-01 §J.3, with this checkpoint inserted after C-01.

| Order | Task | Note |
|---:|---|---|
| 1 | C-01 | REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING |
| 1a | **AIX-UI-MASTER-001-DOC-001** | Documentation checkpoint. **ACCEPTED / MERGED** (owner-accepted at `98f7bc5`; PR #27, `9ac9bd9`). *(Previously recorded here: "REVIEW_REQUIRED / NOT_ACCEPTED".)* |
| 1b | **AIX-UI-MASTER-001-GOV-001** | Governance index update (GA-01…03), outside the C-series. **IMPLEMENTED / REVIEW_REQUIRED.** |
| 2 | **C-03** (a → f) | Next substantive task: C-03a |
| 3 | C-06 (about 6 slices) | |
| 4 | C-02a | |
| 5 | C-04 | |
| 6 | C-05 | |
| 7 | C-07 | |
| 8 | C-08 | |
| 9 | C-09 | |
| 10 | C-10 | |
| 11 | C-02b | |
| 12 | C-11 | Needs OD-UXM-05 |
| 13 | C-12 | |
| 14 | C-13 | |
| 15 | C-14 | |
| 16 | C-15 | Needs OD-UXM-18 and OD-UXM-04 |
| 17 | C-16 | |
| 18 | C-17 | |
| 19 | C-18 | |

**Decomposition rule (PROPOSED).** Large tasks are split into bounded serial sessions (sub-slices above), in line with `STATE-004` "one module per session". Each session ends at its own checkpoint, records its per-file read coverage (full / sectioned / not read) and lists its unexamined scope (C-01 §J.3 durability rule; IR-01).

## 7. Next substantive task: C-03a (not authorised yet)

- **Scope (C-01 §J.3 / §L):** Doc 00 v1.6 and Charter v1.6, read in full; requirements and rules extraction for those two masters. The slice allocation of the DECISION_LOG reading, the prohibition register and the frontend-rule register within C-03a…f is **not stated in source**; the C-03a instruction should state it.
- **Preconditions:** independent review and owner acceptance of DOC-001 (or an explicit owner instruction to proceed without them), then a separate owner instruction for C-03a naming its output path and branch.
- **Added by DOC-001-R1 (review K-3, §N):**
  - Write authorisation for C-03a: mandate §63 forbids repository writes in Wave 00. Either GA-04R must be recorded in DOC-001 `06-acceptance.md`, or a separate governance-amendment task must authorise the write first.
  - **An explicit, governance-compliant model selection for C-03a** must be made by the owner. C-01 §L's recommendation of Opus is PROPOSED and is not supported by STATE-004's text as written ([HANDOVER.md](HANDOVER.md) §12). GA-08 and OD-UXM-23 are OPEN.
- **State of these preconditions (GOV-001, 2026-11-30):**
  - DOC-001 is independently reviewed, owner-accepted and merged (PR #27, `9ac9bd9`).
  - **GA-04R** is recorded in DOC-001 `06-acceptance.md` §6 and is the operative write authorisation. GA-04 is superseded.
  - The owner selected the C-03a model: Sonnet, High effort if available (GA-08 decided: STATE-004 retained, no exception). OD-UXM-23 stays OPEN.
  - Still outstanding: GOV-001 review, acceptance and publication (intended to precede C-03a); a separate C-03a owner instruction naming the task ID, a branch from verified `main`, the exact output files, the README and HANDOVER paths, and a handoff SHA-256 (GA-04R clause 2, GA-11).

  The two bullets above are kept as written at DOC-001-R1.
- **Do not start C-03a from this file.**

## 8. Delivery waves (master §56; PROPOSED; not authorised)

Owner-aligned waves, with the amendments in Wave 00 §U and the C-01 notes. Vertical slices: a client workflow is developed together with its operations, compliance, finance and administration experience. Essential financial and compliance controls are not deferred to Wave 11.

| Wave | Content (master §56) | First bounded tasks and key dependencies (Wave 00 §U; C-01) |
|---|---|---|
| 00 | Comprehensive coverage audit and master planning | **IN_PROGRESS / NOT_ACCEPTED** (§1, §2) |
| 01 | Design system, navigation and simulation foundation | W01-T1 token revision + contrast proof; W01-T2 simulation core; W01-T3 permission registry + denial-state taxonomy; W01-T4 navigation/workspace model, demo banner, persona switcher. Depends on OD-UXM-04/05/07/12/13/18; `cn` dependency review (Y-17) |
| 02 | Public website, registration, authentication and security | OD-UXM-02/03/22; DEC-012 temporal rule (N-09) |
| 03 | Institutional onboarding, eligibility and compliance | CLT-01, KYC-01, AML-01 accepted |
| 04 | Organisation, accounts, teams and permissions | OD-UXM-09 (ACC-01 provisional) |
| 05 | Fiat and digital asset deposits, custody and balances | Includes WF-17 inbound and wallet screening. OD-UXM-08/10/11 |
| 06 | Destinations, withdrawals, approvals and settlement | Includes WF-17 outbound, self-hosted wallets and exceptions. WDR-01 blocked on KMS does not block the synthetic UI |
| 07 | AIX Spot and OTC | R3-Q2b/R3-Q3 shown as disabled; Doc 00 §11 terminology; no internal matching, principal dealing or market making |
| 08 | AIX Pay and merchant ecosystem | R5-Q1 (beyond-baseline shown gated); Y-15 |
| 09 | AIX RWA issuer and investor lifecycle | AST-01 provisional; R4 questions |
| 10 | AIX Exchange securities market lifecycle | R1-Q1b, R1-Q3, R6-Q1; OD-UXM-06/19/21 |
| 11 | Remaining finance, risk, compliance and administration coverage | Reverse-audit output |
| 12 | API management, reporting, privacy, support and assurance | Includes cybersecurity, incidents, continuity and offboarding |
| 13 | Comprehensive journey, visual, accessibility and regression QA | Test-infrastructure decision (no CI change now) |
| 14 | Separately authorised backend integration | **Outside the current UI demonstration authorisation** |

Model selection for implementation waves follows `STATE-004` unless the owner decides otherwise (OD-UXM-23).

## 9. Advanced operational coverage — master §64A.F allocation (DOC-001-R1, review K-2)

**Status: PROPOSED allocation only.** Master §64A.F says "Determine applicability; unsupported capabilities are proposals." No item below has had its applicability determined, been designed or been implemented. This section allocates responsibility so that no item is silently lost. It does not implement or approve any capability.

- **Columns.** *Applicability by* = the task whose source reading establishes whether the authoritative sources require the item. *Primary* = the task that owns the item's registry or specification output. *Contributing* = tasks that **contribute to the item in either direction**: they may supply upstream inputs, or downstream elaboration, verification and integration (for example, a later task that applies or checks the primary task's output). **A contributing task is not automatically a prerequisite.** Task dependencies come only from §2, §4 and §4.1, which are acyclic. The same definition applies to the "Contributing" column of §10. *(Corrected by GOV-001, review R2-F02. Previously: "Contributing = tasks that supply inputs", which 31 of 40 rows contradicted.)*
- **Source terms are preserved in full (GOV-001, review R2-F01).** The *Requirement* column is a **proposed decomposition**, not the source requirement. The source is the 11 bullets of master §64A.F, unchanged in the preserved mandate. Where a row label names one context (trading, settlement, client, financial, operational, market, transaction), that context is **an example, not an exclusion**: the source term covers every applicable platform context. The seven terms the review found narrowed:

  | Source term (master §64A.F, exact) | §64A.F line | Rows (proposed decomposition) | Covers every applicable context, for example |
  |---|---:|---|---|
  | "cut-offs" ("Scheduled processing, trading/settlement calendars, business days, public holidays and cut-offs") | 3 | 13, 14 | settlement and trading, and also payment, withdrawal, deposit, fiat-banking, conversion, Exchange and RWA cut-offs |
  | "Large histories" | 9 | 30 | transaction, audit, activity, approval, configuration, pricing and document histories |
  | "datasets" | 9 | 31 | client, account, transaction, instrument, market and operational datasets |
  | "queues" | 9 | 32 | operational, compliance, approval, exception, support and settlement queues |
  | "high-density tables" | 9 | 33 | financial, market-data, ledger, reconciliation, operational and administrative tables |
  | "simulated real-time data" | 10 | 35 | market data, prices and quotes, order and execution status, balances, notifications and operational events |
  | "controlled asset return" | 6 | 24 | return of client assets (fiat and digital), and other controlled asset returns the sources establish (for example on product discontinuation, provider replacement or wind-down) |

  The "for example" lists are illustrative (INFERRED from the wider mandate). They neither add nor remove scope; whether each context applies is decided by the *Applicability by* task. Primary and contributing allocations are unchanged. The figure of 40 rows is a counting convention: the source has 39 separately counted terms, or 36 if slash-pairs are kept whole (04-review-r2 §F).
- **Applies to every row.** C-16 maps acceptance tests and scenarios. C-17 verifies the allocation in the reverse audit and the 20-dimension check (§64A.H).
- **Constraints carried to every row.** No policy value, fee, calendar date or cut-off time is invented: undefined values follow IR-08 / OD-UXM-12 ("SYNTHETIC PARAMETER — NO APPROVED POLICY"). Synthetic demonstration only: no provider call, real data or production activation (master §52).

| # | Requirement | §64A.F line | Applicability by | Primary | Contributing | Notes and dependencies |
|---:|---|---|---|---|---|---|
| 1 | Bulk uploads | 1 | C-03, C-06 | C-07 | C-09, C-11, C-13 | Upload fields and file validation (§64A.A; file types and limits §64A.D) |
| 2 | Batch processing | 1 | C-03, C-06 | C-05 | C-13, C-15 | Batch lifecycle states |
| 3 | Authorised bulk approvals | 1 | C-03e, C-06 | C-04 | C-05, C-13 | Maker-checker and SoD. IAM-02 multi-approver not implemented (N-08), so backend-backed approvals cannot be claimed |
| 4 | Partial batch failures | 2 | C-06 | C-13 | C-05, C-15 | Exception and recovery states |
| 5 | Duplicate records | 2 | C-03, C-06 | C-08 | C-07, C-13 | Duplicate-detection rules; field validation |
| 6 | Data imports | 2 | C-06 | C-07 | C-09, C-13 | Import validation |
| 7 | Data exports | 2 | C-06 | C-09 | C-04 | Controlled exports (§64A.E); per-role masking (C-04 sensitive-data register) |
| 8 | Scheduled processing | 3 | C-03, C-06 | C-15 | C-05, C-08 | Synthetic scheduler; OD-UXM-18 (Doc 00 §12.3 item 14, client-side clock) |
| 9 | Trading calendars | 3 | C-03, C-02a | C-08 | C-15 | §64A.B rule domain "Settlement cut-offs, sessions and calendars" |
| 10 | Settlement calendars | 3 | C-03, C-02a | C-08 | C-15 | As row 9 |
| 11 | Business-day calculations | 3 | C-03 | C-08 | C-15 | Calculation registry (§64A.C) |
| 12 | Public holidays | 3 | C-03, C-02a | C-08 | C-15 | Calendar data synthetic and marked where undefined |
| 13 | Cut-offs: settlement cut-off times (example context; all applicable cut-offs, see source-term table) | 3 | C-03 | C-08 | C-13 | Missed-cut-off exceptions in C-13 |
| 14 | Cut-offs: trading cut-off times (example context; all applicable cut-offs, see source-term table) | 3 | C-03 | C-08 | C-13 | As row 13 |
| 15 | Historical record reconstruction | 4 | C-06 | C-15 | C-13 | Point-in-time views; audit-event evidence map (C-13) |
| 16 | Historical configuration versions | 4 | C-06 | C-15 | C-06, C-11 | CFG-01 versioning. The simulation must never touch CFG-01 (Y-13) |
| 17 | Historical pricing versions | 4 | C-06 | C-08 | C-15 | Pricing and valuation versions. FEE-01 and MKD-01 have no blueprint |
| 18 | Client-specific commercial arrangements | 5 | C-03, C-06 | C-08 | C-04, C-09 | No fee values invented (§64A.C) |
| 19 | Contractual fee schedules | 5 | C-03, C-06 | C-08 | C-09 | Agreements in the document lifecycle (C-09) |
| 20 | Product migration | 6 | C-03, C-06 | C-05 | C-12, C-13 | Lifecycle states, client journeys |
| 21 | Product discontinuation | 6 | C-03, C-02a | C-05 | C-09, C-12 | Client notices and documents |
| 22 | Provider replacement | 6 | C-06 | C-09 | C-06, C-15 | External stakeholders (§64A.E); synthetic providers only |
| 23 | Business wind-down | 6 | C-03, C-02a | C-12 | C-08, C-09, C-13 | Regulatory scope is not answerable by this programme |
| 24 | Controlled asset return (for example, return of client assets) | 6 | C-03, C-02a, C-06 | C-12 | C-05, C-08, C-13 | Custody and safeguarding: DEC-015 NOT_ACCEPTED (OD-UXM-08) |
| 25 | Regulatory change management | 7 | C-02a | C-12 | C-05, C-09 | Staff journey; no regulatory interpretation by the programme |
| 26 | Regulatory impact assessments | 7 | C-02a | C-09 | C-12 | Assessment-document lifecycle |
| 27 | Data migration | 8 | C-06 | C-13 | C-06, C-15 | Controlled run, verification and recovery states |
| 28 | Data correction | 8 | C-06 | C-13 | C-04, C-08 | Maker-checker; financial reversals (§64A.C) |
| 29 | Controlled administrative intervention | 8 | C-03e, C-06 | C-04 | C-05, C-13 | Permissions, SoD and audit |
| 30 | Large histories (for example, transaction histories) | 9 | C-06 | C-11 | C-14, C-15 | Pagination, filtering and export patterns; synthetic volume |
| 31 | Large datasets (for example, client datasets) | 9 | C-06 | C-11 | C-15 | — |
| 32 | Large queues (for example, operational queues) | 9 | C-06 | C-11 | C-13, C-15 | Workbench queues |
| 33 | High-density tables (for example, financial tables) | 9 | C-10 | C-14 | C-08, C-11 | Financial presentation and precision (UXM-06) |
| 34 | Long-running processes | 10 | C-06 | C-13 | C-15 | Progress, resume and timeout states |
| 35 | Simulated real-time data (for example, market data) | 10 | C-15 | C-15 | C-14 | Synthetic only; OD-UXM-18; MKD-01 has no blueprint |
| 36 | Interrupted user sessions | 10 | C-03, C-06 | C-13 | C-15 | Recovery |
| 37 | Demonstration scenario selection | 11 | C-15 | C-15 | C-16 | — |
| 38 | Simulated time advancement | 11 | C-15 | C-15 | C-08 | OD-UXM-18 (client-side clock) |
| 39 | Demonstration role switching | 11 | C-15 | C-15 | C-04, C-11 | Persona switcher (W01-T4, PROPOSED); role fidelity to the Role Matrix |
| 40 | Scenario reset | 11 | C-15 | C-15 | C-16 | — |

**Primary-owner totals (40):** C-04 2 · C-05 3 · C-07 2 · C-08 10 · C-09 3 · C-11 3 · C-12 3 · C-13 5 · C-14 1 · C-15 8. Line numbers refer to the 11 bullets of master §64A.F in order. Every item has an applicability task, a primary task and the C-16/C-17 checks. No item is unassigned.

## 10. UXM-01…UXM-08 deliverable ownership (DOC-001-R1, review K-9)

**Status: PROPOSED mapping; ownership APPROVED for planning purposes (owner, 30 Nov 2026), not architecture acceptance.** The "Contributing" column uses the §9 definition: upstream inputs or downstream elaboration, verification and integration, not automatically a prerequisite (R2-F02). The UXM IDs and titles are provisional (master §57), and the canonical ID scheme is OPEN (OD-UXM-15). The C-tasks produce **planning inputs** to these deliverables. Creating the canonical UXM documents is master §62 step 4: a separately authorised task after C-18 and the owner planning review. **This checkpoint creates none of them.** C-03 (requirements) and C-06 (module architecture) are cross-cutting inputs to all eight.

| UXM | Primary (PROPOSED) | Contributing | Required inputs | Dependencies | Expected outputs | Acceptance requirements |
|---|---|---|---|---|---|---|
| UXM-01 Institutional Research Register | C-02b (consolidates the register) | C-02a (regulatory part, mandatory), C-03 | Binding regulatory primary sources read in full; about 40 benchmarks read at primary-page level | C-03 (preferred before C-02a); before C-14 | Research register: binding vs non-binding, located vs read, limitations | §57: "must include verified regulatory research and limitations"; nothing presented as a regulatory answer |
| UXM-02 Master Screen Inventory | C-11 | C-04, C-05, C-06, C-07, C-08, C-09, C-10; C-17 (reverse audit) | Role, workflow-state, module, field, rule and document registries; UI governance constraints | §4.1 (C-11 union); OD-UXM-05; OD-UXM-06 for securities routes | Screen, route and component registry with all §45 attributes | §57: "includes screen identifiers and requirements"; no screen-count limit (master §3, §45) |
| UXM-03 Master User Journey Map | C-12 | C-05, C-09, C-11, C-13 | Journey taxonomy (77 + any added); workflow-state map; external-stakeholder registry; screen registry | C-05, C-11 | Journey registry with handoffs | §57: "includes external stakeholders, handoffs, exceptions and recovery" |
| UXM-04 Role and Navigation Matrix | C-04 (roles and permissions) | C-11 (navigation), C-10, C-09 (sensitive data, with C-04) | Role Matrix cells (C-03e); module permission rules (C-06); workspace model | C-03, C-06; OD-UXM-05, -07, -19. The navigation part completes after C-11 | Role and permission registry; navigation matrix; sensitive-data and masking register | §57: "includes account scope, sensitive data and segregation"; provisional cells labelled PROPOSED (OD-UXM-07) |
| UXM-05 Screen State and Interaction Specification | C-13 | C-07, C-08, C-09, C-11, C-12 | Field, rule, calculation and document registries; screen registry; journeys; error-code and audit-event lists | §4.1 (C-13 union); OD-UXM-18 (disabled states) | State and interaction specification; error-code → UI-state and audit-event → UI-evidence maps; notification registry | §57: "includes fields, validation, rules, documents and recovery"; master §42 states |
| UXM-06 Master Design System | C-14 | C-10, C-02b, C-11, C-08 (financial presentation) | UI-01…04 and V2-SHELL-01 constraints; benchmarks; screen registry | C-10, C-02b, C-11; OD-UXM-16 | Design system specification; contrast and accessibility criteria | §57: "includes responsive design and financial presentation"; contrast evidence |
| UXM-07 Connected Simulation Architecture | C-15 | C-05, C-06, C-08, C-09 | Workflow-state map; module architecture; calculation registry; provider and stakeholder registry | C-05, C-06, C-08; OD-UXM-18, -04, -13, -02 | Simulation, financial-consistency, isolation and access-boundary architecture; demo-isolation negative tests; synthetic-parameter registry | §57: "includes calculations, financial consistency, providers and isolation"; master §52; IR-08; IR-09 |
| UXM-08 Coverage, Acceptance and Implementation Roadmap | C-18 | C-16, C-17; every task (register maintenance) | All registries; acceptance-test and scenario matrix (C-16); traceability matrix and 20-dimension check (C-17); decision register | All tasks | Consolidated report, coverage metrics, acceptance methodology, implementation roadmap | §57: "includes dependencies, owner decisions and unresolved architecture"; §64A.H; §65 |

**Unassigned or partly assigned:**
- **Authoring the canonical UXM documents** (§62 step 4) has no task ID. That is by design: it needs separate owner authorisation after C-18, and OD-UXM-15 must be decided first.
- §57 also asks for a coordinated document plan with "canonical filenames and locations". Wave 00 §V and OD-UXM-15 cover it in part; C-18 is the proposed owner.
- §57 also says "Identify existing documents that may eventually require an approved update". **C-18 owns this inventory** (§5; R2-F04). It identifies candidates only and amends no document.
- §57's machine-readable supporting artefacts follow their producing tasks: the traceability matrix from C-17, scenario and acceptance-test matrices from C-16, and the other registries from C-04…C-15.
- With this mapping, every UXM deliverable has a proposed primary task.

## 11. C-03a completion record and continuation notes (appended by `AIX-UI-MASTER-001-C03A`, 2026-11-30)

**Status:** C-03a (sub-slice **a** of C-03: Doc 00 v1.6 and Charter v1.6) is **REPORTED_COMPLETE within its source scope / REVIEW_REQUIRED / NOT_ACCEPTED**. Outputs:
- [report](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md);
- [Licence register](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md) (572 records);
- [Charter register](registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md) (197 records);
- task record `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/`.

**Superseded markers above, not rewritten (append-only):**
- §6 order 1b "GOV-001 … IMPLEMENTED / REVIEW_REQUIRED" is superseded: GOV-001 is **ACCEPTED / MERGED** (PR #28, `2b582da`).
- §2 row C-03 and §7 ("C-03a … NOT_STARTED / NOT_AUTHORISED"; "Do not start C-03a from this file") are superseded for sub-slice a only. C-03a was started under its own owner instruction and is reported complete. Sub-slices **b–f remain PROPOSED — not started**.

**Slice allocation recorded by C-03a.** §7 noted that the allocation was "not stated in source". It was resolved by the C-03a instruction, not by this file:
- **Prohibition and exclusion register:** produced for Doc 00 and the Charter (report §L, P1–P40). The Module Index §17, Role Matrix §22/§27 and WF-29 parts remain for C-03f, C-03e and C-03d.
- **Frontend-rule register:** produced for Doc 00 §11.1–§11.3 and §12.3, plus other frontend-relevant rules (report §M).
- **DECISION_LOG reading:** DEC-010…014 statuses and limits were verified for C-03a's purposes (report §D). A full DEC-001…014 extraction is not done; it is proposed for C-03b or C-03c, owner to decide.

**Inputs handed to later tasks** (report §W lists per-task record counts):
- **C-02a:** the ten LFSA regulatory areas Doc 00 cites (`C03A-LIC-0055`). Only three are recorded as verified by STR-02 (`C03A-LIC-0058`). Doc 00 cites LFSA-MB-2024 ¶1.1, fn 1 to ¶1.2, ¶7.5, ¶9.2, ¶9.3, ¶9.5 and ¶9.7(i), and LFSA-DMB-2025 ¶2.1, ¶5.2, ¶5.5, ¶5.9, ¶5.12, ¶6.4(i) and ¶6.4(ii) (effective 1 Jan 2027). Also the Travel Rule and AML/CFT/CPF/TFS guidelines, outsourcing notification (`C03A-CHT-0149`) and the 20 open questions plus R-MODEL-C.
- **C-03b (SRS):** Charter §9 SRS preconditions (custody, banking partner, account model, DvP, FX; `C03A-CHT-0043…0075`). Check whether SRS v1.3 respects them (UNVERIFIED).
- **C-03c (System Rules):** §30 undefined values against Doc 00 §16 `to_be_defined` (`C03A-LIC-0507`).
- **C-03d (Workflow Map):** compare WF-11, WF-17 and WF-30…35 with the Doc 00 flows; Model A vs the stale Charter §14 flow (F06).
- **C-03e (Role Matrix):** §27 (N-02, F13); Charter user groups and negative permissions (`C03A-CHT-0091…0098`).
- **C-05/C-08:** reconcile the Doc 00 balance states (pending/available/frozen) with the Charter posting states (pending/held/cleared/settled/failed/reversed/disputed).
- **C-08:** the calculations in report §Q; no value invented.
- **C-13/C-15:** report §N (N-01) and F08.

**C-03a findings and decisions:**
- `AIX-UI-MASTER-001-C03A-F01…F19` ([FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §10);
- OD-UXM-24…26 ([OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §8). **OD-UXM-24 is a precondition for any Wave 01 authorisation (PROPOSED).**

**Dependencies unchanged.** The approved dependency union (§4.1) and the §6 serial order are unchanged. No task is reordered.

**Next:** **C-03b (SRS)** is the next intended discovery task. It starts only after:
1. an independent fresh-context review of C-03a;
2. owner acceptance;
3. separately authorised publication;
4. a separate C-03b owner instruction (task ID, branch from verified `main`, exact output files, handoff SHA-256, model).

**Do not start C-03b from this file.**

## 12. C-03a remediation round R1 — continuation notes (appended 2026-12-01)

- **Status:** C-03a is **REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED** (implementation `6e77106`; review REMEDIATE; remediation R1). The dependency union (§4.1) and the execution order (§6) are unchanged.
- **Carried to C-05 and C-16 (RV-07):** per-condition atomisation or sub-IDs for the §21 activation conditions (C03A-LIC-0531), the §24 go-live gates (C03A-LIC-0564) and the §7A venue gates (C03A-LIC-0168).
- **Carried to C-16 (RV-02):** executable negative-test design for P1–P55. The R1 intents are PROPOSED inputs only.
- **Carried to C-06:** both readings of executable PTR (C03A-F05 extended) and the SUR-01 boundary (C03A-F17 extended).
- **Carried to C-07:** source of funds (C03A-LIC-0265) and source of wealth (C03A-LIC-0575) now separate; Travel Rule parameter tension (C03A-LIC-0573, -0574).
- **C-02a:** Travel Rule thresholds, data fields and retention remain unresearched; nothing was supplied by R1.
- **Baseline (RV-08):** this file's front-matter `baseline_commit` was restored to `9ac9bd9`. The current verified programme baseline (`main` = `2b582da`) is recorded in OWNER_DECISION_REGISTER §9.
- **Next:** a fresh-context independent **delta review** of R1, which must also complete the first review's open coverage (242 long records, attributes D–F, full governance reading). Then owner acceptance and separately authorised publication. **C-03b remains NOT_STARTED / NOT_AUTHORISED.**

## 13. C-03a remediation round R2 — continuation notes (appended 2026-12-02)

- **Status:** C-03a is **REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED** (implementation `6e77106`; review 1 REMEDIATE → R1 `0828473`; review R2 REMEDIATE → R2). The dependency union (§4.1) and the execution order (§6) are unchanged. No task is reordered.
- **New input for C-05, C-06, C-11, C-13, C-15 and C-16:** the per-record environment ledger `registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md` (775 rows; category, corrected values, carve-outs, conflict references). Its values are the remediating session's own work and are not independently reviewed.
- **Carried to C-06 / C-13:** the F08 uniform marker (OD-UXM-18 OPEN) — programme UI must not present execution against displayed depth as available until R3-Q2b and the non-production scope are decided; no non-production exception is inferred.
- **Carried to C-06 / C-15:** CHT-0159 per-part environment; the RV-05 approval-condition inconsistency is now within OD-UXM-26 (OPEN).
- **Carried to C-16:** widened negative-test intents for LIC-0224 (P5, P7, P10, P24, P25), LIC-0226 (P12, P13, P15–P19) and LIC-0205 (PROPOSED inputs only).
- **Next:** a fresh-context independent review of R2. It must assess the complete environment ledger (all 775 dispositions, not a sample of corrected records) and the R2 continuation ledger (05-remediation-r2-evidence §V: the 184 changed short records from R1, every record modified in R2, attribute D). Then owner acceptance and separately authorised publication. **C-03b remains NOT_STARTED / NOT_AUTHORISED.**

## 14. C-03a owner acceptance — continuation notes and carry-forward dependencies (appended 2026-12-03)

- **Status:** C-03a is **OWNER ACCEPTED / PUBLICATION PENDING**, bound to `47e75eabf458cb533982c4c332d11af069787666` after independent review R3 (ACCEPT — READY FOR OWNER ACCEPTANCE DECISION). [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md). The "Status" and "Next" statements of §11–§13 are superseded by this entry and are not rewritten.
- **Unchanged:** Wave 00 IN_PROGRESS / NOT_ACCEPTED; programme architecture and UXM-01…08 NOT_ACCEPTED; the dependency union (§4.1) and the execution order (§6). No task is reordered or authorised.
- **Next mandatory checkpoint:** separately authorised publication and pull request. Then hosted CI and a separately authorised merge.
- **C-03b:** NOT_STARTED / NOT_AUTHORISED. Of the four conditions in §11, review and owner acceptance are met; publication and a separate C-03b owner instruction are outstanding. GA-04R clause 2 also requires its branch to be created from verified `main`.

### 14.1 Mandatory carry-forward corrections (owner-directed; none made yet)

| Finding (`AIX-UI-MASTER-001-C03A-…`) | Correction | Must be complete before | Related tasks |
|---|---|---|---|
| R3-F01 (LOW) | Attribute D on the 46 listed records (FINDINGS_REGISTER §14.1) | Affected experience, field or interaction specifications rely on those attributes | Owner-named consumers include **C-07, C-11, C-13, C-14** |
| R3-F02 (LOW) | CHT-0159 Build, Synthetic demo and External demo fields, per part; the MB route inherits no securities Exchange permission; OD-UXM-26 stays OPEN | **C-15, or any earlier dependent specification**, relies on those attributes | C-15; earlier: C-06, to which §13 carries CHT-0159 (INFERRED) |
| R3-F03 (LOW) | LIC-0320 compound profile: permanent prohibitions, permitted indicative depth display and conditional LP execution-reference recording obligation | Affected **module, workflow, simulation or test** specifications rely on the compound profile | C-06, C-05, C-15, C-16 (INFERRED mapping of the owner's four specification types) |

**Rules (owner-directed):**
1. The next authorised correction is incorporated into an appropriate existing downstream checkpoint; no standalone housekeeping workstream is created for it.
2. If no authorised registry-edit checkpoint exists before a dependent task needs the affected fields, bounded owner authorisation is obtained **before** that dependency is consumed.

**Sequencing note (PROPOSED by the recording session; for owner decision; not owner-directed).** In the §6 serial order, C-06 is the earliest listed task that could consume CHT-0159 or LIC-0320 (INFERRED). Naming the two register files in the C-06 instruction at the latest would incorporate all three corrections before any named consumer runs. Any task instruction that could rely on these fields should either name the register files for correction or record that it does not rely on them. This note authorises no edit.

### 14.2 Other retained inputs

- C-03a F01–F19 and OD-UXM-18, -24, -25 and -26 remain open inputs as recorded above.
- IR-01: only ARC-00 and ARC-01 are covered; the remaining masters need C-03b…f.
- C-02a: regulatory meaning of the C-03a records is not verified.
- Governance index follow-up: `CURRENT_STATE.md` §8 stale C-03a marker and the STATE-004 on-acceptance index updates (FINDINGS_REGISTER §14.4).

## 15. `AIX-UI-MASTER-001-GOV-002` — post-merge continuation notes (appended 2026-12-05)

- **C-03a is ACCEPTED / MERGED** (accepted discovery `47e75ea`; acceptance record `1ea7d782`; PR #29 merge `761afeab6e3d796d524d952b06dd92c6271efc40`). The "OWNER ACCEPTED / PUBLICATION PENDING", "next mandatory checkpoint: publication" and "publication … outstanding" statements in §14 are superseded and not rewritten. §6 order 1b (GOV-001) was already superseded by §11.
- **`AIX-UI-MASTER-001-GOV-002`** (post-merge governance index reconciliation, outside the C-series): **IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED.**
- **Next checkpoints, in order:**
  1. a focused independent governance and diff review of GOV-002 (it does not repeat the C-03a semantic review);
  2. owner acceptance, which should expressly address the STATE-004 on-acceptance index obligations for GOV-002 itself (not pre-authorised here);
  3. separately authorised publication, hosted CI and merge;
  4. only then, on a separate owner instruction, **C-03b**.
- **C-03b:** **NOT_STARTED / NOT_AUTHORISED.** Of the §11 conditions, independent review, owner acceptance and publication of C-03a are met; the separate C-03b owner instruction is outstanding. GA-04R clause 2 requires its branch to be created from verified `main`.
- **Unchanged:** Wave 00 IN_PROGRESS / NOT_ACCEPTED; programme architecture and UXM-01…08 NOT_ACCEPTED; C-02a and later tasks; the dependency union (§4.1) and the execution order (§6). Application implementation and production activation are NOT_AUTHORISED.

### 15.1 Correction deadline for C-03a R3-F01…F03 (owner ruling B, recorded 2026-12-05)

- **Latest permitted checkpoint: C-06.** The earlier consumption gates of §14.1 stay in force.
- **Earlier dependency gate:** for C-03b, C-03c, C-03d, C-03e, C-03f or any other earlier authorised task that needs an affected attribute: either obtain bounded owner authorisation and complete the correction **before** reliance, or preserve the dependency explicitly and **do not rely** on the attribute.
- This adopts C-06 as the deadline raised in the PROPOSED sequencing note of §14.1. It authorises **no registry edit**. Whichever task makes the correction needs an instruction that expressly authorises editing the named register files: GA-04R clause 2 speaks of creating named registries, and the owner's R2-F11 adjudication on modifying planning outputs applied to C-03a only (INFERRED).
- **PROPOSED:** each C-03b…f instruction should either name the register files for correction or record that the task does not rely on the affected attributes.

## 16. `AIX-UI-MASTER-001-GOV-002` — owner acceptance continuation notes (appended 2026-12-07)

- **GOV-002 is OWNER ACCEPTED / PUBLICATION PENDING** (as at 2026-12-07): owner-accepted at `caa02b8e921564cc758e8ff098030de59b8295d5` after an independent review (ACCEPT — READY FOR OWNER ACCEPTANCE DECISION). The "IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED" and "next checkpoints: independent review, then owner acceptance" statements in §15 are superseded and not rewritten. Not published, not merged.
- **Next checkpoints, in order:**
  1. separately authorised GOV-002 publication (push and pull request), including targeted verification of the acceptance-record diff, especially the three navigation corrections (not independently reviewed); a complete implementation re-review is not required unless material discrepancies are found;
  2. hosted CI, then a separately authorised merge, recorded by the next appropriate authorised record checkpoint after verification from Git;
  3. only then, on a separate owner instruction, **C-03b**.
- **C-03b: NOT_STARTED / NOT_AUTHORISED.** Its instruction needs the task ID, a branch from verified `main` (GA-04R clause 2), the exact output files, a handoff SHA-256 (GA-11), the model, and either the C-03a register files named for an R3-F01…F03 correction or a record that C-03b does not rely on the affected attributes (§15.1). The C-06 latest-correction deadline and the earlier dependency gate are unchanged.
- **Carry-forward: module-status maintenance.** GOV-002-F02, widened by RV-01 (migration head 071 against 72 migrations; no controlled-task entries for `IAM02-AUTHZ-REM-001` and `T-KEY-001`; the related backend-baseline wording in `CURRENT_STATE.md`), needs an appropriate, separately authorised module-status maintenance checkpoint. It is not scheduled here and authorises nothing. Source-code acceptance, module implementation status, migration file existence, migration execution and production deployment stay distinct; no live deployment is inferred.
- **Future acceptance checkpoints (owner-directed operating preference, ODR §13 Ruling H):** each acceptance instruction should name `CURRENT_STATE.md`, `DOCUMENT_REGISTER.md` and the applicable programme living records, assess `MODULE_STATUS.md` applicability, reconcile the preceding task's actual publication and merge from Git, use dated publication-status statements and distinguish accepted implementation from pending publication. This avoids standalone governance tasks created only by an omitted index. It grants no standing write authority and amends no governing document.
- **Unchanged:** Wave 00 IN_PROGRESS / NOT_ACCEPTED; programme architecture and UXM-01…08 NOT_ACCEPTED; C-02a and later tasks; the dependency union (§4.1) and the execution order (§6). Application implementation and production activation are NOT_AUTHORISED.
