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
baseline_commit: 761afea
---

# AIX-UI-MASTER-001 — Programme Continuation Handover

> Written so that a fresh Claude session or an independent reviewer can continue **without any previous conversation**. This handover is a summary: it never overrides its sources (root `CLAUDE.md` §2). It records state; it approves nothing.

**Handover written:** 2026-12-07, at the `AIX-UI-MASTER-001-GOV-002` owner-acceptance recording (DOC-001, GOV-001 and C-03a **ACCEPTED / MERGED**; GOV-002 **OWNER ACCEPTED / PUBLICATION PENDING**; C-03b **NOT_STARTED / NOT_AUTHORISED**). *(Previous handovers: 2026-12-05, GOV-002 post-merge reconciliation, written as "GOV-002 IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED"; 2026-12-03, C-03a owner-acceptance recording; 2026-12-02, R2 checkpoint; 2026-12-01, R1 checkpoint; 2026-11-30, C-03a discovery checkpoint.)* It updates the C-03a acceptance handover; earlier versions are preserved in Git history (commits `dc79de1`, `98f7bc5`, `be6dd2f`, `edebc64`, `39babc0`, `1ea7d78`).

**Continuity rule.** Future sessions continue from these repository programme records, **not** from conversation history or external memory. The owner has rejected external memory as the authoritative method of preserving project continuity (`DOC-001-F08`; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7).

## 0. How to find this programme (review K-4)

**GOV-001 (2026-11-30) implemented GA-01, GA-02 and GA-03** on branch `docs/AIX-UI-MASTER-001-GOV-001`. These entry points now link to [README.md](README.md):
- `CURRENT_STATE.md` §3, §4, §8 and §10 (GA-03);
- `docs/04_ui/README.md`, a pointer under its introduction and a Contents entry (GA-02);
- `DOCUMENT_REGISTER.md` §4c (GA-01).

README §6 now gives the reading order. README links here, and §10 below leads to the task records and the roadmap.

**State (C-03a, 2026-11-30).** GOV-001 was independently reviewed (ACCEPT), **owner-accepted on 30 Nov 2026** at `edebc64` and **merged into protected `main` by PR #28 as `2b582da`** (merge commit and parents VERIFIED from Git; hosted CI `46385499249`, ruleset `26356065` and the merge authorisation are owner-relayed). The entry points are therefore **on protected `main`**, and K-4's closure is **effective**. Naming these paths in task instructions remains good practice:
- `docs/04_ui/ux-master/README.md`
- `docs/04_ui/ux-master/HANDOVER.md`

*(Previously recorded here, superseded: "The links reach protected `main` only from the separately authorised merge, still pending … Until then, every task instruction … must still name these paths".)*

*(Previously recorded here, superseded: "The programme cannot yet be found from the repository's own reading order"; "These records exist only on a local, unpushed branch"; GA-01…03 "not implemented". The VERIFIED 2026-11-29 search result, that none of the three indexes referred to the programme, was true at `561f76f` and at `9ac9bd9`, before GOV-001.)*

## 1. Current repository baseline

- **Protected `main`:** `761afeab6e3d796d524d952b06dd92c6271efc40`, the merge of PR #29 (`docs/AIX-UI-MASTER-001-C03A`); parents, in order, `2b582da` (PR #28, GOV-001) and `1ea7d782` (the C-03a acceptance-record commit); merge tree `9f1e660f6cbd001abeb1ee0f6798c29f6b9f7246`, equal to the `1ea7d782` tree. VERIFIED by GOV-002 after an owner-authorised read of remote `main`, a fetch of that ref only and a fast-forward: local `main` and `origin/main` both pointed at it. DOC-001, GOV-001 and C-03a records are all on `main`.
- **GOV-002 records** are on local branch `docs/AIX-UI-MASTER-001-GOV-002`, created from verified `main` `761afea`: the independently reviewed, owner-accepted implementation commit `caa02b8e921564cc758e8ff098030de59b8295d5` and one later local acceptance-record commit (see `git log`; a commit cannot cite its own hash). **Not pushed, no pull request and not merged (dated status as at 2026-12-07).** The acceptance-record session did no fetch; `main` was last verified against `761afea` on 2026-12-05. *(Previously recorded here, superseded: "one local documentation commit … Not pushed, no pull request and not merged at that commit"; and the C-03a records "on local branch … Not pushed, no pull request, not merged".)*
- **Programme baseline vs implementation baseline:** this handover's baseline is protected `main` `761afea`. `CURRENT_STATE.md` keeps `baseline_commit: f35ae84` as the retained accepted non-governance baseline (owner direction). They are different concepts.
- **First action of the next session:** run the root `CLAUDE.md` §6 preflight and compare `main` with `761afea`. If `main` has moved (for example because GOV-002 was merged), read the delta before relying on any count or status here. **Do not fetch or use stored credentials unless the owner instruction explicitly authorises it** (GA-10). An authorised fetch must disclose its effects, including FETCH_HEAD and remote-tracking-ref changes.

## 2. Current task

- **Just completed (2026-12-07): `AIX-UI-MASTER-001-GOV-002` independent review and owner acceptance.** The independent review of `caa02b8` (Claude Opus 5.5) returned **ACCEPT — READY FOR OWNER ACCEPTANCE DECISION** (`GOV-002-RV-01…RV-03`: 0 BLOCKER, 0 HIGH, 0 MEDIUM, 0 LOW, 3 INFO). The owner accepted GOV-002 on 2026-12-07 (Asia/Kuching) at `caa02b8e921564cc758e8ff098030de59b8295d5`, within its bounded governance-reconciliation scope only. **Status: OWNER ACCEPTED / PUBLICATION PENDING.** The acceptance-record commit (not independently reviewed) also made three owner-authorised navigation corrections (UI README, programme README, proposed-amendments document) and left `MODULE_STATUS.md` unchanged (assessed not applicable). It accepts no Wave 00 element, architecture, UXM deliverable, OD-UXM decision or implementation, closes no finding and starts no C-03b. Records: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md), [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md), [06-acceptance-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-instruction.md), [06-acceptance-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-evidence.md).
- **Previously completed (2026-12-05): `AIX-UI-MASTER-001-GOV-002` implementation**, a documentation-only reconciliation of the repository records after the PR #29 merge. Status at that checkpoint: IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED. It changes no discovery output, closes no finding and decides no OD-UXM entry. Records: [01-plan.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-plan.md), [02-implementation-report.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/02-implementation-report.md), [03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/03-evidence.md), [01-execution-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-execution-instruction.md), [task.json](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/task.json).
- **C-03a publication and merge (completed 2026-12-05):** **ACCEPTED / MERGED.** Accepted discovery `47e75eabf458cb533982c4c332d11af069787666`; acceptance record `1ea7d782f39a258ae31338743df2c96ae25ecbb8`; PR #29 merge `761afeab6e3d796d524d952b06dd92c6271efc40` (VERIFIED from Git; merge commit date `2026-12-05T03:01:55Z`). OWNER-RELAYED, not re-verified: branch publication and PR creation, hosted CI run `47470323388` (success, five jobs), ruleset `26356065`, the merge authorisation at the exact head and the merge timestamp `2026-12-05T03:01:57Z`.
- **Previously completed (2026-12-03): C-03a owner acceptance and its record.** Independent review R3 of `47e75ea` (Claude Opus 5.5) returned **ACCEPT — READY FOR OWNER ACCEPTANCE DECISION** (`C03A-R3-F01…F05`: 0 BLOCKER, 0 HIGH, 0 MEDIUM, 3 LOW, 2 INFO). The owner accepted C-03a at `47e75eabf458cb533982c4c332d11af069787666` for the requirements-discovery scope only. Status at that checkpoint: OWNER ACCEPTED / PUBLICATION PENDING. The acceptance-record commit is not independently reviewed and changes no accepted discovery output. Records: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md), [04-review-r3.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md), [06-acceptance-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-instruction.md), [06-acceptance-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-evidence.md).
- **Previously completed (2026-12-02): C-03a remediation round R2.** Independent review R2 of `0828473` (Claude Opus 5.5) returned **REMEDIATE** (`C03A-R2-F01…R2-F11`: 0 BLOCKER, 0 HIGH, 2 MEDIUM, 4 LOW, 5 INFO). R2 (Sonnet 5.5; effort UNVERIFIED; documentation only) assessed the environment applicability of all 775 records individually ([registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md): 691 VERIFIED_RETAIN, 72 CORRECTED, 12 UNRESOLVED_SOURCE_CONFLICT), restored LIC-0216 to every environment, applied one F08 marker, corrected R2-F04…R2-F10 and recorded the owner's bounded R2-F11 adjudication (C-03a only). Status at that checkpoint: REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED. Records: [04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md), [05-remediation-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md), [05-remediation-r2-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-evidence.md), [05-remediation-r2-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-instruction.md).
- **Previously completed (2026-12-01): C-03a remediation round R1.** The independent review of `6e77106` (Claude Opus 5.5) returned **REMEDIATE** (`AIX-UI-MASTER-001-C03A-RV-01…RV-12`: 0 BLOCKER, 0 HIGH, 4 MEDIUM, 4 LOW, 4 INFO). R1 (Sonnet 5.5; effort UNVERIFIED; documentation only) corrected RV-01…RV-10 and retained RV-11 and RV-12 as disclosed limitations. Status at that checkpoint: REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED. Records: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md), [05-remediation.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md), [05-remediation-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md), [05-remediation-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-instruction.md). Main changes: 55 prohibition groups covering 247/247 PROHIBITED records; negative-test intents (PROPOSED) for every PROHIBITED record; 47 environment fields corrected; Travel Rule and PTR tensions recorded (F10, F05 extended; OD-UXM-26 scope extended); six new records LIC-0573…0578; front-matter `baseline_commit` restored in three append-only registers (RV-08).
- **Previously completed:** `AIX-UI-MASTER-001-C03A`, Licence Scope and Charter requirements discovery (2026-11-30). Status at that checkpoint: REPORTED_COMPLETE within its source scope / REVIEW_REQUIRED / NOT_ACCEPTED. Records:
  - report: [planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) (sections A–Z);
  - registries: [registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md) (578 records after R1, `C03A-LIC-0001…0578`; 572 at `6e77106`) and [registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md](registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md) (197 records, `C03A-CHT-0001…0197`);
  - task record: [01-plan.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/01-plan.md), [02-implementation-report.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/02-implementation-report.md), [03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/03-evidence.md), [task.json](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/task.json);
  - operative instruction: session-pasted, saved in the session scratchpad only (not under `prompts/`, which GA-04R excludes); owner-confirmed SHA-256 `f1884209c81efdd47de064b14836e0ef935c492e6f7961f5d2993641c97fa49d` (47,514 bytes, 1,663 lines, 45 sections). Byte fidelity to the original is UNVERIFIED. Provenance: `02-implementation-report.md`.
- **What C-03a did:** read ARC-00 v1.6 and ARC-01 v1.6 in full; extracted every material requirement as atomic records, with script-verified quotations and line coverage; reassessed N-01…N-04 and the related Y and IR findings; recorded findings F01…F19; appended source notes to ten OD-UXM entries and proposed OD-UXM-24…26.
- **DOC-001:** ACCEPTED / MERGED (PR #27, `9ac9bd9`). **GOV-001:** ACCEPTED / MERGED (PR #28, `2b582da`); GA-01…03 and K-4's closure effective on `main`. **C-03a:** ACCEPTED / MERGED (PR #29, `761afea`).
- **Next action (mandatory checkpoint):** **separately authorised publication of GOV-002** (push and pull request), including targeted verification of the acceptance-record diff, especially the three navigation corrections. Nothing else is authorised. See §11. *(Previously: "a focused independent governance and diff review of GOV-002", done 2026-12-07; and before that publication and pull request of C-03a, done by PR #29.)*
- **No other task is active.** C-03b, C-02a/b and C-04…C-18 are **NOT_STARTED / NOT_AUTHORISED**. Wave 01 is not authorised. Application implementation under this programme is not authorised. Parallel development stays withdrawn.

## 3. Completed, accepted and unaccepted tasks

| Task | Status |
|---|---|
| Wave 00 first planning session | Completed as an **INCOMPLETE / NOT_ACCEPTED** report |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** |
| AIX-UI-MASTER-001-DOC-001 (including remediation round 1) | **ACCEPTED / MERGED** (owner, 30 Nov 2026) at `98f7bc5`, bounded documentation scope only. Review 1: REMEDIATE. Delta review: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION. Published by PR #27 (merge `9ac9bd9`). |
| AIX-UI-MASTER-001-GOV-001, governance index update (GA-01…03; K-4, F09, R2-F01…R2-F05; OD-UXM-20 index part) | **ACCEPTED / MERGED** (owner, 30 Nov 2026) at `edebc64`; merged by PR #28 (`2b582da`). GA-01…03 effective on `main`. *(Previously: "OWNER ACCEPTED / PUBLICATION PENDING".)* |
| AIX-UI-MASTER-001-C03A, Licence Scope and Charter requirements discovery | **ACCEPTED / MERGED** (owner, 3 Dec 2026, at `47e75ea`, requirements-discovery scope only; review 1 REMEDIATE → R1; review R2 REMEDIATE → R2; review R3 ACCEPT); 31 findings not closed; merged by PR #29 (`761afea`). *(Previously: "OWNER ACCEPTED / PUBLICATION PENDING … not pushed, not merged".)* |
| AIX-UI-MASTER-001-GOV-002, post-merge governance index reconciliation | **OWNER ACCEPTED / PUBLICATION PENDING** (owner, 7 Dec 2026, at `caa02b8`; independent review ACCEPT; bounded governance-reconciliation scope only); local commits; not published, not merged. *(Previously: "IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED (5 Dec 2026)".)* |
| C-03b (SRS requirements extraction) | **NOT_STARTED / NOT_AUTHORISED** |
| Wave 00 overall | **IN_PROGRESS / NOT_ACCEPTED** |
| AIX-UI-MASTER-001 programme and architecture | **NOT_ACCEPTED** |
| Accepted programme tasks | `AIX-UI-MASTER-001-DOC-001` (documentation checkpoint; merged), `AIX-UI-MASTER-001-GOV-001` (governance index update; merged), `AIX-UI-MASTER-001-C03A` (requirements discovery; merged) and `AIX-UI-MASTER-001-GOV-002` (governance index reconciliation; owner accepted, **publication pending**, not merged) |
| UXM-01…UXM-08 | **NOT_ACCEPTED** (none exists) |
| Application implementation under this programme | **NOT_AUTHORISED** |
| Pre-programme foundation | `V2-SHELL-01` ACCEPTED (provisional visual), merged via PR #26 |

## 4. Current findings

- **Repository findings bearing on the programme** (authority: `OPEN_FINDINGS.md`):
  - HIGH OPEN: `FND-FIND-001`, `IAM2-FIND-005`;
  - MEDIUM OPEN: `IAM2-FIND-003`, `CFG-FIND-002`;
  - BLOCKED: `WDR-FIND-001`;
  - LOW OPEN: `FND-FIND-013` (WLT portion), `GOV-FIND-003` (LOW, proposed).

  `CI-FIND-001` is CLOSED in the register, canonical since PR #25 merged its closure commit (`5270e8d`) as `df18bb2`. GOV-001 reconciled `CURRENT_STATE.md`, which had still called it a prepared closure. `OPEN_FINDINGS.md` is unchanged (FINDINGS_REGISTER §8, GOV-001-F02).
- **Programme planning findings:** Y-1…Y-18 (1 RESOLVED, 2 PARTIALLY_RESOLVED, 15 CONFIRMED); N-01…N-15; IR-01…IR-10 (all VALID; IR-07 PARTIALLY_REMEDIATED).
- **C-03a state after acceptance (2026-12-03; [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §14):** 16 findings closed (RV-01, -02, -04, -06…-10; R2-F02…F04, -F06…F10). **31 not closed**: 6 MEDIUM (F01, F02, F08, F12; RV-03 and R2-F01, not fully resolved), 13 LOW, 12 INFO. RV-11 and RV-12 are retained limitations; R2-F11 is owner-adjudicated for C-03a only. **R3-F01 (46 attribute D leads), R3-F02 (CHT-0159) and R3-F03 (LIC-0320) are OPEN / NONBLOCKING and must be corrected before dependent specifications rely on those fields** ([CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §14.1). Without an authorised registry-edit checkpoint, bounded owner authorisation is needed before such reliance. Evidence limitations: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md) §11. *Update (GOV-002, 2026-12-05):* counts unchanged (47 raised, 16 closed, 31 not closed). The owner set **C-06 as the latest permitted correction checkpoint** for R3-F01…F03, subject to an earlier dependency gate ([CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §15.1). C03A-F15 is REMEDIATED / INDEPENDENT_VERIFICATION_PENDING for `CURRENT_STATE.md` and `DOCUMENT_REGISTER.md` §4c only, and is not closed. GOV-002 raised two INFO observations, `AIX-UI-MASTER-001-GOV-002-F01` and `-F02` ([FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §15).
- **C-03a reassessment (2026-11-30; not independently reviewed; [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §10–§11):**
  - **N-01** (Doc 00 §12.3 vs the synthetic design) **VERIFIED**; §12.3 item 13 adds open point F08.
  - **N-03** (D-3) **VERIFIED**: v1.6 carve-outs exist; no closure record.
  - **N-02** and **N-04** PARTIALLY_VERIFIED.
  - **IR-01** PARTIALLY_REMEDIATED (the ARC-00/ARC-01 portion; not closed).
  - New findings **`AIX-UI-MASTER-001-C03A-F01…F19`** (0 BLOCKER, 0 HIGH; MEDIUM: F01 provider named in the Charter, F02 "in MVP" qualifier on permanent prohibitions, F08 depth-execution environment scope, F12 unnamed approval authorities).
  - The highest-impact ones: **Y-1** (17 roles lack permission rows), **Y-4 / Y-14** (external demonstration blocked), **Y-9** (DEC-015 not accepted), **Y-10** (ACC-01 / AST-01 not accepted), **Y-11** (no Travel Rule implementation; VASP directory has no owner), **Y-12** (35 undefined policy values), **N-01** (Doc 00 §12.3 frontend rules vs the planned simulation).
- **Review 1 findings K-1…K-10:** K-1…K-3 and K-5…K-10 **CLOSED** by the delta review on reproduced evidence at `98f7bc5`, with the owner's acceptance. K-4 is **CLOSED** by owner disposition at GOV-001 acceptance (effective on `main` since PR #28, `2b582da`).
- **Current carry-forward findings** (owner-approved; full register in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8):

  | Finding | Sev. | Resolution checkpoint | State after GOV-001 (2026-11-30) |
  |---|---|---|---|
  | R2-F01 | LOW | **Before C-07/C-08**; preserve all original §64A.F meanings across all applicable platform contexts | Addressed: roadmap §9 source-term table and row labels |
  | R2-F02 | LOW | Next roadmap documentation update | Addressed: roadmap §9 and §10 "Contributing" definition; explicit dependencies verified acyclic |
  | DOC-001-F09 | LOW | Governance index update | Addressed: README §1, §6; PROPOSED_GOVERNANCE_AMENDMENTS |
  | DOC-001-F10 | LOW | Acceptance record (addressed; provenance limitations retained) | Verified as recorded (FINDINGS_REGISTER §7) |
  | R2-F03 | INFO | Next roadmap documentation update | Addressed: roadmap §4.1 C-15 disclosure |
  | R2-F04 | INFO | C-18 | C-18 ownership recorded: roadmap §5, §10 |
  | R2-F05 | INFO | Governance index update | Addressed: roadmap §2, §7 and PROPOSED_GOVERNANCE_AMENDMENTS Part 2. The register §5 item 3 location could not be reproduced (GOV-001-F01) |
  | R2-F06 | INFO | Acceptance record (addressed; §13 below) | Verified as recorded |
  | R2-F07 | INFO | Acceptance record and task-metadata reconciliation (addressed) | Verified as recorded |
  | R2-F08 | INFO | Record the counting-method explanation (addressed, 06-acceptance §8) | Verified as recorded |
  | K-4 | LOW | Governance index update (GA-01…03); unresolved discoverability gap | Addressed: GA-01…03 implemented (§0); effective on `main` only after merge |

  **Owner dispositions at GOV-001 acceptance (30 Nov 2026; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** K-4 **CLOSED** (effective on protected `main` only upon merge); DOC-001-F09, R2-F02, R2-F03, R2-F05, R2-F06 and R2-F08 **CLOSED**; DOC-001-F10 **CLOSED** with its permanent original-source fidelity limitation; R2-F01 **CLOSED**, with review RV-05 retained as residual coverage work; R2-F07 **CLOSED** with its metadata limitation; **R2-F04 OPEN** until the C-18 inventory is completed. *(Previously: "Addressed" and "verified as recorded" items stay open until an independent review verifies them; GOV-001 closes nothing.)*
- **Incident dispositions** (owner, 30 Nov 2026):
  - F03 — work accepted with the disclosed model-use deviations; no STATE-004 exception;
  - F05 — intended scope confirmed; fidelity UNVERIFIED;
  - F07 — fetch **not ratified**; incident record retained;
  - F08 — memory write **not ratified**; external memory is not a continuation source;
  - F10 — R1 scope and review basis confirmed; fidelity UNVERIFIED.
- **Other DOC-001 findings:** F01, F02, F04 and F06 are unchanged and open. F02's handling decision is made (GA-04R approved); F04 awaits the GA-07 implementation.
- **`AIX-UI-MASTER-001-GOV-001` findings** ([FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §8, owner dispositions 30 Nov 2026): F01 CLOSED with explanation; F02 and F04 CARRY FORWARD; F03 accepted as a bounded deviation; **F05 OPEN** (OD-UXM-20 remainder); F06 baseline `f35ae84` retained, full `CURRENT_STATE` re-verification deferred.
- **Independent review findings RV-01…RV-09** ([FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) §9): RV-01 process incidents recorded, **not ratified**; RV-02, RV-04, RV-06, RV-07 and RV-08 corrected in the acceptance-record commit (owner-authorised; **not independently reviewed**); RV-03 resolved by preserving the review evidence; **RV-05 and RV-09 CARRY FORWARD**.
- Full list: [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) (§5 DOC-001-F…, §6 K-1…K-10, §7 R2-F01…R2-F08, §8 GOV-001-F…, §9 RV-01…RV-09).

## 5. Open owner decisions

**26 programme decisions** (C-03a, 2026-11-30): **1 resolved by repository evidence (OD-UXM-01; owner approval authority, no owner approval recorded), 25 OPEN (OD-UXM-02…26), 0 approved.**
- No existing status changed. C-03a appended source notes to OD-UXM-02, -03, -04, -08, -10, -11, -12, -13, -18, -19, -21, -22 and -23.
- **C-03a acceptance (2026-12-03) approved no decision:** OD-UXM-18 and -26 stay OPEN; OD-UXM-26's scope includes RV-04a, RV-04b and RV-05 (ODR §11).
- **GOV-002 (2026-12-05) changed no OD-UXM status.** It recorded four procedural owner rulings on publication ([OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §12), which are not OD-UXM entries.
- **GOV-002 acceptance (2026-12-07) approved no OD-UXM decision either.** Its procedural rulings (capture boundaries for GA-11, module-status non-applicability, the governance-drift operating preference, the interpretation of GOV-002's authority) are recorded in [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §13 and create no OD-UXM identifier. **OD-UXM-02…26 (25) remain OPEN; zero substantive decisions are owner-approved.**
- C-03a added **OD-UXM-24** (whether Charter delivery gates apply to frontend-only synthetic implementation), **OD-UXM-25** (functional approval authorities for programme deliverables) and **OD-UXM-26** (a controlled joint ARC-00/ARC-01 wording revision for the C-03a conflicts).
- *(Previously: "23 programme decisions … 22 OPEN"; unchanged by DOC-001 and GOV-001.)*
- **OD-UXM-20** (post-merge governance reconciliation of V2-SHELL-01) stays **OPEN**. GOV-001 reconciled only the `CURRENT_STATE.md` index statements (GA-03). `DOCUMENT_REGISTER.md`, `MODULE_STATUS.md`, `docs/04_ui/README.md` and the tasks README carry no V2-SHELL-01 reconciliation, and the substantive decision is not made.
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

The Labuan FSA Travel Rule Guidelines (15 Dec 2023) were located but not read (Wave 00 R-01). The Travel Rule threshold is undefined (System Rules §30 item 3). **C-03a confirmed from source** that the count is 20 plus R-MODEL-C (records LIC-0550…0563). Doc 00 §26 says these questions may be closed **only** by external regulatory or legal confirmation recorded in `DECISION_LOG.md` (LIC-0571). Doc 00 cites ten LFSA regulatory areas (LIC-0055), of which only three are recorded as verified, by STR-02 (LIC-0058). C-02a must read them.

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
- §64A.F items: 40 allocated (provisionally approved), 0 with applicability determined. C-03a recorded only the source-level anchors in Doc 00 and the Charter, with all meanings preserved (RV-05; report §R).
- **Masters read in full for requirements: 2 of 12** (Doc 00 v1.6: 578 atomic records after R1; Charter v1.6: 197; C-03a). Masters 02–11 are not yet extracted (C-03b…f).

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
| GOV-001 task instruction (as received; GA-11) | [`docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md`](prompts/AIX-UI-MASTER-001-GOV-001.md) |
| GOV-001 task record | [`01-plan.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/01-plan.md) · [`02-implementation-report.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/02-implementation-report.md) · [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md) · [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md) · [`06-acceptance.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) · [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/task.json) |
| C-03a report | [`planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md`](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) |
| C-03a registries | [`registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md`](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md) · [`registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md`](registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md) |
| C-03a task record | [`01-plan.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/01-plan.md) · [`02-implementation-report.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/02-implementation-report.md) · [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/03-evidence.md) · [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md) · [`05-remediation.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md) · [`05-remediation-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md) · [`05-remediation-instruction.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-instruction.md) · [`04-review-r2.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md) · [`05-remediation-r2.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md) · [`05-remediation-r2-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-evidence.md) · [`05-remediation-r2-instruction.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-instruction.md) · [`04-review-r3.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md) · [`06-acceptance.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md) · [`06-acceptance-instruction.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-instruction.md) · [`06-acceptance-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-evidence.md) · [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/task.json) |
| GOV-002 task record | [`01-plan.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-plan.md) · [`02-implementation-report.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/02-implementation-report.md) · [`03-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/03-evidence.md) · [`01-execution-instruction.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-execution-instruction.md) · [`04-review.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md) · [`06-acceptance.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md) · [`06-acceptance-instruction.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-instruction.md) · [`06-acceptance-evidence.md`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-evidence.md) · [`task.json`](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/task.json) |

**Recommended reading order for a fresh session:**
1. root `CLAUDE.md`;
2. `CURRENT_STATE.md`, which points to [README.md](README.md) (§0; on `main` since PR #28);
3. [README.md](README.md): authority, layout and provenance;
4. this handover;
5. [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md);
6. [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md);
7. [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md);
8. [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md);
9. the latest task records: GOV-002, then C-03a, then GOV-001, then DOC-001 (table above);
10. the C-03a report and the registry sections the task needs (do not load the registries whole: the ARC-00 register is about 1.7 MB);
11. the C-01 report;
12. the mandate sections the task needs.

## 11. Recommended next task

*Completed since the previous handover:* the **independent review of GOV-002** (ACCEPT — READY FOR OWNER ACCEPTANCE DECISION, 2026-12-07) and the **owner acceptance of GOV-002** at `caa02b8` with its record (this checkpoint; OWNER ACCEPTED / PUBLICATION PENDING). Earlier: publication and merge of C-03a (PR #29, `761afea`); the GOV-002 implementation; C-03a implementation, remediation R1 and R2, independent review R3 and owner acceptance; GOV-001 publication and merge (PR #28, `2b582da`).

1. **Separately authorised publication of GOV-002** (push and pull request), on a separate owner instruction. That checkpoint should include **targeted verification of the acceptance-record diff**, especially the three navigation corrections (UI README, programme README, proposed-amendments document), which were not independently reviewed. It need not repeat the complete GOV-002 implementation review unless material discrepancies are found. The preceding-task reconciliation rule applies: verify the actual publication from Git before recording it. Nothing about publication is pre-authorised.
2. Hosted CI, then a **separately authorised merge**. The completed merge is recorded by the next appropriate authorised record checkpoint, after verification from Git.
3. **Then C-03b (SRS v1.3 requirements extraction)**, only on a separate owner instruction that names:
   - the task ID, a branch created from verified `main` and the exact output files (GA-04R clause 2);
   - the model;
   - a handoff SHA-256 (GA-11).

   C-03b should reuse the C-03a register format and cross-reference `C03A-LIC-…` / `C03A-CHT-…` records rather than duplicate them. Before relying on any attribute affected by C-03a R3-F01…F03, either obtain bounded owner authorisation and complete the correction, or record the dependency and do not rely on the attribute ([CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §15.1). C-06 is the latest permitted correction checkpoint. C-03b remains **NOT_STARTED / NOT_AUTHORISED**.

*(The previous version of this section directed publication and merge of C-03a; both are done. It is preserved in Git history at `1ea7d78`.)*

**Not next:**
- C-02a (still best after C-03 identifies the cited provisions; C-03a has listed the ten LFSA areas and the paragraphs Doc 00 cites);
- any Wave 01 work (see OD-UXM-24);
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
| GOV-001 independent review (2026-11-30) | Run on Sonnet 5.5 (`claude-sonnet-5-5`) in a fresh conversation; effort UNVERIFIED (High requested). Context-independent of the implementation session; **no model independence** (same model). Whether an independent governance-documentation review falls under STATE-004's Sonnet "doc editing" row is an open interpretation (04-review §A). | **Noted, not ratified** (owner, GOV-001 acceptance). |
| GOV-001 acceptance recording (2026-11-30) | Sonnet 5.5; effort UNVERIFIED (High requested). Ran in the same session as the independent review, with explicit owner permission, as a mechanical recording checkpoint; it is **not** a further independent review. | No exception claimed. |
| GOV-001 (2026-11-30) | Requested "Sonnet, subject to STATE-004"; run on Sonnet 5.5 (`claude-sonnet-5-5`); effort UNVERIFIED (High requested). Documentation and index editing (STATE-004 "doc editing", INFERRED). **The session was not fresh:** the instruction asked for a fresh session, and the owner explicitly authorised continuation in the session that had verified the instruction's checksum (GOV-001-F03). | No exception claimed. |
| GA-08 | Model for governance-record and planning tasks. | **Decided (owner, 30 Nov 2026): STATE-004 retained without amendment; no permanent model-use exception;** a governance-compliant model selection for each task. |
| C-03a (2026-11-30) | Run on Sonnet 5.5 (`claude-sonnet-5-5`), the owner's per-task selection; effort UNVERIFIED (High requested); new conversation; serial; no sub-agents. Doc 00 §18 ("Do not use Claude Sonnet yet") and Charter §28 give model guidance that differs from STATE-004; C-03a recorded this as stale or differing guidance (finding F11), not as governing rules. | Per-task ruling; no exception claimed; OD-UXM-23 OPEN |
| C-03a R1, R2 and acceptance recording (2026-12-01 to 12-03) | Sonnet 5.5; effort UNVERIFIED. | Per-task rulings; no exception claimed |
| C-03a independent reviews 1, R2 and R3 | Opus 5.5; effort UNVERIFIED. R3 differs in model from the implementer, not from reviews 1 and R2; no family or organisational independence. | Approve nothing; acceptance is the owner's |
| GOV-002 (2026-12-05) | Sonnet 5.5, the owner's per-task selection; a reasoning-effort setting was visible but its equivalence to High is UNVERIFIED; fresh conversation; serial; no sub-agents | Per-task ruling; no exception claimed; OD-UXM-23 OPEN |
| GOV-002 independent review (2026-12-07) | Opus 5.5; effort UNVERIFIED (High requested); fresh session; no model-family or organisational independence | Approves nothing; acceptance is the owner's |
| GOV-002 acceptance recording (2026-12-07) | Sonnet 5.5, owner-approved; a numeric reasoning-effort setting (10, scale not stated) was visible: not evidence of High, equivalence UNVERIFIED; serial; no sub-agents. It is **not** an independent review | Per-task ruling; no exception claimed; OD-UXM-23 OPEN |
| OD-UXM-23 | Model and effort for later tasks. C-01 recommended C-tasks on Opus "per STATE-004"; STATE-004's text does not support that as written (register entry note). | **OPEN** (the C-03a selection does not resolve it) |

**C-03a model — selected by the owner (30 Nov 2026; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5): Sonnet, with High effort if available.** C-03a is a requirements-extraction and documentation-planning task. The selection should be repeated in the C-03a instruction. Background, as recorded before the selection:
- C-03a is a requirements-extraction task. It is not one of the "review only" uses STATE-004 gives Opus, and STATE-004 does not name it under Sonnet either. The choice is therefore an owner decision, not something to infer.
- C-01 §L's recommendation (Opus 5.5, effort High) is a historical PROPOSED recommendation, not a rule.
- STATE-004 is not amended by this record.

**For any session:** declare the actual model and effort, and mark unobservable settings UNVERIFIED.

## 13. Required acceptance gates

| Gate | Needed before | State |
|---|---|---|
| Independent fresh-context delta review of DOC-001-R1 | Owner acceptance of DOC-001 | **Met**: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION ([04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md)) |
| Owner rulings on F03, F05, F07, F08, **F10** and the review-model interpretation | Owner acceptance of DOC-001 | **Met** ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7) |
| Owner acceptance of DOC-001 | Treating these records as the programme's canonical location; GA adoption | **Met**: ACCEPTED at `98f7bc5`; GA dispositions recorded |
| Explicit owner authorisation | Push, PR or merge of `docs/AIX-UI-MASTER-001-DOC-001` | **Met**: PR #27 merged as `9ac9bd9` (2026-11-30; merge commit VERIFIED from Git; owner merge authorisation owner-relayed) |
| Independent fresh-context review of GOV-001 | Owner acceptance of GOV-001; closure of K-4, F09, R2-F01…R2-F05 | **Met**: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md)) |
| Owner acceptance of GOV-001 | Publication of GOV-001 | **Met**: OWNER ACCEPTED 30 Nov 2026 at `edebc64` ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md)) |
| Explicit owner publication authorisation, hosted CI, then explicit merge authorisation | GA-01…03 entry points (and K-4's closure) effective on protected `main` | **Met**: PR #28 merged as `2b582da` (VERIFIED from Git; CI and authorisation owner-relayed) |
| GA-04R in `06-acceptance.md`, or a governance-amendment task | Any C-03a repository write | **Met**: GA-04R owner-approved (06-acceptance §6) |
| Explicit owner model selection for C-03a (§12) | Starting C-03a | **Met**: Sonnet, High effort if available |
| Separate owner instruction naming the task ID, a branch from verified `main`, the exact output files, the README and HANDOVER paths, and a handoff SHA-256 (GA-04R, GA-11) | Starting C-03a | **Met**: owner instruction confirmed in-session (SHA-256 `f1884209…7fa49d`) |
| Independent fresh-context review of C-03a | Owner acceptance of C-03a | **Met**: review 1 REMEDIATE → R1; review R2 REMEDIATE → R2; review R3 **ACCEPT — READY FOR OWNER ACCEPTANCE DECISION** at `47e75ea` |
| Owner acceptance of C-03a; then explicit publication and merge authorisations | Treating C-03a registries as the programme's accepted requirement baseline for Doc 00 / Charter; starting C-03b | **Met**: owner acceptance 3 Dec 2026 (`47e75ea`); PR #29 merged as `761afea` (merge VERIFIED from Git; CI and authorisations owner-relayed) |
| Independent focused review of GOV-002 | Owner acceptance of GOV-002 | **Met**: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION at `caa02b8` ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md)) |
| Owner acceptance of GOV-002 | Publication of GOV-002 | **Met**: OWNER ACCEPTED 7 Dec 2026 at `caa02b8` ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md)) |
| Explicit publication authorisation, hosted CI, then explicit merge authorisation, for GOV-002 | Relying on the GOV-002 reconciliation as effective on protected `main`; the intended checkpoints before C-03b | **Outstanding** (as at 2026-12-07; none authorised) |
| Separate C-03b owner instruction (task ID, branch from verified `main`, exact output files, handoff SHA-256, model) | Starting C-03b | **Outstanding** |
| Independent verification of C-01 (OD-UXM-17) | Acceptance of C-01 conclusions | Outstanding |
| C-02a…C-18, owner review, decisions, canonical documentation, independent architecture and coverage review, remediation, owner acceptance (master §62) | Any claim that Wave 00 or AIX-UI-MASTER-001 is complete or accepted; any Wave 01 implementation | Outstanding |

## 14. Governance amendments GA-01…GA-11 (including GA-04R) — status (review K-10)

**Owner dispositions of 30 Nov 2026.** Authoritative record: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5, with the complete GA-04R wording in §6. Mirrored in [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3. **GOV-001 (2026-11-30) implemented GA-01…GA-03, and the owner accepted that implementation on 30 Nov 2026 (effective on protected `main` since PR #28, `2b582da`)** in `DOCUMENT_REGISTER.md`, `docs/04_ui/README.md` and `CURRENT_STATE.md`, under its own owner instruction. No other governed file has been amended. GA-07 still needs its own governance amendment; GA-06 stays deferred; STATE-004 is unchanged.

**Existing approved governance these amendments would touch** (unchanged except as just stated):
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
| GA-01 | DOCUMENT_REGISTER §4c note or rows | **APPROVED IN PRINCIPLE** | **IMPLEMENTATION ACCEPTED** (GOV-001, owner 30 Nov 2026); merged by PR #28 (`2b582da`) |
| GA-02 | UI README pointer | **APPROVED IN PRINCIPLE** | **IMPLEMENTATION ACCEPTED** (GOV-001, owner 30 Nov 2026); merged by PR #28 (`2b582da`) |
| GA-03 | CURRENT_STATE pointer | **APPROVED IN PRINCIPLE** | **IMPLEMENTATION ACCEPTED** (GOV-001, owner 30 Nov 2026); merged by PR #28 (`2b582da`) |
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
- **`AIX-UI-MASTER-001-GOV-001` process incidents (review RV-01):** (1) an attempted `git ls-remote`, outside the Git operations the GOV-001 instruction authorised, blocked before execution; (2) a temporary file written outside the authorised session scratchpad and reportedly deleted. **The owner does not ratify either action**, and accepting the documentation work does not legitimise them. Both facts are reported, not reproducible from committed records; the file's location, content and deletion remain **UNVERIFIED**. No unauthorised directory was inspected ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §8).
- **`AIX-UI-MASTER-001-GOV-001-F03`:** the GOV-001 implementation session was not fresh; accepted by the owner as a bounded deviation, with no permanent fresh-session exception.

## 16. Decisions required from the owner (consolidated after DOC-001-R1)

None of these is decided, except the baseline retention noted under item 2, which the owner directed at GOV-001 acceptance. Recording them here approves nothing.

*Done since the previous handover:* the GOV-002 independent review and owner acceptance (2026-12-07), including the procedural rulings of [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §13. *Earlier:* C-03a publication and merge (PR #29, `761afea`); the GOV-002 instruction, including four procedural publication rulings (§12). *Earlier still:* GOV-001 publication and merge (PR #28, `2b582da`); the C-03a instruction (item 3 below) was given and executed.

0. **GOV-002:** independent review and acceptance decision are **done** (2026-12-07). Outstanding: a publication authorisation, then hosted CI and a merge authorisation. *(Previously: "independent review, then an acceptance decision (expressly covering its own STATE-004 index obligations), then publication and merge authorisations".)*
0a. **Standing carry-forwards recorded at GOV-002 acceptance:** GOV-002-F02 widened by RV-01 (MODULE_STATUS migration head 071 vs 072; no controlled-task entries for `IAM02-AUTHZ-REM-001` and `T-KEY-001`) needs a separately authorised module-status maintenance checkpoint; F01 and C03A-F15 corrections need targeted independent verification and owner disposition before closure.
1. **C-03a:** *done* (accepted 2026-12-03; merged by PR #29). *(Done 2026-12-03: review R3 and owner acceptance with finding dispositions. C-03a F01…F19 remain open; the acceptance decided none of OD-UXM-24…26.)* *(The owner extended OD-UXM-26 to cover RV-05 in the R2 instruction; ODR §10.)*
1a. **New C-03a decisions:** OD-UXM-24 (Charter delivery gates vs frontend-only synthetic implementation; needed before any Wave 01 authorisation), OD-UXM-25 (functional approval authorities) and OD-UXM-26 (a controlled joint Doc 00 / Charter wording revision for F01…F06, F09, F10 and recording D-3 closure).
2. **Remaining V2-SHELL-01 index reconciliation (OD-UXM-20; `AIX-UI-MASTER-001-GOV-001-F05`, RV-09):** whether `DOCUMENT_REGISTER.md`, `MODULE_STATUS.md`, `docs/04_ui/README.md` and the tasks README should record V2-SHELL-01, distinguishing Git-verified history, hosted-CI evidence and owner-authorisation evidence. **Baseline:** the owner directed retention of `baseline_commit` `f35ae84` until a separately authorised re-verification of the whole of `CURRENT_STATE.md` (GOV-001-F06). These are not prerequisites to C-03a unless a material dependency is established.
3. **C-03a instruction:** *done* (given and confirmed 2026-11-30). **Next: a C-03b instruction**, only after the GOV-002 publication and merge checkpoints (review and acceptance are done) (task ID, branch from verified `main`, exact output files, handoff SHA-256, model).
4. **GA-06** (deferred), **GA-07** tasks-README amendment and any further roadmap corrections. R2-F01, R2-F02 and R2-F03 are CLOSED (GOV-001 acceptance); RV-05 (imports and exports, business days, contractual fees, interrupted sessions) is residual coverage work for verification before C-07/C-08 and in C-17.
5. **Programme decisions:** 26 IDs: OD-UXM-01 resolved by repository evidence; **OD-UXM-02…26 (25 OPEN)**; 0 approved (VERIFIED by heading and status count, R2). C-01 recommends early decisions on 02, 05, 07, 08, 09 and 18. Also OD-UXM-17 (the independent reviewer for C-01).

## 17. Full A-to-Z experience mandate (unchanged)

The preserved master mandate ([mandate/AIX-UI-MASTER-001.md](mandate/AIX-UI-MASTER-001.md), "Complete A-to-Z institutional financial platform experience architecture") remains **in force for planning in full**, as summarised in [README.md](README.md) §5. That scope covers:
- AIX Spot, AIX OTC, AIX Pay, AIX RWA and the AIX Exchange securities-market capability;
- every actor class: public visitors through staff, system actors and external stakeholders;
- shared financial infrastructure, and the applicable compliance and regulatory controls, including the Travel Rule;
- every input field, validation, business rule, financial calculation, document, workflow, state, exception and recovery journey (§41–§47, §64A), including the §64A.F advanced operational coverage in its original meaning.

No screen-count limit applies. The scope is not reduced to the existing frontend. Permanent prohibitions remain exclusions, never demonstration products. DOC-001 acceptance does not narrow, widen or accept this scope: it remains a PROPOSED execution mandate, and the licence boundaries of root `CLAUDE.md` §3 govern.
