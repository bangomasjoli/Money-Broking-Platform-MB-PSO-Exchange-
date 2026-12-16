---
document_id: AIX-UI-MASTER-001-ODR
title: AIX-UI-MASTER-001 — Owner Decision and Missing-Input Register
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Programme register of owner decisions and missing inputs (master §64A.G)
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 9ac9bd9
---

# AIX-UI-MASTER-001 — Owner Decision and Missing-Input Register

> **Programme status labels.** This file uses the owner-directed programme labels (task `AIX-UI-MASTER-001-DOC-001` §6). They are not additions to the repository's controlled `document_status` vocabulary or to the conductor `state` vocabulary (see [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) GA-05).

## 0. What this register is and is not

- It is the programme's planning register of the decisions and missing inputs identified by Wave 00 and C-01. It is **not** [`DECISION_LOG.md`](../../DECISION_LOG.md). No entry here is a governance or architecture decision of the repository. Adding an entry to `DECISION_LOG.md` needs separate human approval (root `CLAUDE.md` §5).
- **No outstanding decision in this register is approved.** Every recommendation is **PROPOSED**. The owner directive behind `AIX-UI-MASTER-001-DOC-001` authorises *bounded documentation preservation only*. It does not approve any underlying architecture, regulatory interpretation or recommendation recorded here.
- **Source.** The 23 entries are imported from the C-01 report §I ([planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md)), which supplied the §64A.G attributes. The first 17 originate in the Wave 00 report §Z.2 ([planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md)). Where C-01 does not state an attribute, this file does not supply one. *Correction (DOC-001-R1, review K-1):* the original text said such attributes were marked "not stated in source" in §3, but that marker was applied in only a few places. **§6 is now the authoritative per-attribute completeness record.** It marks every absent §64A.G attribute of every entry explicitly. C-01 is **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING**, so these attributes are not independently verified.
- **Maintenance rule (PROPOSED; C-01 §J.1 item 5).** Append-only. Each later task adds new entries and records status changes with a dated evidence reference. A status changes to an approved state only when the owner decision, and the required compliance or architecture confirmation, is recorded with evidence (an Issue comment, an acceptance record or a session-relayed instruction recorded in a repository file).

## 1. Approved owner decisions and directives that bear on the programme

These are existing, recorded owner decisions. They are not `OD-UXM` entries and are listed for context. Each is VERIFIED only to the extent stated.

| Decision / directive | Effect on this programme | Evidence (as read 2026-11-29) |
|---|---|---|
| Serial development restored; `AIX-PAR-001` pilot withdrawn; `AIX-PAR-002` activation discontinued (2026-11-28) | One controlled repository writer, one task per session. The parallel programme must not be activated. | Issue #18 comment `7235586939`, as recorded in [`CURRENT_STATE.md`](../../00_project_state/CURRENT_STATE.md) §4 and §8 and [`tasks/AIX-PAR-003/`](../../03_implementation/tasks/AIX-PAR-003/). The GitHub comment was not re-read in this session. |
| `V2-SHELL-01` accepted (owner technical acceptance; provisional visual acceptance) | The accepted V2 shell is the provisional starting point (master §48). It is not a permanent brand decision. | [`tasks/V2-SHELL-01/task.json`](../../03_implementation/tasks/V2-SHELL-01/task.json) `acceptance` object (session-relayed, 2026-11-28T19:30:48Z); merged by PR #26 (`561f76f`) |
| `STATE-006` Product Vision and Development Mandate, APPROVED 2026-10-21 | Direction, not scope. Subordinate to the masters. Its own decisions D-1…D-5 are OPEN (§4 below). | Root `CLAUDE.md` §1A; DOCUMENT_REGISTER §4d |
| Owner directive in `AIX-UI-MASTER-001-DOC-001` (2026-11-29): GitHub is the comprehensive canonical source of truth for the programme; material work is recorded in version-controlled documentation | Authorises this documentation preservation checkpoint only. It approves no architecture, no regulatory interpretation and no `OD-UXM` recommendation. Recording a proposal is not acceptance. | Session-relayed owner instruction; preserved as [prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md](prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md) |
| **DOC-001 owner acceptance** ("approve all", 30 Nov 2026, Asia/Kuching), bound to `98f7bc5` | Accepts the DOC-001 documentation migration and its remediation round 1, within the bounded documentation scope only. It does not accept Wave 00, the programme architecture, any UXM specification, any OD-UXM decision or any regulatory interpretation. | [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §1–§2 (session-relayed; no GitHub comment) |
| **Governance dispositions GA-01…GA-11, including GA-04R** (30 Nov 2026) | GA-04R (bounded Wave 00 planning-record write authorisation, 8 clauses) OWNER APPROVED; GA-01…03 and GA-07 approved in principle (separate tasks); GA-05, GA-09, GA-10, GA-11 approved; GA-06 deferred; GA-08: STATE-004 retained, no exception, C-03a model Sonnet / High effort if available | [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5–§6; [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3 |
| **Planning decisions** (30 Nov 2026) | C-11/C-13 dependency union APPROVED as the proposed planning dependency structure; §64A.F allocation PROVISIONALLY APPROVED, subject to preserving all original source meanings (R2-F01); UXM-01…08 task ownership APPROVED for planning purposes. **Not final architecture acceptance.** | [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §9; [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §4.1, §9, §10 (unchanged) |
| **DOC-001 publication** (30 Nov 2026) | PR #27 merged into protected `main` (merge commit, `9ac9bd9`) under explicit owner merge authorisation | Merge commit and parents VERIFIED from Git (GOV-001). The authorisation, CI run `46364350105` and ruleset `26356065` are as relayed in the GOV-001 instruction, not re-verified |
| **GOV-001 authorisation** (30 Nov 2026) | Implement GA-01, GA-02 and GA-03; bounded reconciliation of stale programme references and current-state discrepancies; one local documentation-only commit. **Authorises no application implementation, architecture promotion or publication, and resolves no OD-UXM entry.** | [prompts/AIX-UI-MASTER-001-GOV-001.md](prompts/AIX-UI-MASTER-001-GOV-001.md) §1 (owner-confirmed SHA-256 `3a265bd0…785663`; session-relayed) |
| **GOV-001 owner acceptance** (30 Nov 2026, Asia/Kuching), bound to `edebc649` | Accepts the `AIX-UI-MASTER-001-GOV-001` implementation (GA-01…03 index changes and discoverability), the finding dispositions and the bounded acceptance-record corrections. GA-01…03 take effect on protected `main` only after the separately authorised publication and merge. **Resolves no OD-UXM entry; accepts no Wave 00 completion, programme architecture, UXM specification or regulatory interpretation; authorises no publication, merge, C-03a or application implementation.** `baseline_commit` `f35ae84` retained by owner direction. | [tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) |

## 2. Classification matrix (23 entries)

Columns: **Owner** = owner approval required · **Reg** = regulatory / compliance confirmation required · **Arch** = architecture review required · **Material** = C-01 lists it as materially affecting subsequent work · **Defer** = C-01 lists it as deferrable without blocking planning · **Plan-blk / Impl-blk** = blocks planning / implementation, as C-01 states.

Approval requirements follow each entry's own "Authority" attribute in C-01 §I. Where C-01's summary paragraph differs from an entry, the entry is used and the difference is listed in §5.

| ID | Subject | Owner | Reg | Arch | Material | Defer | Plan-blk | Impl-blk | Status |
|---|---|:-:|:-:|:-:|:-:|:-:|---|---|---|
| OD-UXM-01 | Baseline synchronisation | ✓ (authority only; see note) | — | — | | | No | No | **RESOLVED by repository evidence** (not an owner approval) |
| OD-UXM-02 | External demonstration of Exchange/RWA (R6-Q1) | ✓ | ✓ | | ✓ | | No | Yes for any external exposure | OPEN — compliance confirmation required |
| OD-UXM-03 | Public naming (R1-Q3) | ✓ | ✓ | | | | No | Wave 02 public copy | OPEN — compliance confirmation required |
| OD-UXM-04 | Demo hosting and audience boundary | ✓ | | ✓ (hosting only) | | | No | Yes (hosted); no (local) | OPEN — owner approval |
| OD-UXM-05 | Workspace model | ✓ | | | ✓ | | **Yes for C-11** | Wave 01 | OPEN — owner approval |
| OD-UXM-06 | Securities route prefix | ✓ | | ✓ | | ✓ | No | Wave 10 | OPEN — architecture review; deferrable until C-11 |
| OD-UXM-07 | Permissions for the 17 v1.3-added roles (Y-1) | ✓ | | ✓ | ✓ | | No (if option a) | Yes for those workbenches | OPEN — architecture review and owner approval |
| OD-UXM-08 | DEC-015 dependency | ✓ | (Y-15, Pay) | ✓ | ✓ | | No | Yes for acceptance of money waves | OPEN — architecture review |
| OD-UXM-09 | ACC-01 / AST-01 provisional use | ✓ | | | ✓ | | No | Yes for architecture acceptance of Waves 04, 09 | OPEN — owner approval |
| OD-UXM-10 | Travel Rule parameters | ✓ | ✓ | | | | No | Yes for Wave 05/06 acceptance | OPEN — compliance confirmation |
| OD-UXM-11 | Counterparty VASP directory ownership | ✓ | | ✓ | | | No | Wave 05 | OPEN — architecture review |
| OD-UXM-12 | Undefined policy values (35) | ✓ | per value (finance/compliance) | | | | No | No (synthetic demo); yes (any readiness claim) | OPEN — owner approval of handling rule; per-item values deferrable |
| OD-UXM-13 | Simulation persistence | ✓ | | ✓ | | | No | Wave 01 | OPEN — depends on OD-UXM-18 |
| OD-UXM-14 | Legacy `/app`, `/ops`, `/admin` | ✓ | | | | ✓ | No | No | OPEN — deferrable |
| OD-UXM-15 | Canonical document IDs and location | ✓ | | | | ✓ | No (until canonical documentation step) | Not stated in source | OPEN — deferrable until after C-18 |
| OD-UXM-16 | Palette corrections | ✓ | | | | ✓ | No | Wave 01 | OPEN — deferrable until C-14 |
| OD-UXM-17 | Independent reviewer | ✓ | | | | | No | Not stated in source | OPEN |
| OD-UXM-18 | Doc 00 §12.3 Frontend Rules interpretation for a synthetic demonstration | ✓ | | ✓ | ✓ | | **Yes for C-13/C-15 finalisation** | Yes | OPEN — materially affects subsequent work |
| OD-UXM-19 | Role Matrix §27 `ENABLE_MATCHING_ENGINE` / `ENABLE_PUBLIC_EXCHANGE_TRADING` vs EXO-01 build authorisation | ✓ | | ✓ | | | No | Exchange permission design | OPEN |
| OD-UXM-20 | Post-merge governance reconciliation of V2-SHELL-01 | ✓ | | | | ✓ | No | Not stated in source | OPEN — deferrable |
| OD-UXM-21 | Mandate D-3 status given Doc 00 v1.6 | ✓ | | | | | No | Exchange-domain build tasks | OPEN |
| OD-UXM-22 | Public copy and the licence relationship (Mandate D-1) | ✓ | ✓ | | | | No | Wave 02 public copy | OPEN |
| OD-UXM-23 | Model and effort for later tasks | ✓ | | | | ✓ | No | Not stated in source | OPEN — deferrable until Wave 01 |

**OD-UXM-01 note (DOC-001-R1, review K-6).** The original matrix showed "—" under Owner, which contradicted the entry's own "Authority: owner" (C-01 §I) and this register's rule that the matrix follows each entry's authority. The row now keeps three facts apart:
- **Resolution through repository evidence:** VERIFIED (C-01 §B, §C; `main` = `origin/main` = `561f76f`, re-confirmed in DOC-001 and DOC-001-R1). This is how the entry is resolved.
- **Owner approval authority:** owner, as the entry states.
- **Actual owner approval:** **none recorded.** The resolution is a matter of fact, not an owner approval, and it accepts no architecture. It is not counted as approved.

**Counts.** 23 entries: 1 resolved by repository evidence; **22 OPEN**; **0 approved**. Regulatory / compliance confirmation: OD-UXM-02, -03, -10, -22 (plus the Y-15 Pay question attached to OD-UXM-08, and per-value confirmation under OD-UXM-12). Architecture review: OD-UXM-04 (hosting only), -06, -07, -08, -11, -13, -18, -19. Materially affecting subsequent work (C-01 §I summary): OD-UXM-02, -05, -07, -08, -09, -18. Early decisions recommended by C-01 §L: OD-UXM-02, -05, -07, -08, -09 and -18.

## 3. Entries (§64A.G attributes, imported from C-01 §I)

Abbreviations as in C-01: **Plan-blk** / **Impl-blk** = blocks planning / implementation; **Authority** = required approval authority. "Source" gives the originating report section.

> **Completeness (DOC-001-R1).** The entries below reproduce what C-01 §I states and nothing more. An attribute missing from an entry is **not** implied to be "none". §6 lists every absent attribute, entry by entry, with the task responsible for supplying it.

### OD-UXM-01 — Baseline synchronisation
- **Affected:** all. **Existing position:** master §5 requires the `561f76f` baseline. **Missing:** none. **Options:** —. **Recommended:** done.
- **Impact:** provisional counts become verifiable. **Dependencies:** none. **Plan-blk:** no. **Impl-blk:** no. **Authority:** owner.
- **Status:** **RESOLVED by repository evidence** (C-01 §B, §C). Re-confirmed in this checkpoint: `main` = `origin/main` = `561f76fcc804dd84a7a22c7309246a4987b4632b`.
- **Source:** Wave 00 §Z.2, §B; C-01 §I.

### OD-UXM-02 — External demonstration of Exchange/RWA (R6-Q1)
- **Affected:** Exchange, RWA; EXM/EXO/EXC/EXP-01, RWA-01…04; WF-31…33; public pages.
- **Existing position:** fails closed until R6-Q1 is answered (Doc 00 §1.E.6, §23; DEC-013; Mandate D-5).
- **Missing:** a regulatory view on holding out.
- **Options:** (a) internal-only behind an enforced boundary; (b) external after a recorded regulatory/legal answer plus an authorised deployment; (c) exclude from the demo.
- **Recommended (PROPOSED):** (a), as the only option consistent with the source today.
- **Impact:** regulatory HIGH; UX (an external audience cannot see two products); operational (deployment boundary).
- **Dependencies:** OD-UXM-04, IR-09, Y-14. **Plan-blk:** no (design may proceed). **Impl-blk:** no for internal builds; yes for any external exposure.
- **Authority:** owner + compliance/legal (a regulatory question this programme cannot answer). **Status:** OPEN — compliance confirmation required.
- **Source:** Wave 00 §Z.2, Y-4; C-01 §I, Y-4.

### OD-UXM-03 — Public naming (R1-Q3)
- **Affected:** Exchange; public site; routes. **Existing position:** public product naming held (Doc 00 §23); "AIX Exchange" reserved for securities (§2A).
- **Missing:** a regulatory answer. **Options:** neutral public name / internal-only use of "AIX Exchange".
- **Recommended (PROPOSED):** neutral public naming until R1-Q3 is answered.
- **Impact:** regulatory MED; UX copy. **Dependencies:** OD-UXM-02, N-04. **Plan-blk:** no. **Impl-blk:** Wave 02 public copy only.
- **Authority:** owner + compliance. **Status:** OPEN — compliance confirmation required. **Source:** Wave 00 §Z.2, Y-5; C-01 §I.

### OD-UXM-04 — Demo hosting and audience boundary
- **Affected:** all; FND-01, WLT-01; IMP-02. **Existing position:** internet exposure PROHIBITED; `FND-FIND-001` OPEN.
- **Missing:** where and to whom the demonstration runs.
- **Options:** local / controlled internal only; a separately authorised private hosted DEMO under IMP-02.
- **Recommended (PROPOSED):** local/internal only; any hosted option is a separate authorised task.
- **Impact:** security HIGH; operational. **Dependencies:** IR-09, Y-14, OD-UXM-02. **Plan-blk:** no. **Impl-blk:** no (local); yes (hosted).
- **Authority:** owner (+ security architecture review for hosting). **Status:** OPEN — owner approval. **Source:** Wave 00 §Z.2; C-01 §I. *See §5 item 1.*

### OD-UXM-05 — Workspace model
- **Affected:** PRT-01; all roles. **Existing position:** V2 has client/ops/admin (accepted, provisional); Role Matrix §6 names 8 portals/workspaces.
- **Missing:** the target workspace set. **Options:** keep three plus add domain workspaces / three only.
- **Recommended (PROPOSED):** keep three plus add domain workspaces aligned to Role Matrix §6.
- **Impact:** UX HIGH; technical MED. **Dependencies:** C-04, C-10. **Plan-blk:** **yes for C-11**. **Impl-blk:** Wave 01.
- **Authority:** owner. **Status:** OPEN — owner approval; materially affects subsequent work. **Source:** Wave 00 §Z.2, §K; C-01 §I.

### OD-UXM-06 — Securities route prefix
- **Affected:** EXM/EXO/EXC/EXP-01; routes. **Existing position:** the `exchange.*` capability namespace is frozen and `securities_market.*` reserved; Exchange routes "mount under a prefix that avoids the frozen boot-guard fragments" (Module Index §16A.3), which applies to backend routes and only by analogy to frontend routes.
- **Missing:** whether frontend route naming falls under this rule. **Options:** `/v2/securities` / other.
- **Recommended (PROPOSED):** `/v2/securities`, pending architecture review.
- **Impact:** technical LOW–MED; regulatory naming (OD-UXM-03). **Plan-blk:** no. **Impl-blk:** Wave 10.
- **Authority:** owner + architecture review. **Status:** OPEN — architecture review; deferrable until C-11. **Source:** Wave 00 §Z.2, §J.9; C-01 §I.

### OD-UXM-07 — Permissions for the 17 v1.3-added roles (Y-1)
- **Affected:** Pay, RWA, Exchange, surveillance and client functional roles. **Existing position:** no action-level permission rows.
- **Missing:** authoritative permissions.
- **Options:** (a) PROPOSED provisional mapping in UXM-04 plus a separate Role Matrix update task; (b) block those workbenches.
- **Recommended (PROPOSED):** (a), with every provisional cell labelled PROPOSED and sourced to Role Matrix §5, §5.4 and §22.2.
- **Impact:** security HIGH; UX HIGH. **Dependencies:** C-04; IAM-02 (`IAM2-FIND-005`). **Plan-blk:** no (if (a)). **Impl-blk:** yes for those workbenches until a master update is accepted, or the owner accepts provisional demo use.
- **Authority:** owner + architecture review (a master change needs governance). **Status:** OPEN — architecture review and owner approval. **Source:** Wave 00 §Z.2, Y-1; C-01 §I, Y-1.

### OD-UXM-08 — DEC-015 dependency
- **Affected:** banking, virtual accounts, custody, settlement, safeguarding, Pay; DEP/WDR/WLT/LED/TRE/REC/PAY; WF-07…09, 12, 14, 15, 30.
- **Existing position:** DEC-015 NOT_ACCEPTED; Round-4 review pending. **Missing:** accepted architecture.
- **Options:** design the UI against `STR-04` v0.4 marked PROPOSED / wait.
- **Recommended (PROPOSED):** design against v0.4 marked PROPOSED for **UI planning only**; no architecture acceptance of those screens until DEC-015 is accepted.
- **Impact:** financial HIGH; regulatory HIGH. **Dependencies:** the DEC-015 Round-4 task (separately authorised). **Plan-blk:** no. **Impl-blk:** yes for acceptance of the money waves.
- **Authority:** owner + independent architecture review (Round-4). **Status:** OPEN — architecture review. **Source:** Wave 00 §Z.2, Y-9; C-01 §I, Y-9.

### OD-UXM-09 — ACC-01 / AST-01 provisional use
- **Affected:** accounts, classification and eligibility across all products. **Existing position:** blueprint-review ACCEPT, no human acceptance, not merged.
- **Missing:** human acceptance and merge. **Options:** provisional use marked PROVISIONAL / wait. **Recommended (PROPOSED):** provisional use.
- **Impact:** financial and compliance HIGH. **Plan-blk:** no. **Impl-blk:** yes for architecture acceptance of Waves 04 and 09.
- **Authority:** owner (acceptance and merge are human decisions). **Status:** OPEN — owner approval. **Source:** Wave 00 §Z.2, Y-10; C-01 §I.

### OD-UXM-10 — Travel Rule parameters
- **Affected:** AML-01, WLT-01, DEP/WDR; WF-17. **Existing position:** threshold "must be configured before production"; undefined (System Rules §30 item 3).
- **Missing:** a primary-source compliance reading of the Labuan FSA Travel Rule Guidelines (15 Dec 2023). **Options:** —.
- **Recommended (PROPOSED):** compliance review in C-02a; until then the IR-08 rule applies.
- **Impact:** regulatory HIGH. **Plan-blk:** no. **Impl-blk:** yes for Wave 05/06 acceptance.
- **Authority:** compliance, then owner. **Status:** OPEN — compliance confirmation. **Source:** Wave 00 §Z.2, §N; C-01 §I. *(C-01 wrote "C-02"; under the C-01 §J.1 split the binding-source reading is C-02a.)*

### OD-UXM-11 — Counterparty VASP directory ownership
- **Affected:** AML-01, WLT-01, LQD-01/VND; WF-06/08/09/17/19. **Existing position:** no module owns it (VERIFIED in C-01).
- **Missing:** an ownership decision. **Options:** AML-01 / WLT-01 / a vendor registry / a new module (a new module needs a Module Index change).
- **Recommended:** none until C-06 reads the AML-01 and WLT-01 blueprints in full.
- **Impact:** compliance and technical. **Plan-blk:** no. **Impl-blk:** Wave 05.
- **Authority:** architecture review + owner. **Status:** OPEN — architecture review. **Source:** Wave 00 §Z.2, §N; C-01 §I, Y-11.

### OD-UXM-12 — Undefined policy values (35)
- **Affected:** all money and compliance flows. **Existing position:** System Rules §30. **Missing:** policy values. **Options:** —.
- **Recommended (PROPOSED):** the IR-08 rule: every undefined value is a named, versioned, visibly marked "SYNTHETIC PARAMETER — NO APPROVED POLICY" item, which never satisfies a control.
- **Impact:** financial, regulatory, UX. **Plan-blk:** no. **Impl-blk:** no for the synthetic demo; yes for any readiness claim.
- **Authority:** owner + finance/compliance per item. **Status:** OPEN — owner approval of the handling rule; per-item values deferrable. **Source:** Wave 00 §Z.2, Y-12; C-01 §I, IR-08.

### OD-UXM-13 — Simulation persistence
- **Affected:** the simulation. **Existing position:** non-production must not use real PII (Doc 00 §1.E.2); N-01 (§12.3 item 9).
- **Options:** in-memory / browser-local / server. **Recommended (PROPOSED):** in-memory plus optional browser-local; never server.
- **Impact:** not stated in source. **Plan-blk:** no. **Impl-blk:** Wave 01.
- **Authority:** owner + architecture review (tied to OD-UXM-18). **Status:** OPEN; depends on OD-UXM-18. **Source:** Wave 00 §Z.2, §R; C-01 §I.

### OD-UXM-14 — Legacy `/app`, `/ops`, `/admin`
- **Existing position:** implemented; visual QA deferred. **Recommended (PROPOSED):** retain until V2 parity, then a separate decision.
- **Impact / dependencies:** not stated in source. **Plan-blk:** no. **Impl-blk:** no.
- **Authority:** owner. **Status:** OPEN — deferrable without blocking planning. **Source:** Wave 00 §Z.2; C-01 §I.

### OD-UXM-15 — Canonical document IDs and location
- **Existing position:** UI governance is registered as `UI-0n` in DOCUMENT_REGISTER §4c. **Options:** `UI-05…12` / a `UXM-01…08` sub-series.
- **Recommended (PROPOSED):** `UI-05…12` (no parallel scheme), titled with the UXM names.
- **Plan-blk:** no (until the canonical documentation step). **Authority:** owner. **Status:** OPEN — deferrable until after C-18. **Source:** Wave 00 §Z.2, §V; C-01 §I.
- **Note (DOC-001):** this checkpoint places the programme's *records* under `docs/04_ui/ux-master/`, the location both reports recommended. That location is PROPOSED with this checkpoint and takes effect only if the owner accepts it. It does **not** decide the ID scheme for the eight UXM deliverables, which stays OPEN. The programme records use provisional `AIX-UI-MASTER-001-*` document IDs so that neither option is pre-empted.

### OD-UXM-16 — Palette corrections
- **Existing position:** owner preference, provisional. **Evidence:** `#737373` on `#F7F7F8` = 4.43:1 (fails WCAG 1.4.3); `#E5E5E5` on white = 1.26:1 (fails 1.4.11 as a sole boundary) — arithmetic computed in the Wave 00 session.
- **Recommended (PROPOSED):** the corrections in Wave 00 §Q, re-validated in C-14. **Plan-blk:** no. **Impl-blk:** Wave 01.
- **Authority:** owner. **Status:** OPEN — deferrable until C-14. **Source:** Wave 00 §Q, §Z.2; C-01 §I.

### OD-UXM-17 — Independent reviewer
- **Existing position:** master §62; user-level accuracy protocol §9. **Recommended (PROPOSED):** a separate session with a declared model and effort that reconstructs the denominators from source. N-12: C-01 is not independent.
- **Plan-blk:** no. **Authority:** owner. **Status:** OPEN. **Source:** Wave 00 §Z.2; C-01 §I.

### OD-UXM-18 — Interpretation of Doc 00 §12.3 Frontend Rules for a synthetic demonstration (N-01)
- **Affected:** all UI; the simulation; CFG-01 display. **Existing position:** binding rules 1–14.
- **Missing:** whether a synthetic, client-side simulation layer counts as "frontend" for items 1, 9 and 14, and whether "hide disabled features" permits a visible, explained disabled state.
- **Options:** (a) architect the simulation as a separate synthetic service boundary (UI components never compute balances or expiry; the simulation engine plays the backend role), with disabled-feature visibility following an explicit, documented interpretation; (b) follow §12.3 literally (hide disabled features; no client clock), which constrains demonstration content; (c) seek a controlled master clarification.
- **Recommended (PROPOSED):** (a) plus (c) for item 1, with no implementation before the interpretation is recorded.
- **Impact:** technical HIGH; UX HIGH; regulatory MED. **Dependencies:** C-10, C-15. **Plan-blk:** yes for C-13/C-15 finalisation. **Impl-blk:** yes.
- **Authority:** architecture review + owner (a master clarification needs governance). **Status:** OPEN — materially affects subsequent work. **Source:** C-01 §F.2 N-01, §I.

### OD-UXM-19 — Role Matrix §27 `ENABLE_MATCHING_ENGINE` / `ENABLE_PUBLIC_EXCHANGE_TRADING` vs EXO-01 build authorisation (N-02)
- **Affected:** Exchange; IAM-02/CFG-01 vocabulary. **Existing position:** unqualified prohibition "in any environment"; DEC-013 authorises the EXO-01 build.
- **Options:** interpret as MB-domain only, by analogy to the Doc 00 v1.6 §12.1 carve-out / a controlled master clarification.
- **Recommended (PROPOSED):** a controlled clarification task, with no reliance on interpretation alone.
- **Plan-blk:** no. **Impl-blk:** Exchange permission design. **Authority:** architecture review + owner. **Status:** OPEN. **Source:** C-01 §F.2 N-02, §I.

### OD-UXM-20 — Post-merge governance reconciliation of V2-SHELL-01 (N-07, Y-3)
- **Affected:** CURRENT_STATE, DOCUMENT_REGISTER, MODULE_STATUS, the 04_ui README and the tasks README.
- **Recommended (PROPOSED):** a separate documentation-only governance task (outside the UI C-series), owner-authorised.
- **Plan-blk:** no. **Authority:** owner. **Status:** OPEN — deferrable. **Source:** C-01 §F.2 N-07, §I.
- **Note (DOC-001):** this checkpoint does **not** perform that reconciliation. The four governed indexes are unchanged.
- **Note (GOV-001, 2026-11-30; REVIEW_REQUIRED).** GOV-001 completed the **GA-03 index reconciliation** of `CURRENT_STATE.md` only: its V2-SHELL-01 and `CI-FIND-001` statements now match the acceptance records, the register and Git. That is **not** a substantive resolution of this entry. `DOCUMENT_REGISTER.md`, `MODULE_STATUS.md`, the tasks README and the V2-SHELL-01 content of the 04_ui README are not reconciled (GOV-001 was not authorised to edit `MODULE_STATUS.md` or the tasks README), and no owner decision on the entry is recorded. **Status unchanged: OPEN — deferrable.**

### OD-UXM-21 — Mandate D-3 status given Doc 00 v1.6 (N-03)
- **Recommended (PROPOSED):** the owner records whether the v1.6 §8.1/§12.1 qualifications close D-3.
- **Plan-blk:** no. **Impl-blk:** Exchange-domain build tasks. **Authority:** owner. **Status:** OPEN. **Source:** C-01 §F.2 N-03, §I.

### OD-UXM-22 — Public copy and the licence relationship (Mandate D-1, N-04)
- **Affected:** the public site; legal, disclosure and demo-disclosure pages. **Existing position:** root `CLAUDE.md` §1 (independent software); D-1 OPEN.
- **Recommended (PROPOSED):** governed copy that states independent software and makes no licensing claim, reviewed by compliance before Wave 02.
- **Plan-blk:** no. **Impl-blk:** Wave 02 public copy. **Authority:** owner + compliance. **Status:** OPEN. **Source:** C-01 §F.2 N-04, §I.

### OD-UXM-23 — Model and effort for later tasks (N-10)
- **Existing position:** `STATE-004` (Opus for architecture, security, compliance and fund-flow review; Sonnet for coding and doc editing; Fable for UX copy).
- **Recommended (PROPOSED):** C-tasks on Opus (architecture/compliance planning); implementation waves on Sonnet with Opus review, per STATE-004.
- **Authority:** owner. **Status:** OPEN — deferrable until Wave 01. **Source:** C-01 §F.2 N-10, §I.
- **Note (DOC-001-R1, review K-3).** The "existing position" above is C-01's paraphrase. The exact STATE-004 rule (`docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md`, "Model selection") reads: "**Sonnet** | Normal coding, testing, refactoring, doc editing, mechanical fixes"; "**Opus** | Architecture, security, compliance, and fund-flow review only"; "**Fable** | UX copy, help text, error/notification wording only". STATE-004 does not mention planning, requirements extraction or governance work. The C-01 recommendation that C-tasks run on Opus "per STATE-004" is therefore **not supported by STATE-004's text as written** (INFERRED). It remains a PROPOSED recommendation, not an approved rule. The timing "deferrable until Wave 01" is also overtaken: an explicit, governance-compliant model selection is required **before C-03a** ([HANDOVER.md](HANDOVER.md) §12; GA-08). This note changes neither the entry's ID nor its OPEN status.

## 4. Related open decisions recorded elsewhere (references, not programme entries)

| Source | Open items | Note |
|---|---|---|
| Doc 00 v1.6 §23 regulatory open questions | R1-Q1b, R1-Q2, R1-Q3, R1-Q4, R3-Q1b, R3-Q2b, R3-Q3, R3-Q6, R4-Q1…R4-Q7, R5-Q1, R5-Q2, A2-Q1, A2-Q2, R6-Q1 (20 questions) plus R-MODEL-C, a standing prohibition listed for completeness | As counted in C-01 §E.1 row 22. **Not answerable by this programme**; preserved unanswered. |
| `STATE-006` §16 | D-1…D-5 OPEN; D-6 closed | As reported in C-01 §E.1 row 24 |
| DEC-015 task record | `HD-DEC015-01`, `HD-DEC015-02` OPEN / SAFE TO DEFER | [`CURRENT_STATE.md`](../../00_project_state/CURRENT_STATE.md) §7 |
| System Rules v1.3 §30 | 35 undefined policy values | Handling: OD-UXM-12 |

## 5. Discrepancies noted during import (DOC-001)

1. **OD-UXM-04 is missing from C-01's §I summary paragraph.** Its entry states "Authority: owner (+ security architecture review for hosting)" and "Status: OPEN — owner approval", yet the summary's owner-approval list (05, 07, 09, 12, 13, 14, 15, 16, 17, 20, 21, 23) and architecture-review list omit it. This register follows the entry. Recorded as finding `AIX-UI-MASTER-001-DOC-001-F01` in [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md).
2. **Summary lists versus entry authorities.** C-01's summary groups entries by their principal pending step (for example 02, 03, 10 and 22 under compliance only), while each entry also names the owner. The matrix in §2 shows every authority an entry names. No entry's status was changed.
3. **No new owner decision was added by DOC-001.** Governance amendments that need approval are recorded separately in [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md).
4. **OD-UXM-01 matrix row (DOC-001-R1, K-6).** The row was corrected to follow the entry's authority (§2 note). Status unchanged.
5. **OD-UXM-23 existing position (DOC-001-R1, K-3).** C-01's paraphrase of STATE-004 omits "only" and generalises the rule. The exact text is quoted in the entry note. Status unchanged.
6. **No new owner decision, recommendation, rationale, impact, authority or dependency was added by DOC-001-R1.** §6 only records which attributes the source does not state.

## 6. §64A.G attribute completeness audit (DOC-001-R1, review K-1)

**Method.** Each entry in C-01 §I (the source) was checked against every attribute that master §64A.G requires: decision ID and subject; affected product, module and workflow; existing authoritative position; missing information and the reason it is required; options, recommended option and rationale; financial, regulatory, technical, UX and operational impact; dependencies; planning and implementation blockers, separately; required approval authority and current status. The check was manual and by attribute, against the C-01 text. It is not a script. The independent review reported "16 of 23 entries lack at least one §64A.G attribute" from a script whose method was not supplied, so that figure could not be reproduced. The finer, per-attribute method used here finds a gap in **all 23** entries (see the counts below).

**Legend.** ✓ = stated in C-01 §I · **NSS** = NOT_STATED_IN_SOURCE (C-01 does not state it; this register does not supply it) · **UNR** = UNRESOLVED (C-01 explicitly withholds it pending a named task) · *gen* = stated only generically ("all", "all UI", "all money and compliance flows") · *impl* = present only implicitly (an evidence or note is cited, but not as a rationale) · *sum* = stated only in C-01's §I summary paragraph, not in the entry. Impact letters: **F** financial · **R** regulatory/compliance · **T** technical · **U** UX · **O** operational. "Security" impacts that C-01 records (OD-UXM-04, -07) are outside the five §64A.G dimensions and are kept as recorded.

**All 23 entries:** ID and subject ✓; approval authority ✓; current status ✓. **"Reason required" is NSS for all 23.** C-01 never states it as a separate attribute; for some entries it can be inferred from the existing position, but it is not stated.

| ID | Product / module / workflow | Existing position | Missing info | Options | Recommended | Rationale | Impact stated · NSS | Deps | Plan-blk | Impl-blk | Responsible for supplying the gaps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| OD-UXM-01 | *gen* / *gen* / *gen* | ✓ | ✓ ("none") | NSS ("—") | ✓ ("done") | NSS | none classified (impact given as a sentence) · F R T U O NSS | ✓ ("none") | ✓ | ✓ | No substantive resolution needed (RESOLVED by evidence). C-18 records the documentary gaps. |
| OD-UXM-02 | ✓ / ✓ / ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | R U O · F T NSS | ✓ | ✓ | ✓ | C-02a (regulatory reading), C-15 (access boundary), C-18 |
| OD-UXM-03 | ✓ / NSS / NSS | ✓ | ✓ | ✓ | ✓ | NSS | R U · F T O NSS | ✓ | ✓ | ✓ | C-02a, C-10, C-11, C-18 |
| OD-UXM-04 | *gen* / ✓ / NSS | ✓ | ✓ | ✓ | ✓ | NSS | O (+ security) · F R T U NSS | ✓ | ✓ | ✓ | C-15, C-18 |
| OD-UXM-05 | NSS / ✓ / NSS | ✓ | ✓ | ✓ | ✓ | NSS | U T · F R O NSS | ✓ | ✓ | ✓ | C-10, C-11, C-18 |
| OD-UXM-06 | NSS / ✓ / NSS | ✓ | ✓ | ✓ | ✓ | NSS | T R · F U O NSS | NSS | ✓ | ✓ | C-06, C-11, C-18 |
| OD-UXM-07 | ✓ / NSS / NSS | ✓ | ✓ | ✓ | ✓ | NSS | U (+ security) · F R T O NSS | ✓ | ✓ | ✓ | C-04, C-06, C-18 |
| OD-UXM-08 | ✓ / ✓ / ✓ | ✓ | ✓ | ✓ | ✓ | NSS | F R · T U O NSS | ✓ | ✓ | ✓ | C-06, C-08, C-18 (architecture itself: the separately authorised DEC-015 Round-4 task) |
| OD-UXM-09 | ✓ / ✓ / NSS | ✓ | ✓ | ✓ | ✓ | NSS | F R · T U O NSS | NSS | ✓ | ✓ | C-06, C-18 |
| OD-UXM-10 | NSS / ✓ / ✓ | ✓ | ✓ | NSS ("—") | ✓ | NSS | R · F T U O NSS | NSS | ✓ | ✓ | C-02a, C-07, C-08, C-18 |
| OD-UXM-11 | NSS / ✓ / ✓ | ✓ | ✓ | ✓ | **UNR** (withheld until C-06) | *impl* (reason for withholding only) | R T (unrated) · F U O NSS | NSS | ✓ | ✓ | C-06 (recommendation), C-18 |
| OD-UXM-12 | *gen* / NSS / NSS | ✓ | ✓ | NSS ("—") | ✓ | NSS | F R U (unrated) · T O NSS | NSS | ✓ | ✓ | C-08, C-15, C-18 |
| OD-UXM-13 | NSS / NSS / NSS | ✓ | NSS | ✓ | ✓ | NSS | F R T U O NSS | ✓ (OD-UXM-18, via status) | ✓ | ✓ | C-15, C-18 |
| OD-UXM-14 | NSS / NSS / NSS | ✓ | NSS | NSS | ✓ | NSS | F R T U O NSS | NSS | ✓ | ✓ | C-10, C-18 |
| OD-UXM-15 | NSS / NSS / NSS | ✓ | NSS | ✓ | ✓ | *impl* ("no parallel scheme") | F R T U O NSS | NSS | ✓ | NSS | C-18 |
| OD-UXM-16 | NSS / NSS / NSS | ✓ | NSS | NSS | ✓ | *impl* (contrast evidence) | F R T U O NSS | NSS | ✓ | ✓ | C-14, C-18 |
| OD-UXM-17 | NSS / NSS / NSS | ✓ | NSS | NSS | ✓ | *impl* (N-12) | F R T U O NSS | NSS | ✓ | NSS | C-18 |
| OD-UXM-18 | *gen* / ✓ / NSS | ✓ | ✓ | ✓ | ✓ | NSS | T U R · F O NSS | ✓ | ✓ | ✓ | C-03a (Doc 00 §12.3), C-10, C-15, C-18 |
| OD-UXM-19 | ✓ / ✓ / NSS | ✓ | NSS | ✓ | ✓ | NSS | F R T U O NSS | NSS | ✓ | ✓ | C-03e (Role Matrix), C-04, C-18 |
| OD-UXM-20 | NSS / NSS / NSS (affected governance records listed instead) | NSS | NSS | NSS | ✓ | NSS | F R T U O NSS | NSS | ✓ | NSS | Separate governance task (G-01, outside the C-series), C-18 |
| OD-UXM-21 | NSS / NSS / NSS | NSS | NSS | NSS | ✓ | NSS | F R T U O NSS | NSS | ✓ | ✓ | C-03a (Doc 00 v1.6 §8.1, §12.1), C-18 |
| OD-UXM-22 | ✓ / NSS / NSS | ✓ | NSS | NSS | ✓ | NSS | F R T U O NSS | NSS | ✓ | ✓ | C-02a, C-03a, C-18 |
| OD-UXM-23 | NSS / NSS / NSS | ✓ (paraphrase; see entry note) | NSS | NSS | ✓ | NSS | F R T U O NSS | NSS | *sum* | NSS | **Owner ruling before C-03a** (GA-08; HANDOVER §12); C-18 |

**Counts (this audit).**
- Entries with at least one NSS or UNR attribute: **23 of 23**. "Reason required" alone is NSS everywhere.
- Rationale: stated explicitly for **1** entry (OD-UXM-02); implicit only for 4 (OD-UXM-11, -15, -16, -17); NSS for 18.
- Impact: no entry states all five dimensions. **11** entries state no classified dimension at all: OD-UXM-01, -13, -14, -15, -16, -17, -19, -20, -21, -22 and -23.
- Excluding "reason required", rationale and impact: 21 of 23 entries still lack at least one attribute; only OD-UXM-02 and -08 have every other attribute.
- One recommendation is UNRESOLVED (OD-UXM-11).

**Carry-forward (PROPOSED).** Under C-01 §J.1 item 5, every task maintains this register. The gaps above are carried as follows:
- **C-03** (all sub-slices): check each entry's existing authoritative position against the masters it reads; supply missing information, the reason required and the regulatory impact where the masters establish them. It also supplies the existing position for OD-UXM-21 (C-03a). Recorded as a C-03 deliverable in [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §5.
- **C-18**: consolidate every remaining NSS or UNR attribute, so that each entry carries options, recommendation, rationale and all five impact dimensions, or an explicit statement of why one does not apply, before the master §62 step-2 owner planning review. Recorded as a C-18 deliverable in roadmap §5.
- The domain tasks named in the last column supply their part as they run. A domain-specific assignment is a proposal, justified by the subject of the entry. No attribute is supplied before its task runs.

**Structural completeness versus substantive resolution.** After DOC-001-R1 the register is **structurally explicit**: every §64A.G attribute of every entry is either recorded from source or marked NSS or UNR with a responsible task. It is **not substantively complete**: 22 decisions remain OPEN, **0 are approved**, and most entries lack rationale and impact analysis. Marking a gap resolves nothing, approves nothing and changes no entry's status.

## 7. Status log (append-only)

### 2026-11-30 — DOC-001 owner acceptance

Evidence: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) (session-relayed owner instruction).
- **No OD-UXM status changed.** OD-UXM-01 remains resolved by repository evidence (not an owner approval). **OD-UXM-02…OD-UXM-23 (22) remain OPEN**; 0 are approved. All 23 IDs and subjects are unchanged.
- **OD-UXM-23.** The owner selected **Sonnet, with High effort if available, for C-03a**, as a per-task ruling under GA-08 (STATE-004 retained without amendment; no standing exception). This does **not** resolve OD-UXM-23, which covers model and effort for later tasks generally. It stays OPEN.
- **OD-UXM-15** (canonical document IDs and location) stays OPEN. Approving UXM task ownership for planning purposes does not decide it.
- The planning decisions recorded in §1 (C-11/C-13 union, §64A.F allocation, UXM ownership) are roadmap-structure decisions, not OD-UXM entries, and are not architecture acceptance.
- §5 item 3 still refers to GA-04. That stale reference is carry-forward `R2-F05`, to be resolved in the governance index update.

### 2026-11-30 — AIX-UI-MASTER-001-GOV-001 implementation (REVIEW_REQUIRED)

Evidence: [prompts/AIX-UI-MASTER-001-GOV-001.md](prompts/AIX-UI-MASTER-001-GOV-001.md) (owner instruction) and [tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md).
- **No OD-UXM status changed.** All 23 IDs and subjects are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). OD-UXM-02…OD-UXM-23 (22) remain OPEN; 0 are approved. No additional approval is recorded.
- **OD-UXM-20:** the GA-03 index reconciliation is complete only for `CURRENT_STATE.md` and is distinct from a substantive resolution, which has not been made (entry note above). It stays OPEN.
- **OD-UXM-01:** its "Re-confirmed" line in §3 refers to `561f76f`, true at DOC-001. Protected `main` is now `9ac9bd9` (PR #27). The entry's resolution is unaffected: it concerned the availability of the planning baseline.
- **Correction to the previous log entry (R2-F05 verification).** The 2026-11-30 DOC-001 entry above says "§5 item 3 still refers to GA-04". That is **not reproducible**: §5 item 3 contains no "GA-04" text at `dc79de1`, `98f7bc5`, `be6dd2f` or `9ac9bd9`, and, apart from that log line itself, this register's GA references at `9ac9bd9` are only to GA-05 (header note), GA-08 (§3, §6, §7) and the GA dispositions in §1. Item 3 points to [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) generically, which needs no change. The earlier line is preserved (append-only); this entry corrects it. The stale operative GA-04 reference in roadmap §2 was corrected (GOV-001-F01).

### 2026-11-30 — AIX-UI-MASTER-001-GOV-001 owner acceptance (OWNER ACCEPTED / PUBLICATION PENDING)

Evidence: [tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) and the preserved independent review [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md).
- **No OD-UXM status changed.** All 23 IDs are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). OD-UXM-02…OD-UXM-23 (22) remain OPEN; 0 are approved.
- **OD-UXM-20 is not substantively resolved.** The GOV-001 acceptance covers the `CURRENT_STATE.md` index reconciliation only; the remainder (`AIX-UI-MASTER-001-GOV-001-F05`, review RV-09) is carried forward.
- The "REVIEW_REQUIRED" marker in the OD-UXM-20 note (§3) and in the previous log entry reflects the implementation checkpoint. It is superseded by this entry: the GOV-001 implementation is owner-accepted, with publication and merge pending. Earlier entries are preserved (append-only).
- **R2-F05 location:** the owner closed `AIX-UI-MASTER-001-GOV-001-F01` with the independent review's explanation that the original location was ambiguous and cannot be established conclusively; the correction in the previous entry stands.
- The independent review's model-use interpretation (Sonnet for an independent governance-documentation review) is **noted, not ratified**; OD-UXM-23 stays OPEN.

### 2026-11-30 — AIX-UI-MASTER-001-C03A (Licence Scope and Charter requirements discovery; REVIEW_REQUIRED / NOT_ACCEPTED)

Evidence: [C-03a report](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) §V. Registries: [Licence](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md) (`C03A-LIC-…`) and [Charter](registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md) (`C03A-CHT-…`). Instruction confirmed in-session (SHA-256 `f1884209…7fa49d`).

- **No existing status changed.** All 23 original IDs and subjects are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). OD-UXM-02…23 remain OPEN; 0 are approved. Three entries are added in §8 (OD-UXM-24…26, all OPEN), after verifying that the register held exactly 23 IDs. **Counts now: 26 entries; 1 resolved by evidence; 25 OPEN; 0 approved.**
- **GOV-001 merge recorded.** PR #28 merged GOV-001 into protected `main` as `2b582da` (VERIFIED from Git). The "publication pending" markers in the 2026-11-30 GOV-001 entries above are superseded by this entry and are not rewritten.
- **Source-backed notes on existing entries.** These supply part of the §6 gaps for C-03 (register §6 carry-forward). They are not recommendations and change no status:
  - **OD-UXM-02:**
    - Existing position VERIFIED in Doc 00 v1.6 §1.E rule 6 and §23 R6-Q1 (`C03A-LIC-0053`, `-0562`) and Charter §26.1 rule 12 (`C03A-CHT-0177`).
    - Missing information: Doc 00 says DEMO is for "named audiences" but does not define "external" vs "internal" (NOT_STATED_IN_SOURCE). Reason required: the boundary determines which audiences may see Exchange/RWA.
    - Option (a) remains the only source-consistent option.
    - Next checkpoint: C-02a, then owner and compliance.
  - **OD-UXM-03:**
    - R1-Q3 VERIFIED (`C03A-LIC-0553`).
    - The Charter adds three names never to be used for Spot: "AIX Matching Engine", "AIX Market Maker" and "AIX Public Trading Market" (`C03A-CHT-0006`).
    - Regulatory impact: public naming is held by an open regulatory question.
  - **OD-UXM-04:**
    - Neither master sets a hosting rule for the demonstration itself.
    - Related source requirements: a hosted checkout is "not internet-exposed" (`C03A-LIC-0524`); go-live gate 10 requires pre-authentication findings to be closed before any internet exposure (`C03A-LIC-0564`).
    - IMP-02 not read (C-06).
  - **OD-UXM-08:**
    - Charter §9 records custody and safeguarding as a **blocking dependency** before SRS money-movement design. Custodian, banking partner, account model, settlement sequence and FX policy are all "to be defined" (`C03A-CHT-0043…0075`).
    - Financial and regulatory impact: HIGH (Charter §23 risk rows).
  - **OD-UXM-10:**
    - Doc 00 §10.4 rule 11 VERIFIED (`C03A-LIC-0299`); `travel_rule_threshold = to_be_defined` (`C03A-LIC-0507`).
    - Fifteen Travel Rule rules extracted (`C03A-LIC-0289…0303`).
    - Neither master states originator/beneficiary fields, a threshold, self-hosted wallet handling or sunrise handling (NOT_STATED_IN_SOURCE).
  - **OD-UXM-11:** VASP data storage and VASP due diligence are required "where applicable" (`C03A-LIC-0293`, `-0301`). Neither master names an owner (still UNRESOLVED; C-06).
  - **OD-UXM-12:**
    - Doc 00 §7.5 and §16 list eleven `to_be_defined` values (`C03A-LIC-0161`, `-0507`).
    - Charter §9.4, §9.5 and §29 add the FX rate source, FX rounding and settlement sequence (`C03A-CHT-0068`, `-0075`).
    - Doc 00 §2.2 "a provision establishes only what it says" (`C03A-LIC-0060`) supports the IR-08 handling rule.
  - **OD-UXM-13:** tied to Doc 00 §12.3 item 9 (`C03A-LIC-0434`). The recommendation "never server" does not by itself resolve item 9; that still needs the OD-UXM-18 interpretation.
  - **OD-UXM-18:**
    - Items 1, 9 and 14 VERIFIED as literal conflicts (`C03A-LIC-0426`, `-0434`, `-0439`; report §N).
    - **Added:** item 13 ("must not allow clickable execution from LP depth", `C03A-LIC-0438`) conflicts with Doc 00 §20.1, where "Execute against displayed depth" is "BUILD behind a product gate / AVAILABLE" in non-production (`C03A-LIC-0517`), and with Charter §10.2C (`C03A-CHT-0086`). Recorded as finding F08.
    - The separate synthetic service boundary remains **an option only**; no compliance determination is made.
    - Next checkpoint: architecture review plus owner, before C-13/C-15 finalisation.
  - **OD-UXM-19:**
    - Role Matrix §27 itself says both "must not exist in MVP" (lead-in) and "must not exist in any environment" (rule 1) (finding F13).
    - Doc 00 gives an MB-boundary, not-securities-Exchange meaning to the equivalent feature flags and `exchange.*` identifiers (`C03A-LIC-0223`, `-0240`, `-0241`), but not to permission codes.
    - Next checkpoint: C-03e, C-04.
  - **OD-UXM-21:**
    - **Existing position now supplied:** Doc 00 v1.6 §8.1 item 5 is split into an MB-route prohibition in every environment, a production lock, and an express statement that building and testing the separate Exchange against synthetic instruments is **not** prohibited (`C03A-LIC-0177`, `-0178`, `-0179`). §12.1 items 1–2 carry the EXO-01 carve-out (`C03A-LIC-0403`, `-0404`). §8.1 items 10 and 13 carry "where currently prohibited" (`C03A-LIC-0184`, `-0187`).
    - DOC-ALIGN-001 `06-acceptance.md` (L27) leaves "recording `D-3` as closed … to the owner's own decision record". **No closure record exists** (VERIFIED by search).
    - Residual wording not named by D-3: the Doc 00 §8 lead-in (F09); Charter §22 items 6 and 8 (F03); Role Matrix §27 (N-02).
  - **OD-UXM-22:** Doc 00 §1.C and Charter §3 (v1.6) state that the software is independently owned, holds no licence and confers no operating authority (`C03A-LIC-0019`…`-0024`, `C03A-CHT-0008`, `-0009`). The licence position is framed as the reference operator's design assumption. D-1 remains OPEN. Source-backed wording principles: report §O.3 (PROPOSED).
  - **OD-UXM-23:** Doc 00 §18 ("Do not use Claude Sonnet yet. Coding has not started", `C03A-LIC-0511`) and Charter §28 (`C03A-CHT-0185`, `-0186`) give model guidance that differs from STATE-004. Recorded as stale or differing guidance (F11). STATE-004 governs Claude Code model selection. C-03a ran on Sonnet as a per-task ruling.
  - **OD-UXM-05, -06, -07, -09, -14…-17, -20:** not materially affected by Doc 00 or the Charter, except -06 (backend route guard and the `/securities-market/…` sequencing aid, `C03A-LIC-0245`, `-0247`) and -09 (account hierarchy, `C03A-LIC-0074…0078`).

## 8. Entries added by C-03a (OD-UXM-24…26; all §64A.G attributes; PROPOSED; OPEN)

### OD-UXM-24 — Do Charter v1.6 delivery gates apply to frontend-only synthetic implementation?
- **Affected:** all products; PRT-01 and the programme's Waves 01–13.
- **Existing authoritative position:**
  - Charter §15.3 "Claude Code must not start coding until the relevant module blueprint is complete and reviewed" (`C03A-CHT-0133`);
  - §16.2 budget and timeline "approved by management before implementation starts" (`C03A-CHT-0135`, `-0137`);
  - §16.3 RACI "before development starts" (`C03A-CHT-0138`);
  - §28.5 AI-generated licence-gate, Travel Rule and feature-flag logic "must be reviewed by Compliance Officer / MLRO" (`C03A-CHT-0188`);
  - Doc 00 §17 "No database design, API design or implementation of a capability should start until … the downstream masters covering that capability are accepted" (`C03A-LIC-0510`).
- **Missing information and reason required:** whether a UI-only synthetic implementation (no backend, no real execution) is "coding", "implementation" or "development" in these clauses. Wave 01 authorisation would otherwise rest on an unstated reading. Eighteen modules have no blueprint (PROGRAMME_STATUS §2).
- **Options:**
  - (a) the clauses apply in full;
  - (b) they apply to backend modules only, and a programme-specific gate is defined for synthetic UI;
  - (c) partial application, clause by clause.
- **Recommended (PROPOSED):** (a) until the owner records otherwise. **Rationale:** it is the stricter reading, consistent with GA-04R clause 8 and the user-level protocol.
- **Impact:** financial LOW; regulatory MEDIUM (MLRO review of licence-gate logic); technical MEDIUM; UX LOW; operational MEDIUM (roles unnamed).
- **Dependencies:** OD-UXM-25; C-06; OD-UXM-18.
- **Planning blocker:** no. **Implementation blocker:** **yes, for any Wave 01 authorisation.**
- **Authority:** owner. **Status:** **OPEN.**
- **Source:** C-03a report §T (F19), §V.

### OD-UXM-25 — Functional approval authorities for programme deliverables
- **Affected:** all; C-12 (journeys), C-15 (simulation), C-16 (acceptance tests); every later acceptance.
- **Existing authoritative position:**
  - Charter §16.1 lists Project Sponsor, Product Owner ("user journey approval"), Principal Officer, Compliance Officer/MLRO, Operations, Finance, Technical and Security Leads, all "To be named" (`C03A-CHT-0134`);
  - §16.3 RACI not located (`C03A-CHT-0138`);
  - §16.4 the six functional sign-offs are **outstanding** (`C03A-CHT-0139`, `-0140`);
  - §16.5 "formal approval" names no authority (`C03A-CHT-0141`);
  - Doc 00 §9.3 requires "management and regulatory approval confirmation" for locked Exchange features (`C03A-LIC-0234`).
- **Missing information and reason required:** named role holders, or an owner ruling on who acts for them in programme acceptance. Journey and licence-gate approvals need an identifiable authority.
- **Options:**
  - (a) the owner acts for all roles in programme planning-record acceptance, with a recorded limitation that this is not the Charter §16.4 functional sign-off or the §24 compliance sign-off;
  - (b) name the role holders;
  - (c) defer acceptance of affected deliverables.
- **Recommended (PROPOSED):** (a) for planning records only. **Rationale:** it keeps the existing owner-acceptance practice without claiming functional, regulatory or operational sign-off.
- **Impact:** financial LOW; regulatory MEDIUM; technical LOW; UX MEDIUM; operational HIGH.
- **Dependencies:** OD-UXM-24.
- **Planning blocker:** no. **Implementation blocker:** yes, for acceptance of the C-12 and C-15 deliverables.
- **Authority:** owner. **Status:** **OPEN.**
- **Source:** C-03a report §T (F12), §V.

### OD-UXM-26 — Controlled joint ARC-00/ARC-01 wording revision for the C-03a conflicts (and recording D-3 closure)
- **Affected:** ARC-00 v1.6, ARC-01 v1.6; Spot, OTC, custody, asset eligibility; governance.
- **Existing authoritative position:**
  - findings F01–F06, F09 and F10 (C-03a report §T) are recorded, not resolved;
  - the masters may change only by a new version and the same joint promotion path (`C03A-LIC-0568`, `-0571`; `C03A-CHT-0141`, `-0142`);
  - the programme cannot amend a master.
- **Missing information and reason required:** an owner choice on whether and when to commission a revision. Later screen and journey tasks would otherwise rely on inconsistent wording; for example, the Charter names a provider (F01) and qualifies a permanent prohibition with "in MVP" (F02).
- **Options:**
  - (a) commission a DOC-ALIGN-style joint revision now, including recording D-3 (OD-UXM-21);
  - (b) defer, and have programme planning apply ARC-00 where the subject is licence scope (Charter §6 "must follow" ARC-00);
  - (c) no change.
- **Recommended (PROPOSED):** (b) now, then (a) before C-11/C-12 rely on the affected wording. **Rationale:** no current planning step is blocked, but public copy and screen labels later would be.
- **Impact:** financial LOW; regulatory MEDIUM (F01, F03); technical LOW; UX LOW; operational LOW.
- **Dependencies:** OD-UXM-21; C-03b…f may find more.
- **Planning blocker:** no. **Implementation blocker:** no.
- **Authority:** owner (joint promotion with independent review).
- **Status:** **OPEN.**
- **Source:** C-03a report §T, §V.

## 9. Entries appended by `AIX-UI-MASTER-001-C03A` remediation round R1 (2026-12-01; append-only)

### 2026-12-01 — C-03a independent review (REMEDIATE) and remediation round R1 (REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED)
- **Review:** independent review of implementation `6e77106` (Claude Opus 5.5; verdict REMEDIATE; findings `AIX-UI-MASTER-001-C03A-RV-01…RV-12`: 0 BLOCKER, 0 HIGH, 4 MEDIUM, 4 LOW, 4 INFO). Preserved at [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md).
- **Remediation R1:** owner-authorised, documentation-only ([05-remediation.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md)). It approves, resolves and closes no decision.
- **Decision totals after R1 (VERIFIED by heading count):** 26 programme decisions — 1 resolved by repository evidence (OD-UXM-01; no owner approval recorded), 25 OPEN (OD-UXM-02…26), 0 approved. OD-UXM-18, -19, -21, -22, -24, -25 and -26 remain OPEN.
- **Front-matter restoration (RV-08).** C-03a had changed this file's front-matter `baseline_commit` from `9ac9bd9` to `2b582da`, outside GA-04R clause 2's "append". The owner did not ratify that edit as an interpretation of GA-04R and directed its exact reversal. R1 restored the line to `baseline_commit: 9ac9bd9`, its value at `2b582da` (VERIFIED with `git show 2b582da:<path>`). This is a one-time owner-authorised restoration, not a standing metadata exception, and GA-04R is unchanged. **The current verified programme baseline is recorded here instead:** protected `main` = `2b582da67798fe21d6ae80b03fd29c6b7323101a` (local `main` and cached `origin/main`; R1 did not contact the remote).

### 2026-12-01 — Scope extension of OD-UXM-26 (R1; owner-approved expansion of the recorded scope only)
- **Added to scope:**
  - **RV-04a (Travel Rule parameters):** ARC-00 §10.4 item 13 (L1160, counterparty VASP due diligence "where applicable") and item 15 (L1162, block transfer "where required") against §16 L1963 `counterparty_vasp_dd_required = true` and L1964 `travel_rule_block_on_missing_data = true`. Records C03A-LIC-0301, -0303, -0573, -0574 (C03A-F10 extended).
  - **RV-04b (executable price target request):** ARC-00 §9.2 L996 (STANDING / `PROHIBITED_PERMANENT`, every environment) against §11.2 L1331–1334 ("Disabled pending order-type activation (§11B) — not licence locks"); §8A row 17 L915 class B. Records C03A-LIC-0224, -0394 (C03A-F05 extended). Executable PTR is not authorised.
- **Not added:** the CHT-0159 approval-condition difference (RV-05) is recorded in the findings register; whether OD-UXM-26 should also cover it is for the owner.
- **Status:** **OPEN** (unchanged). The extension resolves nothing and authorises no amendment of either master. Recommendation unchanged (PROPOSED).

### 2026-12-01 — Superseding clarification of OD-UXM-18 (R1, RV-06)
- The C-03a status-log note in §7 ("Items 1, 9 and 14 VERIFIED as literal conflicts") is **superseded** as follows. ARC-00 §12.3 item 1 ("Frontend must hide disabled features") is a **confirmed literal conflict** with mandate §42. Items 9 (final ledger balances) and 14 (client-side clock) are **inferred design conflicts**: they conflict only if the synthetic ledger or clock runs in browser code. The separate synthetic service boundary remains an option, not an accepted design.
- **Status:** **OPEN** (unchanged). No capability gate or source rule is changed.

## 10. Entries appended by `AIX-UI-MASTER-001-C03A` remediation round R2 (2026-12-02; append-only)

### 2026-12-02 — C-03a independent review R2 (REMEDIATE) and remediation round R2 (REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED)
- **Review R2:** independent review of the R1 result `0828473` (Claude Opus 5.5; verdict REMEDIATE; findings `C03A-R2-F01…R2-F11`: 0 BLOCKER, 0 HIGH, 2 MEDIUM, 4 LOW, 5 INFO). Preserved at [04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md).
- **Remediation R2:** owner-authorised, documentation-only ([05-remediation-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md)). It approves, resolves and closes no decision.
- **Decision totals after R2 (VERIFIED by heading and status count):** 26 programme decisions — 1 resolved by repository evidence (OD-UXM-01; no owner approval recorded), 25 OPEN (OD-UXM-02…26), 0 approved.
- **Bounded owner adjudication of R2-F11 (R2 instruction §7).** For C-03a only, the owner authorised remediation of the task's unaccepted report and registries notwithstanding the literal ambiguity in GA-04R about creating versus modifying planning outputs. It covers the R1 corrections, the R2 corrections named in the R2 instruction, the R1 task filenames (`05-remediation-evidence.md`, `05-remediation-instruction.md`), the R2 task records named in the R2 instruction and one further local commit. It does not establish that the GA-04R wording was unambiguous or that R1 had shown literal compliance before adjudication. It is **not** an amendment to GA-04R or to the tasks README and does not extend to any other task, master, historical planning record, application file or protected path. GA-07 remains deferred.

### 2026-12-02 — Scope extension of OD-UXM-26 (R2, R2-F05; owner-approved expansion of the recorded scope only)
- **Added to scope (RV-05):** the approval-condition inconsistency between ARC-01 §22 constraint 9 (L1443: securities-token trading "disabled in production unless separately approved") and ARC-00 §8.1 item 5 (L841: live securities trading locked in PRODUCTION, fail closed, pending R4-Q2, R1-Q1b and the §21 gate). Records C03A-CHT-0159 and C03A-LIC-0177…0179.
- **Status:** **OPEN** (unchanged). The extension approves no interpretation, master amendment or authorisation path. Recommendation unchanged (PROPOSED).

### 2026-12-02 — OD-UXM-18 (R2, R2-F03): uniform F08 marker
- The C-03a records that assert the depth-execution restriction now carry one uniform marker: non-production scope UNRESOLVED; PRODUCTION DISABLED until R3-Q2b in every reading; no non-production exception is inferred. Records: C03A-LIC-0128, -0135, -0217, -0321, -0393, -0438, -0517, -0556, C03A-CHT-0086; depth element only: C03A-LIC-0159, -0320, -0397, C03A-CHT-0162.
- **Status:** **OPEN** (unchanged). Nothing is resolved; no capability gate or source rule is changed.

## 11. Entries appended at the `AIX-UI-MASTER-001-C03A` owner-acceptance recording (2026-12-03; append-only)

### 2026-12-03 — C-03a owner acceptance (OWNER ACCEPTED / PUBLICATION PENDING)

Evidence: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md), the preserved instruction [06-acceptance-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-instruction.md) and the preserved independent review [04-review-r3.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md) (verdict ACCEPT — READY FOR OWNER ACCEPTANCE DECISION).

- **What was accepted:** the C-03a requirements-discovery outputs at `47e75eabf458cb533982c4c332d11af069787666`, within [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md) §4. This is a task acceptance, **not an OD-UXM decision**.
- **No OD-UXM status changed.** All 26 IDs and subjects are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). **OD-UXM-02…OD-UXM-26 (25) remain OPEN**; **0 substantive decisions are owner-approved**.
- **OD-UXM-18** stays **OPEN**.
- **OD-UXM-26** stays **OPEN**. Its recorded scope includes RV-04a and RV-04b (§9) and RV-05 (§10). R3-F02 (CHT-0159) is to be corrected without resolving this entry.
- **Not approved by the acceptance:** any open-decision interpretation, regulatory interpretation, functional approval authority (OD-UXM-25 stays OPEN), programme architecture, UXM specification, application implementation, external demonstration, production activation or C-03b.
- **OD-UXM-23** stays OPEN. The model selections of the C-03a sessions are per-task rulings.

## 12. Entries appended by `AIX-UI-MASTER-001-GOV-002` (post-merge governance reconciliation, 2026-12-05; append-only)

### 2026-12-05 — C-03a publication and merge (record)

- C-03a is **ACCEPTED / MERGED**. Accepted discovery `47e75eabf458cb533982c4c332d11af069787666`; acceptance record `1ea7d782f39a258ae31338743df2c96ae25ecbb8`; PR #29 merge `761afeab6e3d796d524d952b06dd92c6271efc40` (VERIFIED from Git: parents `2b582da` then `1ea7d782`; merge tree equal to the `1ea7d782` tree). Hosted CI, PR metadata, ruleset and merge authorisation are OWNER-RELAYED: [03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/03-evidence.md).
- The "OWNER ACCEPTED / PUBLICATION PENDING" marker in §11 is superseded by this entry and is not rewritten.
- The current verified programme baseline is recorded here: protected `main` = `761afeab6e3d796d524d952b06dd92c6271efc40`. This file's front matter is unchanged.
- **C-03b:** NOT_STARTED / NOT_AUTHORISED.

### 2026-12-05 — Owner rulings on publication matters (procedural; not OD-UXM entries)

**Provenance:** the GOV-002 owner instruction §16, SESSION-RELAYED, owner-confirmed SHA-256 `b6fd6404537ce6b29f89991d86f88aaf3677a5597a5cd5c8ccde5d92123e51cd`, preserved at [01-execution-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-execution-instruction.md). The instruction states that these were approved after the C-03a acceptance-record commit; that timing is as stated by the owner. They are procedural rulings. They approve **no** substantive architecture or business question, and no new OD-UXM identifier is created for them.

- **Ruling A — finding-count convention (confirmed by the owner).** Total findings **47**; closed **16**; not closed **31**: BLOCKER 0, HIGH 0, MEDIUM 6, LOW 13, INFO 12 (the severities are those of the 31 not closed). These are historical classifications across source findings, residuals, review findings and retained limitations. They are **not** outstanding R3 defect totals. R3 itself found BLOCKER 0, HIGH 0, MEDIUM 0, LOW 3, INFO 2. No historical finding is reclassified. The C-03a `task.json` schema is unchanged: its `open` object has no INFO key, and INFO items appear in its ID lists.
- **Ruling B — mandatory correction timing.** The owner approved **C-06 as the latest permitted checkpoint** for correcting `C03A-R3-F01`, `-F02` and `-F03`, **subject to an earlier dependency gate**. If C-03b, C-03c, C-03d, C-03e, C-03f or another earlier authorised task requires reliance on an affected attribute, either (1) bounded owner authorisation is obtained and the correction completed **before** reliance, or (2) the dependency is explicitly preserved and the defective attribute is not relied on. C-06 is a latest deadline, not permission to consume incorrect data before it. GOV-002 authorises and makes **no** registry correction.
- **Ruling C — evidence discrepancy retained.** R3 reported **428** ledger rows with a line-citation-only rationale; the acceptance session's heuristic count was **426**. Exact reproduction is not claimed. No new assessment or correction is made.
- **Ruling D — publication and governance deferral.** The completed C-03a push, PR #29 creation, hosted CI and separately authorised merge are recorded (evidence classes as above). Under a bounded interpretation, the status-document update was **deferred to GOV-002**. The deferred obligation was **not waived**. This is not a retrospective claim of literal compliance where earlier records disclosed limitations ([C-03a 06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md) §12).

### 2026-12-05 — Decision status after GOV-002

- **No OD-UXM status changed.** All **26** IDs and subjects are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). **OD-UXM-02…OD-UXM-26 (25) remain OPEN.** **Zero** substantive decisions are owner-approved.
- **OD-UXM-18, -20, -23 and -26 stay OPEN.** GOV-002 reconciles no V2-SHELL-01 statement and does not resolve OD-UXM-20.

## 13. Entries appended at the `AIX-UI-MASTER-001-GOV-002` owner-acceptance recording (2026-12-07; append-only)

### 2026-12-07 — Owner acceptance of GOV-002 (record)

- The owner accepted `AIX-UI-MASTER-001-GOV-002` on **2026-12-07 (Asia/Kuching)**, bound to implementation commit `caa02b8e921564cc758e8ff098030de59b8295d5`, after an independent review (ACCEPT — READY FOR OWNER ACCEPTANCE DECISION; 0 BLOCKER / HIGH / MEDIUM / LOW, 3 INFO). Status: **OWNER ACCEPTED / PUBLICATION PENDING** (as at 2026-12-07). Record: [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md); review: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md).
- **Provenance:** the acceptance instruction, SESSION-RELAYED, owner-confirmed SHA-256 `7a1181a3c18ab27f7b773d087a9cd13a3d0eb70a72b7451c89decfef56d315bd`, preserved at [06-acceptance-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-instruction.md). Original-source fidelity is UNVERIFIED.
- The "IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED" wording for GOV-002 in §12 is superseded by this entry and is not rewritten.
- This acceptance accepts no Wave 00 element, programme architecture, UXM-01…08, substantive OD-UXM decision, regulatory interpretation, application implementation or production readiness. It authorises no publication, merge or C-03b. **C-03b: NOT_STARTED / NOT_AUTHORISED.**

### 2026-12-07 — Owner rulings recorded at acceptance (procedural; not OD-UXM entries)

**Provenance:** the GOV-002 acceptance instruction §1, §7, §9, §11, §14 (SESSION-RELAYED). They approve **no** substantive architecture or business question, and no new OD-UXM identifier is created for them. They continue the lettering of the rulings A–D in §12.

- **Ruling E — governance authority for GOV-002 (approved for GOV-002 only).** The owner approved the independent review's conclusion that the implementation's treatment of explicitly named governance files was reasonable and that no unavoidable governance conflict existed. The expressly named paths in the acceptance instruction are authorised for the limited purposes stated there. This is **not** an amendment of GA-04R, STATE-004 or the tasks README, not a general expansion of Wave 00 write authority and not a standing permission to alter governance documents.
- **Ruling F — `MODULE_STATUS.md` non-applicability (this acceptance checkpoint only).** STATE-004 requires acceptance-related index consideration; DEC-006 limits `MODULE_STATUS.md` to actual module implementation status; neither C-03a nor GOV-002 implements or accepts a module; the controlled-task update convention records module-implementation tasks. The explicit applicability assessment and no-change disposition satisfy the applicable obligation for this checkpoint. `MODULE_STATUS.md` stays byte-identical to the reviewed baseline. **This is not permission to omit a future applicable module-status update.** The historical omissions (GOV-002-F02, widened by RV-01) remain outstanding.
- **Ruling G — controlled instruction capture for GA-11 (resolves review finding RV-03 as OWNER_ADJUDICATED / PROCESS_OBSERVATION).** (1) Prefer an original instruction file supplied directly by the owner. (2) Where unavailable, preserve the instruction as received and disclose fidelity limitations. (3) Automated extraction from the current session's transcript only when expressly authorised for that session and restricted to the identified owner instruction. (4) No reading of unrelated conversations, memory records, account information or private context to reconstruct an instruction. (5) No preservation or transmission of unrelated transcript content. (6) Temporary extraction artifacts stay in the authorised scratchpad. (7) Preserve sufficient extraction-method evidence when required for later verification. The GOV-002 historical extraction script was not preserved, so its scope remains UNVERIFIED; the owner accepts that limitation for GOV-002. This does not retrospectively certify the historical method, does not amend GA-11 and does not implement GA-07 generally; future transcript access needs task-specific authorisation.
- **Ruling H — governance-drift prevention (owner-directed operating preference for future separately authorised acceptance checkpoints, subject to existing repository rules).** Each subsequent acceptance instruction should: (1) name `CURRENT_STATE.md`; (2) name `DOCUMENT_REGISTER.md`; (3) name the applicable programme living records; (4) assess and document `MODULE_STATUS.md` applicability; (5) authorise `MODULE_STATUS.md` modification only where applicable; (6) verify and reconcile the preceding task's actual publication and merge; (7) preserve historical acceptance records unchanged; (8) distinguish accepted implementation from pending publication; (9) use dated publication-status statements; (10) reconcile completed merges during the next appropriate authorised record checkpoint. **It grants no standing write authority**; every task needs its own exact scope and owner authorisation. It amends neither GA-04R, STATE-004, the tasks README nor the master programme mandate.

### 2026-12-07 — Decision status after GOV-002 acceptance

- **No OD-UXM status changed.** All **26** IDs and subjects are preserved. OD-UXM-01 remains resolved by repository evidence (not an owner approval). **OD-UXM-02…OD-UXM-26 (25) remain OPEN.** **Zero** substantive decisions are owner-approved.
- **OD-UXM-18, -20, -23 and -26 stay OPEN.** OD-UXM-23 (model and effort for later tasks) is not resolved by the owner's per-task model approval for this checkpoint.
