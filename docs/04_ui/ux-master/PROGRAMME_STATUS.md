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
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 761afea
---

# AIX-UI-MASTER-001 — Current Programme Status

> A status summary never overrides its sources (root `CLAUDE.md` §2). Where this file disagrees with `DOCUMENT_REGISTER.md`, `OPEN_FINDINGS.md`, `DECISION_LOG.md`, an acceptance record or a preserved report, the source wins. Update this file at every programme checkpoint ([PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 1).

**As of:** 2026-12-05 (`AIX-UI-MASTER-001-GOV-002` reconciliation after the PR #29 merge) · *(Previous as-of: 2026-12-03, C-03a owner-acceptance recording; 2026-12-02, R2 checkpoint; 2026-12-01, R1 checkpoint; 2026-11-30, C-03a discovery checkpoint.)* · **Programme repository baseline:** protected `main` = `761afeab6e3d796d524d952b06dd92c6271efc40` (merge of PR #29; parents `2b582da` and `1ea7d782`; its tree equals the `1ea7d782` tree). VERIFIED after an owner-authorised read of remote `main`, a fetch of that ref only and a fast-forward (GA-10 disclosure: [GOV-002 03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/03-evidence.md)). **This reconciliation is recorded on branch** `docs/AIX-UI-MASTER-001-GOV-002`, created from that commit: one local documentation commit (see `git log`; a commit cannot cite its own hash), not pushed at that commit. This programme baseline is distinct from `CURRENT_STATE.md`'s retained implementation `baseline_commit` `f35ae84` (owner direction at GOV-001 acceptance). *(Previous baseline: `2b582da`; earlier wording is preserved in Git history.)*

## 1. Status of programme elements

| Element | Status | Evidence |
|---|---|---|
| AIX-UI-MASTER-001 (programme) | **IN_PROGRESS (Wave 00) / NOT_ACCEPTED** | Master mandate §62, §65; nothing accepted |
| Master execution mandate v1.0 | **PROPOSED** consolidated execution mandate (self-described "Proposed for owner-authorised execution"; "file reconstruction"); not a verbatim export of the original conversation; its content is not accepted architecture | [mandate/AIX-UI-MASTER-001.md](mandate/AIX-UI-MASTER-001.md) |
| Wave 00 | **IN_PROGRESS / NOT_ACCEPTED** | [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §1 |
| Wave 00 initial planning report | **INCOMPLETE / NOT_ACCEPTED**. Several counts were corrected by C-01 (§3 below); those corrections are themselves reported, not independently verified. | [planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) |
| C-01 Baseline reconciliation | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED**. Not run in a fresh or independent session (N-12). | [planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) |
| AIX-UI-MASTER-001-DOC-001 | **ACCEPTED (owner, 30 Nov 2026, Asia/Kuching), within its bounded documentation-migration scope only**, bound to `98f7bc5dbecf39fc0eb630675546424a148ac766`. Review 1 (`dc79de1`): REMEDIATE. Remediation round 1: `98f7bc5`. Delta review: **ACCEPT — READY FOR OWNER ACCEPTANCE DECISION**. K-1…K-3, K-5…K-10 closed. Carry-forwards: K-4, F09, F10, R2-F01…R2-F08. **ACCEPTED / MERGED:** published by PR #27, merged into protected `main` as `9ac9bd9` (2026-11-30; merge commit and parents VERIFIED from Git; hosted CI run `46364350105` with five successful jobs, ruleset `26356065` and the owner's merge authorisation are owner-relayed, not re-verified). Not acceptance of Wave 00 or of any architecture. *(Previously recorded here, superseded: "Publication (push, PR) not authorised; not merged".)* | [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) |
| AIX-UI-MASTER-001-GOV-001 | **ACCEPTED / MERGED** (owner, 30 Nov 2026, Asia/Kuching), bound to `edebc649b0f877de0ac20a5627749cec831a1e30`; publication head `39babc05`; merged into protected `main` by PR #28 as `2b582da` (merge commit and parents VERIFIED from Git by C-03a; hosted CI run `46385499249` with five passing jobs, ruleset `26356065` and the owner's merge authorisation are owner-relayed, not re-verified). **GA-01, GA-02 and GA-03 and K-4's closure are now effective on protected `main`.** K-4, F09, F10, R2-F01…R2-F03 and R2-F05…R2-F08 CLOSED by owner disposition; R2-F04 OPEN until C-18. Outside the C-series. *(Previously recorded here, superseded: "OWNER ACCEPTED / PUBLICATION PENDING"; before that "IMPLEMENTED / REVIEW_REQUIRED".)* | [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) |
| **C-03a** Licence Scope and Charter requirements discovery | **ACCEPTED / MERGED.** Owner-accepted 3 December 2026 (Asia/Kuching), bound to `47e75eabf458cb533982c4c332d11af069787666`, within the requirements-discovery scope only. Independent review R3 (Opus 5.5): **ACCEPT — READY FOR OWNER ACCEPTANCE DECISION** (`C03A-R3-F01…F05`: 0 BLOCKER, 0 HIGH, 0 MEDIUM, 3 LOW, 2 INFO). History: implementation `6e77106`; review 1 REMEDIATE (`RV-01…RV-12`) → R1 `0828473`; review R2 REMEDIATE (`R2-F01…R2-F11`) → R2 `47e75ea`. 775 atomic requirement records (578 + 197; not 775 unique obligations or implemented features); 55 prohibition groups covering 247/247 PROHIBITED records; environment ledger 691 VERIFIED_RETAIN, 72 CORRECTED, 12 UNRESOLVED_SOURCE_CONFLICT. **Not closed with zero findings: 31 open or retained** (6 MEDIUM, 13 LOW, 12 INFO), including OPEN / NONBLOCKING `R3-F01…F03` with downstream gates ([roadmap](CONTINUATION_ROADMAP.md) §14). OD-UXM-18 and -26 OPEN. **Published and merged:** acceptance-record commit `1ea7d782f39a258ae31338743df2c96ae25ecbb8`; PR #29 merged into protected `main` as `761afeab6e3d796d524d952b06dd92c6271efc40` (merge commit, parents and tree VERIFIED from Git; branch publication, PR creation, hosted CI run `47470323388` with five successful jobs, ruleset `26356065` and the merge authorisation at that exact head are OWNER-RELAYED, not re-verified). `R3-F01…F03` are to be corrected no later than C-06, and earlier before any reliance ([roadmap](CONTINUATION_ROADMAP.md) §15.1). Models: Sonnet 5.5 (implementation, R1, R2, acceptance recording); Opus 5.5 (reviews); effort UNVERIFIED. *(Previously recorded here, superseded: "OWNER ACCEPTED / PUBLICATION PENDING … Not pushed, no pull request, not merged" (2026-12-03); and "REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED" (R2, 2026-12-02), a fresh-context review of R2 required.)* | [acceptance](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md); [review R3](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md); [C-03a report](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md); [registries](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md); [review](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md); [remediation](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md); [review R2](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md); [remediation R2](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md) |
| AIX-UI-MASTER-001-GOV-002 governance index reconciliation (outside the C-series) | **IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED** (2026-12-05; Sonnet 5.5; documentation only). Reconciles the records after PR #29, including the deferred STATE-004 index updates, and records the owner's publication decisions. Closes no finding. Needs a focused independent governance and diff review, then owner acceptance; publication and merge are not authorised. | [plan](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-plan.md); [report](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/02-implementation-report.md); [evidence](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/03-evidence.md) |
| C-02a … C-18 (except C-03a) | **PROPOSED — not started.** **C-03b (SRS) is the next intended discovery task**, only after the `AIX-UI-MASTER-001-GOV-002` review, acceptance and publication checkpoints and a separate owner instruction (C-03a is accepted and merged): **NOT_STARTED / NOT_AUTHORISED**. *(Previously recorded here: "C-03a is the next intended programme discovery task … NOT_STARTED / NOT_AUTHORISED".)* | [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §2, §7, §11 |
| UXM-01 … UXM-08 canonical deliverables | **PROPOSED — not created**. ID scheme OPEN (OD-UXM-15). Ownership mapped to C-tasks (DOC-001-R1); **ownership APPROVED for planning purposes** (30 Nov 2026), not architecture acceptance | Master §57; Wave 00 §V; [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §10 |
| Waves 01 – 13 | **PROPOSED — not authorised** | Master §56, §63 |
| Wave 14 backend integration | Outside current authorisation | Master §56 |

**Completed tasks (reported):** Wave 00 first session (incomplete by its own statement); C-01; **C-03a** (independently reviewed three times: REMEDIATE, REMEDIATE, then ACCEPT at R3). **Accepted tasks within the programme:** `AIX-UI-MASTER-001-DOC-001` (documentation checkpoint only; owner-accepted 30 Nov 2026 at `98f7bc5`; merged by PR #27). `AIX-UI-MASTER-001-GOV-001` (governance index update; owner-accepted 30 Nov 2026 at `edebc649`; merged by PR #28, `2b582da`). `AIX-UI-MASTER-001-C03A` (requirements discovery only; owner-accepted 3 Dec 2026 at `47e75ea`; merged by PR #29, `761afea`). **Unaccepted:** Wave 00, the Wave 00 report, C-01, the programme architecture, UXM-01…08 and `AIX-UI-MASTER-001-GOV-002` (review required). **Application implementation under this programme: NOT_AUTHORISED. Production activation: NOT_AUTHORISED.**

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
| Charter v1.6 §9 custody, safeguarding, DvP and FX gates (C-03a) | "Blocking dependency" before SRS money-movement design: custodian, banking partner, account model, settlement sequence and FX policy all "to be defined" (CHT-0043…0075) | Money-movement experiences stay PROVISIONAL; consistent with OD-UXM-08 |
| Charter v1.6 §16 governance roles, RACI and functional sign-offs (C-03a) | All roles "To be named"; RACI not located; the six §16.4 sign-offs **outstanding** (CHT-0134, 0138, 0140) | Approval authority for programme journeys and licence-gate logic unresolved (OD-UXM-25) |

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
| **ARC-00 v1.6 source requirements (C-03a, after R1)** | 2,491 lines; 121 heading-delimited units; 612 records plus non-requirement units | **578 atomic records** (480 primary/refining, 98 restatements; 207 prohibited, 85 conditional; LIC-0573…0578 added by R1); 34 non-requirement units; 0 unclassified lines; read in full | 0 | 0 | 0 | Discovery records accepted at `47e75ea` (3 Dec 2026); no design or implementation accepted |
| **ARC-01 v1.6 source requirements (C-03a, after R1)** | 1,958 lines; 106 heading-delimited units; 213 records plus non-requirement units | **197 atomic records** (142 primary/refining, 55 restatements; 40 prohibited, 35 conditional); 16 non-requirement units; 0 unclassified lines; read in full | 0 | 0 | 0 | Discovery records accepted at `47e75ea` (3 Dec 2026); no design or implementation accepted |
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
| Regulatory open questions | 20 + R-MODEL-C (Doc 00 §23; C-03a re-counted from source) | Preserved unanswered; extracted as records LIC-0550…0563 (C-03a); none answered | — | — | — | — |
| Prohibitions | Doc 00 §8 (38) + §20.6 (8) + Module Index §17.1 (7); Role Matrix §22 (22 rows) and §27 (47 IDs) | Doc 00 and Charter: **55 prohibition groups (P1–P55; P41–P55 added by R1)** mapping all 247 PROHIBITED records, each with a PROPOSED negative-test intent (C-03a report §L, §L.1–§L.4); Module Index and Role Matrix not yet extracted | — | — | — | — |
| Owner decisions | **26 programme** (1 resolved by evidence, **25 OPEN**, 0 approved; OD-UXM-24…26 added by C-03a) + STATE-006 D-1…D-5 OPEN | Identified; §64A.G attribute gaps marked explicitly for the original 23 (register §6); C-03a supplied source positions for 13 entries and full attributes for the three new ones; R1 appended an OD-UXM-26 scope extension (RV-04a, RV-04b) and an OD-UXM-18 clarification (ODR §9); R2 appended an OD-UXM-26 scope extension (RV-05) and the OD-UXM-18 uniform-marker note (ODR §10); C-03a acceptance approved no decision (ODR §11); GOV-002 recorded procedural publication rulings only (ODR §12); no status changed | — | — | — | — |
| Advanced operational items (§64A.F) | 40 items (11 bullets of master §64A.F, itemised in roadmap §9) | 40 allocated to C-tasks (DOC-001-R1; **PROVISIONALLY APPROVED**, subject to preserving all original source meanings — R2-F01); 0 with applicability determined | 0 | 0 | 0 | 0 |
| UXM deliverables | 8 (UXM-01…08, master §57) | 8 mapped to primary and contributing tasks (DOC-001-R1; ownership approved for planning purposes) | 0 | 0 | 0 | 0 |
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

- **Model use:** STATE-004 "Model selection" applies as written and is retained without amendment (GA-08); see [HANDOVER.md](HANDOVER.md) §12 for the exact text. No model exception is approved. **C-03a model (owner-selected 30 Nov 2026): Sonnet, High effort if available.**
- **Programme write authorisation (GA-04R, owner-approved 30 Nov 2026):** a Wave 00 task may write only the programme records listed in GA-04R clause 2, and only when its own owner instruction names the task ID, a branch created from verified `main` and the exact output files. One local documentation-only commit. Outputs stay NOT_ACCEPTED until independently reviewed and accepted. Full wording: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §6.
- **Git fetch and credentials (GA-10):** no automatic fetch and no stored-credential use without explicit owner authorisation. An authorised fetch discloses its effects (FETCH_HEAD, remote-tracking refs).
- **Prompt provenance (GA-11):** each future task instruction has a durable provenance record and a SHA-256 established at handoff.
- **Discoverability (K-4):** GA-01…03 are implemented by `AIX-UI-MASTER-001-GOV-001`, independently reviewed, owner-accepted (30 Nov 2026) and **merged into protected `main` by PR #28 (`2b582da`)**. K-4's closure is therefore **effective on protected `main`**: `CURRENT_STATE.md`, `docs/04_ui/README.md` and `DOCUMENT_REGISTER.md` §4c lead to the programme. *(Previously recorded here, superseded: "effective on protected `main` only upon merge … instructions must still name README and HANDOVER". Naming them in instructions remains good practice.)*
- **Source-requirement registries (C-03a):** the registries under [registries/](registries/) are programme-local discovery records (`C03A-LIC-…`, `C03A-CHT-…`). They do not replace any authoritative identifier and are not canonical UXM deliverables.

## 5. Related records

[README.md](README.md) · [HANDOVER.md](HANDOVER.md) · [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) · [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) · [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) · [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md)
