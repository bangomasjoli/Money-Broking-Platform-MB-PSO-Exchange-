---
document_id: AIX-UI-MASTER-001-FND
title: AIX-UI-MASTER-001 — Programme Findings Register
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Programme planning findings and references to authoritative repository findings
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-29
supersedes: none
baseline_commit: 561f76f
---

# AIX-UI-MASTER-001 — Programme Findings Register

## 0. Authority and scope

- **[`OPEN_FINDINGS.md`](../../OPEN_FINDINGS.md) is the sole authority for repository findings** (`DEC-005`). This file does not replace, duplicate or change it.
- §1 references the repository findings that bear on this programme, with their state as read from `OPEN_FINDINGS.md` on 2026-11-29 at `561f76f`.
- §2–§5 hold the programme's **planning findings**: observations raised by the Wave 00 report (Y-1…Y-18), the C-01 report (N-01…N-15 and the assessment of review observations IR-01…IR-10) and this checkpoint (`AIX-UI-MASTER-001-DOC-001-F01…`). **None is an `OPEN_FINDINGS.md` row.** Severities are planner-proposed, not register severities. Promotion to `OPEN_FINDINGS.md` is a human decision (tasks README).
- Statuses in §2–§4 are as **reported by C-01**, which is REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING and was not an independent session (N-12). They are not independently verified. Full text and evidence are in the preserved reports under [planning/](planning/).
- Blocks column codes (C-01 §G): **P** planning · **A** architecture acceptance · **I** implementation · **E** external demonstration.

## 1. Repository findings that bear on the programme (references)

| Finding | Severity / state in `OPEN_FINDINGS.md` | Bearing on this programme |
|---|---|---|
| `FND-FIND-001` | HIGH · OPEN | Pre-authentication abuse control; internet exposure is prohibited (IMP-02). Blocks any hosted or external demonstration (Y-14, OD-UXM-04). |
| `IAM2-FIND-005` | HIGH · OPEN | No role-permission provisioning or checker roster; real-actor approvals fail closed. Backend-backed approval flows cannot be claimed (N-08). |
| `IAM2-FIND-003` | MEDIUM · OPEN | No approval-policy rows; every approval request fails closed. |
| `CFG-FIND-002` | MEDIUM · OPEN | Prerequisite before UAT/DEMO use of any environment-gated capability. The pure-frontend simulation must never touch CFG-01 (Y-13). |
| `WDR-FIND-001` | BLOCKED | WDR-01 blocked on KMS. Blocks backend withdrawals, not the synthetic UI. |
| `FND-FIND-013` | LOW · OPEN (WLT-01 portion; CFG-01 portion closed at `5a4f872`) | Canonical DEMO environment adoption. |
| `GOV-FIND-003` | LOW (proposed) · OPEN | Missing register rows for STATE-001/002/003/005. Relevant to the register amendment proposed in GA-01. |
| `CI-FIND-001` | LOW · **CLOSED** in the register | `CURRENT_STATE.md` §5–§6 still describe it as a "prepared closure, not yet canonical" (stale summary; the register wins, root `CLAUDE.md` §2). Part of N-07. |

## 2. Wave 00 findings Y-1…Y-18 (reassessed in C-01 §G)

| ID | Finding (short) | C-01 status | Sev. (proposed) | Continuation | Blocks |
|---|---|---|---|---|---|
| Y-1 | The 17 roles added in Role Matrix v1.3 have no action-level permission rows | CONFIRMED (precision improved) | HIGH | C-04; OD-UXM-07 | A, I |
| Y-2 | Baseline `561f76f` unavailable locally | **RESOLVED** | — | — | — |
| Y-3 | CURRENT_STATE says V2-SHELL-01 is "not started, not authorised" while the task is ACCEPTED | CONFIRMED (extended by N-07; now on protected `main`) | LOW–MED | OD-UXM-20 (separate governance task) | None for P |
| Y-4 | R6-Q1: external DEMO exposure of Exchange/RWA fails closed | CONFIRMED (four sources) | HIGH | C-02a, C-15; OD-UXM-02 | **E** |
| Y-5 | R1-Q3: public naming "AIX Exchange" before licence | CONFIRMED | MED | C-10/C-11; OD-UXM-03 | E; Wave 02 copy |
| Y-6 | Module Index §17.3 omits the "where currently prohibited" qualifiers that Doc 00 v1.6 carries | CONFIRMED | LOW | C-03 (prohibition register) | None (use Doc 00 wording) |
| Y-7 | UI-04 cites Role Matrix v1.2 (4 client / 15 staff roles) | CONFIRMED | LOW–MED | C-10 | A (UI governance) |
| Y-8 | UI-04 A/B/C classes vs master §53 eight readiness classes | CONFIRMED | LOW | C-10 → C-11 | A |
| Y-9 | DEC-015 NOT_ACCEPTED | CONFIRMED | HIGH | C-06; OD-UXM-08 | **A** (money waves); I |
| Y-10 | ACC-01 / AST-01 not on `main`, not human-accepted | CONFIRMED | HIGH | C-06; OD-UXM-09 | A; I |
| Y-11 | Travel Rule not implemented; no VASP-directory owner; threshold undefined | CONFIRMED | HIGH | C-02a, C-06, C-08; OD-UXM-10/11 | A (Waves 05/06); I |
| Y-12 | 35 undefined policy values | CONFIRMED; handling RECLASSIFIED per IR-08 | HIGH | C-08; OD-UXM-12 | A; I |
| Y-13 | `CFG-FIND-002` prerequisite before UAT/DEMO use of a gated capability | CONFIRMED | MED | C-15 | I (only if a backend DEMO path is proposed) |
| Y-14 | Internet exposure prohibited (IMP-02; `FND-FIND-001`) | CONFIRMED | HIGH | C-15; OD-UXM-04 | **E**; any hosted demo |
| Y-15 | WF-30 `conversion_*` states may exceed the PSO baseline (R5-Q1, R5-Q2) | CONFIRMED (as an open question) | MED | C-02a, C-08 | A (Pay); E |
| Y-16 | Possible newer Labuan DMB guidelines / 1 Sep 2026 update | PARTIALLY_RESOLVED (DEC-012 records the 1 Jan 2027 effective date and a temporal rule) | MED | C-02a | None for P |
| Y-17 | `cn` npm package provenance | PARTIALLY_RESOLVED (local metadata read; upstream authenticity UNVERIFIED) | LOW | Separate dependency review before Wave 01 | I (Wave 01 gate) |
| Y-18 | Masters 07–11 v1.2 stale and unread | CONFIRMED | MED | C-03 | A |

## 3. C-01 new findings N-01…N-15 (C-01 §F.2)

| ID | Finding (short) | Blocks / consequence | Linked decision |
|---|---|---|---|
| N-01 | Doc 00 §12.3 Frontend Rules (binding) literally conflict with the planned simulation: item 1 "hide disabled features", item 9 "not calculate final ledger balances", item 14 "not rely on client-side clock" | Architecture acceptance; implementation | OD-UXM-18 |
| N-02 | Role Matrix §27 prohibits `ENABLE_MATCHING_ENGINE` and `ENABLE_PUBLIC_EXCHANGE_TRADING` "in any environment", unqualified, while EXO-01 is build-authorised | Architecture acceptance (Exchange) | OD-UXM-19 |
| N-03 | Mandate D-3 is OPEN although Doc 00 v1.6 already carries the EXO-01 carve-out; no record states D-3 closed | Architecture acceptance (Exchange) | OD-UXM-21 |
| N-04 | Mandate D-1 (relationship to any licensed operator) OPEN; master text describes a licence position | External demonstration; Wave 02 copy | OD-UXM-22 |
| N-05 | WF-11 has two lifecycles (quote-based §15.2; Model A client order §15.6) | Planning (C-05) | — |
| N-06 | `EXCHANGE_TRADER` is referenced (Role Matrix §3.7) but is not a defined role | None (LOW); must not be modelled as a role | — |
| N-07 | No post-merge governance reconciliation for V2-SHELL-01; CURRENT_STATE also stale on `CI-FIND-001` | None for planning; separate governance task | OD-UXM-20 |
| N-08 | IAM-02 multi-approver not implemented (fails closed; IAM02-AUTHZ-REM-001 F10(b)) | Multi-checker screens are UAD/PFC, not AAN (C-11) | — |
| N-09 | DEC-012 temporal rule: the DMB guideline is effective 1 Jan 2027 and must not be described as effective before then | Wave 02 copy | — |
| N-10 | STATE-004 model rule (Sonnet coding/doc editing; Opus architecture/security/compliance/fund-flow review; Fable copy) | Implementation planning | OD-UXM-23 |
| N-11 | STATE-004 "one module per session" | Planning cadence (sub-slices) | — |
| N-12 | C-01 is not independent of the Wave 00 report (same session) | Acceptance of C-01 conclusions | OD-UXM-17 |
| N-13 | One OPEN_FINDINGS row has a malformed state cell (parsed state "IMP-02") | None (LOW); register hygiene | — |
| N-14 | Hosted CI result for PR #26 not determinable locally | None for planning | — |
| N-15 | The master instruction "do not wait for regulatory approval to design or simulate" is consistent with DEC-013, but external demonstration stays fail-closed and the instruction cannot override Doc 00 / DEC-013 | External demonstration | OD-UXM-02 |

## 4. Review observations IR-01…IR-10 (C-01 §H)

All ten were assessed **VALID** by C-01. None is remediated by acknowledgement.

| ID | Observation | Verdict | Required correction / owning task |
|---|---|---|---|
| IR-01 | Mandatory sources not fully read (true for Wave 00 and for C-01) | VALID — not remediated | C-03, C-06, C-10; each task records per-file read coverage |
| IR-02 | Module classification inconsistent (arithmetic and definitional error) | VALID | Provisional mutually exclusive primary classification 30 / 3 / 3 / 1 (C-01 §H); finalised in C-17 |
| IR-03 | No task for complete screen specifications | VALID | C-11 |
| IR-04 | No task for complete journey specifications | VALID | C-12 |
| IR-05 | No acceptance-test registry task | VALID | C-16 |
| IR-06 | Existing UI documentation review had no task ID | VALID | C-10 |
| IR-07 | Owner-decision register lacked §64A.G attributes | VALID | Supplied in C-01 §I; imported into [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) (still PROPOSED) |
| IR-08 | Placeholders must never be presented as policy or satisfy unresolved mandatory controls | VALID | Rule for C-08/C-15 ("SYNTHETIC PARAMETER — NO APPROVED POLICY"; never counted as compliant) |
| IR-09 | Internal-audience restriction needs an enforceable boundary | VALID — Wave 00 §S(9) superseded | C-15 with OD-UXM-02/04 |
| IR-10 | Blueprint discovery must cover all 37 modules and supporting specs | VALID | C-06 covers all 37 |

## 5. Findings raised by this checkpoint (`AIX-UI-MASTER-001-DOC-001-F…`)

| ID | Sev. (proposed) | Finding | Proposed handling |
|---|---|---|---|
| DOC-001-F01 | LOW | C-01 §I's summary paragraph omits OD-UXM-04 from every approval category, although its entry requires owner approval (and security architecture review for hosting). | Register follows the entry ([OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §5). The preserved C-01 report is not edited. |
| DOC-001-F02 | LOW | Master mandate §1 and §63 restrict Wave 00 to read-only work and forbid creating repository documents. The owner's DOC-001 directive (§10) asks future planning tasks to write their reports into the repository. The preserved mandate is historical and is not edited, so each later task needs explicit write authorisation. | GA-04 in [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) |
| DOC-001-F03 | LOW | `STATE-004` assigns doc editing to Sonnet and Opus to architecture, security, compliance and fund-flow review only. DOC-001, a documentation migration, was requested and run on Opus 5.5. This is an owner-requested deviation, disclosed here. | GA-08; OD-UXM-23 |
| DOC-001-F04 | INFO | The tasks README "What must NOT be stored" list excludes chat transcripts, assembled prompts and machine-specific absolute paths from task records. The programme stores the master mandate and the DOC-001 task prompt under `docs/04_ui/ux-master/` (not `tasks/**`) at the owner's direction, and redacts absolute home paths. | GA-07 (scope clarification) |
| DOC-001-F05 | INFO | The DOC-001 task prompt has no original file. Its repository copy was transcribed from the owner's session prompt, so no source checksum exists and only the owner can confirm it. | Disclosed in [README.md](README.md) §4 |
| DOC-001-F06 | LOW | The preserved Wave 00 report's continuation IDs (§Z.4 C-01…C-10) mean different tasks from the owner-directed C-01…C-18 list (for example Wave 00 "C-10 full reverse audit" corresponds to C-17). A reader of the historical report could misread them. | Mapping note in [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §3 |
| DOC-001-F07 | INFO | The preflight for DOC-001 ran one `git fetch origin` (no ref changed; `origin/main` stayed `561f76f`). Master §5 forbids automatic fetch in Wave 00 planning sessions; the DOC-001 prompt does not, but the action is disclosed. | None |
