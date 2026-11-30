# AIX-UI-MASTER-001-C01 — Wave 00 Baseline Reconciliation and Authoritative Source Verification

**Artefact class:** non-canonical planning output, written outside the repository at the single authorised path. **Status: PROPOSED — NOT ACCEPTED.** This report does not accept, approve or close anything. Wave 00 and AIX-UI-MASTER-001 are **not** accepted.

**Prepared:** 2026-11-29 (Asia/Kuching), read-only session.

**Evidence labels:** **VERIFIED** = inspected in repository source or Git this session · **INFERRED** = reasoned from evidence · **PROPOSED** = recommendation · **UNVERIFIED** = not established · **UNKNOWN** = denominator not establishable from source.

**How to continue from this file alone:** every count below gives its source path, section or line, and counting method, so a fresh session can reproduce it. Section L names the next task. Nothing here depends on scratchpad files or conversation memory.

---

## A. Actual model and effort

| Item | Declaration |
|---|---|
| Model | **Claude Opus 5.5 (`claude-opus-5-5`)**. VERIFIED from session configuration; matches the request. |
| Effort | **UNVERIFIED.** The requested level is High. A named effort level is not observable, and what is observable suggests a lower setting. High is not claimed. |
| Session context | **NOT a fresh context.** C-01 ran in the **same conversation** that produced the previous Wave 00 report (`AIX-UI-MASTER-001_Wave00_Planning_Report.md`). The prompt's §1 "Session: Fresh context" requirement was therefore **not met**. Consequence: this reassessment of that report's findings is **not independent** (master §62). An independent reviewer must re-derive these results. |
| Mode | Serial, read-only. No sub-agents. No web access in C-01. |

**Input reading method (disclosed):**

| Input | SHA-256 | Method |
|---|---|---|
| `~/Downloads/AIX-UI-MASTER-001.md` (2,834 lines, 94,641 bytes) | `b94d11d191a705e0b9ccab3365b5862b77057861811cc227778e3f3a93340716` | Byte-identical to the copy **read in full, in sequential chunks, earlier in this same session** (hash matched). Not re-ingested. |
| `~/Downloads/AIX-UI-MASTER-001_Wave00_Planning_Report.md` (693 lines, 99,726 bytes) | `87c1300a0c9505557500ea8dacb5299ef1eaa0ce6b1083d30a55f393f8542808` | Byte-identical to the report **written in this session** (hash matched against the original). Its full text was in context. Not re-ingested. |

If the owner requires literal re-reading in a fresh session, that is a C-03 precondition (see J).

---

## B. Repository preflight

### B.1 Starting state (VERIFIED, before any analysis)

| Check | Result |
|---|---|
| Toplevel | `<OWNER_HOME>/AIX-Full-Compliance` |
| Origin | `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git` (authorised) |
| Branch | `main` |
| HEAD | `561f76fcc804dd84a7a22c7309246a4987b4632b` |
| `main` / `origin/main` | both `561f76f…` |
| Status | `## main...origin/main` — clean, not ahead or behind |
| Stashes | 0 |
| `.git/FETCH_HEAD` | mtime 2026-11-29 20:49 (owner fetch) |
| Reflog (latest first) | `561f76f merge origin/main: Fast-forward` ← `effcdf3 checkout: moving from task/V2-SHELL-01 to main` ← `18abf61 commit (V2-SHELL-01 binding)` ← `d4103ec commit (V2 shell)` |

**Every owner-reported fact (§3 of the C-01 prompt) is independently VERIFIED:** branch `main`, local HEAD = `origin/main` = `561f76f`, clean tree, PR #26 merged, and a successful fast-forward (`effcdf3` → `561f76f`).

### B.2 Instructions read

Root `CLAUDE.md` (in full); `platform/apps/web/CLAUDE.md` → `@AGENTS.md` (Next.js 16 rule: read `node_modules/next/dist/docs` before writing code). No other nested `CLAUDE.md` or `AGENTS.md` exists outside `node_modules` (VERIFIED by `find`). `docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md` (`STATE-004`): model selection, working discipline, the AIX-PAR-001 clause (`NOT_ACTIVE`; pilot withdrawn) and guardrails were read. **The PAR clause body (§33–§88) was skimmed, not read line by line.**

### B.3 Actions not taken

No fetch, pull, push, reset, stash, branch switch, checkout, commit, PR, merge, install, CI change or network access. The excluded repository was not accessed. No credentials were retrieved. One file was written: this report.

---

## C. Baseline and tree reconciliation

| Fact | Evidence | Result |
|---|---|---|
| `561f76f` type and parents | `git log -1 --format='%P'` | **Merge commit**, parents **`df18bb2`** (first; prior `main`, PR #25 merge) and **`18abf61`** (second; `task/V2-SHELL-01` head) |
| Subject | | `Merge pull request #26 from bangomasjoli/task/V2-SHELL-01` — committer GitHub, 2026-11-29 03:49:08 +0800 |
| Ancestry | `git merge-base --is-ancestor 18abf61 561f76f` | `18abf61` **is** an ancestor |
| Commits in `18abf61..561f76f` | `git log --oneline` | exactly one: `561f76f` (the merge) |
| Commits in `df18bb2..561f76f` | | `561f76f`, `18abf61`, `d4103ec` |
| **Tree of `561f76f`** | `git log -1 --format=%T` | **`022573fe667656f2aea20a938c677bf41242fdde`** |
| **Tree of `18abf61`** | `git rev-parse 18abf61^{tree}` | **`022573fe667656f2aea20a938c677bf41242fdde`** |
| File differences | `git diff --stat` / `--name-status 18abf61 561f76f` | **empty** |

**Conclusion (VERIFIED): the merge introduced no file changes. The two commits have identical trees.** Every document and code fact the previous report derived at `18abf61` holds identically at `561f76f`. What synchronisation changed is **Git state, not content**:

1. **V2-SHELL-01 is now merged into protected `main`** (PR #26). Its acceptance record and `task.json` (state `ACCEPTED`) are on `main`.
2. There are **no documentation, governance, implementation or acceptance-status changes in file content.** CURRENT_STATE, the registers and the masters are byte-identical to what the previous report read.
3. **There is no post-merge governance reconciliation.** V2-SHELL-01 appears **0 times** in `DOCUMENT_REGISTER.md`, `MODULE_STATUS.md`, `docs/04_ui/README.md` and `docs/03_implementation/tasks/README.md`. CURRENT_STATE (`last_reviewed: 2026-11-28`) mentions it only as "proposed next … not started, not authorised" (§8, lines 92 and 94). VERIFIED (grep counts).

**Remote-tracking refs after the owner's fetch (VERIFIED):** `origin/module/ACC-01` = `3f23c3d` and `origin/module/AST-01` = `1978f2e` (unchanged since 2026-10-04; **not ancestors of `main`**; **0 ACC-01/AST-01 files on `main`**). `origin/task/V2-SHELL-01` = `18abf61` (merged). `origin/docs/AIX-CI-HARD-001-L1-closure` = `5270e8d`, merged via PR #25 (`df18bb2`). No new remote branch bears on this programme.

### C.1 Classification of earlier planning findings

| Class | Items |
|---|---|
| **1. Changed by synchronisation** | Y-2 (baseline unavailable) → **RESOLVED**. Y-3 (CURRENT_STATE vs V2-SHELL-01) → **CONFIRMED and now a discrepancy on protected `main`**. V2-SHELL-01 merge status UNVERIFIED → **VERIFIED merged**. |
| **2. Unaffected (content identical)** | Y-1, Y-4…Y-15, Y-18 and every count. All re-checked against source in C-01 (§G). |
| **3. Previously reported but not adequately verified** | See §E.2. The **pillar count** ("five pillars, VERIFIED") was imprecise. The **workflow-state count** (370) omitted WF-11's second lifecycle. **System rules** (86) included a historical alias. **§22 rows** (23) were miscounted. **NEW modules without a blueprint** were 18, not 17. **Module-classification arithmetic** was wrong (IR-02). **DEC-010…014 wording** had been taken from the CURRENT_STATE summary and is now VERIFIED from `DECISION_LOG.md`. The **R6-Q1 handling** proposal ("presentation gate") was inadequate (IR-09). |
| **4. Newly discovered** | N-01…N-15 (§F.2) |

---

## D. Authoritative source and status register (at `561f76f`)

Legend: **Main** = present on `main` · **IR** = independent review recorded · **OA** = owner/human acceptance recorded · **Impl-auth** = implementation authorised · **Impl** = implementation exists · **Prod** = production operation authorised.

| Record | Canonical path (on `main` unless stated) | Version / status (authority) | Main | IR | OA | Impl-auth | Impl | Prod |
|---|---|---|---|---|---|---|---|---|
| **DEC-010** Public perimeter, four layers | `docs/DECISION_LOG.md` L326–843 | "ARCHITECTURE ACCEPTED FOR IMPLEMENTATION" (L344, L521); **production numeric pre-auth policy NOT APPROVED** (L623, L670, L828); `FND-FIND-001` remains HIGH/OPEN (L717) | Yes | Yes (Opus arch review) | Yes (decision) | Yes (IMP-02 turns) | Partial: IMP-02 Turns A/B/C/M-A accepted as **UAT proofs only** (Register §4b) | **No** — internet exposure PROHIBITED (`IMP-02/README.md` L600) |
| **DEC-011** Account hierarchy | DECISION_LOG L844–915 | **ACCEPTED** (architecture and direction; "not schema approval", L891) | Yes | — | Yes | Via consuming modules only | Only CLT-01 layers; ACC-01 not implemented | No |
| **DEC-012** Spot execution (Model A/B/C) | DECISION_LOG L916–1086 | **ACCEPTED — architecture only** (L1068): no venue, LP, order type or asset approved; Model C BLOCKED; **DMB guideline effective 1 Jan 2027, temporal rule** | Yes | — | Yes | Via OMS/MKD/LQD/EXE/TRD tasks (none exist) | No | No |
| **DEC-013** Build-unlocked / production-gated | DECISION_LOG L1087–1236 | **ACCEPTED — architecture, specification and governance semantics only** (L1211); MIG-001…010 recorded, none authorised; R6-Q1 recorded, not answered | Yes | — | Yes | Build authorised per module (still requires a task) | No (MIG-004/005 accepted) | No (fail-closed) |
| **DEC-014** `cfg1.feature.current_state` semantics | DECISION_LOG L1237+ | **ACCEPTED — naming/semantic decision only** (L1261) | Yes | — | Yes | Consumed by MIG-004 | Yes (MIG-004 accepted, `5a4f872`) | No |
| **DEC-015** Client asset / banking / VA / custody / settlement | **Not in DECISION_LOG** (grep: 0 headings). Draft `docs/05_strategy/…_Architecture_v0.4.md` (`STR-04`) + `STR-04A/B/C` v0.4; task `docs/03_implementation/tasks/DEC-015/` | **PROPOSED — NOT_ACCEPTED**; Round-3 remediated, awaiting Round-4 independent review (CURRENT_STATE §7; STATE-004 guardrail) | Draft only | 3 rounds, all REMEDIATE | **No** | **No** | No | No |
| **ACC-01** Account structure | `origin/module/ACC-01` @ `3f23c3d` — **branch only** | Blueprint v0.10; round-10 review **ACCEPT (blueprint only)**; task `PLANNING`; `PLAN_READY` not set | **No** | Yes (blueprint) | **No** | **No** | No | No |
| **AST-01** Asset & instrument registry | `origin/module/AST-01` @ `1978f2e` — **branch only** | Blueprint v1.8; round-9 review **ACCEPT (blueprint only)**; task `IDLE`; `DCR-AST1-010` gates P1 | **No** | Yes (blueprint) | **No** | **No** | No | No |
| **IAM-01** | `docs/02_modules/IAM-01/` (blueprint v1.2 certified) | Implementation ACCEPTED baseline; IAM-01-ACC-003 (introspection) and ACC-004 (T-KEY-001) | Yes | Yes | Yes | — | Yes | No |
| **IAM-02** | `docs/02_modules/IAM-02/` (blueprint v1.2) | Implementation ACCEPTED (Phases 0–5); **operational gates OPEN**: `IAM2-FIND-003` (MEDIUM) and `IAM2-FIND-005` (HIGH) | Yes | Yes | Yes | — | Yes (source) | **No** — no grants, roster or policy rows |
| **IAM02-AUTHZ-REM-001** | `docs/03_implementation/tasks/IAM02-AUTHZ-REM-001/06-acceptance.md` | **ACCEPTED WITH CONTROLLED CARRY-FORWARDS — SOURCE CODE ONLY**; accepted commit `b468c5d` (source `39639c0`); owner 2026-11-02T08:05:46Z; task findings F01–F11 PROPOSED/OPEN (**5 HIGH**); **multi-approver blocked and fails closed, not implemented (F10(b))**; no real-consumer E2E (T-45) | Yes | Yes (with a qualified D-7 exception) | Yes | — | Yes | No |
| **AML-01** | `docs/02_modules/AML-01/` (v1.1 authoritative; v1.2 REVIEW_REQUIRED) | Implementation ACCEPTED through Phase 3E. **Travel Rule, wallet and transaction scope excluded** (implementation notes L464, L598). No Travel Rule code in `platform/services`, `packages` or `infra/migrations` except CFG-01's sealed prohibition `travel_rule.bypass` (VERIFIED grep) | Yes | Yes | Yes | Phase-scoped | Partial | No |
| **WLT-01** | `docs/02_modules/WLT-01/` (v1.1 authoritative; **v1.2 REVIEW_REQUIRED — CONFLICT**) | PARTIAL; public `/wlt1/*` surface accepted (WLT-01-ACC-001/002); `FND-FIND-013` WLT portion OPEN | Yes | Yes | Yes | Phase-scoped | Partial | No (internet exposure prohibited) |
| **FND-01** | `docs/02_modules/FND-01/` (v1.2 certified) | ACCEPTED; FND-01-ACC-003 rate limit; `FND-FIND-001` **HIGH OPEN** | Yes | Yes | Yes | — | Yes | No |
| **E2E-01** | `docs/02_modules/E2E-01/` (v1.1 authoritative; v1.2 REVIEW_REQUIRED) | Blueprint APPROVED; implementation NOT_STARTED | Yes | Yes (blueprint) | — | No task | No | No |
| **V2-SHELL-01** | `docs/03_implementation/tasks/V2-SHELL-01/` | **ACCEPTED** (owner technical acceptance; provisional visual acceptance; session-relayed, no GitHub comment); bound to `d4103ec` by `18abf61`; **merged by PR #26 (`561f76f`)**; carry-forwards R4 and R5; governance indexes not updated (N-07) | Yes | Yes (delta ACCEPT) | Yes | Done | Yes (`/v2`, `/v2/client`, `/v2/ops`, `/v2/admin`) | No |
| **AIX-PAR-001/002/003** | `tasks/AIX-PAR-00{1,2,3}/` | PAR-001 policy text ACCEPTED (historical), **pilot WITHDRAWN 2026-11-28**; PAR-002 merged `4e14d27`, **NOT_ACCEPTED, never operative**; **PAR-003 ACCEPTED — documentation alignment only** (`4fdd96d`; session-relayed). Serial development restored. | Yes | Yes (PAR-003 delta ACCEPT) | PAR-003 yes | — | — | — |
| **STATE-004** Usage rules | `docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md` | APPROVED (register §4e) | Yes | — | — | — | — | — |
| **STATE-005** Current State | `docs/00_project_state/CURRENT_STATE.md` | APPROVED navigation record; **no register row (`GOV-FIND-003`)**; stale on V2-SHELL-01 and on CI-FIND-001 canonical closure (N-07) | Yes | — | — | — | — | — |
| **STATE-006** Product Vision & Mandate | `docs/00_project_state/PRODUCT_VISION_AND_DEVELOPMENT_MANDATE_v0.1.md` | **APPROVED 2026-10-21**; subordinate to the masters. **Owner decisions D-1…D-5 OPEN** (§16) | Yes | — | Yes | — | — | — |
| Masters ARC-00…06 | `docs/01_masters/00…06_*` | Doc 00 v1.6, Charter v1.6, SRS / Role / WF / System Rules v1.3, Module Index v1.4 — APPROVED | Yes | Promotion reviews | — | — | — | — |
| Masters ARC-07…11 | `docs/01_masters/07…11_*_v1.2.md` | APPROVED v1.2, **knowingly stale** (CAN WAIT) | Yes | — | — | — | — | — |
| UI-01…04 | `docs/04_ui/*_v0.1.md` | **DRAFT** (register §4c) | Yes | — | — | — | — | — |

**Distinctions made explicit:** a reviewer ACCEPT (ACC-01, AST-01, DEC-015 rounds) is **not** human acceptance. A merge (PAR-002) is **not** acceptance. Acceptance (IAM02-AUTHZ-REM-001) is **not** operational readiness. No unmerged branch is treated as rejected.

---

## E. Current coverage denominator (at `561f76f`)

### E.1 Reconstructed values

| # | Denominator | Value | Exact source | Counting method / definition-vs-reference | Label |
|---|---|---:|---|---|---|
| 1 | Modules | **37** | `03_Master_Module_Index_v1.4.md` §6–§16A | Unique bold first-cell IDs in the §6–§16A tables. **36 matched `[A-Z]{2,4}-0[0-9]`; E2E-01 needs a digit-tolerant pattern → 37.** TRD-01, LQD-01 and LED-01 recur in §14 (OTC "shared") and are counted once. | VERIFIED |
| 1a | — with blueprint on `main` | 17 | `docs/02_modules/<M>/blueprint/` | FND, CFG, IAM-01, IAM-02, CLT, KYC, AML, SEC, WLT, LED, DEP, WDR, REC, TRD, PRT, INC, E2E | VERIFIED |
| 1b | — blueprint on unmerged branch only | 2 | `origin/module/{ACC-01,AST-01}` | `git ls-tree` | VERIFIED |
| 1c | — no blueprint anywhere | **18** | — | TRE, FEE, PAY, OMS, MKD, LQD, EXE, SUR, RWA-01…04, API, RPT, EXM, EXO, EXC, EXP (**previous report said 17**) | VERIFIED |
| 2 | Workflow groups | **35** | WF Map v1.3 §4 table | 35 `WF-nn` rows | VERIFIED |
| 3 | Applicable workflow groups | **34** | WF Map §5–§33F | WF-29 heading "No Workflow Exists" | VERIFIED |
| 4 | Permanently prohibited exclusion groups | **1** (WF-29) | WF Map §33 | | VERIFIED |
| 5 | Workflow states | see E.1a | WF Map | | VERIFIED (parse) |
| 6 | Workflow transitions | **UNKNOWN** | WF Map | Not fully enumerable from source: WF-01…28 list states only (transitions must be derived from the "Workflow Steps" tables). WF-30…35 use **column-aligned arrow chains whose continuation origins and inter-chain links are unstated**. **Explicit edges: only the WF-11 cancellation path** (`order_open → order_cancel_requested → order_cancelled`, 2 edges, §15.6 L969). C-05 must derive the rest with explicit uncertainty. | VERIFIED (that it is unknown) |
| 7 | Client roles | **14** | Role Matrix v1.3 §5.1 | Table rows | VERIFIED |
| 8 | Staff roles | **22** | §5.2 | Table rows | VERIFIED |
| 9 | System roles | **4** | §5.3 (SYSTEM_JOB, INTEGRATION_SERVICE, AUDIT_SERVICE, LEDGER_SERVICE) | Table rows | VERIFIED |
| 9a | Roles added in v1.3 | 17 (10 client + 7 staff) | §5.1/§5.2 "new in v1.3" markers | | VERIFIED |
| 10 | Other identifiable actors | **UNKNOWN** (no authoritative enumeration) | SRS §5 defines **7 user classes** (§5.1–§5.7: Client, Compliance Officer/MLRO, Operations Officer, Finance Officer, Customer Support, Admin, Super Admin), which are not additional actors. Non-role actors (public visitor, applicant, invited user, payer/checkout user) and external-stakeholder categories come from the **master instruction** (§9, §64A.E), not from repository authority. | Planner-derived candidate list only | VERIFIED (that it is unknown) |
| 11 | Product pillars | **4 pillars + 1 securities-market capability** (5 product rows) | Doc 00 v1.6 §2B L339–363 | §2B heading "Four Strategic Product Pillars"; Spot, OTC, Pay and RWA are pillars 1–4; AIX Exchange is "**Plus one securities-market capability**" (numbered row 5); Register ARC-00 wording agrees | VERIFIED (corrects the previous report) |
| 12 | Unique SRS requirement IDs | **185 defined** | SRS v1.3 | Definition styles: **77** as headings (`### XXX-SRS-nnn`), **107** as first-cell table rows, **1** inline (`GATE-SRS-001`, "**Requirement `GATE-SRS-001`.**", L1823). No referenced-but-undefined ID remains. Families: EXG 29, RWA 24, PAY 22, SPT 18, CMP 11, MON 11, ENV 8, PRD 8, STATE 7, CLT 6, FND 6, NFR 6, OPS 6, PRT 5, VND 5, AST 4, IAM 4, RPT 4, GATE 1 | VERIFIED |
| 13 | Unique system rule IDs | **85 defined** | System Rules v1.3 | Heading-defined `XXX-RULE-nnn[A]`. One further ID, **`AML-RULE-001A`, is a historical alias** ("normalises AML-RULE-001A to AML-RULE-006", L2251), not a rule (**previous report: 86**) | VERIFIED |
| 14 | Permission action rows | **177** | Role Matrix §7–§21 (16 tables, one per section) | Data rows, excluding header and separator: §7 14, §8 7, §9 15, §10 8, §11 10, §12 13, §13 14, §14 14, §15 8, §16 12, §17 12, §18 16, §19 16, §19A 5, §20 6, §21 7 | VERIFIED |
| 14a | Portal access rows | 8 | §6 | | VERIFIED |
| 15 | Maker-checker rules | **39** | §23 | Table rows | VERIFIED |
| 16 | SoD conflict rules | **20** | §24 (SOD-001…020) | | VERIFIED |
| 17 | Sensitive-action rules | **29** | §25 | | VERIFIED |
| 18 | Prohibited / gated action rules | **22 rows** in two tables (§22.1 10 + §22.2 12) **plus 47 prohibited permission identifiers** in §27 code blocks | §22, §27 | Previous report said 23 for §22 (miscount) | VERIFIED |
| 18a | Permission dependency rule items | 39 numbered items | §26.1–§26.4 | Numbered list lines | VERIFIED (count); content not analysed |
| 19 | Minimum audit events | **47** (0 duplicates) | WF Map §36 | Code-block lines | VERIFIED |
| 20 | Error codes | **56** (0 duplicates) | WF Map §37 | Code-block lines | VERIFIED |
| 21 | Undefined policy values | **35** | System Rules §30 (items 1–35) | Numbered items | VERIFIED |
| 22 | Regulatory open questions | **20 + R-MODEL-C** (21 rows) | Doc 00 v1.6 §23 | Rows: R1-Q1b, R1-Q2, R1-Q3, R1-Q4, R3-Q1b, R3-Q2b, R3-Q3, R3-Q6, R4-Q1…Q7, R5-Q1, R5-Q2, A2-Q1, A2-Q2, R6-Q1; plus **R-MODEL-C, listed "for completeness only" as a standing prohibition**, not a question awaiting unlock | VERIFIED |
| 23 | Owner decisions (planning) | 17 previous + **6 new** = 23 (see I) | — | Planner register, not repository authority | PROPOSED |
| 24 | Mandate owner decisions | **D-1…D-5 OPEN**, D-6 closed | STATE-006 §16 | | VERIFIED |
| 25 | Open-findings register rows | **83** (54 OPEN, 19 CLOSED, 5 DEFERRED, 2 FUTURE_CONSUMER, 1 BLOCKED, 1 ENVIRONMENT, **1 malformed state cell**) | `docs/OPEN_FINDINGS.md` | First-cell ID rows; State column parsed (INFERRED; the malformed cell needs inspection) | VERIFIED/INFERRED |

#### E.1a Workflow states — counted four ways

| Measure | Value | Method |
|---|---:|---|
| (workflow, state) pairs under `### … States` headings | 370 | 34 state blocks, one per applicable workflow (previous value) |
| **Additional WF-11 lifecycle (§15.6 "Model A Client Order Lifecycle", bold `**States:**`, L926)** | **+16** | Missed by the previous parse |
| (workflow, lifecycle, state) entries — **35 lifecycles** | **386** | |
| Unique (workflow, state) pairs | **383** | WF-11's quote and order lifecycles share `failed`, `settled`, `settlement_pending` (−3) |
| Globally distinct state names | **247** | Names reused across workflows (e.g. `approved`, `rejected`) counted once |

**Recommended denominator for state-mapping coverage: 386 (lifecycle-state entries)**, because the same name in two lifecycles needs separate UI mapping.

### E.2 Previous-versus-current differences

| Item | Previous | Current | Cause |
|---|---|---|---|
| Pillars | "5 pillars (VERIFIED)" | 4 pillars + 1 securities-market capability | Imprecise reading of §2B |
| Workflow states | 370 | 386 entries / 383 unique pairs / 247 names | WF-11 §15.6 missed |
| Transitions | "not extracted" | **UNKNOWN** (only 2 explicit edges) | Now stated precisely |
| SRS IDs | 185 | 185 defined (method now verified) | — |
| System rules | 86 | **85** | Historical alias excluded |
| §22 prohibited/gated rows | 23 | **22** | Miscount |
| §27 prohibited permissions | not counted | **47** | New |
| NEW modules without a blueprint | 17 | **18** | Miscount |
| Module classification | 26 DIRECT + 11 SHARED + FND separately | 25 + 11 + 1 (arithmetic); reclassification proposed (H, IR-02) | Arithmetic error |
| DEC-010…014 | from CURRENT_STATE summary | VERIFIED from DECISION_LOG | Source read |

---

## F. Architecture and implementation status changes

### F.1 Changes since the previous report

**None in content** (identical trees). The only status change is that **V2-SHELL-01 is merged to `main`** (PR #26). No architecture acceptance, implementation acceptance or finding state changed between `18abf61` and `561f76f`.

`CI-FIND-001` is **canonically CLOSED** on `main`. Its closure branch merged via PR #25 (`df18bb2`), which is an ancestor of both baselines. The previous report had relayed CURRENT_STATE's "prepared closure, not yet canonical" wording, which was stale before either baseline.

### F.2 Newly discovered findings (not in the previous report)

| ID | Finding | Evidence | Consequence | Blocks |
|---|---|---|---|---|
| **N-01** | **Doc 00 §12.3 Frontend Rules (binding) conflict literally with the planned simulation design:** item 1 "Frontend must **hide** disabled features" (vs the master instruction §42: explain disabled actions; and V2's visible "production-gated" / "prohibited" labels); item 9 "must **not calculate final ledger balances**" (vs a client-side simulated ledger); item 14 "must **not rely on client-side clock** for expiry" (vs a browser simulated clock). Items 3–5, 7, 10–13 are additional binding UI constraints. | `00_Licence_Scope_And_Feature_Lock_v1.6.md` §12.3 (L1433–1449) | Without an authoritative interpretation for a synthetic demonstration, the simulation architecture (C-15) and the disabled-state design (C-13/C-14) risk contradicting a master rule | **Architecture acceptance; implementation** (OD-UXM-18) |
| **N-02** | Role Matrix §27 says its 47 prohibited permissions "must not exist in **any environment**". The list includes the unqualified, MVP-era **`ENABLE_MATCHING_ENGINE`** and **`ENABLE_PUBLIC_EXCHANGE_TRADING`**, while EXO-01's securities matching engine is build-authorised (DEC-013). v1.3 added MB-specific forms (`ENABLE_MB_SPOT_INTERNAL_MATCHING`, `CALL_EXCHANGE_DOMAIN_FROM_MB_CONTEXT`) without qualifying the originals. | Role Matrix §27 (L1110–1181) | The Exchange permission model (Wave 10) has an unreconciled literal prohibition. Relates to Mandate C-5 / D-3. | Architecture acceptance (Exchange) (OD-UXM-19) |
| **N-03** | Mandate **D-3** (controlled clarification of Doc 00 §8.1 item 5, §12.1 items 1–2, §8.1 items 10/13) is **OPEN**, "needed before Exchange-domain build tasks relying on a literal reading". Doc 00 **v1.6 already carries the EXO-01 carve-out in §12.1 items 1–2 and the §8.1 qualifications**, but no record states that D-3 is closed. | STATE-006 §16, §15 C-5; Doc 00 v1.6 §8.1, §12.1 | Whether the Exchange UI rests on a settled reading is an owner question | Architecture acceptance (Exchange) (OD-UXM-21) |
| **N-04** | Mandate **D-1** (relationship of the software to any licensed operator) is **OPEN**. Root CLAUDE.md §1 forbids implying a licensed entity, yet master text (e.g. register guardrail "Money Broking + PSO approved; Exchange pending"; CURRENT_STATE §1 "Labuan FSA Money Broking + PSO platform") describes a licence position. | STATE-006 §16 D-1, §15 C-1; CLAUDE.md §1; DOCUMENT_REGISTER footer | Public-website copy (About, Security, Fees, Legal) needs governed wording that neither claims nor implies licensing | External demonstration; Wave 02 copy (OD-UXM-22) |
| **N-05** | **WF-11 has two lifecycles**: the quote-based set (§15.2, 15 states) and the **Model A Client Order Lifecycle** (§15.6, 16 states, 17 steps; cancellation must "always be available" and "never be blocked by a capability gate") | WF Map §15.2, §15.6 (L921–974) | The Spot UI must model both, or an authoritative reconciliation must say which governs | Planning (C-05) |
| **N-06** | `EXCHANGE_TRADER` is referenced (Role Matrix §3.7 L237) but **is not a defined role**. The defined participant role is `INVESTOR_PARTICIPANT`. | Role Matrix §3.7, §5 | Illustrative orphan; must not be modelled as a role | None (LOW) |
| **N-07** | **No post-merge governance reconciliation** for V2-SHELL-01 (absent from the register, MODULE_STATUS, the 04_ui README and the tasks README; CURRENT_STATE stale). CURRENT_STATE also retains stale "prepared closure" wording for CI-FIND-001. | grep counts (C, F.1) | Summary-vs-source discrepancy on protected `main`; the source wins (CLAUDE.md §2) | None for planning; separate governance task (OD-UXM-20) |
| **N-08** | **IAM-02 multi-approver is not implemented** (blocked, fails closed; IAM02-AUTHZ-REM-001 F10(b)). Five task-proposed HIGH findings remain OPEN. | IAM02-AUTHZ-REM-001 `06-acceptance.md` §Carry-forward | Multi-checker screens (WF-19 vendor approval, WF-34 three-checker activation, §23 "Manager + Compliance" rows) are **not backed** by an accepted mechanism; readiness class must be UAD or PFC, not AAN | Backend-readiness classification (C-11) |
| **N-09** | DEC-012 **temporal rule**: the DMB guideline is effective **1 January 2027**, and "no AIX document may describe it as already effective before then" | DECISION_LOG L926–932 | UI copy and the knowledge centre must respect the date (today is 2026-11-29) | Wave 02 copy |
| **N-10** | STATE-004 model rule: **Sonnet** for normal coding; **Opus for architecture, security, compliance and fund-flow review only**; Fable for UX copy | STATE-004 §Model selection | Implementation waves must select models per this rule, not per the master instruction's "Opus" default | Implementation planning (U/C-18) |
| **N-11** | STATE-004 "**One module per session**" and Charter-aligned serial discipline | STATE-004 §Working discipline | Each C-task and each implementation slice is one session; large C-tasks need sub-slices | Planning cadence |
| **N-12** | **C-01 is not independent** of the previous report (same session) | §A | Y-reassessment and IR assessments need independent re-derivation | Architecture acceptance |
| **N-13** | OPEN_FINDINGS contains **one row with a malformed state cell** (parsed state "IMP-02") | State-column parse | Register hygiene; possible miscount of OPEN rows | None (LOW) |
| **N-14** | Hosted CI result for PR #26 is **not determinable locally** (06-acceptance recorded "Hosted CI PENDING (not run)" before the merge) | V2-SHELL-01 `06-acceptance.md` | V2-SHELL-01 CI evidence UNVERIFIED | None for planning |
| **N-15** | The master instruction's statement "Do not wait for regulatory approval or Exchange Committee approval to design or simulate" is consistent with DEC-013 and Mandate §7 stages A–D, **but** external demonstration remains fail-closed (stage D) and the master instruction cannot override Doc 00 / DEC-013 | Mandate §7; DEC-013; CLAUDE.md §1A | Precedence: repository masters prevail over the planning instruction (user-level CLAUDE.md, Precedence) | External demonstration |

---

## G. Reassessment of Y-1 through Y-18

Severity is **planner-proposed** (not register severity). Blocks: **P** planning · **A** architecture acceptance · **I** implementation · **E** external demonstration.

| ID | Previous finding | Current source evidence | Status | Sev. | Modules | Workflows | Products | Continuation | Blocks |
|---|---|---|---|---|---|---|---|---|---|
| Y-1 | 17 v1.3-added roles lack action-level permissions | Role Matrix: the 10 added client roles appear only in §5.1, with CLIENT_TRADER and INVESTOR_PARTICIPANT also in §5.4/§22.2; the 7 added staff roles appear in §5.2, §5.4 and §22.2. **INSTRUMENT_CLASSIFIER** has one §19 rule sentence (L779) and **CAPABILITY_ACTIVATION_APPROVER** one §19A checker cell (L792). **No column in any §7–§21 action table and no §23 maker-checker row for any of the 17** (VERIFIED by grep of role IDs and prose names, L400–1181). | **CONFIRMED** (precision improved) | HIGH | IAM-02, CLT-01, API-01, PAY-01, RWA-01…04, AST-01, SUR-01, EXM/EXO/EXP-01, CFG-01 | WF-05, 09, 10, 11, 16, 24, 30–35 | All five | C-04 | A, I (affected workbenches) |
| Y-2 | Baseline `561f76f` unavailable | Now present; HEAD = origin/main; tree identical to `18abf61` | **RESOLVED** | — | — | — | — | — | — |
| Y-3 | CURRENT_STATE says V2-SHELL-01 not started | Unchanged text now **on protected `main`** after PR #26; also absent from the register, MODULE_STATUS and READMEs; CI-FIND-001 wording also stale | **CONFIRMED** (extended; see N-07) | LOW–MED | PRT-01 (UI) | — | — | Governance task outside C-series (OD-UXM-20) | None for P |
| Y-4 | R6-Q1 blocks external demo of Exchange/RWA | Doc 00 §1.E rule 6 and §23; DEC-013 L1139–1141; System Rules §30 item 35; **Mandate §7 stage D, C-7, D-5** | **CONFIRMED** (stronger: four sources) | HIGH | EXM/EXO/EXC/EXP-01, RWA-01…04 | WF-31…33 | RWA, Exchange | C-02 (regulatory), C-15 (boundary) | **E** |
| Y-5 | R1-Q3 public naming "AIX Exchange" | Doc 00 §23 R1-Q3 "Holds disabled: Public product naming"; §2A rule 1; DEC-012 clause 5 (reserved terminology), extended by DEC-013 | **CONFIRMED** | MED | EXM-01 et al.; public site | WF-32/33 | Exchange | C-10/C-11 (copy, routes) | E; Wave 02 copy |
| Y-6 | Module Index §17.3 omits the "where currently prohibited" qualifiers | §17.3 row "Privacy coins, algorithmic stablecoins, MYR pairs — PROHIBITED" vs Doc 00 v1.6 §8.1 items 10/13 and §20.6; CLAUDE.md §3 requires the exact qualifiers | **CONFIRMED** | LOW | AST-01 | WF-18, WF-29 | Spot, OTC | C-03 (prohibition register) | None (use Doc 00 wording) |
| Y-7 | UI-04 cites Role Matrix v1.2 (4 client / 15 staff roles) | UI-04 §10 unchanged | **CONFIRMED** | LOW–MED | PRT-01 | WF-24 | All | C-10 | A (UI governance) |
| Y-8 | UI-04 A/B/C vs master §53 eight classes | UI-04 §5 unchanged | **CONFIRMED** | LOW | PRT-01 | — | All | C-10 → C-11 | A |
| Y-9 | DEC-015 NOT_ACCEPTED | DECISION_LOG has no DEC-015; CURRENT_STATE §7; STATE-004 guardrail; Mandate C-8 | **CONFIRMED** | HIGH | DEP-01, WDR-01, WLT-01, LED-01, TRE-01, REC-01, PAY-01 | WF-07, 08, 09, 12, 14, 15, 19, 30 | All money flows | C-06; OD-UXM-08 | **A** for money waves; I |
| Y-10 | ACC-01 / AST-01 not on main, not human-accepted | Branch heads unchanged; not ancestors of main; 0 files on main; no acceptance records | **CONFIRMED** | HIGH | ACC-01, AST-01 (+ all consumers) | WF-05, 18, 26, 27, 35 | All | C-06; OD-UXM-09 | A; I |
| Y-11 | Travel Rule not implemented; VASP-directory owner absent; threshold undefined | No Travel Rule code beyond CFG-01's sealed `travel_rule.bypass` prohibition (VERIFIED grep). AML-01 phases exclude Travel Rule. **No "VASP" mention in Module Index v1.4.** WLT-01 v1.1 requires VASP data on destinations (L204, L317, L452). Role Matrix §10 "Approve counterparty VASP" row. WF-17 step 3 "VASP DD". System Rules §30 item 3 (threshold). | **CONFIRMED** | HIGH | AML-01, WLT-01, DEP-01, WDR-01, LQD-01/VND | WF-06, 08, 09, 17, 19 | Spot, OTC, RWA (digital transfers) | C-02 (Labuan FSA Travel Rule GL), C-06, C-08 | A (Waves 05/06); I |
| Y-12 | 35 undefined policy values | System Rules §30 items 1–35 unchanged | **CONFIRMED** — **handling RECLASSIFIED** per IR-08 (placeholders may never satisfy a mandatory control) | HIGH | All money and compliance modules | Most | All | C-08; OD-UXM-12 | A; I |
| Y-13 | CFG-FIND-002 prerequisite before UAT/DEMO use of gated capability | Register row L253: MEDIUM, **OPEN** | **CONFIRMED** | MED | CFG-01 | WF-23, WF-34 | All gated | C-15 (isolation proof that the sim never touches CFG-01) | I only if any backend DEMO path is proposed |
| Y-14 | Internet exposure prohibited | `IMP-02/README.md` L600 "Internet exposure = PROHIBITED", L48; `FND-FIND-001` HIGH **OPEN** (register L75); DEC-010 production pre-auth policy NOT APPROVED | **CONFIRMED** | HIGH | FND-01, WLT-01, IAM-01, all public | — | All | C-15; OD-UXM-04 | **E**; any hosted demo |
| Y-15 | WF-30 `conversion_*` states may exceed the PSO baseline | WF Map §33A states unchanged; Doc 00 §5.2 PSO list has no conversion; R5-Q1 and R5-Q2 open | **CONFIRMED** (as an open question; interpretation needs compliance) | MED | PAY-01, FEE-01 | WF-30 | Pay | C-02, C-08 | A (Pay); E |
| Y-16 | Possible newer Labuan DMB guidelines / 1 Sep 2026 update | **DEC-012 already records the DMB guideline as effective 1 Jan 2027, with a temporal rule.** The 1 Sep 2026 press release and any later amendment are not referenced in sources read. | **PARTIALLY_RESOLVED** | MED | OMS/EXE/TRD | WF-11 | Spot, OTC | C-02 | None for P |
| Y-17 | `cn` npm package provenance | Local `node_modules/cn/package.json`: "Fast, small, compiled class-name merging for Tailwind CSS. Drop-in replacement for clsx + tailwind-merge", repository `github.com/shadcn-ui/cn`, MIT, v0.3.0, has a `bin`; lockfile pins `resolved` registry URL and `integrity sha512-qRoU0ARr…`. Upstream authenticity UNVERIFIED (no network). | **PARTIALLY_RESOLVED** | LOW | UI foundation | — | — | Separate dependency review before Wave 01 | I (Wave 01 gate) |
| Y-18 | Masters 07–11 v1.2 stale and unread | Register: APPROVED v1.2, CAN WAIT; still unread | **CONFIRMED** | MED | All | All | All | C-03 | A |

No earlier finding has been removed.

---

## H. Assessment of IR-01 through IR-10

| ID | Observation | Assessment against source | Verdict | Required correction |
|---|---|---|---|---|
| IR-01 | Mandatory sources not fully read | True for the previous report (it listed unread items). **Also true for C-01:** masters 01, 07–11, SRS body, System Rules body, WF Map step tables, Role Matrix §7–§21 cell content, MODULE_STATUS (302 KB), UI-01…04 and README, STR-01…04C, and all blueprints were **not** read in full. C-01 read the governance records in targeted sections. | **VALID — not remediated** | C-03 (masters), C-06 (all 37 modules + supporting specs), C-10 (UI). Each task must record per-file read coverage (full / sectioned / not read). |
| IR-02 | Module classification inconsistent | Previous §I.3 lists 25 DIRECT_UI IDs (not 26) + 11 "SHARED_UI / INDIRECT_UI" + FND-01 = 37. The text "FND-01 … counted within the shared group" was false, and SHARED and INDIRECT (two distinct §54 classes) were merged. | **VALID — arithmetic and definitional error** | Provisional mutually exclusive **primary** classification (PROPOSED; to be finalised in C-17 with stated criteria) in the table below |
| IR-03 | No task for complete screen specifications | Previous C-01…C-10 had none (the inventory was names, routes and roles only) | **VALID** | C-11 (with sub-slices) |
| IR-04 | No task for complete journey specifications | Previous plan had none | **VALID** | C-12 |
| IR-05 | No acceptance-test registry task | True | **VALID** | C-16 |
| IR-06 | Existing UI documentation review had no task ID | Previous §Z.4 row "—" | **VALID** | C-10 |
| IR-07 | Owner-decision register lacks §64A.G attributes | Previous register had ID, subject, options, recommendation and blocks only. It lacked affected product, module and workflow; existing authoritative position; missing information and reason; rationale; the five impact dimensions; dependencies; separate planning and implementation blockers; approval authority; and status. | **VALID** | Section I below supplies the full attributes (still PROPOSED) |
| IR-08 | Placeholders must never be presented as policy or satisfy unresolved mandatory controls | Consistent with Doc 00 §10.4 rule 11 (Travel Rule threshold "must be configured before production"), System Rules §30, Mandate §7 ("never present a simulated … integration as real") and STATE-006 §16 item 6 (mandatory controls cannot be waived). The previous OD-UXM-12 ("labelled synthetic placeholders") was **necessary but insufficient**. | **VALID** | Rule for C-08/C-15: every undefined value is a **named, versioned, visibly marked "SYNTHETIC PARAMETER — NO APPROVED POLICY"** item. Any control depending on it shows a visible **"policy undefined"** state in staff views. Evidence and acceptance tests must assert that the control is **not** satisfied by the placeholder. No report, metric or export may count it as compliant. |
| IR-09 | Internal-audience restriction needs an enforceable boundary | Doc 00 §1.E rule 6 says external exposure "**fails closed**"; IMP-02 prohibits internet exposure; DEC-010 has no approved production pre-auth policy. A presentation toggle or hidden navigation cannot fail closed (UI-04 §10: hidden navigation ≠ security control). The previous §S(9) was inadequate. | **VALID — previous proposal superseded** | Until R6-Q1 is answered and recorded, the demonstration must be reachable only through an **enforced** boundary: local-only or private-network deployment with no public route, and, for any non-local audience, authenticated access under a separately authorised deployment task (IMP-02/DEC-010). External exposure of Exchange/RWA stays blocked regardless of the boundary until R6-Q1. Assigned to C-15 with OD-UXM-02/04. |
| IR-10 | Blueprint discovery must cover all 37 modules and supporting specs | The previous C-06 named 12 modules + ACC/AST + STR-04 | **VALID** | C-06 covers all 37: 17 blueprints on main (each pack about 36–45 files, v1.1 authoritative where v1.2 is REVIEW_REQUIRED), 2 branch-only, 18 with none (record "no blueprint" explicitly). Also STR-01…04C, STR-03 lock register, IMP-01/IMP-02, module `acceptance/` and `reviews/`, `_cross_module/`. |

**IR-02 — provisional primary classification (PROPOSED; mutually exclusive).** Criteria: **DIRECT_UI** = the module owns at least one human-actor workflow step with dedicated screens. **SHARED_UI** = the module's function appears as reusable components inside other modules' screens. **INDIRECT_UI** = its data is shown only inside another module's screens, with no own interaction. **SYSTEM_ONLY** = no human surface.

| Primary class | Modules | Count |
|---|---|---:|
| DIRECT_UI | IAM-01, IAM-02, CLT-01, ACC-01, KYC-01, AML-01, AST-01, WLT-01, LED-01, TRE-01, DEP-01, WDR-01, REC-01, PAY-01, OMS-01, LQD-01, TRD-01, SUR-01, RWA-01, RWA-02, RWA-03, RWA-04, API-01, RPT-01, PRT-01, INC-01, EXM-01, EXO-01, EXC-01, EXP-01 | 30 |
| SHARED_UI | SEC-01 (audit timelines, sensitive-read notices), CFG-01 (capability-state components, config requests), FEE-01 (fee previews and schedules) | 3 |
| INDIRECT_UI | MKD-01 (depth inside terminals), EXE-01 (routing evidence inside trade detail), E2E-01 (assurance chain inside audit reconstruction) | 3 |
| SYSTEM_ONLY | FND-01 | 1 |
| **Total** | | **37** |

**Secondary overlays (not counted in the primary total):** ARCHITECTURE_UNRESOLVED applies to ACC-01 and AST-01 (branch only), the 18 modules with no blueprint, and the DEC-015-dependent scope of DEP/WDR/WLT/LED/TRE/REC/PAY. GOVERNANCE_ONLY applies to the WF-34 aspect of CFG-01. PROHIBITED applies to no module (prohibitions are not modules; WF-29).

---

## I. Owner decision register reconciliation (all §64A.G attributes; PROPOSED)

Abbreviations: **Plan-blk** / **Impl-blk** = blocks planning / implementation. **Authority** = required approval authority. **Status** as of this report.

**OD-UXM-01 — Baseline synchronisation.** Affected: all. Existing position: §5 of the master requires the `561f76f` baseline. Missing: none. Options: — . Recommended: **done**. Impact: provisional counts become verifiable. Dependencies: none. Plan-blk: no. Impl-blk: no. Authority: owner. **Status: RESOLVED by repository evidence (VERIFIED §B, §C).**

**OD-UXM-02 — External demonstration of Exchange/RWA (R6-Q1).** Affected: Exchange, RWA; EXM/EXO/EXC/EXP, RWA-01…04; WF-31…33; public pages. Existing position: fails closed until R6-Q1 is answered (Doc 00 §1.E.6, §23; DEC-013; Mandate D-5). Missing: a regulatory view on holding out. Options: (a) internal-only behind an enforced boundary; (b) external after a recorded regulatory/legal answer plus an authorised deployment; (c) exclude from the demo. **Recommended: (a)**, because it is the only option consistent with the source today. Impacts: regulatory HIGH; UX (external audience cannot see two products); operational (deployment boundary). Dependencies: OD-04, IR-09, Y-14. Plan-blk: **no** (design may proceed). Impl-blk: **no** for internal builds; **yes** for any external exposure. Authority: owner + **compliance/legal** (regulatory question; not answerable by this programme). Status: **OPEN — compliance confirmation required.**

**OD-UXM-03 — Public naming (R1-Q3).** Affected: Exchange; public site; routes. Existing position: public product naming held (Doc 00 §23); "AIX Exchange" reserved for securities (§2A). Missing: a regulatory answer. Options: neutral public name / internal-only use of "AIX Exchange". **Recommended: neutral public naming until R1-Q3 is answered.** Impacts: regulatory MED; UX copy. Dependencies: OD-02, N-04. Plan-blk: no. Impl-blk: Wave 02 public copy only. Authority: owner + compliance. Status: **OPEN — compliance confirmation required.**

**OD-UXM-04 — Demo hosting and audience boundary.** Affected: all; FND-01, WLT-01; IMP-02. Existing position: internet exposure PROHIBITED; `FND-FIND-001` OPEN. Missing: where and to whom the demo runs. Options: local/controlled internal only; a separately authorised private hosted DEMO under IMP-02. **Recommended: local/internal only; any hosted option is a separate authorised task.** Impacts: security HIGH; operational. Dependencies: IR-09, Y-14, OD-02. Plan-blk: no. Impl-blk: no (local); yes (hosted). Authority: owner (+ security architecture review for hosting). Status: **OPEN — owner approval.**

**OD-UXM-05 — Workspace model.** Affected: PRT-01; all roles. Existing position: V2 has client/ops/admin (accepted, provisional); Role Matrix §6 names 8 portals/workspaces. Missing: the target workspace set. Options: keep three plus add domain workspaces / three only. Recommended: keep three plus add domain workspaces aligned to Role Matrix §6. Impacts: UX HIGH; technical MED. Dependencies: C-04, C-10. Plan-blk: **yes for C-11**. Impl-blk: Wave 01. Authority: owner. Status: **OPEN — owner approval; materially affects subsequent work.**

**OD-UXM-06 — Securities route prefix.** Affected: EXM/EXO/EXC/EXP; routes. Existing position: the `exchange.*` capability namespace is frozen and reserved `securities_market.*`; Exchange routes "mount under a prefix that avoids the frozen boot-guard fragments" (Module Index §16A.3), which applies to backend routes and only by analogy to frontend routes. Missing: whether the frontend route naming falls under this rule. Options: `/v2/securities` / other. Recommended: `/v2/securities`, pending architecture review. Impacts: technical LOW–MED; regulatory naming (OD-03). Plan-blk: no. Impl-blk: Wave 10. Authority: owner + architecture review. Status: **OPEN — architecture review; deferrable until C-11.**

**OD-UXM-07 — Permissions for the 17 roles (Y-1).** Affected: Pay, RWA, Exchange, surveillance, client functional roles. Existing position: no action-level rows. Missing: authoritative permissions. Options: (a) PROPOSED provisional mapping in UXM-04 plus a separate Role Matrix update task; (b) block those workbenches. Recommended: (a), with every provisional cell labelled PROPOSED and sourced to §5, §5.4 and §22.2. Impacts: security HIGH; UX HIGH. Dependencies: C-04, IAM-02 (`IAM2-FIND-005`). Plan-blk: no (if (a)). Impl-blk: **yes** for those workbenches until a master update is accepted, or the owner accepts provisional-demo use. Authority: owner + architecture review (master change needs governance). Status: **OPEN — architecture review and owner approval.**

**OD-UXM-08 — DEC-015 dependency.** Affected: banking, VA, custody, settlement, safeguarding, Pay; DEP/WDR/WLT/LED/TRE/REC/PAY; WF-07…09, 12, 14, 15, 30. Existing position: NOT_ACCEPTED; Round-4 pending. Missing: accepted architecture. Options: design the UI against STR-04 v0.4 marked PROPOSED / wait. Recommended: design against v0.4 marked PROPOSED for **UI planning only**; no architecture acceptance of those screens until DEC-015 is accepted. Impacts: financial HIGH; regulatory HIGH. Dependencies: the DEC-015 Round-4 task (separately authorised). Plan-blk: no. Impl-blk: yes for acceptance of the money waves. Authority: owner + independent architecture review (Round-4). Status: **OPEN — architecture review.**

**OD-UXM-09 — ACC-01/AST-01 provisional use.** Affected: accounts, classification and eligibility across all products. Existing position: blueprint-review ACCEPT, no human acceptance, not merged. Missing: human acceptance and merge. Options: provisional use marked PROVISIONAL / wait. Recommended: provisional use. Impacts: financial and compliance HIGH. Plan-blk: no. Impl-blk: yes for architecture acceptance of Waves 04 and 09. Authority: owner (acceptance and merge are human decisions). Status: **OPEN — owner approval.**

**OD-UXM-10 — Travel Rule parameters.** Affected: AML-01, WLT-01, DEP/WDR; WF-17. Existing position: threshold "must be configured before production"; undefined (§30 item 3). Missing: a primary-source compliance reading of the Labuan FSA Travel Rule Guidelines (15 Dec 2023). Options: — . Recommended: compliance review in C-02; until then the IR-08 rule applies. Impacts: regulatory HIGH. Plan-blk: no. Impl-blk: yes for Wave 05/06 acceptance. Authority: **compliance**, then owner. Status: **OPEN — compliance confirmation.**

**OD-UXM-11 — Counterparty VASP directory ownership.** Affected: AML-01, WLT-01, LQD-01/VND; WF-06/08/09/17/19. Existing position: no module owns it (VERIFIED). Missing: an ownership decision. Options: AML-01 / WLT-01 / a vendor registry / a new module (a new module would need a Module Index change). No recommendation until C-06 reads the AML-01 and WLT-01 blueprints in full. Impacts: compliance and technical. Plan-blk: no. Impl-blk: Wave 05. Authority: architecture review + owner. Status: **OPEN — architecture review.**

**OD-UXM-12 — Undefined policy values (35).** Affected: all money and compliance flows. Existing position: System Rules §30. Missing: policy values. Options: — . Recommended: the IR-08 rule (named, versioned, marked; never satisfies a control). Impacts: financial, regulatory, UX. Plan-blk: no. Impl-blk: no for synthetic demo; yes for any readiness claim. Authority: owner + finance/compliance per item. Status: **OPEN — owner approval of the handling rule; per-item values deferrable.**

**OD-UXM-13 — Simulation persistence.** Affected: simulation. Existing position: non-production must not use real PII (Doc 00 §1.E.2); **N-01** (§12.3 item 9). Options: in-memory / browser-local / server. Recommended: in-memory plus optional browser-local; never server. Plan-blk: no. Impl-blk: Wave 01. Authority: owner + architecture review (tied to OD-18). Status: **OPEN; depends on OD-18.**

**OD-UXM-14 — Legacy `/app`, `/ops`, `/admin`.** Existing position: implemented, visual QA deferred. Recommended: retain until V2 parity. Plan-blk: no. Impl-blk: no. Authority: owner. Status: **OPEN — deferrable without blocking planning.**

**OD-UXM-15 — Canonical document IDs and location.** Existing position: UI governance is registered as UI-0n in DOCUMENT_REGISTER §4c. Options: UI-05…12 / UXM-01…08 sub-series. Recommended: UI-05…12 (no parallel scheme), titled with the UXM names. Plan-blk: no (until the canonical documentation step). Authority: owner. Status: **OPEN — deferrable until after C-18.**

**OD-UXM-16 — Palette corrections.** Existing position: owner preference, provisional. Evidence: `#737373` on `#F7F7F8` = 4.43:1 (fails 1.4.3); `#E5E5E5` = 1.26:1 (fails 1.4.11 as a sole boundary) — computed in the previous session (VERIFIED arithmetic). Recommended: the corrections in the previous report's §Q, re-validated in C-14. Plan-blk: no. Impl-blk: Wave 01. Authority: owner. Status: **OPEN — deferrable until C-14.**

**OD-UXM-17 — Independent reviewer.** Existing position: master §62; user-level protocol §9. Recommended: a separate session with a declared model and effort that reconstructs the denominators from source. **N-12: C-01 is not independent.** Plan-blk: no. Authority: owner. Status: **OPEN.**

**New decisions:**

**OD-UXM-18 — Interpretation of Doc 00 §12.3 Frontend Rules for a synthetic demonstration (N-01).** Affected: all UI; the simulation; CFG-01 display. Existing position: binding rules 1–14. Missing: whether a synthetic, client-side simulation layer counts as "frontend" for items 1, 9 and 14, and whether "hide disabled features" permits a visible, explained disabled state. Options: (a) the simulation is architected as a **separate synthetic service boundary** (UI components never compute balances or expiry; the sim engine plays the backend role), and disabled-feature visibility follows an explicit, documented interpretation; (b) follow §12.3 literally (hide disabled features; no client clock), which constrains demonstration content; (c) seek a controlled master clarification. Recommended: **(a) plus (c) for item 1**, with no implementation before the interpretation is recorded. Impacts: technical HIGH; UX HIGH; regulatory MED. Dependencies: C-10, C-15. Plan-blk: **yes for C-13/C-15 finalisation**. Impl-blk: yes. Authority: architecture review + owner (a master clarification needs governance). Status: **OPEN — materially affects subsequent work.**

**OD-UXM-19 — Role Matrix §27 `ENABLE_MATCHING_ENGINE` / `ENABLE_PUBLIC_EXCHANGE_TRADING` vs EXO-01 build authorisation (N-02).** Affected: Exchange; IAM-02/CFG-01 vocabulary. Existing position: unqualified prohibition in every environment; DEC-013 authorises the EXO-01 build. Options: interpret as MB-domain only, by analogy to the Doc 00 v1.6 §12.1 carve-out / a controlled master clarification. Recommended: a controlled clarification task, with no reliance on interpretation alone. Plan-blk: no. Impl-blk: Exchange permission design. Authority: architecture review + owner. Status: **OPEN.**

**OD-UXM-20 — Post-merge governance reconciliation of V2-SHELL-01 (N-07, Y-3).** Affected: CURRENT_STATE, DOCUMENT_REGISTER, MODULE_STATUS, the 04_ui README and the tasks README. Recommended: a separate documentation-only governance task (outside the UI C-series), owner-authorised. Plan-blk: no. Authority: owner. Status: **OPEN — deferrable.**

**OD-UXM-21 — Mandate D-3 status given Doc 00 v1.6 (N-03).** Recommended: the owner records whether v1.6's §8.1/§12.1 qualifications close D-3. Plan-blk: no. Impl-blk: Exchange-domain build tasks. Authority: owner. Status: **OPEN.**

**OD-UXM-22 — Public copy and the licence relationship (Mandate D-1, N-04).** Affected: the public site; legal, disclosure and demo-disclosure pages. Existing position: CLAUDE.md §1 independence; D-1 open. Recommended: governed copy that states independent software and makes no licensing claim, reviewed by compliance before Wave 02. Plan-blk: no. Impl-blk: Wave 02 public copy. Authority: owner + compliance. Status: **OPEN.**

**OD-UXM-23 — Model and effort for later tasks (N-10).** Existing position: STATE-004 (Opus for architecture/compliance/fund-flow review; Sonnet for coding; Fable for copy). Recommended: C-tasks on Opus (architecture/compliance planning); implementation waves on Sonnet with Opus review, per STATE-004. Authority: owner. Status: **OPEN — deferrable until Wave 01.**

**Summary:** resolved by evidence — OD-01. Owner approval — 05, 07, 09, 12, 13, 14, 15, 16, 17, 20, 21, 23. Compliance confirmation — **02, 03, 10, 22** (and Y-15 for OD-08/Pay). Architecture review — 06, 07, 08, 11, 13, **18, 19**. Deferrable without blocking planning — 06, 14, 15, 16, 20, 23. **Materially affecting subsequent work — 02, 05, 07, 08, 09, 18.** All regulatory open questions (Doc 00 §23, 20 + R-MODEL-C) are preserved unanswered.

---

## J. Revised continuation plan (assessment of the proposed C-01…C-18)

**Assessment:** the decomposition covers IR-03…IR-06 and IR-10 and is broadly sound. Corrections are needed for **dependency order**, **sub-slicing** of the large tasks (STATE-004 "one module per session" and context limits), and **missing deliverables**.

### J.1 Dependency corrections

1. **C-06 must precede C-04, C-05, C-07, C-08 and C-09.** Module blueprints carry `07_Permission_Rules`, `06_State_Machine`, `05_Database_Design`, `09_Error_Handling` and `16_Data_Classification`, which feed permissions, transitions, fields and rules.
2. **C-02 should be split.** **C-02a (binding regulatory sources: the Labuan FSA Travel Rule GL, the DMB GL and the admissibility framework, read in full)** must precede C-07/C-08 (Travel Rule fields and thresholds). **C-02b (benchmarks)** can run any time before C-14.
3. **C-10 must precede C-11 and C-14.**
4. **C-11 depends on C-04, C-05, C-06 and C-10. C-12 depends on C-05 and C-11. C-13 depends on C-11, C-12, C-05 and C-08. C-15 depends on C-05, C-06, C-08 and OD-UXM-18. C-16 depends on C-11…C-15. C-17 depends on everything. C-18 is last.**
5. **The owner-decision register is maintained in every task** (append-only), not only in C-18.

### J.2 Missing deliverables to add

| Add to | Deliverable | Source requirement |
|---|---|---|
| C-03 | **Prohibition and exclusion register** (Doc 00 §8.1/§8.2/§8.3, §11.2, §20.6; Module Index §17; Role Matrix §22, §27; WF-29) with UI treatment per item | Master §46, §54 PROHIBITED |
| C-03 | Frontend-rule register (Doc 00 §12.3, §11.1–§11.3) | N-01 |
| C-04 | **Sensitive-data classification and masking register** per role (with C-09) | §45, §64A.A |
| C-13 | **Error-code (56) → UI-state map; audit-event (47) → UI-evidence map; notification and communication registry** | §36, §37, §40, §46 |
| C-15 | **External-exposure / access-boundary architecture** (IR-09) and demo-isolation negative tests | §52, Doc 00 §1.E |
| C-15 | Synthetic-parameter registry (IR-08) | §64A.B/C |
| C-17 | **20-dimension completeness verification** (§64A.H) as an explicit output | §64A.H |
| Separate (outside the C-series) | **G-01 governance reconciliation** (OD-UXM-20) | N-07 |
| After C-18 (pipeline steps 2–7, master §62) | Owner planning review → decisions → **separately authorised canonical documentation (UXM/UI-05…12)** → **R-01 independent architecture and coverage review (separate session)** → remediation → owner acceptance | §62 |

### J.3 Corrected sequence (PROPOSED; serial; one session each; sub-slices where marked)

| Order | Task | Scope | Inputs | Output (each needs an owner-authorised output path) | Sub-slices |
|---:|---|---|---|---|---|
| 1 | **C-01** | This report | — | This file | — |
| 2 | **C-03** | Masters 00–11 in full (incl. the Charter, SRS 185 requirements, System Rules 85, WF Map step tables, Role Matrix cells), DECISION_LOG DEC-001…014, the prohibition register, the frontend-rule register | C-01 | Requirements and rules extraction | a: Doc 00 + Charter · b: SRS · c: System Rules · d: WF Map · e: Role Matrix · f: masters 07–11 |
| 3 | **C-06** | All 37 modules: 17 blueprint packs on main, 2 branch-only, 18 "no blueprint" records; STR-01…04C; STR-03; IMP-01/02; acceptance and review records | C-03 | Module architecture and dependency register | By capability group (about 6 slices) |
| 4 | **C-02a** | Binding regulatory primary sources (read in full) | — | Regulatory register (binding vs non-binding) | — |
| 5 | **C-04** | 40 roles × 14 attributes; the 177 + 111 control rows; provisional cells for the 17 roles (OD-07); sensitive-data register | C-03, C-06 | Role/permission registry | Client · staff · system |
| 6 | **C-05** | 35 lifecycles / 386 state entries; transitions derived from step tables and blueprint state machines; actors and blocking conditions | C-03, C-06 | Workflow-state map | By workflow cluster |
| 7 | **C-07** | Input-field and validation registry | C-05, C-06, C-02a | Field registry | By wave domain |
| 8 | **C-08** | Business rules, financial calculations, synthetic-parameter registry (IR-08) | C-03, C-06, C-02a | Rule and calculation registries | By domain |
| 9 | **C-09** | Document lifecycle, external stakeholders | C-06 | Registries | — |
| 10 | **C-10** | UI-01…04, the 04_ui README, V2-SHELL-01 code and records, the `aix-ui-design` skill, Doc 00 §11/§12.3 | C-03 | UI governance constraints | — |
| 11 | **C-02b** | Benchmark research | — | Research register | — |
| 12 | **C-11** | Complete screen, route and component inventory (all §45 attributes) | C-04…C-10, OD-05 | Screen registry | By workspace |
| 13 | **C-12** | Complete journeys (77 + any added) and handoffs | C-05, C-11 | Journey registry | By product |
| 14 | **C-13** | Interaction, exception and recovery; error and audit maps; notifications | C-11, C-12, C-08 | State and interaction spec | By domain |
| 15 | **C-14** | Design system and accessibility | C-10, C-02b, C-11, OD-16 | Design system spec | — |
| 16 | **C-15** | Simulation, financial consistency, isolation and access boundary | C-05, C-06, C-08, OD-18, OD-04 | Simulation architecture | — |
| 17 | **C-16** | Acceptance-test and scenario registry | C-11…C-15 | Test matrix | — |
| 18 | **C-17** | Bidirectional traceability, reverse audit, 20-dimension check | All | Traceability matrix and gap list | — |
| 19 | **C-18** | Consolidated Wave 00 report and decision register | All | Consolidated report | — |

**Durability rule (PROPOSED):** every task writes one standalone checkpoint file to an owner-authorised path (as here), states its read coverage per file, and lists its unexamined scope.

---

## K. Remaining blockers

| Blocker | Blocks | Source |
|---|---|---|
| R6-Q1 unanswered; internet exposure prohibited; FND-FIND-001 HIGH OPEN | **External demonstration** (Exchange/RWA absolutely; any hosted demo) | Y-4, Y-14 |
| DEC-015 NOT_ACCEPTED | Architecture acceptance of money waves (05, 06, 08) | Y-9 |
| ACC-01 / AST-01 not accepted or merged | Architecture acceptance of Waves 04, 09 and classification-dependent screens | Y-10 |
| 17-role permission gap | Architecture acceptance of Pay/RWA/Exchange/surveillance workbenches | Y-1 |
| Doc 00 §12.3 interpretation (OD-UXM-18) | Simulation architecture and disabled-state design | N-01 |
| Role Matrix §27 / Mandate D-3 | Exchange permission architecture | N-02, N-03 |
| Travel Rule: no implementation, no VASP owner, undefined threshold | Wave 05/06 architecture acceptance | Y-11 |
| 35 undefined policy values | Any readiness claim; IR-08 handling | Y-12 |
| IAM-02 provisioning absent; multi-approver not implemented | Backend-backed approval flows (not the synthetic UI) | IAM2-FIND-003/005, N-08 |
| WDR-01 blocked on KMS | Backend withdrawals (not the synthetic UI) | WDR-FIND-001 |
| Independence (N-12) | Acceptance of C-01 conclusions | §62 |

**Not blockers for continuing read-only planning:** all of the above, provided findings are labelled and no item is presented as accepted.

---

## L. Recommended immediate next task

1. **Owner review of this C-01 report**, with early decisions on the six that most affect later work: **OD-UXM-02, -05, -07, -08, -09 and -18**. OD-02 needs compliance input; OD-18 needs architecture review.
2. **Then C-03 (Master requirements and system rules extraction)**, in a **fresh session** using Opus (STATE-004: architecture/compliance work), starting with sub-slice **C-03a (Doc 00 v1.6 + Charter v1.6 in full)**, which closes the largest IR-01 gap. It needs an owner-authorised output path, for example `~/Downloads/AIX-UI-MASTER-001_C03a_….md`.

C-02 is deliberately **not** next. Its binding part (C-02a) is better done after C-03 identifies exactly which regulatory provisions the masters cite.

---

## M. Durable output path

`<OWNER_HOME>/Downloads/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md` (this file; the path did not exist before this write).

---

## N. Final repository-integrity verification

Recorded by a final read-only check immediately after this file was written (see the closing session message for the observed output). Expected: branch `main`, HEAD `561f76fcc804dd84a7a22c7309246a4987b4632b`, `## main...origin/main` with no changes, 0 stashes.

---

## O. Explicit statement of C-01 completeness

**C-01 is COMPLETE FOR ITS BOUNDED SCOPE, WITH STATED LIMITATIONS. It is not accepted.**

- **Done (VERIFIED):** preflight and owner-fact verification; commit, tree and merge reconciliation (identical trees); remote-ref state; source register for all 16 named records; reconstruction of 25 denominator lines with methods (transitions and other actors honestly **UNKNOWN**); Y-1…Y-18 reassessed (1 RESOLVED, 2 PARTIALLY_RESOLVED, 15 CONFIRMED, one with handling reclassified); IR-01…IR-10 assessed (all valid; none remediated by acknowledgement); 23 owner decisions with §64A.G attributes; revised continuation plan.
- **Limitations:** (1) not a fresh, independent session; (2) effort UNVERIFIED; (3) the inputs were verified by hash against text read earlier in this session, not re-read; (4) governance records were read in targeted sections, not cover to cover (MODULE_STATUS, the PAR clause body, the Mandate §1–§6 and §8–§14, and the OPEN_FINDINGS row texts beyond those cited); (5) no web access, so external facts were not re-checked; (6) hosted CI for PR #26 UNVERIFIED.
- **Not done (by design, out of C-01 scope):** C-02…C-18. Wave 00 and AIX-UI-MASTER-001 are **not** complete and **not** accepted.

**Stop.** Awaiting explicit owner review and continuation instructions.
