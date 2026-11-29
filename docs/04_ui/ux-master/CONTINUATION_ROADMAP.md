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
last_reviewed: 2026-11-29
supersedes: none
baseline_commit: 561f76f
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

Proposed output location for every task: `docs/04_ui/ux-master/planning/` (subject to owner acceptance of DOC-001 and to each task's own write authorisation, GA-04). Scope, inputs and sub-slices are from C-01 §J.3.

| Task | Title | Scope (C-01 §J.3) | Depends on (C-01 §J.1, §J.3) | Sub-slices | Status |
|---|---|---|---|---|---|
| C-01 | Baseline reconciliation | Baseline, tree and source-status reconciliation; denominators; Y/IR reassessment; decision register | — | — | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| C-02a | Applicable regulatory source research | Binding regulatory primary sources, read in full: Labuan FSA Travel Rule Guidelines, the DMB guidelines, the admissibility framework; binding vs non-binding register | Better after C-03 identifies which provisions the masters cite (C-01 §L); must precede C-07, C-08 | — | PROPOSED — not started |
| C-02b | Institutional benchmark research | Benchmark research (about 28 unresearched benchmarks plus primary-page reading of R-01…R-12) | Any time before C-14 | — | PROPOSED — not started |
| C-03 | Authoritative requirements and system rules | Masters 00–11 in full (Charter, SRS 185 requirements, System Rules 85, WF Map step tables, Role Matrix cells), DECISION_LOG DEC-001…014, the prohibition and exclusion register, the frontend-rule register | C-01 | **a** Doc 00 + Charter · **b** SRS · **c** System Rules · **d** WF Map · **e** Role Matrix · **f** masters 07–11 | PROPOSED — not started. **C-03a is the next substantive task** (§7). |
| C-04 | Roles and permissions | 40 roles × 14 attributes; the 177 action rows + 111 control rows; provisional cells for the 17 roles (OD-UXM-07); sensitive-data classification and masking register | C-03, C-06 | Client · staff · system | PROPOSED — not started |
| C-05 | Workflow states and transitions | 35 lifecycles / 386 state entries; transitions derived from step tables and blueprint state machines; actors and blocking conditions | C-03, C-06 | By workflow cluster | PROPOSED — not started |
| C-06 | Module architecture and dependencies | All 37 modules: 17 blueprint packs on `main`, 2 branch-only, 18 "no blueprint" records; STR-01…04C; STR-03; IMP-01/02; acceptance and review records | C-03 | By capability group (about 6 slices) | PROPOSED — not started |
| C-07 | Input fields and validation | Input-field and validation registry (§64A.A) | C-05, C-06, C-02a | By wave domain | PROPOSED — not started |
| C-08 | Business rules and financial calculations | Business-rule and financial-calculation registries; synthetic-parameter registry (IR-08) | C-03, C-06, C-02a | By domain | PROPOSED — not started |
| C-09 | Documents and external stakeholders | Document lifecycle and external-stakeholder registries (§64A.D/E) | C-06 | — | PROPOSED — not started |
| C-10 | Existing UI governance | UI-01…04, the 04_ui README, V2-SHELL-01 code and records, the `aix-ui-design` skill, Doc 00 §11 / §12.3 | C-03 | — | PROPOSED — not started |
| C-11 | Screen, route and component inventory | Complete inventory with all §45 attributes | C-04, C-05, C-06, C-10; OD-UXM-05 | By workspace | PROPOSED — not started |
| C-12 | Complete user journeys | 77 journeys (+ any added) and handoffs | C-05, C-11 | By product | PROPOSED — not started |
| C-13 | Interactions, exceptions and recovery | State and interaction specification; error-code (56) → UI-state map; audit-event (47) → UI-evidence map; notification and communication registry | C-11, C-12, C-05, C-08 | By domain | PROPOSED — not started |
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

## 5. Missing deliverables added by C-01 (§J.2, preserved)

| Added to | Deliverable |
|---|---|
| C-03 | Prohibition and exclusion register (Doc 00 §8.1/§8.2/§8.3, §11.2, §20.6; Module Index §17; Role Matrix §22, §27; WF-29) with UI treatment per item |
| C-03 | Frontend-rule register (Doc 00 §12.3, §11.1–§11.3) |
| C-04 | Sensitive-data classification and masking register per role (with C-09) |
| C-13 | Error-code (56) → UI-state map; audit-event (47) → UI-evidence map; notification and communication registry |
| C-15 | External-exposure / access-boundary architecture (IR-09) and demo-isolation negative tests |
| C-15 | Synthetic-parameter registry (IR-08) |
| C-17 | 20-dimension completeness verification (§64A.H) as an explicit output |
| Separate, outside the C-series | Governance reconciliation of V2-SHELL-01 (OD-UXM-20) |
| After C-18 (master §62 steps 2–7) | Owner planning review → decisions → separately authorised canonical documentation (UXM / UI-05…12) → independent architecture and coverage review in a separate session → remediation → owner acceptance |

## 6. Execution order (serial; one session each; sub-slices where marked)

From C-01 §J.3, with this checkpoint inserted after C-01.

| Order | Task | Note |
|---:|---|---|
| 1 | C-01 | REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING |
| 1a | **AIX-UI-MASTER-001-DOC-001** | This documentation checkpoint. REVIEW_REQUIRED / NOT_ACCEPTED. |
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
