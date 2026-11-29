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

**Handover written:** 2026-11-29, at the end of `AIX-UI-MASTER-001-DOC-001` remediation round 1 (DOC-001-R1). It replaces the DOC-001 handover; that version is preserved in Git history (commit `dc79de1`).

## 0. How to find this programme (discoverability gap — review K-4)

**The programme cannot yet be found from the repository's own reading order.** As of 2026-11-29, VERIFIED by search in DOC-001-R1:
- `CURRENT_STATE.md`, `docs/04_ui/README.md` and `DOCUMENT_REGISTER.md` contain **no** reference to `docs/04_ui/ux-master/` or to AIX-UI-MASTER-001.
- [README.md](README.md) §6 ("A fresh session reads root `CLAUDE.md`, then `CURRENT_STATE.md`, then HANDOVER.md") assumes that `CURRENT_STATE.md` leads to this file. It does not. README was outside the R1 write scope (`DOC-001-F09`).
- These records exist only on a local, unpushed branch.

**Until GA-01, GA-02 and GA-03 are separately approved and implemented, every task instruction for this programme must name these paths explicitly:**
- `docs/04_ui/ux-master/README.md`
- `docs/04_ui/ux-master/HANDOVER.md`

This task did not edit `CURRENT_STATE.md`, the UI README or the register, and no other record claims that they link to the programme.

## 1. Current repository baseline

- **Protected `main`:** `561f76fcc804dd84a7a22c7309246a4987b4632b` — merge of PR #26 (`task/V2-SHELL-01`); parents `df18bb2` and `18abf61`; tree `022573fe667656f2aea20a938c677bf41242fdde`. Re-confirmed locally in DOC-001-R1 without fetching: local `main` and the cached `origin/main` both point at it.
- **These records** are on local branch `docs/AIX-UI-MASTER-001-DOC-001` in two documentation-only commits on top of `561f76f`:
  - `dc79de1` (DOC-001);
  - the DOC-001-R1 remediation commit, which is its child. A commit cannot cite its own hash; see `git log`.

  **Not pushed, no pull request, not merged.** Until the owner authorises a merge, they exist only on that branch.
- **First action of the next session:** run the root `CLAUDE.md` §6 preflight and compare `main` with `561f76f`. If `main` has moved, read the delta before relying on any count here. Do not fetch unless the instruction authorises it (`DOC-001-F07`; GA-10 proposed).

## 2. Current task

- **Just completed (reported):** DOC-001-R1, the bounded documentation remediation of K-1…K-10 from the independent review dated 2026-11-29 (REMEDIATE). Records:
  - [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) (the review, preserved);
  - [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/03-evidence.md);
  - [`05-remediation.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md).
- **DOC-001 status:** **REVIEW_REQUIRED / NOT_ACCEPTED.** The remediation awaits an independent delta review. No finding is closed by the remediation itself (root `CLAUDE.md` §4).
- **No other task is active.** C-03a and C-02 are not started and not authorised. Wave 01 is not authorised.

## 3. Completed, accepted and unaccepted tasks

| Task | Status |
|---|---|
| Wave 00 first planning session | Completed as an **INCOMPLETE / NOT_ACCEPTED** report |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| AIX-UI-MASTER-001-DOC-001 | **REVIEW_REQUIRED / NOT_ACCEPTED**; independent review: REMEDIATE (0 BLOCKER, 0 HIGH, 3 MEDIUM, 4 LOW, 3 INFO) |
| DOC-001 remediation round 1 (DOC-001-R1) | **Reported; independent delta review pending; NOT_ACCEPTED** |
| Wave 00 overall | **IN_PROGRESS / NOT_ACCEPTED** |
| Accepted programme tasks | **None** |
| Pre-programme foundation | `V2-SHELL-01` ACCEPTED (provisional visual), merged via PR #26 |

## 4. Current findings

- **Repository findings bearing on the programme** (authority: `OPEN_FINDINGS.md`):
  - HIGH OPEN: `FND-FIND-001`, `IAM2-FIND-005`;
  - MEDIUM OPEN: `IAM2-FIND-003`, `CFG-FIND-002`;
  - BLOCKED: `WDR-FIND-001`;
  - LOW OPEN: `FND-FIND-013` (WLT portion), `GOV-FIND-003` (LOW, proposed).

  `CI-FIND-001` is CLOSED in the register although `CURRENT_STATE.md` still calls it a prepared closure.
- **Programme planning findings:** Y-1…Y-18 (1 RESOLVED, 2 PARTIALLY_RESOLVED, 15 CONFIRMED); N-01…N-15; IR-01…IR-10 (all VALID; **IR-07 now PARTIALLY_REMEDIATED**); DOC-001-F01…F10; review findings K-1…K-10.
  - The highest-impact ones: **Y-1** (17 roles lack permission rows), **Y-4 / Y-14** (external demonstration blocked), **Y-9** (DEC-015 not accepted), **Y-10** (ACC-01 / AST-01 not accepted), **Y-11** (no Travel Rule implementation; VASP directory has no owner), **Y-12** (35 undefined policy values), **N-01** (Doc 00 §12.3 frontend rules vs the planned simulation).
  - **Review reclassifications applied by R1:** F05 and F07 are now LOW (from INFO). The F07 text now records that FETCH_HEAD was rewritten, that no tracked remote ref changed, and that stored-credential use is UNVERIFIED. **Neither incident is ratified or resolved.**
  - **K-1…K-10:** every one has an R1 change; every one stays open until the delta review.
- Full list: [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) (§5 DOC-001-F…, §6 K-1…K-10).

## 5. Open owner decisions

23 programme decisions: **1 resolved by repository evidence (OD-UXM-01; owner approval authority, no owner approval recorded), 22 OPEN, 0 approved.**
- C-01 recommends early decisions on **OD-UXM-02, -05, -07, -08, -09 and -18**. OD-UXM-02 needs compliance input; OD-UXM-18 needs architecture review.
- OD-UXM-05 blocks C-11; OD-UXM-18 blocks finalising C-13 and C-15.
- **The attribute gaps are now explicit** (register §6): all 23 entries lack at least one §64A.G attribute. Rationale is explicit for only 1. "Reason required" is not stated anywhere.
- The gaps are carried to C-03, C-18 and the domain tasks. The register is now *structurally* explicit, but *substantively* the decisions remain unresolved.
- Full register: [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md). Governance decisions for the owner are consolidated in §16 below.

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
  - C-01's internal inconsistency on the C-11 and C-13 dependencies is now disclosed (roadmap §4.1). The proposed union interpretation awaits owner confirmation.
- **Coverage allocation (PROPOSED, R1):**
  - all 40 advanced operational items of master §64A.F are allocated to C-tasks (roadmap §9);
  - UXM-01…UXM-08 are mapped to primary and contributing tasks (roadmap §10).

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
- §64A.F items: 40 allocated (PROPOSED), 0 with applicability determined.

## 10. Relevant document paths

| Record | Path |
|---|---|
| Programme index and provenance | [`docs/04_ui/ux-master/README.md`](README.md) |
| This handover | `docs/04_ui/ux-master/HANDOVER.md` |
| Status and metrics | [`docs/04_ui/ux-master/PROGRAMME_STATUS.md`](PROGRAMME_STATUS.md) |
| Roadmap (incl. §64A.F allocation and UXM mapping) | [`docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`](CONTINUATION_ROADMAP.md) |
| Owner decisions (incl. §6 attribute audit) | [`docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`](OWNER_DECISION_REGISTER.md) |
| Findings | [`docs/04_ui/ux-master/FINDINGS_REGISTER.md`](FINDINGS_REGISTER.md) |
| Proposed procedure and amendments GA-01…GA-09 | [`docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`](PROPOSED_GOVERNANCE_AMENDMENTS.md) (GA-04R, GA-10, GA-11: §14 below and `04-review.md` §I) |
| Master execution mandate (preserved) | [`docs/04_ui/ux-master/mandate/AIX-UI-MASTER-001.md`](mandate/AIX-UI-MASTER-001.md) |
| Wave 00 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md`](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) |
| C-01 report (preserved) | [`docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md`](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) |
| DOC-001 task prompt (transcribed) | [`docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md`](prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md) |
| DOC-001 task record | [`02-implementation-report.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/02-implementation-report.md) · [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/03-evidence.md) · [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) · [`05-remediation.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md) · [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/task.json) |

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

1. **Independent delta review of DOC-001-R1** in a fresh session, with the model and effort declared under an explicit owner ruling (§12). Suggested scope: [`05-remediation.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md) "Recommended delta-review scope".
2. **Owner decisions** listed in §16, including whether to accept, remediate further or reject DOC-001, and the dispositions of **GA-01…GA-11, including GA-04R** (§14).
3. **Owner acceptance**, if given, recorded in `06-acceptance.md` by a separately authorised record checkpoint. Push, PR and merge are authorised separately.
4. **Then C-03a**: Doc 00 v1.6 and Charter v1.6 read in full, with requirements and rules extraction. It starts only on a separate owner instruction that names:
   - its output path (proposed: `docs/04_ui/ux-master/planning/`);
   - its branch;
   - its model (§12);
   - the README and HANDOVER paths (§0).

   Repository writes by C-03a also need GA-04R recorded in `06-acceptance.md`, or a separate governance-amendment task (mandate §63).

**Not next:**
- C-02 (its binding part is better done after C-03 identifies the cited provisions);
- any Wave 01 work;
- the V2-SHELL-01 governance reconciliation (a separate task, G-01 / OD-UXM-20).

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
| DOC-001 (`DOC-001-F03`) | A documentation migration, requested and run on Opus 5.5. STATE-004 lists doc editing under Sonnet. The review classified this as an instruction conflict, not a demonstrated agent violation. | **Deviation not ratified.** Owner ruling required. |
| Independent review, 2026-11-29 | Run on Opus 5.5. The reviewer took its governance and compliance-scope assessment to fall inside "compliance … review" (INFERRED by the reviewer) and noted that STATE-004 does not list governance (04-review §A). | **Interpretation not ratified.** Owner ruling required (04-review §M item 1). |
| DOC-001-R1 (this remediation) | Requested as "Sonnet, subject to STATE-004"; run on Sonnet 5.5 (`claude-sonnet-5-5`); effort UNVERIFIED. It is documentation remediation, which falls under STATE-004's Sonnet "doc editing" (INFERRED). | No exception claimed or introduced. |
| GA-08 | Decide the model for governance-record and planning tasks (amends APPROVED STATE-004). | **OPEN** — owner decision; independent review if STATE-004 is amended. |
| OD-UXM-23 | Model and effort for later tasks. C-01 recommended C-tasks on Opus "per STATE-004"; STATE-004's text does not support that as written (register entry note). | **OPEN** |

**Before C-03a:** the owner must make an **explicit, governance-compliant model selection** for C-03a and record it in the C-03a instruction or in DOC-001 `06-acceptance.md`.
- C-03a is a requirements-extraction task. It is not one of the "review only" uses STATE-004 gives Opus, and STATE-004 does not name it under Sonnet either. The choice is therefore an owner decision, not something to infer.
- C-01 §L's recommendation (Opus 5.5, effort High) is a historical PROPOSED recommendation, not a rule.
- STATE-004 is not amended by this record.

**For any session:** declare the actual model and effort, and mark unobservable settings UNVERIFIED.

## 13. Required acceptance gates

| Gate | Needed before |
|---|---|
| Independent fresh-context delta review of DOC-001-R1 | Owner acceptance of DOC-001 |
| Owner rulings on F03, F05, F07, F08 and the review-model interpretation | Owner acceptance of DOC-001 (recorded in `06-acceptance.md`) |
| Owner acceptance of DOC-001 | Treating these records as the programme's canonical location; adoption of any GA (§14) |
| Explicit owner authorisation | Push, PR or merge of `docs/AIX-UI-MASTER-001-DOC-001` |
| GA-04R in `06-acceptance.md`, or a governance-amendment task | Any C-03a repository write |
| Explicit owner model selection for C-03a (§12) | Starting C-03a |
| Separate owner instruction naming the README and HANDOVER paths, output path and branch | Starting C-03a |
| Independent verification of C-01 (OD-UXM-17) | Acceptance of C-01 conclusions |
| C-02a…C-18, owner review, decisions, canonical documentation, independent architecture and coverage review, remediation, owner acceptance (master §62) | Any claim that Wave 00 or AIX-UI-MASTER-001 is complete or accepted; any Wave 01 implementation |

## 14. Governance amendments GA-01…GA-11 (including GA-04R) — status (review K-10)

**No amendment is approved, adopted or implemented.** The reviewer's dispositions (04-review §I) are **recommendations to the owner**, not decisions.

**Existing approved governance these amendments would touch** (unchanged by this programme):
- root `CLAUDE.md`;
- `STATE-004` (APPROVED);
- `DECISION_LOG.md` (`DEC-001`);
- `DOCUMENT_REGISTER.md`;
- `CURRENT_STATE.md`;
- the tasks README;
- `docs/04_ui/README.md`.

The master mandate is not approved governance: it is a PROPOSED execution mandate, binding on Wave 00 sessions by instruction.

| GA | Subject | Defined in | Programme status | Reviewer's recommended disposition | Approval needed | Separate implementation task needed |
|---|---|---|---|---|---|---|
| GA-01 | DOCUMENT_REGISTER §4c note or rows | PROPOSED_GOVERNANCE_AMENDMENTS | PROPOSED | Approve in principle; implement later (bundle with GA-02, GA-03, OD-UXM-20) | Owner, after DOC-001 acceptance | **Yes** (named-file governance task) |
| GA-02 | UI README pointer | same | PROPOSED | Approve; same bundle | Owner | **Yes** |
| GA-03 | CURRENT_STATE pointer | same | PROPOSED | Approve; same bundle, with the V2-SHELL-01 / CI-FIND-001 reconciliation | Owner | **Yes** |
| GA-04 | Programme write authorisation | same | PROPOSED; **reviewer recommends replacing it with GA-04R** | Replace with GA-04R | Owner | — |
| **GA-04R** | Bounded Wave 00 planning-record write authorisation (8 clauses) | [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) §I (not yet in PROPOSED_GOVERNANCE_AMENDMENTS; `DOC-001-F09`) | **PROPOSED (by the reviewer)** | Adopt in DOC-001 `06-acceptance.md` | Owner | No, if recorded in `06-acceptance.md`; otherwise yes (a governance-amendment task before C-03a) |
| GA-05 | Status vocabulary: no repository-wide change | PROPOSED_GOVERNANCE_AMENDMENTS | PROPOSED | Accept as "no change" | Owner (noting only) | No |
| GA-06 | GitHub-canonical directive repository-wide | same | PROPOSED; **reviewer recommends deferral** (not deferred by any owner decision) | Defer; programme scope first via GA-04R | Owner + separate human approval for a `DECISION_LOG.md` entry | **Yes** (governance task with independent review) |
| GA-07 | Tasks README clarification | same | PROPOSED | Approve | Owner | **Yes** (named-file task) |
| GA-08 | STATE-004 model for governance-record and planning tasks | same | PROPOSED — **owner decision required**; interim per-task ruling (§12) | Owner decision; interim per-task ruling | Owner + independent review | **Yes**, if STATE-004 is amended |
| GA-09 | Master / UI-governance items (references only) | same | References only | No action under DOC-001 | Per item | Per item |
| **GA-10** | No fetch or stored-credential use unless authorised; record FETCH_HEAD (F07) | 04-review.md §I | **PROPOSED (by the reviewer)** | Adopt (04-review §M item 3) | Owner | Depends on where it is recorded (task instructions or `06-acceptance.md`; a governed file needs a named-file task) |
| **GA-11** | Prompt saved as a file or SHA-256 confirmed before execution; the task record cites it (F05) | 04-review.md §I | **PROPOSED (by the reviewer)** | Proposed | Owner | As GA-10 |

**Deferred amendments:** none is deferred by an owner decision. The reviewer recommends deferring GA-06.
**Amendments requiring owner approval:** all of them.
**Amendments requiring separate implementation tasks:** GA-01, GA-02, GA-03, GA-06, GA-07, GA-08 if STATE-004 is amended, and GA-04R if not recorded in `06-acceptance.md`.

## 15. Process observations (not ratified)

- **`DOC-001-F07` (LOW):** an unauthorised `git fetch` during DOC-001; details in §4.
- **`DOC-001-F08` (LOW, proposed by R1):** the independent reviewer disclosed creating a memory note and updating a memory index outside the repository, during a review it declared read-only.
  - Assessed as exceeding a strictly read-only authorisation (INFERRED; the review instruction is not preserved, so UNVERIFIED). There is no repository effect.
  - **The repository remains the authoritative project record.** No session may rely on that note for continuation. DOC-001-R1 did not open, modify or delete it.
- **`DOC-001-F10` (INFO):** the R1 instruction and the review text arrived as session pastes, so no original hashes exist.

## 16. Decisions required from the owner (consolidated after DOC-001-R1)

None of these is decided. Recording them here approves nothing.

1. **F03 / model use:** whether Opus was acceptable for DOC-001, whether the independent review's model interpretation is accepted, and the **model ruling for C-03a** (GA-08 interim; OD-UXM-23).
2. **F05:** whether the DOC-001 prompt transcription is accurate, against SHA-256 `6a0c31e6d02bdf1794f66e193df13964139f4388a56661c823271a669b3727ed`.
3. **F07:** ratify or reject the `git fetch`; adopt GA-10 or not.
4. **F08:** accept or reject the reviewer's external memory write; whether GA-10's scope should cover such writes.
5. **F10 / provenance:** confirm that `04-review.md` matches the review supplied (preserved-block SHA-256 is in its header), and confirm the R1 instruction.
6. **GA-04R:** adopt within DOC-001 `06-acceptance.md`, or through a separate task.
7. **GA-01, 02, 03, 05, 07, 09** dispositions; whether to defer GA-06; whether to adopt GA-11; GA-08.
8. **Roadmap proposals:** confirm or amend the union interpretation of the C-11 and C-13 dependencies (roadmap §4.1), the §64A.F allocation (§9) and the UXM mapping (§10). The last two can wait for the owner planning review.
9. **DOC-001:** after the delta review, accept, remediate further or reject.
10. **Push, PR and merge:** separate authorisation.
11. **Programme decisions:** OD-UXM-02…23 (22 OPEN); C-01 recommends early decisions on 02, 05, 07, 08, 09 and 18. Also OD-UXM-17 (the independent reviewer for C-01).
