---
document_id: AIX-UI-MASTER-001-HND
title: AIX-UI-MASTER-001 — Programme Continuation Handover
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Next-session handover for the AIX-UI-MASTER-001 programme
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-29
supersedes: none
baseline_commit: 561f76f
---

# AIX-UI-MASTER-001 — Programme Continuation Handover

> Written so that a fresh Claude session or an independent reviewer can continue **without any previous conversation**. This handover is a summary: it never overrides its sources (root `CLAUDE.md` §2). It records state; it approves nothing.

**Handover written:** 2026-11-29, at the end of task `AIX-UI-MASTER-001-DOC-001`.

## 1. Current repository baseline

- **Protected `main`:** `561f76fcc804dd84a7a22c7309246a4987b4632b` — merge of PR #26 (`task/V2-SHELL-01`); parents `df18bb2` and `18abf61`; tree `022573fe667656f2aea20a938c677bf41242fdde`. VERIFIED 2026-11-29.
- **These records** are on local branch `docs/AIX-UI-MASTER-001-DOC-001` in one documentation-only commit on top of `561f76f`. **Not pushed, no pull request, not merged.** Until the owner authorises a merge, they exist only on that branch.
- **First action of the next session:** run the root `CLAUDE.md` §6 preflight and compare `main` with `561f76f`. If `main` has moved, read the delta before relying on any count here.

## 2. Current task

- **Just completed (reported):** `AIX-UI-MASTER-001-DOC-001` — canonical documentation establishment and planning-record migration. **REVIEW_REQUIRED / NOT_ACCEPTED.** Record: [`tasks/AIX-UI-MASTER-001-DOC-001/`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/02-implementation-report.md).
- **No other task is active.** C-03a is not started and not authorised.

## 3. Completed, accepted and unaccepted tasks

| Task | Status |
|---|---|
| Wave 00 first planning session | Completed as an **INCOMPLETE / NOT_ACCEPTED** report |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| AIX-UI-MASTER-001-DOC-001 | **REVIEW_REQUIRED / NOT_ACCEPTED** |
| Wave 00 overall | **IN_PROGRESS / NOT_ACCEPTED** |
| Accepted programme tasks | **None** |
| Pre-programme foundation | `V2-SHELL-01` ACCEPTED (provisional visual), merged via PR #26 |

## 4. Current findings

- **Repository findings bearing on the programme** (authority: `OPEN_FINDINGS.md`): `FND-FIND-001` HIGH OPEN; `IAM2-FIND-005` HIGH OPEN; `IAM2-FIND-003` MEDIUM OPEN; `CFG-FIND-002` MEDIUM OPEN; `WDR-FIND-001` BLOCKED; `FND-FIND-013` LOW OPEN (WLT portion); `GOV-FIND-003` LOW (proposed) OPEN. `CI-FIND-001` is CLOSED in the register although `CURRENT_STATE.md` still calls it a prepared closure.
- **Programme planning findings:** Y-1…Y-18 (1 RESOLVED, 2 PARTIALLY_RESOLVED, 15 CONFIRMED), N-01…N-15, IR-01…IR-10 (all VALID), DOC-001-F01…F07. The highest-impact ones: **Y-1** (17 roles lack permission rows), **Y-4 / Y-14** (external demonstration blocked), **Y-9** (DEC-015 not accepted), **Y-10** (ACC-01 / AST-01 not accepted), **Y-11** (no Travel Rule implementation; VASP directory has no owner), **Y-12** (35 undefined policy values), **N-01** (Doc 00 §12.3 frontend rules vs the planned simulation).
- Full list: [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md).

## 5. Open owner decisions

23 programme decisions: **1 resolved by repository evidence (OD-UXM-01), 22 OPEN, 0 approved.** C-01 recommends early decisions on **OD-UXM-02, -05, -07, -08, -09 and -18** (OD-UXM-02 needs compliance input; OD-UXM-18 needs architecture review). OD-UXM-05 blocks C-11; OD-UXM-18 blocks finalising C-13 and C-15. Full register: [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md).

Also OPEN outside the programme: STATE-006 Mandate D-1…D-5; DEC-015 human decisions `HD-DEC015-01` and `-02`.

## 6. Unresolved regulatory questions

Doc 00 v1.6 §23: R1-Q1b, R1-Q2, R1-Q3, R1-Q4, R3-Q1b, R3-Q2b, R3-Q3, R3-Q6, R4-Q1…R4-Q7, R5-Q1, R5-Q2, A2-Q1, A2-Q2, R6-Q1 (20), plus R-MODEL-C as a standing prohibition. **This programme cannot answer them.** The ones that most constrain the UI: R6-Q1 (external demonstration of Exchange/RWA fails closed), R1-Q3 (public naming), R5-Q1 / R5-Q2 (Pay beyond baseline; fees), R3-Q2b / R3-Q3 (Spot ladder and order types), R4-Q1…Q7 (RWA). The Labuan FSA Travel Rule Guidelines (15 Dec 2023) were located but not read (Wave 00 R-01); the Travel Rule threshold is undefined (System Rules §30 item 3).

## 7. Current dependencies

- Architecture: DEC-015 NOT_ACCEPTED; ACC-01 and AST-01 branch-only and not human-accepted; 18 modules have no blueprint; masters 07–11 stale; IAM-02 multi-approver not implemented.
- Task dependencies: see [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §2, §4 and §6. C-06 precedes C-04, C-05, C-07, C-08 and C-09; C-02a precedes C-07 and C-08; C-10 precedes C-11 and C-14.

## 8. Applicable governance restrictions

Serial development only; the parallel pilot is withdrawn. Licence boundaries in root `CLAUDE.md` §3. No runtime guard, capability gate, seeded lock, sealed hash, migration, dependency, CI or application-code change. Never commit to `main`; never push, open a PR or merge without explicit owner authorisation. Synthetic demonstration only (master §52). The repository must not be presented as a licensed entity (root `CLAUDE.md` §1). Full list: [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §4.

## 9. Coverage metrics

See [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §3. In short: every module and workflow is classified; nothing is specified at screen, field, rule or transition level; journey specification 0 of 77; workflow transitions UNKNOWN; research 0 of about 40 benchmarks read at primary-page level.

## 10. Relevant document paths

| Record | Path |
|---|---|
| Programme index and provenance | [`docs/04_ui/ux-master/README.md`](README.md) |
| This handover | `docs/04_ui/ux-master/HANDOVER.md` |
| Status and metrics | [`docs/04_ui/ux-master/PROGRAMME_STATUS.md`](PROGRAMME_STATUS.md) |
| Roadmap | [`docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`](CONTINUATION_ROADMAP.md) |
| Owner decisions | [`docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`](OWNER_DECISION_REGISTER.md) |
| Findings | [`docs/04_ui/ux-master/FINDINGS_REGISTER.md`](FINDINGS_REGISTER.md) |
| Proposed procedure and amendments | [`docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`](PROPOSED_GOVERNANCE_AMENDMENTS.md) |
| Master execution mandate (preserved) | [`docs/04_ui/ux-master/mandate/AIX-UI-MASTER-001.md`](mandate/AIX-UI-MASTER-001.md) |
| Wave 00 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md`](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) |
| C-01 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md`](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) |
| DOC-001 task prompt (transcribed) | [`docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md`](prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md) |
| DOC-001 task record | [`docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/02-implementation-report.md) |

**Recommended reading order for a fresh session:** root `CLAUDE.md` → `CURRENT_STATE.md` → this handover → [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) → [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) → [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) → [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) → the C-01 report → the mandate sections the task needs.

## 11. Recommended next task

1. **Independent review of DOC-001** in a fresh session with declared model and effort. It should verify the source checksums (README §4), the redaction, completeness (66 mandate sections; 23 decisions; roadmap and dependency corrections) and that nothing outside `docs/` changed.
2. **Owner decisions:** accept, remediate or reject DOC-001; authorise push / PR / merge separately; decide GA-01…GA-08 as wished.
3. **Then C-03a** — Doc 00 v1.6 and Charter v1.6 read in full, with requirements and rules extraction — only on a separate owner instruction that names its output path (proposed: `docs/04_ui/ux-master/planning/`) and branch.

**Not next:** C-02 (its binding part is better done after C-03 identifies the cited provisions); any Wave 01 work; the V2-SHELL-01 governance reconciliation (separate task, OD-UXM-20).

## 12. Required model and effort

- **DOC-001 independent review:** a fresh session, not this one; the owner chooses the model. Opus fits `STATE-004` (architecture, compliance and governance review).
- **C-03a:** recommended Claude Opus 5.5, effort High, fresh context (C-01 §L; `STATE-004` assigns architecture and compliance work to Opus). Final selection is the owner's (OD-UXM-23). Declare the actual model and effort; mark unobservable settings UNVERIFIED.

## 13. Required acceptance gates

| Gate | Needed before |
|---|---|
| Independent fresh-context review of DOC-001 | Owner acceptance of DOC-001 |
| Owner acceptance of DOC-001 | Treating these records as the programme's canonical location; GA-01…GA-04 |
| Explicit owner authorisation | Push, PR or merge of `docs/AIX-UI-MASTER-001-DOC-001` |
| Separate owner instruction | Starting C-03a |
| Independent verification of C-01 (OD-UXM-17) | Acceptance of C-01 conclusions |
| C-02a…C-18, owner review, decisions, canonical documentation, independent architecture and coverage review, remediation, owner acceptance (master §62) | Any claim that Wave 00 or AIX-UI-MASTER-001 is complete or accepted; any Wave 01 implementation |
