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
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 561f76f
---

# AIX-UI-MASTER-001 — Programme Continuation Handover

> Written so that a fresh Claude session or an independent reviewer can continue **without any previous conversation**. This handover is a summary: it never overrides its sources (root `CLAUDE.md` §2). It records state; it approves nothing.

**Handover written:** 2026-11-30, at the `AIX-UI-MASTER-001-DOC-001` owner-acceptance checkpoint. It replaces the DOC-001-R1 handover; earlier versions are preserved in Git history (commits `dc79de1`, `98f7bc5`).

**Continuity rule.** Future sessions continue from these repository programme records, **not** from conversation history or external memory. The owner has rejected external memory as the authoritative method of preserving project continuity (`DOC-001-F08`; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7).

## 0. How to find this programme (discoverability gap — review K-4)

**The programme cannot yet be found from the repository's own reading order.** As of 2026-11-29, VERIFIED by search in DOC-001-R1:
- `CURRENT_STATE.md`, `docs/04_ui/README.md` and `DOCUMENT_REGISTER.md` contain **no** reference to `docs/04_ui/ux-master/` or to AIX-UI-MASTER-001.
- [README.md](README.md) §6 ("A fresh session reads root `CLAUDE.md`, then `CURRENT_STATE.md`, then HANDOVER.md") assumes that `CURRENT_STATE.md` leads to this file. It does not. README was outside the R1 write scope (`DOC-001-F09`).
- These records exist only on a local, unpushed branch.

**Until GA-01, GA-02 and GA-03 are separately approved and implemented, every task instruction for this programme must name these paths explicitly:**
- `docs/04_ui/ux-master/README.md`
- `docs/04_ui/ux-master/HANDOVER.md`

This task did not edit `CURRENT_STATE.md`, the UI README or the register, and no other record claims that they link to the programme.

**Unchanged at DOC-001 acceptance (2026-11-30).** The owner approved GA-01…GA-03 in principle, but they are **not implemented**: a separately authorised governance index update is required. K-4 is an open carry-forward.

## 1. Current repository baseline

- **Protected `main`:** `561f76fcc804dd84a7a22c7309246a4987b4632b` — merge of PR #26 (`task/V2-SHELL-01`); parents `df18bb2` and `18abf61`; tree `022573fe667656f2aea20a938c677bf41242fdde`. Re-confirmed locally at DOC-001 acceptance without fetching: local `main` and the cached `origin/main` both point at it.
- **These records** are on local branch `docs/AIX-UI-MASTER-001-DOC-001` in three documentation-only commits on top of `561f76f`:
  - `dc79de1` (DOC-001);
  - `98f7bc5dbecf39fc0eb630675546424a148ac766` (DOC-001-R1), **the accepted target**;
  - the acceptance-record commit, which is its child and records the acceptance. A commit cannot cite its own hash; see `git log`.

  **Not pushed, no pull request, not merged.** Until the owner authorises publication and a merge, they exist only on that branch.
- **First action of the next session:** run the root `CLAUDE.md` §6 preflight and compare `main` with `561f76f`. If `main` has moved, read the delta before relying on any count here. **Do not fetch or use stored credentials unless the owner instruction explicitly authorises it** (GA-10, approved). An authorised fetch must disclose its effects, including FETCH_HEAD and remote-tracking-ref changes.

## 2. Current task

- **Just completed:** the DOC-001 owner-acceptance checkpoint (2026-11-30). Records:
  - [`04-review-r2.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md): the independent delta review, preserved verbatim with the owner's attachment SHA-256 reproduced;
  - [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md): the acceptance record;
  - [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/task.json): now `ACCEPTED`.
- **DOC-001 status:** **ACCEPTED (owner, "approve all", 30 Nov 2026, Asia/Kuching), within its bounded documentation-migration scope only**, bound to `98f7bc5dbecf39fc0eb630675546424a148ac766`. It is not acceptance of Wave 00, of the programme architecture, of UXM-01…08, of any OD-UXM decision or of any regulatory interpretation.
- **Validation at acceptance:** see the acceptance checkpoint's final report and [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §16 (method). The source manifest, the mandate structure (66 sections, 13 Parts), the 23 OD-UXM IDs and both review block hashes were re-verified.
- **Next action:** **owner-authorised publication of DOC-001** (push and pull request; merge separately).
- **No other task is active.** C-03a and C-02 are **NOT_STARTED / NOT_AUTHORISED**. Wave 01 is not authorised. Parallel development stays withdrawn.

## 3. Completed, accepted and unaccepted tasks

| Task | Status |
|---|---|
| Wave 00 first planning session | Completed as an **INCOMPLETE / NOT_ACCEPTED** report |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| AIX-UI-MASTER-001-DOC-001 (including remediation round 1) | **ACCEPTED** (owner, 30 Nov 2026) at `98f7bc5`, bounded documentation scope only. Review 1: REMEDIATE. Delta review: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION. **Publication outstanding.** |
| Governance index update (GA-01…03; K-4, F09, R2-F05) | **NOT STARTED**; separately authorised task required |
| Wave 00 overall | **IN_PROGRESS / NOT_ACCEPTED** |
| AIX-UI-MASTER-001 programme and architecture | **NOT_ACCEPTED** |
| Accepted programme tasks | `AIX-UI-MASTER-001-DOC-001` only (documentation checkpoint) |
| Pre-programme foundation | `V2-SHELL-01` ACCEPTED (provisional visual), merged via PR #26 |

## 4. Current findings

- **Repository findings bearing on the programme** (authority: `OPEN_FINDINGS.md`):
  - HIGH OPEN: `FND-FIND-001`, `IAM2-FIND-005`;
  - MEDIUM OPEN: `IAM2-FIND-003`, `CFG-FIND-002`;
  - BLOCKED: `WDR-FIND-001`;
  - LOW OPEN: `FND-FIND-013` (WLT portion), `GOV-FIND-003` (LOW, proposed).

  `CI-FIND-001` is CLOSED in the register although `CURRENT_STATE.md` still calls it a prepared closure.
- **Programme planning findings:** Y-1…Y-18 (1 RESOLVED, 2 PARTIALLY_RESOLVED, 15 CONFIRMED); N-01…N-15; IR-01…IR-10 (all VALID; IR-07 PARTIALLY_REMEDIATED).
  - The highest-impact ones: **Y-1** (17 roles lack permission rows), **Y-4 / Y-14** (external demonstration blocked), **Y-9** (DEC-015 not accepted), **Y-10** (ACC-01 / AST-01 not accepted), **Y-11** (no Travel Rule implementation; VASP directory has no owner), **Y-12** (35 undefined policy values), **N-01** (Doc 00 §12.3 frontend rules vs the planned simulation).
- **Review 1 findings K-1…K-10:** K-1…K-3 and K-5…K-10 **CLOSED** by the delta review on reproduced evidence at `98f7bc5`, with the owner's acceptance. K-4 is an **open carry-forward**.
- **Current carry-forward findings** (owner-approved; full register in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8):

  | Finding | Sev. | Resolution checkpoint |
  |---|---|---|
  | R2-F01 | LOW | **Before C-07/C-08**; preserve all original §64A.F meanings across all applicable platform contexts |
  | R2-F02 | LOW | Next roadmap documentation update |
  | DOC-001-F09 | LOW | Governance index update |
  | DOC-001-F10 | LOW | Acceptance record (addressed; provenance limitations retained) |
  | R2-F03 | INFO | Next roadmap documentation update |
  | R2-F04 | INFO | C-18 |
  | R2-F05 | INFO | Governance index update |
  | R2-F06 | INFO | Acceptance record (addressed; §13 below) |
  | R2-F07 | INFO | Acceptance record and task-metadata reconciliation (addressed) |
  | R2-F08 | INFO | Record the counting-method explanation (addressed, 06-acceptance §8) |
  | K-4 | LOW | Governance index update (GA-01…03); unresolved discoverability gap |

  "Addressed" items stay open until independently verified.
- **Incident dispositions** (owner, 30 Nov 2026):
  - F03 — work accepted with the disclosed model-use deviations; no STATE-004 exception;
  - F05 — intended scope confirmed; fidelity UNVERIFIED;
  - F07 — fetch **not ratified**; incident record retained;
  - F08 — memory write **not ratified**; external memory is not a continuation source;
  - F10 — R1 scope and review basis confirmed; fidelity UNVERIFIED.
- **Other DOC-001 findings:** F01, F02, F04 and F06 are unchanged and open. F02's handling decision is made (GA-04R approved); F04 awaits the GA-07 implementation.
- Full list: [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) (§5 DOC-001-F…, §6 K-1…K-10, §7 R2-F01…R2-F08).

## 5. Open owner decisions

23 programme decisions: **1 resolved by repository evidence (OD-UXM-01; owner approval authority, no owner approval recorded), 22 OPEN (OD-UXM-02…23), 0 approved.** Unchanged by DOC-001 acceptance.
- C-01 recommends early decisions on **OD-UXM-02, -05, -07, -08, -09 and -18**. OD-UXM-02 needs compliance input; OD-UXM-18 needs architecture review.
- OD-UXM-05 blocks C-11; OD-UXM-18 blocks finalising C-13 and C-15.
- **OD-UXM-23** stays OPEN. The owner's C-03a model selection (Sonnet, High effort if available) is a per-task ruling, not a resolution of the entry.
- **The attribute gaps are explicit** (register §6). The gaps are carried to C-03, C-18 and the domain tasks. The register is *structurally* explicit, but *substantively* the decisions remain unresolved.
- **Approved planning decisions (30 Nov 2026; not architecture acceptance):**
  - the C-11/C-13 dependency union is approved as the planning dependency structure;
  - the §64A.F allocation is provisionally approved, subject to R2-F01;
  - UXM-01…08 task ownership is approved for planning purposes.

  See register §1 and §7.
- Full register: [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md). Remaining owner decisions are consolidated in §16 below.

Also OPEN outside the programme: STATE-006 Mandate D-1…D-5; DEC-015 human decisions `HD-DEC015-01` and `-02`.

## 6. Unresolved regulatory questions

Doc 00 v1.6 §23 lists 20 open regulatory questions, plus R-MODEL-C as a standing prohibition:
- R1-Q1b, R1-Q2, R1-Q3, R1-Q4;
- R3-Q1b, R3-Q2b, R3-Q3, R3-Q6;
- R4-Q1…R4-Q7;
- R5-Q1, R5-Q2;
- A2-Q1, A2-Q2;
- R6-Q1.

**This programme cannot answer them.** The ones that most constrain the UI:
- R6-Q1: external demonstration of Exchange/RWA fails closed;
- R1-Q3: public naming;
- R5-Q1 / R5-Q2: Pay beyond baseline; fees;
- R3-Q2b / R3-Q3: Spot ladder and order types;
- R4-Q1…Q7: RWA.

The Labuan FSA Travel Rule Guidelines (15 Dec 2023) were located but not read (Wave 00 R-01). The Travel Rule threshold is undefined (System Rules §30 item 3).

## 7. Current dependencies

- **Architecture:** DEC-015 NOT_ACCEPTED; ACC-01 and AST-01 branch-only and not human-accepted; 18 modules have no blueprint; masters 07–11 stale; IAM-02 multi-approver not implemented.
- **Task dependencies:** see [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §2, §4 and §6.
  - C-06 precedes C-04, C-05, C-07, C-08 and C-09.
  - C-02a precedes C-07 and C-08.
  - C-10 precedes C-11 and C-14.
  - C-01's internal inconsistency on the C-11 and C-13 dependencies is disclosed (roadmap §4.1). The union interpretation is **APPROVED** as the planning dependency structure (30 Nov 2026).
- **Coverage allocation (R1; owner decisions of 30 Nov 2026):**
  - all 40 advanced operational items of master §64A.F are allocated to C-tasks (roadmap §9). The allocation is **PROVISIONALLY APPROVED**, subject to preserving all original source meanings (R2-F01). For example, histories, datasets, queues, tables, cut-offs, asset return and simulated real-time data cover all applicable platform contexts, not only the row-label examples;
  - UXM-01…UXM-08 are mapped to primary and contributing tasks (roadmap §10); ownership is **APPROVED for planning purposes**.
  - The "Contributing" column of roadmap §9 is not a dependency list (R2-F02).

  Neither is designed or implemented.

## 8. Applicable governance restrictions

- Serial development only; the parallel pilot is withdrawn.
- Licence boundaries in root `CLAUDE.md` §3.
- No runtime guard, capability gate, seeded lock, sealed hash, migration, dependency, CI or application-code change.
- Never commit to `main`; never push, open a PR or merge without explicit owner authorisation.
- Synthetic demonstration only (master §52).
- The repository must not be presented as a licensed entity (root `CLAUDE.md` §1).
- Full list: [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §4. Governance-amendment status: §14 below.

## 9. Coverage metrics

See [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §3. In short:
- every module and workflow is classified;
- nothing is specified at screen, field, rule or transition level;
- journey specification: 0 of 77;
- workflow transitions: UNKNOWN;
- research: 0 of about 40 benchmarks read at primary-page level;
- §64A.F items: 40 allocated (provisionally approved), 0 with applicability determined.

## 10. Relevant document paths

| Record | Path |
|---|---|
| Programme index and provenance | [`docs/04_ui/ux-master/README.md`](README.md) |
| This handover | `docs/04_ui/ux-master/HANDOVER.md` |
| Status and metrics | [`docs/04_ui/ux-master/PROGRAMME_STATUS.md`](PROGRAMME_STATUS.md) |
| Roadmap (incl. §64A.F allocation and UXM mapping) | [`docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`](CONTINUATION_ROADMAP.md) |
| Owner decisions (incl. §6 attribute audit) | [`docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`](OWNER_DECISION_REGISTER.md) |
| Findings | [`docs/04_ui/ux-master/FINDINGS_REGISTER.md`](FINDINGS_REGISTER.md) |
| Proposed procedure, amendments GA-01…GA-09 and owner dispositions GA-01…GA-11 | [`docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3 (authoritative: `06-acceptance.md` §5–§6) |
| Master execution mandate (preserved) | [`docs/04_ui/ux-master/mandate/AIX-UI-MASTER-001.md`](mandate/AIX-UI-MASTER-001.md) |
| Wave 00 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md`](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) |
| C-01 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md`](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) |
| DOC-001 task prompt (transcribed) | [`docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md`](prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md) |
| DOC-001 task record | [`02-implementation-report.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/02-implementation-report.md) · [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/03-evidence.md) · [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) · [`04-review-r2.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md) · [`05-remediation.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md) · [`06-acceptance.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) · [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/task.json) |

**Recommended reading order for a fresh session:**
1. root `CLAUDE.md`;
2. `CURRENT_STATE.md` (which does not yet point here; §0);
3. this handover;
4. [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md);
5. [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md);
6. [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md);
7. [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md);
8. the DOC-001 task record;
9. the C-01 report;
10. the mandate sections the task needs.

## 11. Recommended next task

1. **Owner-authorised publication of DOC-001**: push `docs/AIX-UI-MASTER-001-DOC-001` and open a pull request. Merge is a further, separate authorisation. GA-04R clause 2 requires later Wave 00 branches to be created from verified `main`, so the merge should precede C-03a unless the owner directs otherwise (INFERRED).
2. **Separately authorised governance index update**: GA-01, GA-02 and GA-03 (approved in principle). It resolves K-4, F09 and R2-F05, and should be combined with the V2-SHELL-01 / `CI-FIND-001` reconciliation (OD-UXM-20) if the owner wishes. Its instruction must name the exact files.
3. **Then C-03a**: Doc 00 v1.6 and Charter v1.6 read in full, with requirements and rules extraction. It starts only on a separate owner instruction that names:
   - the task ID, a branch `docs/AIX-UI-MASTER-001-<TASK>` created from verified `main`, and the exact output files (GA-04R clause 2);
   - its model: **Sonnet, High effort if available** (owner selection, GA-08);
   - the README and HANDOVER paths (§0);
   - a durable provenance record and a SHA-256 established at handoff (GA-11).

   C-03a remains **NOT_STARTED / NOT_AUTHORISED** until then.

**Not next:**
- C-02 (its binding part is better done after C-03 identifies the cited provisions);
- any Wave 01 work;
- activating parallel development.

## 12. Required model and effort (corrected by DOC-001-R1, review K-3)

**The governing rule, STATE-004** (`docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md`, "Model selection", APPROVED), quoted exactly:

> | Model | Use for |
> |---|---|
> | **Sonnet** | Normal coding, testing, refactoring, doc editing, mechanical fixes |
> | **Opus** | Architecture, security, compliance, and fund-flow review only |
> | **Fable** | UX copy, help text, error/notification wording only |

STATE-004 "Guardrails" also says: "No code during architecture/security reviews — return gaps, corrections, and parameters only." STATE-004 does **not** mention governance work, planning or requirements extraction, and it has no exception mechanism.

*Correction.* The DOC-001 version of this section said STATE-004 "assigns architecture and compliance work to Opus" and called Opus suitable for "architecture, compliance and governance review". Both statements misstated the rule: they dropped "review only" and added "governance". They are withdrawn.

**Model-use record (none ratified):**

| Item | What happened | Status |
|---|---|---|
| DOC-001 (`DOC-001-F03`) | A documentation migration, requested and run on Opus 5.5. STATE-004 lists doc editing under Sonnet. The review classified this as an instruction conflict, not a demonstrated agent violation. | **Owner (30 Nov 2026): work accepted with the disclosed deviation; no STATE-004 exception; not claimed compliant.** |
| Independent review, 2026-11-29 | Run on Opus 5.5. The reviewer took its governance and compliance-scope assessment to fall inside "compliance … review" (INFERRED by the reviewer) and noted that STATE-004 does not list governance (04-review §A). | **Interpretation not ratified.** Owner accepts the review as the basis for DOC-001 with this disclosed limitation (F03). |
| DOC-001-R1 (remediation) | Requested as "Sonnet, subject to STATE-004"; run on Sonnet 5.5 (`claude-sonnet-5-5`); effort UNVERIFIED. It is documentation remediation, which falls under STATE-004's Sonnet "doc editing" (INFERRED). | No exception claimed or introduced. |
| Delta review of R1 (review round 2) | Run on Sonnet 5.5; effort UNVERIFIED (the reviewer saw a signal suggesting lower than High). Whether a documentation-governance delta review falls under Sonnet "doc editing" is an open interpretation (04-review-r2 §A). | **Not ratified**; owner accepts the review as the basis for acceptance (F03). |
| DOC-001 acceptance record (2026-11-30) | Sonnet 5.5 ("doc editing"); effort UNVERIFIED (High requested). | No exception claimed. |
| GA-08 | Model for governance-record and planning tasks. | **Decided (owner, 30 Nov 2026): STATE-004 retained without amendment; no permanent model-use exception;** a governance-compliant model selection for each task. |
| OD-UXM-23 | Model and effort for later tasks. C-01 recommended C-tasks on Opus "per STATE-004"; STATE-004's text does not support that as written (register entry note). | **OPEN** (the C-03a selection does not resolve it) |

**C-03a model — selected by the owner (30 Nov 2026; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5): Sonnet, with High effort if available.** C-03a is a requirements-extraction and documentation-planning task. The selection should be repeated in the C-03a instruction. Background, as recorded before the selection:
- C-03a is a requirements-extraction task. It is not one of the "review only" uses STATE-004 gives Opus, and STATE-004 does not name it under Sonnet either. The choice is therefore an owner decision, not something to infer.
- C-01 §L's recommendation (Opus 5.5, effort High) is a historical PROPOSED recommendation, not a rule.
- STATE-004 is not amended by this record.

**For any session:** declare the actual model and effort, and mark unobservable settings UNVERIFIED.

## 13. Required acceptance gates

| Gate | Needed before | State (2026-11-30) |
|---|---|---|
| Independent fresh-context delta review of DOC-001-R1 | Owner acceptance of DOC-001 | **Met**: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION ([04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md)) |
| Owner rulings on F03, F05, F07, F08, **F10** and the review-model interpretation | Owner acceptance of DOC-001 | **Met** ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7) |
| Owner acceptance of DOC-001 | Treating these records as the programme's canonical location; GA adoption | **Met**: ACCEPTED at `98f7bc5`; GA dispositions recorded |
| Explicit owner authorisation | Push, PR or merge of `docs/AIX-UI-MASTER-001-DOC-001` | **Outstanding** |
| GA-04R in `06-acceptance.md`, or a governance-amendment task | Any C-03a repository write | **Met**: GA-04R owner-approved (06-acceptance §6) |
| Explicit owner model selection for C-03a (§12) | Starting C-03a | **Met**: Sonnet, High effort if available |
| Separate owner instruction naming the task ID, a branch from verified `main`, the exact output files, the README and HANDOVER paths, and a handoff SHA-256 (GA-04R, GA-11) | Starting C-03a | **Outstanding** |
| Independent verification of C-01 (OD-UXM-17) | Acceptance of C-01 conclusions | Outstanding |
| C-02a…C-18, owner review, decisions, canonical documentation, independent architecture and coverage review, remediation, owner acceptance (master §62) | Any claim that Wave 00 or AIX-UI-MASTER-001 is complete or accepted; any Wave 01 implementation | Outstanding |

## 14. Governance amendments GA-01…GA-11 (including GA-04R) — status (review K-10)

**Owner dispositions of 30 Nov 2026.** Authoritative record: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5, with the complete GA-04R wording in §6. Mirrored in [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3. **No governed file has been amended.**

**Existing approved governance these amendments would touch** (unchanged):
- root `CLAUDE.md`;
- `STATE-004` (APPROVED);
- `DECISION_LOG.md` (`DEC-001`);
- `DOCUMENT_REGISTER.md`;
- `CURRENT_STATE.md`;
- the tasks README;
- `docs/04_ui/README.md`.

The master mandate is not approved governance: it is a PROPOSED execution mandate, binding on Wave 00 sessions by instruction, and it stays unedited.

| GA | Subject | Owner disposition | Separate implementation task needed |
|---|---|---|---|
| GA-01 | DOCUMENT_REGISTER §4c note or rows | **APPROVED IN PRINCIPLE** | **Yes** (governance index update) |
| GA-02 | UI README pointer | **APPROVED IN PRINCIPLE** | **Yes** (same) |
| GA-03 | CURRENT_STATE pointer | **APPROVED IN PRINCIPLE** | **Yes** (same) |
| GA-04 | Original programme write authorisation | **SUPERSEDED by GA-04R** | — |
| **GA-04R** | Bounded Wave 00 planning-record write authorisation (8 clauses) | **OWNER APPROVED**; effective through the acceptance record, subject to stricter governance | No |
| GA-05 | Status vocabulary | **APPROVED**: programme terminology in programme records only | No; no repository-wide vocabulary change |
| GA-06 | GitHub-canonical directive repository-wide | **DEFERRED**; the owner's GitHub documentation directive remains applicable | **Yes** (task, review and acceptance) |
| GA-07 | Controlled prompt preservation / tasks README | **APPROVED IN PRINCIPLE** | **Yes**, for any tasks-README amendment |
| GA-08 | Model-use governance | **STATE-004 retained without amendment**; no permanent exception; C-03a: Sonnet, High effort if available | No |
| GA-09 | Existing authoritative findings / master items | **APPROVED**: references only; no master change | Per item |
| GA-10 | Git fetch and stored credentials | **APPROVED** | No |
| GA-11 | Prompt provenance (SHA-256 at handoff) | **APPROVED** (prospective) | No |

**GA-04R boundaries in short.** A future Wave 00 task needs an owner instruction naming the task ID, a branch created from verified `main`, and the exact output files. It may then:
- create its planning report under `planning/`;
- update `PROGRAMME_STATUS.md` and `HANDOVER.md`;
- append to `OWNER_DECISION_REGISTER.md`, `FINDINGS_REGISTER.md` and `CONTINUATION_ROADMAP.md`;
- create named registries under `registries/`;
- write its own task records;
- make one local documentation-only commit.

It may not write anything excluded by clause 3. It may not touch application code, tests, dependencies, migrations, CI, runtime guards or configuration; deploy; activate production; perform unauthorised Git operations; create final canonical UXM specifications; or do any Wave 01 work. Outputs stay NOT_ACCEPTED until independently reviewed and accepted. Any stricter rule prevails.

## 15. Process observations (not ratified)

- **`DOC-001-F07` (LOW):** an unauthorised `git fetch` during DOC-001 (details in `FINDINGS_REGISTER.md` §5). **Not ratified** by the owner. The incident record is retained, and GA-10 prohibits recurrence without explicit authorisation.
- **`DOC-001-F08` (LOW):** the round-1 reviewer's external memory write. **Not ratified.** The owner rejects external memory as the authoritative continuity method. No session may rely on that note. Under the acceptance task it was not inspected, modified or deleted.
- **`DOC-001-F10` (LOW):** the R1 instruction and review texts arrived as session pastes. The owner confirmed the intended scope; byte-level fidelity remains UNVERIFIED.
- **`DOC-001-ACC-PO1`:** the acceptance recording session made a read-only search of local folders outside the authorised repository before the delta review was supplied. No file content was opened and nothing was modified. Recorded at the owner's direction ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §12). Sessions must not search outside the explicitly authorised paths.

## 16. Decisions required from the owner (consolidated after DOC-001-R1)

None of these is decided. Recording them here approves nothing.

1. **Publication of DOC-001:** push and pull request; then, separately, the merge.
2. **Governance index update:** authorise the GA-01…03 task (exact files named); optionally bundle OD-UXM-20 (V2-SHELL-01 / `CI-FIND-001` reconciliation) and the F09 / R2-F05 corrections.
3. **C-03a instruction:** task ID, branch from verified `main`, exact output files, README and HANDOVER paths, handoff SHA-256 (GA-04R, GA-11). Model: Sonnet, High effort if available (already selected).
4. **GA-06** (deferred), **GA-07** tasks-README amendment and any further roadmap corrections (R2-F01 before C-07/C-08; R2-F02, R2-F03 at the next roadmap update).
5. **Programme decisions:** OD-UXM-02…23 (22 OPEN). C-01 recommends early decisions on 02, 05, 07, 08, 09 and 18. Also OD-UXM-17 (the independent reviewer for C-01).

## 17. Full A-to-Z experience mandate (unchanged)

The preserved master mandate ([mandate/AIX-UI-MASTER-001.md](mandate/AIX-UI-MASTER-001.md), "Complete A-to-Z institutional financial platform experience architecture") remains **in force for planning in full**, as summarised in [README.md](README.md) §5. That scope covers:
- AIX Spot, AIX OTC, AIX Pay, AIX RWA and the AIX Exchange securities-market capability;
- every actor class: public visitors through staff, system actors and external stakeholders;
- shared financial infrastructure, and the applicable compliance and regulatory controls, including the Travel Rule;
- every input field, validation, business rule, financial calculation, document, workflow, state, exception and recovery journey (§41–§47, §64A), including the §64A.F advanced operational coverage in its original meaning.

No screen-count limit applies. The scope is not reduced to the existing frontend. Permanent prohibitions remain exclusions, never demonstration products. DOC-001 acceptance does not narrow, widen or accept this scope: it remains a PROPOSED execution mandate, and the licence boundaries of root `CLAUDE.md` §3 govern.
