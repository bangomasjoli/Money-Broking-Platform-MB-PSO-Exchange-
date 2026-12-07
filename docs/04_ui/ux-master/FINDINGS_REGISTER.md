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
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 9ac9bd9
---

# AIX-UI-MASTER-001 — Programme Findings Register

## 0. Authority and scope

- **[`OPEN_FINDINGS.md`](../../OPEN_FINDINGS.md) is the sole authority for repository findings** (`DEC-005`). This file does not replace, duplicate or change it.
- §1 references the repository findings that bear on this programme, with their state as read from `OPEN_FINDINGS.md` on 2026-11-29 at `561f76f`. GOV-001 (2026-11-30) confirmed that `OPEN_FINDINGS.md` is byte-unchanged between `561f76f` and `9ac9bd9`, so these states still hold.
- §2–§5, §8 and §9 hold the programme's **planning findings**: observations raised by the Wave 00 report (Y-1…Y-18), the C-01 report (N-01…N-15 and the assessment of review observations IR-01…IR-10), DOC-001 (`AIX-UI-MASTER-001-DOC-001-F01…`), GOV-001 (`AIX-UI-MASTER-001-GOV-001-F01…`) and the GOV-001 independent review (§9, `AIX-UI-MASTER-001-GOV-001-RV-01…`). **None is an `OPEN_FINDINGS.md` row.** Severities are planner-proposed, not register severities. Promotion to `OPEN_FINDINGS.md` is a human decision (tasks README).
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
| `CI-FIND-001` | LOW · **CLOSED** in the register; canonical since PR #25 merged closure commit `5270e8d` as `df18bb2` (2026-11-28) | `CURRENT_STATE.md` §5–§6 called it a "prepared closure, not yet canonical" (stale summary; the register wins, root `CLAUDE.md` §2). Part of N-07. **Reconciled in `CURRENT_STATE.md` by GOV-001** (owner-accepted 2026-11-30; merge pending; previously "REVIEW_REQUIRED"). The register row still carries its preparation-time conditional wording (GOV-001-F02). |

## 2. Wave 00 findings Y-1…Y-18 (reassessed in C-01 §G)

| ID | Finding (short) | C-01 status | Sev. (proposed) | Continuation | Blocks |
|---|---|---|---|---|---|
| Y-1 | The 17 roles added in Role Matrix v1.3 have no action-level permission rows | CONFIRMED (precision improved) | HIGH | C-04; OD-UXM-07 | A, I |
| Y-2 | Baseline `561f76f` unavailable locally | **RESOLVED** | — | — | — |
| Y-3 | CURRENT_STATE says V2-SHELL-01 is "not started, not authorised" while the task is ACCEPTED | CONFIRMED (extended by N-07; now on protected `main`) | LOW–MED | OD-UXM-20 (separate governance task). *GOV-001: the `CURRENT_STATE.md` statement is reconciled (owner-accepted 2026-11-30; merge pending); the C-01 status here is unchanged.* | None for P |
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
| N-07 | No post-merge governance reconciliation for V2-SHELL-01; CURRENT_STATE also stale on `CI-FIND-001` | None for planning; separate governance task. *GOV-001: `CURRENT_STATE.md` part reconciled (owner-accepted 2026-11-30; merge pending); the other indexes are not (OD-UXM-20 OPEN; GOV-001-F05).* | OD-UXM-20 |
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
| IR-07 | Owner-decision register lacked §64A.G attributes | VALID — **PARTIALLY_REMEDIATED** (reclassified by DOC-001-R1 per review K-1) | C-01 §I supplied the attributes only in part, and DOC-001 imported them into [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) (still PROPOSED). The original wording here ("Supplied in C-01 §I") overstated this. Every absent attribute is now marked in register §6; the gaps are carried to C-03 and C-18 and to the named domain tasks. The decisions themselves remain OPEN. |
| IR-08 | Placeholders must never be presented as policy or satisfy unresolved mandatory controls | VALID | Rule for C-08/C-15 ("SYNTHETIC PARAMETER — NO APPROVED POLICY"; never counted as compliant) |
| IR-09 | Internal-audience restriction needs an enforceable boundary | VALID — Wave 00 §S(9) superseded | C-15 with OD-UXM-02/04 |
| IR-10 | Blueprint discovery must cover all 37 modules and supporting specs | VALID | C-06 covers all 37 |

## 5. Findings raised by this checkpoint and its remediation (`AIX-UI-MASTER-001-DOC-001-F…`)

| ID | Sev. (proposed) | Finding | Proposed handling |
|---|---|---|---|
| DOC-001-F01 | LOW | C-01 §I's summary paragraph omits OD-UXM-04 from every approval category, although its entry requires owner approval (and security architecture review for hosting). | Register follows the entry ([OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) §5). The preserved C-01 report is not edited. |
| DOC-001-F02 | LOW (review: agree) | Master mandate §1 and §63 restrict Wave 00 to read-only work and forbid creating repository documents. The owner's DOC-001 directive (§10) asks future planning tasks to write their reports into the repository. The preserved mandate is historical and is not edited, so each later task needs explicit write authorisation. *Review addition (04-review §H):* this is an **instruction conflict**. The original text also omitted mandate §58 ("After separate owner authorisation capture in version-controlled documentation") and §62 step 4, which give the mandate's own route out of the conflict. | GA-04 in [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md). The reviewer proposes replacing it with **GA-04R** ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) §I). *At R1: owner decision OPEN; not adopted.* **Owner disposition (DOC-001 acceptance, 2026-11-30): GA-04 SUPERSEDED; GA-04R OWNER APPROVED, all eight clauses** ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5, §6). The finding is not closed by that record; GA-04R resolves the conflict prospectively. |
| DOC-001-F03 | LOW (review: agree) | `STATE-004` assigns doc editing to Sonnet and Opus to architecture, security, compliance and fund-flow review only. DOC-001, a documentation migration, was requested and run on Opus 5.5. This is an owner-requested deviation, disclosed here. *Review classification (04-review §H):* an **instruction conflict**, not shown to be a violation by the agent. STATE-004 has no exception mechanism, and whether the agent asked before proceeding is UNVERIFIED. The same question applies to the independent review (also Opus; the reviewer read "compliance … review" as covering governance review, INFERRED) and to C-03a. | GA-08; OD-UXM-23. **Owner disposition (DOC-001 acceptance, 2026-11-30):** the owner accepts the completed DOC-001 work and reviews with the disclosed model-use deviations and interpretation limitations. **No standing exception to STATE-004 is established**, and no earlier model selection is thereby claimed to have been compliant. GA-08: STATE-004 retained unamended ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7, §10). |
| DOC-001-F04 | INFO | The tasks README "What must NOT be stored" list excludes chat transcripts, assembled prompts and machine-specific absolute paths from task records. The programme stores the master mandate and the DOC-001 task prompt under `docs/04_ui/ux-master/` (not `tasks/**`) at the owner's direction, and redacts absolute home paths. | GA-07 (scope clarification) |
| DOC-001-F05 | **LOW** (INFO in DOC-001; raised to LOW by the review, applied by DOC-001-R1) | **Evidence limitation (prompt transcription).** The DOC-001 task prompt has no original file. Its repository copy was transcribed from the owner's session prompt, so no source checksum exists and only the owner can confirm it. It is the only durable record of the owner directive that authorises DOC-001 and the GitHub-canonical rule, and the file has no provenance header of its own (only README §4 has one). | Disclosed in [README.md](README.md) §4. **Owner confirmation required** against the repository-copy SHA-256 `6a0c31e6d02bdf1794f66e193df13964139f4388a56661c823271a669b3727ed` (`SOURCE_MANIFEST.sha256`). GA-11 (prompt checksum at hand-off) is now **APPROVED** (prospective). **Owner disposition (DOC-001 acceptance, 2026-11-30):** the owner confirms the intended DOC-001 task scope. The byte-level fidelity of the transcription remains **UNVERIFIED**. It is not claimed that the owner compared the original prompt against the SHA-256 ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7). |
| DOC-001-F06 | LOW | The preserved Wave 00 report's continuation IDs (§Z.4 C-01…C-10) mean different tasks from the owner-directed C-01…C-18 list (for example Wave 00 "C-10 full reverse audit" corresponds to C-17). A reader of the historical report could misread them. | Mapping note in [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §3 |
| DOC-001-F07 | **LOW** (INFO in DOC-001; raised to LOW by the review, applied by DOC-001-R1) | **Instruction gap / unauthorised action, not a confirmed violation** (04-review §H). The DOC-001 preflight ran one `git fetch origin` without authorisation. Master §5 says "Do not automatically fetch, pull, push, switch branches, reset or modify the working tree" and "Do not retrieve or use the owner's personal GitHub credentials" (binding on Wave 00 sessions; not expressly adopted by the DOC-001 prompt). Root `CLAUDE.md` §6 preflight does not include a fetch. The Wave 00 and C-01 reports treated fetch as owner-run. **Corrected disclosure:** (1) **`.git/FETCH_HEAD` was rewritten** (mtime 2026-11-29T21:14:36+0800), which the original F07 text did not disclose. (2) **No tracked remote ref changed**, as reported: the last `origin/main` reflog entry is 2026-11-29 20:49:09 (`561f76f`), and none of the 23 remote-tracking refs has a reflog entry after 21:00 that day. (3) **Whether stored credentials were used is UNVERIFIED**: the `osxkeychain` credential helper is configured system-wide, and the repository's visibility is UNVERIFIED. Items (1)–(3) were reported by the reviewer and reproduced read-only by DOC-001-R1 ([03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/03-evidence.md)). | **Owner ratification or rejection required.** GA-10 is now **APPROVED**. **Owner disposition (DOC-001 acceptance, 2026-11-30): the fetch is NOT ratified.** The owner accepts DOC-001 despite this disclosed incident. The incident record is retained: FETCH_HEAD rewritten; no tracked remote ref reported changed; stored-credential use UNVERIFIED ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7). |
| DOC-001-F08 | LOW (proposed by DOC-001-R1) | **Process observation: an external memory write during a read-only review.** The independent reviewer disclosed (04-review completion report, "Changed") that it created a Claude memory note outside the repository and added one line to a memory index. It describes its own mode as "Serial, read-only" (04-review §A). Assessment (INFERRED): the write was outside the repository and outside the declared read-only mode, so it **exceeded a strictly read-only authorisation** unless the owner's review instruction permitted it. That instruction is not preserved, so this is UNVERIFIED. It has **no repository effect**. Severity rationale: disclosed by the reviewer, no change to any project record, but it creates a non-authoritative continuation record outside the repository that later sessions may load automatically. *Disclosure by DOC-001-R1:* the user-level memory index (one line summarising the review outcome) was loaded automatically into this session's context. As instructed, R1 did not open, modify or delete the note or the index and did not rely on them; it wrote no memory. | Owner decides whether the action is accepted, and whether GA-10's proposed scope should also cover external memory writes. **The repository remains the authoritative project record**; continuation must not rely on the memory note. No new governance amendment is proposed by R1. **Owner disposition (DOC-001 acceptance, 2026-11-30):** the owner rejects external memory as the authoritative method of preserving project continuity. The memory write is **not ratified**, and the note must not be used as a continuation source. External memory files are not inspected, modified or deleted under that task ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7). |
| DOC-001-F09 | **LOW** (INFO proposed by DOC-001-R1; raised to LOW on the delta review's recommendation, applied at DOC-001 acceptance) | **Residual stale text in records outside the R1 write scope.** [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) lists only GA-01…GA-09 (GA-04R, GA-10 and GA-11 are recorded in [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) §I and in [HANDOVER.md](HANDOVER.md) §14). [README.md](README.md) §6 assumes that `CURRENT_STATE.md` leads a fresh session to the handover, which it does not (K-4). The R1 instruction authorised edits only to five living records and the task directory, so neither file was changed. | A later authorised task updates both, for example the GA-04R-scoped next task or the GA-01…03 governance bundle. Until then the handover is authoritative for GA status. **Owner disposition (DOC-001 acceptance, 2026-11-30): APPROVED CARRY-FORWARD**, to be resolved in the separately authorised governance index update ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8). The acceptance checkpoint added GA-04R, GA-10 and GA-11 and the owner dispositions to [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3; README §6 is unchanged. **GOV-001 (2026-11-30): addressed.** README §1 and §6 were rewritten (entry points and reading order); PROPOSED_GOVERNANCE_AMENDMENTS has a GA-04 supersession notice and the GA-01…03 implementation state. Open pending independent review. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED.** |
| DOC-001-F10 | **LOW** (INFO proposed by DOC-001-R1; raised to LOW on the delta review's recommendation, applied at DOC-001 acceptance) | **The R1 instruction is session-relayed and not preserved as a file**, the same evidence limitation as F05. No hash of it exists. The independent review text was also supplied as a paste, so its byte-level fidelity to the reviewer's output is UNVERIFIED (04-review header). | Owner confirmation when accepting; GA-11 if adopted. **Owner disposition (DOC-001 acceptance, 2026-11-30):** the owner confirms the intended R1 remediation scope and the supplied independent review as the basis for the task. Byte-level fidelity to unavailable original outputs remains **UNVERIFIED**. Source hashes, preserved-block hashes and owner confirmation are kept distinct. GA-11 APPROVED (prospective). Carry-forward: addressed in the acceptance record ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7, §8, §11). **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED**, retaining the permanent original-source fidelity limitation (byte-level fidelity to unavailable originals stays UNVERIFIED). |

## 6. Independent review findings K-1…K-10 (04-review §K) and remediation round 1

Source: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) (REMEDIATE; 2026-11-29; reviewed commit `dc79de1`). The severities are the reviewer's. "Remediated (R1)" means the DOC-001-R1 commit contains a change addressing the finding. That alone did not close it (root `CLAUDE.md` §4). The remediation detail is in [05-remediation.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md).

**Update at DOC-001 acceptance (2026-11-30).** The independent delta review ([04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md) §D) reproduced evidence at `98f7bc5`. It found K-1…K-3 and K-5…K-10 **CLOSED**, and K-4 **PROPOSED_CARRY_FORWARD**. The owner accepted DOC-001 with those closures and the K-4 carry-forward ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8). The "State" column below now shows that result.

| ID | Sev. | Finding (short) | R1 action | State |
|---|---|---|---|---|
| K-1 | MEDIUM | Decision register overstates completeness; IR-07 shown as "Supplied" | Register §6 gap table; §0 correction; IR-07 → PARTIALLY_REMEDIATED; carry-forward to C-03/C-18 | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-2 | MEDIUM | Mandate §64A.F has no owning C-task | Roadmap §9 allocates all 40 items (PROPOSED) | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-3 | MEDIUM | HANDOVER §12 misstates STATE-004 | HANDOVER §12 quotes STATE-004 exactly; C-03a model listed as an owner decision; OD-UXM-23 note | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-4 | LOW | Programme not discoverable from the reading order | Gap recorded in HANDOVER §0 and §10; instructions must name paths until GA-01…03 | **OPEN — approved carry-forward** (delta review: PROPOSED_CARRY_FORWARD). The gap persists until GA-01…03 are implemented in the governance index update. **GOV-001: addressed.** GA-01…03 implemented on branch `docs/AIX-UI-MASTER-001-GOV-001`; discoverability verified in both directions ([03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md)). Effective on `main` only after merge; final closure pending independent review **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED** on acceptance; **effective on protected `main` only upon merge** of GOV-001. |
| K-5 | LOW | F05 and F07 understated | F05/F07 → LOW; F07 text corrected | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-6 | LOW | OD-UXM-01 matrix Owner "—" | Row corrected; resolution / authority / approval distinguished | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-7 | LOW | No `03-evidence.md` | Review preserved as `04-review.md`; `03-evidence.md` created | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-8 | INFO | §J.1/§J.3 C-11/C-13 discrepancy resolved silently; G-01, R-01 and "Source requirement" dropped | Roadmap §4.1 disclosure; §5 restored | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-9 | INFO | No UXM-01…08 → C-task mapping | Roadmap §10 | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-10 | INFO | HANDOVER lists "GA-01…GA-08" | HANDOVER §11 and §14 list GA-01…GA-11 with GA-04R | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |

## 7. Delta review findings R2-F01…R2-F08 (04-review-r2 §K) and owner-approved carry-forwards

Source: [04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md) (ACCEPT — READY FOR OWNER ACCEPTANCE DECISION; reviewed `98f7bc5`). The severities are the reviewer's. All are **approved carry-forwards** in the DOC-001 acceptance record. "Addressed in the acceptance record" means the recording session took the required action there; **it does not close the finding**, because closure needs independent verification. The full carry-forward register, with residual risk and acceptance implications, is [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8.

| ID | Sev. | Finding (short) | Responsible task / checkpoint | State |
|---|---|---|---|---|
| R2-F01 | LOW | Roadmap §9 row labels narrow seven §64A.F source terms (cut-offs, histories, datasets, queues, tables, simulated real-time data, controlled asset return); "40" is a counting convention (39 source terms) | **Before C-07/C-08**; preserve all original §64A.F meanings across all applicable platform contexts | OPEN — carry-forward. **GOV-001: addressed.** Roadmap §9 now has a source-term table and relabelled rows 13, 14, 24, 30–33 and 35 (row contexts are examples, not exclusions). *(Corrected at GOV-001 acceptance, review RV-04: this row previously said "13, 14, 24 and 30–35"; row 34 was not changed.)* Allocations are unchanged and the mandate is unedited. Open pending independent verification. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED**; review RV-05 (further source terms) is retained as residual coverage work (§9). |
| R2-F02 | LOW | Roadmap §9 "Contributing" column contradicts its definition in 31 of 40 rows; cycles would appear if read as dependencies (none exists in the declared dependency table) | Next roadmap documentation update | OPEN — carry-forward. **GOV-001: addressed.** "Contributing" is redefined in roadmap §9 (applied to §10): upstream inputs or downstream elaboration, verification and integration; not automatically a prerequisite. The explicit dependencies were verified acyclic (roadmap §4.1). Open pending independent verification. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED.** |
| R2-F03 | INFO | C-15's additional input OD-UXM-04 (C-01 §J.3) not disclosed in roadmap §4.1 | Next roadmap documentation update | OPEN — carry-forward. **GOV-001: addressed** (roadmap §4.1 C-15 disclosure; approved union preserved). Open pending independent verification. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED.** |
| R2-F04 | INFO | Master §57 "Identify existing documents that may eventually require an approved update" has no task | C-18 | OPEN — carry-forward. **GOV-001: C-18 ownership recorded** (roadmap §5, §10); no document amended. Stays open until C-18 produces the inventory. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **OPEN** until the C-18 inventory is completed (assignment to C-18 is not completion). |
| R2-F05 | INFO | Stale "GA-04" in roadmap §2 and in OWNER_DECISION_REGISTER §5 item 3 | Governance index update (with F09) | OPEN — carry-forward. **GOV-001: addressed** (roadmap §2 and §7; GA-04 supersession notice in PROPOSED_GOVERNANCE_AMENDMENTS Part 2). The register §5 item 3 location is not reproducible (GOV-001-F01). Open pending independent verification. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED**; no stale operative GA-04 reference remains (see GOV-001-F01). |
| R2-F06 | INFO | HANDOVER §13 acceptance gate omitted F10 | Acceptance record | Addressed in the acceptance record (HANDOVER §13 restated) — open pending verification. **GOV-001 check:** at `be6dd2f`/`9ac9bd9` the HANDOVER §13 owner-rulings gate names F10. Recorded treatment VERIFIED; not closed. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED.** |
| R2-F07 | INFO | `task.json` `openFindingIds` omitted open INFO IDs | Acceptance record and task-metadata reconciliation | Addressed in the acceptance record (`task.json` lists all open IDs) — open pending verification. **GOV-001 check:** DOC-001 `task.json` lists 15 open IDs (8 LOW, matching `open.LOW` = 8, and 7 INFO), and all 11 `carryForwardIds` are among them. Recorded treatment VERIFIED; not closed. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED**, with the documented metadata limitation (the `open` severity object has no INFO key). |
| R2-F08 | INFO | R1's "16 of 23 not reproducible" statement understated; both counts are consistent under their own methods | Record the counting-method explanation | Addressed in the acceptance record (06-acceptance §8) — open pending verification. **GOV-001 check:** 06-acceptance §8 contains the counting-method explanation. Recorded treatment VERIFIED; not closed. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** **CLOSED.** |

**DOC-001-F10 (GOV-001 check).** 06-acceptance §7 records the owner's confirmation of the R1 scope and review basis; §4 and §11 keep the provenance limitations; HANDOVER §13 at `be6dd2f` names F10. Recorded treatment VERIFIED; the finding is not closed, and the historical acceptance record is not edited. **Owner disposition (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §6):** DOC-001-F10 **CLOSED**, retaining the permanent original-source fidelity limitation.

**Process observation (not a finding).** `DOC-001-ACC-PO1`: the acceptance recording session made a read-only search of local folders outside the authorised repository before the delta review was supplied. No content was opened and nothing was modified. It is recorded in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §12.

## 8. Findings raised by GOV-001 (`AIX-UI-MASTER-001-GOV-001-F…`)

Raised by the implementing session; severities are proposed. None is an `OPEN_FINDINGS.md` row, and none blocks planning. *Written at implementation as "All are OPEN"; the owner's dispositions at GOV-001 acceptance follow the table.*

| ID | Sev. (proposed) | Finding | Proposed handling |
|---|---|---|---|
| GOV-001-F01 | INFO | **R2-F05 location not reproducible.** R2-F05 and the DOC-001 status-log line cite a stale "GA-04" in OWNER_DECISION_REGISTER §5 item 3. No such text exists there at `dc79de1`, `98f7bc5`, `be6dd2f` or `9ac9bd9`. The other cited location, roadmap §2, was stale and is corrected. | Correction recorded in the register status log (append-only). The reviewer confirms or rejects. |
| GOV-001-F02 | INFO | **`CI-FIND-001` row wording.** The `OPEN_FINDINGS.md` row is `CLOSED`, and its closure condition ("merge of the closure PR") is met: PR #25, `df18bb2`. But its text still says the state "becomes canonical only when the separately authorised closure PR merges" and that `main` (`fc2985c`) records it as OPEN. GOV-001 was not authorised to edit `OPEN_FINDINGS.md`. | Owner decides whether a register hygiene update is wanted; the state itself is correct. |
| GOV-001-F03 | LOW | **Session not fresh.** The instruction (§2) asked for a fresh session. The owner explicitly authorised continuation in the session that had first found the placeholder checksum and then saved and hashed the instruction. The session is therefore not independent of the provenance step. The auto-loaded user-level memory index was in context. It was not used as a source, and no memory was written. | Disclosed; owner-authorised. The independent review must run in a fresh context. |
| GOV-001-F04 | INFO | **Prompt not in the source manifest.** `prompts/AIX-UI-MASTER-001-GOV-001.md` is byte-identical to the owner-confirmed file (SHA-256 `3a265bd0…785663`), but `SOURCE_MANIFEST.sha256` was not an authorised path, so the manifest does not cover it. Its hash is recorded in README §4 and in DOCUMENT_REGISTER §4c. | A later authorised task may add it to the manifest. |
| GOV-001-F05 | LOW | **OD-UXM-20 remainder.** Beyond `CURRENT_STATE.md`, V2-SHELL-01 is not reflected in `docs/04_ui/README.md` (whose Status and Contents predate UI V2), `MODULE_STATUS.md` or the tasks README. GA-02 authorised only the programme entry. | OD-UXM-20 stays OPEN; a separately authorised reconciliation. |
| GOV-001-F06 | INFO | **Baseline and naming notes.** (a) `CURRENT_STATE.md` `baseline_commit` stays `f35ae84`, although `2e15878` and `d4103ec` are later accepted non-governance commits. This is recorded, not resolved (CURRENT_STATE §2). (b) `DOCUMENT_REGISTER.md`'s own `document_id` is `GOV-001`. It is unrelated to task `AIX-UI-MASTER-001-GOV-001`; always use the full task ID. | Human decision on (a); (b) needs no action. |

**Owner dispositions at GOV-001 acceptance (2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §7).** The table above keeps its implementation-time wording.

| ID | Owner disposition | Resolution owner / checkpoint |
|---|---|---|
| `AIX-UI-MASTER-001-GOV-001-F01` | **CLOSED with explanation.** The original R2-F05 location ("register §5 item 3") was ambiguous and cannot be established conclusively. OWNER_DECISION_REGISTER §5 item 3 never contained "GA-04"; an INFERRED alternative is the FINDINGS_REGISTER §5 DOC-001-F02 row at `98f7bc5`. No historical evidence is invented ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md) §L). | — |
| `AIX-UI-MASTER-001-GOV-001-F02` | **CARRY FORWARD.** The `CI-FIND-001` register state is correctly CLOSED; its preparation-time wording needs future register maintenance. `OPEN_FINDINGS.md` is not modified now. | A future task naming `OPEN_FINDINGS.md` |
| `AIX-UI-MASTER-001-GOV-001-F03` | **Accepted as a bounded deviation** (owner-authorised implementation-session continuation). No permanent fresh-session exception. | — |
| `AIX-UI-MASTER-001-GOV-001-F04` | **CARRY FORWARD.** The instruction checksum is independently verified; the file is not in `SOURCE_MANIFEST.sha256`. Manifest coverage needs separate authorisation; the manifest is not modified now. | A future task naming the manifest |
| `AIX-UI-MASTER-001-GOV-001-F05` | **OPEN.** The remaining OD-UXM-20 reconciliation is carried forward. | OD-UXM-20 reconciliation task |
| `AIX-UI-MASTER-001-GOV-001-F06` | (a) **`baseline_commit` `f35ae84` retained** by owner direction; full `CURRENT_STATE.md` re-verification deferred to a separately authorised checkpoint. (b) Full document and task identifiers are used where needed to avoid naming ambiguity. | Separately authorised re-verification |

## 9. Independent review findings (`AIX-UI-MASTER-001-GOV-001-RV-…`; [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md) §O)

Raised by the independent review of `edebc64`; severities are the reviewer's. None is an `OPEN_FINDINGS.md` row, and none blocked acceptance. Dispositions are the owner's (GOV-001 acceptance, 2026-11-30; [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md) §8–§9). **Corrections marked "corrected" were made in the acceptance-record commit under owner authorisation and have not been independently reviewed.**

| ID | Sev. | Finding (short) | Owner disposition |
|---|---|---|---|
| RV-01 | LOW | Two process incidents not recorded in the committed GOV-001 records: (1) an attempted `git ls-remote` outside the authorised Git operations, blocked before execution; (2) a temporary file written outside the authorised session scratchpad, reportedly deleted | **Recorded; not ratified.** Acceptance of the documentation work does not legitimise either action. (1) is reported, not reproducible from committed records; for (2) the location, content and deletion remain **UNVERIFIED**. No unauthorised directory was inspected. |
| RV-02 | LOW | `CURRENT_STATE.md` §2 called `48b9478` "the last UI commit" | **Corrected**: `48b9478` is the last legacy authenticated-UI commit (Phase 2T); `d4103ec` (`V2-SHELL-01`) is the latest accepted UI implementation. `baseline_commit` unchanged. |
| RV-03 | LOW | 03-evidence §5 left five validation results outside the repository | **Resolved by preservation**: the independently reproduced results are in [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/04-review.md) §N. The original 03-evidence is unchanged; the implementation session's own outputs are **not** recovered. |
| RV-04 | INFO | R2-F01 row cited rows "30–35" | **Corrected** (§7 R2-F01 row: 13, 14, 24, 30–33 and 35). |
| RV-05 | INFO | Further §64A.F terms narrowed in row labels: imports and exports (rows 6, 7), business days (11), contractual fees (19), interrupted sessions (36) | **CARRY FORWARD.** All original meanings are preserved and are not narrowed to the current examples. Verification **before C-07/C-08 and during C-17**. The roadmap is not redesigned in this checkpoint. |
| RV-06 | INFO | DOCUMENT_REGISTER §4c Baseline Commit / Last Reviewed metadata | **Corrected**: the GOV-001 instruction row distinguishes its source baseline (`9ac9bd9`) from the commit at which the file and its registration were verified (`edebc64`); the programme rows cite the independent review at `edebc64` as Last Reviewed evidence, without content acceptance. |
| RV-07 | INFO | GOV-001 REVIEW_REQUIRED markers would go stale | **Corrected** in the authorised files: owner accepted; publication and merge pending; not yet effective on protected `main`. Wave 00 and programme architecture statuses unchanged. |
| RV-08 | INFO | PROPOSED_GOVERNANCE_AMENDMENTS metadata said "(none applied)" | **Corrected**: front matter and Part 3 record GA-01…03 implementation accepted, effective on `main` only after merge; historical proposals preserved. |
| RV-09 | INFO | No repository record of the PR #26 publication authorisation or hosted CI | **CARRY FORWARD** under OD-UXM-20. V2-SHELL-01 acceptance records are not rewritten. Future reconciliation distinguishes Git-verified history, hosted-CI evidence and owner-authorisation evidence. |

## 10. Findings raised by C-03a (`AIX-UI-MASTER-001-C03A-F01…F19`)

Raised by task `AIX-UI-MASTER-001-C03A` (Licence Scope and Charter requirements discovery, 2026-11-30). Severities are planner-proposed. None is an `OPEN_FINDINGS.md` row; promotion is a human decision. All are **OPEN** pending independent review and owner disposition. Full analysis, options and authorities: [C-03a report](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) §T. Record IDs refer to the [Licence](registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md) and [Charter](registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md) registries.

| ID | Sev. (proposed) | Finding (short) | Evidence | Blocks | Proposed handling / owner |
|---|---|---|---|---|---|
| C03A-F01 | MEDIUM | Charter names a liquidity provider ("Binance") in §13, §20.1, §21 item 5 and §23. Doc 00 §7, §7.5 and §7A say no provider is named, approved or assumed | CHT-0121, 0147, 0151, 0165 vs LIC-0117, 0158, 0166 | Copy; venue screens | Apply Doc 00 for planning; OD-UXM-26 |
| C03A-F02 | MEDIUM | Charter §21 item 9 and §22 item 5 qualify internal-matching and client-to-client matching prohibitions with "in MVP". They are permanent in every environment (Doc 00 §7.7, §1.D.4; Charter §6.3, §10.2A) | CHT-0153, 0157 vs LIC-0035, 0162; CHT-0033, 0083 | Misreading risk | Apply the permanent prohibition; OD-UXM-26 |
| C03A-F03 | LOW | Charter §22 items 6 and 8 state MYR pairs and algorithmic stablecoins as "disabled" without the "where currently prohibited" qualifier that Doc 00 §8.1/§20.6 and Charter §6.5/§10.2B carry | CHT-0158 vs LIC-0184, 0187, 0529 | Registry wording | Use Doc 00 wording exactly; OD-UXM-26 |
| C03A-F04 | LOW | Charter §22 item 10 "Self-custody wallet is disabled unless separately approved" vs Doc 00 §20.6 NO BUILD with no path | CHT-0160 vs LIC-0192, 0529, 0107 | None | Treat as product-scope prohibition; OD-UXM-26 |
| C03A-F05 | LOW | Charter §10.2C classes "Executable price target request" under production-gated, build authorised; Doc 00 §9.2 classes it as STANDING / PROHIBITED_PERMANENT. An alert-only PTR is permitted (Doc 00 §10.6 item 18) | CHT-0087 vs LIC-0224, 0191, 0324 | Planning | Treat executable PTR as standing; OD-UXM-26 |
| C03A-F06 | LOW | Charter §6.1 item 3 and §14 keep the v1.3 quote-and-confirm Spot flow without a "superseded" note; Doc 00 §7.3, §10.1 item 6 and §15 make Model A normative | CHT-0030, 0122 vs LIC-0129, 0253, 0314 | C-05, C-12 | Follow Model A; OD-UXM-26 |
| C03A-F07 | INFO | Doc 00 §1.E permits non-mock DEMO execution "unless the applicable environment design explicitly permits otherwise"; Charter §26.1 is mock/synthetic/non-live only | LIC-0043 vs CHT-0171 | None | Apply the stricter reading |
| C03A-F08 | MEDIUM | Environment scope of "disabled" depth execution: Doc 00 §7.2, §7.4, §10.6 and §12.3 item 13 say non-clickable; Doc 00 §20.1 and Charter §10.2C say BUILD behind a product gate / AVAILABLE in non-production | LIC-0128, 0135, 0321, 0438 vs LIC-0517, CHT-0086 | C-13; synthetic UI | Non-clickable in all programme UI until interpreted; appended to OD-UXM-18 |
| C03A-F09 | LOW | Doc 00 §8 lead-in "must not be developed or activated unless separately approved by management and regulator" reads as an approval path, which the standing and product-scope classes do not have | LIC-0172 vs LIC-0107, 0162 | None | Standing classes govern; OD-UXM-26 |
| C03A-F10 | LOW | Source of funds: Doc 00 §10.2 item 9 "where required" vs §16 `source_of_funds_required = true` (Charter §8 rule 4) | LIC-0265 vs LIC-0506; CHT-0042 | C-07 | C-07 records both; owner/compliance clarify |
| C03A-F11 | INFO | Stale references: Doc 00 §17 "Charter v1.5"; §25.1 v1.5-era targets; §18 "Do not use Claude Sonnet yet"; Charter §16.2 milestone statuses; Charter §28 model roles vs STATE-004; DEC-013 clause 3 "thirteen" activation conditions (Doc 00 v1.6 §21 lists 14) | LIC-0509, 0565, 0511; CHT-0136, 0185, 0186 | None | C-18 inventory (R2-F04); OD-UXM-23 |
| C03A-F12 | MEDIUM | Charter approval authorities unnamed or outstanding: governance roles "To be named" (incl. Product Owner "user journey approval"); RACI not located; six §16.4 sign-offs outstanding; §16.5 "formal approval" authority not named; MLRO review of AI-generated licence-gate/Travel Rule logic | CHT-0134, 0138, 0140, 0141, 0188; LIC-0234 | Acceptance of C-12/C-15 outputs | OD-UXM-25 |
| C03A-F13 | INFO | Role Matrix §27 lead-in "must not exist in MVP" vs rule 1 "must not exist in any environment" (supporting evidence for N-02) | Role Matrix v1.3 L1112, L1171 | Exchange permissions | C-03e; OD-UXM-19 |
| C03A-F14 | INFO | Charter §15.0 item 3 places session handovers in `00_project_state/`; the programme handover lives in `docs/04_ui/ux-master/HANDOVER.md` under GA-04R | CHT-0125 | None | Record; C-18 |
| C03A-F15 | INFO | Records written before PR #28 still say GOV-001 publication is pending (`CURRENT_STATE.md` §8; DOCUMENT_REGISTER §4c, UI README and programme README markers). C-03a is not authorised to edit them | `CURRENT_STATE.md` L99 | None | Next authorised governance checkpoint |
| C03A-F16 | INFO | `feature_public_market_pair_listing` appears only in the Doc 00 §9.2 value list (L1006), not in its class table (L993–999) | ARC-00 L993–1025 | None | C-06 |
| C03A-F17 | INFO | Charter §12A.6 lists SUR-01 both as extending into the Exchange domain and as an MB-domain module barred from calling EXO-01 | CHT-0117, 0119 | None | C-06 boundary detail |
| C03A-F18 | LOW | Charter §20.3 "confirm whether LFSA notification or approval is required" vs §29 `outsourcing_cloud_regulatory_notification = required` | CHT-0149 vs CHT-0192 | None | C-02a |
| C03A-F19 | LOW | Whether Charter §15.3 (no coding before a reviewed blueprint), §16.2 (budget/timeline before implementation), §16.3 (RACI) and §28.5 (MLRO review) apply to frontend-only synthetic implementation waves is NOT_STATED_IN_SOURCE | CHT-0133, 0135, 0138, 0188; LIC-0510 | Wave 01 authorisation | OD-UXM-24 |

**Counts (19):** 0 BLOCKER; 0 HIGH; 4 MEDIUM (F01, F02, F08, F12); 8 LOW (F03, F04, F05, F06, F09, F10, F18, F19); 7 INFO (F07, F11, F13, F14, F15, F16, F17).

## 11. Prior findings reassessed by C-03a (2026-11-30; not independently reviewed)

Earlier rows in §2–§4 keep their C-01 status text. This section adds the C-03a assessment; it changes no earlier row. Details: [C-03a report](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) §U.

| Finding | C-03a assessment | Basis (records) | Remaining gap / owner |
|---|---|---|---|
| N-01 | **VERIFIED** (literal conflict: §12.3 items 1, 9, 14; item 13 open, F08) | LIC-0426, 0434, 0439, 0438, 0517 | Interpretation; OD-UXM-18 |
| N-02 | **PARTIALLY_VERIFIED** (literal tension exists inside the Role Matrix; Doc 00 gives an MB-boundary meaning to the equivalent flags and identifiers only) | LIC-0223, 0240, 0241, 0541 | C-03e, C-04; OD-UXM-19 |
| N-03 | **VERIFIED** (v1.6 carve-outs present; D-3 closure "left to the owner's own decision record"; none exists) | LIC-0177…0179, 0184, 0187, 0403, 0404 | Owner record; OD-UXM-21, OD-UXM-26 |
| N-04 | **PARTIALLY_VERIFIED** (v1.6 adds express independent-ownership wording; D-1 open) | LIC-0019…0024; CHT-0008, 0009 | D-1; OD-UXM-22 |
| N-06 | Consistent: Doc 00 §21A rule 3 uses "Exchange Trader" illustratively | LIC-0541 | C-03e |
| N-09 | **VERIFIED** | LIC-0547 | — |
| N-10 | **VERIFIED and extended** (Charter §28 and Doc 00 §18 give differing model guidance; F11) | CHT-0185, 0186; LIC-0511 | OD-UXM-23 |
| N-15 | **VERIFIED** | LIC-0008, 0053 | — |
| Y-4 | **VERIFIED** | LIC-0053, 0562; CHT-0177 | C-02a, C-15 |
| Y-5 | **VERIFIED** | LIC-0553 | C-02a |
| Y-6 | **PARTIALLY_VERIFIED** (Doc 00 qualifiers verified; Module Index not read) | LIC-0184, 0187 | C-03f/C-06 |
| Y-9 | **VERIFIED** (Charter §9 blocking dependency) | CHT-0043…0075 | DEC-015 Round-4 |
| Y-11 | **PARTIALLY_VERIFIED** (source part: threshold `to_be_defined`; VASP owner not stated) | LIC-0289…0303, 0507 | C-02a, C-06 |
| Y-12 | **PARTIALLY_VERIFIED** (Doc 00 and Charter undefined values; System Rules §30 not read) | LIC-0161, 0507; CHT-0068, 0075 | C-03c, C-08 |
| Y-14 | **PARTIALLY_VERIFIED** (Doc 00 gate 10 and checkout exposure; IMP-02 not read) | LIC-0524, 0564 | C-06 |
| Y-15 | **PARTIALLY_VERIFIED** (R5-Q1/Q2 open; WF-30 not read) | LIC-0481, 0523, 0560 | C-03d, C-08 |
| Y-16 | **PARTIALLY_VERIFIED** (temporal rule verified; newer guideline UNVERIFIED) | LIC-0547…0549 | C-02a |
| Y-18 | **VERIFIED** (still unread) | LIC-0565; CHT-0169 | C-03f |
| IR-01 | **PARTIALLY_REMEDIATED** (ARC-00 and ARC-01 read in full); **not closed** (masters 02–11, blueprints, UI documents) | report §E | C-03b…f, C-06, C-10 |
| IR-07 | Remains PARTIALLY_REMEDIATED (C-03a supplied source positions for 13 entries and full attributes for OD-UXM-24…26) | ODR §7, §8 | C-03b…f, C-18 |
| IR-08 | **VERIFIED** as supported by source | LIC-0060; CHT-0126 | C-08, C-15 |
| IR-09 | **VERIFIED** as supported by source | LIC-0053, 0536 | C-15 |
| GOV-001 carry-forwards (F02, F04, F05, F06, RV-05, RV-09, R2-F04) | Unchanged. RV-05 meanings preserved (report §R) | — | As recorded |

`OPEN_FINDINGS.md` is unchanged and no entry in it is closed.

## 12. Independent review findings `AIX-UI-MASTER-001-C03A-RV-01…RV-12` and remediation round R1 (appended 2026-12-01)

Source: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md) §AC (review of `6e77106`). Remediation: [05-remediation.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md); evidence and change ledger: [05-remediation-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md). **No finding is closed.** "REMEDIATED / INDEPENDENT_VERIFICATION_PENDING" means the remediating session made the correction and an independent fresh-context review must verify it. The original findings F01…F19 (§10) and reassessments (§11) are preserved unchanged.

| ID | Original severity | Required remediation | Actual correction or retained limitation | Affected records | Source evidence | Remaining dependencies | Proposed disposition | Independent verification | Status |
|---|---|---|---|---|---|---|---|---|---|
| RV-01 | MEDIUM | Complete the prohibition inventory (owner chose the comprehensive option) | 15 new groups P41–P55; 110 unmapped PROHIBITED records (85 non-restatement + 25 restatements) mapped; 247/247 PROHIBITED records now mapped; settlement/FX conditions written into CHT-0061, -0062, -0072 | report §L.1–§L.4 | ARC-00 §7A L821, §8A L934, §10.2 L1096–1098, §10.4 L1153–1154, §7.2 L636, §12.1 L1408; ARC-01 §9.4 L512–513, §9.5 L544, §11.5 L798–800, §22 L1453 | C-16 executable tests | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-02 | MEDIUM | Negative-test intent for every non-restatement PROHIBITED record | all 186 PROHIBITED records whose intent was "UNRESOLVED — C-16" or "—" filled (110 non-restatement, matching the review's 110; 76 restatements, traced through their group and primary); new LIC-0574 also given one (187 field edits); P7, P14, P15, P18, P20, P27, P33, P34, P40 group intents filled; all PROPOSED | registers field F (marked `R1 (RV-02)`) | Per record | C-16 | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-03 | MEDIUM | Correct production-scoped environment fields | 87 records inspected (84 keyword candidates plus 3 from a broader follow-up search; the review's 46 + 17 selection method was not stated and was not exactly reproduced); 47 corrected, 38 retained, 2 left unchanged pending F08 | 05-remediation-evidence §H | Per record | OD-UXM-18 (F08) | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-04 | MEDIUM | Record missed conflicts (a, b); notes (c, d) | (a) C03A-F10 extended; LIC-0573, LIC-0574 added; LIC-0301, -0303 flagged; NR-022 rationale corrected. (b) C03A-F05 extended (intra-ARC-00); LIC-0224, -0394 flagged. (c) C03A-F17 extended (ARC-00 L1696, L2415; LIC-0490). (d) C03A-F04 extended (ARC-01 L434; CHT-0044). (a) and (b) appended to OD-UXM-26 | as listed | ARC-00 §10.4 L1160, L1162; §16 L1963–1964; §9.2 L996; §11.2 L1331–1334; §8A L915; §12E.4 L1696; §25 L2415; ARC-01 L434 | OD-UXM-26; C-02a | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-05 | LOW | CHT-0159 relationship | RESTATES → CROSS-DOC; normalised wording separates the MB route from Exchange; approval-condition difference recorded, unresolved | CHT-0159 | ARC-01 L1443; ARC-00 L841 | Owner (OD-UXM-26 coverage) | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-06 | LOW | Summary wording | N-01 wording corrected (item 1 literal; items 9, 14 inferred and conditional); "Binance" five occurrences on five lines across four records; OD-UXM-18 clarification appended (ODR §9); N-01 clarification below | report §A, §M, §U; ODR §9 | ARC-00 L1435–1448; ARC-01 L1073, L1370, L1410, L1468, L1479 | OD-UXM-18 | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-07 | LOW | Split LIC-0265, -0416, -0454 | LIC-0265 → SoF (+ LIC-0575 SoW); LIC-0416 → client status (+ LIC-0576 AML); LIC-0454 → item 12 (+ LIC-0577 item 11 approval gate, PRIMARY). LIC-0531, -0564, -0168 per-condition atomisation carried to C-05/C-16 | as listed | ARC-00 L1101–1102, L1419–1420, L1480–1481 | C-05, C-16 | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-08 | LOW | Revert or ratify front-matter edit | Owner directed reversal; `baseline_commit: 9ac9bd9` restored in ODR, this register and CONTINUATION_ROADMAP; baseline recorded by append (ODR §9) | — | `git show 2b582da:<path>` | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-09 | INFO | One counting terminology | Terms defined (heading units 121/106; records plus non-requirement units 612/213; atomic records ≠ unique obligations; mechanical ≠ semantic verification) in report §Y and register §3 | — | — | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-10 | INFO | Classification alignment | LIC-0510 PROHIBITED → RECOMMENDED ("should"); LIC-0501…0503 INFORMATIONAL → MANDATORY (same form as ARC-01 §24); LIC-0004 binding sentence split to LIC-0578 (MANDATORY, RESTATES §21 rule 3) | as listed | ARC-00 L92–96, L1803, L2043; ARC-01 L1494 | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-11 | INFO | Evidence limitation (generator, instruction durability) | Retained. GA-07 deferred by the owner. The original generator is not recovered or reproduced. The original execution instruction fidelity limitation is retained. The R1 instruction and the review are preserved in the task record | — | — | GA-07 (deferred) | Retain as disclosed limitation | Not applicable | DISCLOSED_LIMITATION |
| RV-12 | INFO | Disclosure of sectioned governance reads | Retained; impact as assessed by the review (no resulting error found). The first implementation and first review did not complete full governance reading; the next review must | — | — | Next review | Retain as disclosed limitation | Not applicable | DISCLOSED_LIMITATION |

**N-01 clarification (supersedes the "literal conflict: §12.3 items 1, 9, 14" wording in §11; R1, RV-06):** item 1 is a confirmed literal conflict; items 9 and 14 are inferred design conflicts, conditional on the synthetic ledger or clock running in browser code. N-01 stays VERIFIED as a finding; OD-UXM-18 stays OPEN.

**F01 clarification (R1, RV-06):** "Binance" occurs five times in ARC-01 v1.6, on five lines (L1073, L1370, L1410, L1468, L1479), across four records (CHT-0121, -0147, -0151, -0165).

## 13. Independent review R2 findings `C03A-R2-F01…R2-F11` and remediation round R2 (appended 2026-12-02)

Source: [04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md) (review of `0828473`). Remediation: [05-remediation-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md); evidence, change ledger and continuation ledger: [05-remediation-r2-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-evidence.md). **No finding is closed.** "REMEDIATED" means the remediating session made and validated the correction; it is the session's own work and is **not independently verified**.

| ID | Severity | Required remediation | Actual correction | Affected records | Source evidence | Remaining dependencies | Proposed disposition | Independent verification | Status |
|---|---|---|---|---|---|---|---|---|---|
| R2-F01 | MEDIUM | Disposition for every record still on the R-CTRL default; correct production-scoped and gated values | All 775 records assessed individually (not only the 351); ledger [C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md): 691 VERIFIED_RETAIN, 72 CORRECTED, 12 UNRESOLVED_SOURCE_CONFLICT; of the 351: 318 / 28 / 5. §13-named records corrected (LIC-0080, -0112, -0169, -0215, -0218, -0234, -0400, -0557, -0558, -0561; CHT-0025, -0035) | 84 records with changed E values (register field E, marked R2) | ARC-00 §1.E, §11B, §12A, §20, §21, §21A, §23, §24; ARC-01 §22, §26 | OD-UXM-18, OD-UXM-26 | Close after verification | Required (whole ledger) | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F02 | MEDIUM | Restore LIC-0216 to every environment; keep the synthetic carve-out separate | LIC-0216 restored to every environment (fail closed); synthetic classification recorded as a separate carve-out; LIC-0462 and -0464 verified consistent; LIC-0465 corrected to state both halves of L1518 | LIC-0216, -0462, -0464, -0465 | ARC-00 L1510, L1516, L1518; §21A rules 2, 5 | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F03 | LOW | One uniform F08 marker, linked to OD-UXM-18 | Uniform environment, activation, synthetic-demo and Finding values on 9 records; element-level marker on 4 more; LP depth distinguished from Exchange depth; no non-production exception inferred | LIC-0128, -0135, -0217, -0321, -0393, -0438, -0517, -0556; CHT-0086; element: LIC-0159, -0320, -0397; CHT-0162 | ARC-00 L641, L1197, L1447, L2142; ARC-01 L705–706 | OD-UXM-18 (OPEN) | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F04 | LOW | Widen LIC-0224 intent and mapping; tighten LIC-0205 | LIC-0224 intent covers all five STANDING flags and is mapped to P5, P7, P10, P24, P25; LIC-0205 intent states the PRODUCTION refusal, the non-production allowance and the MB-boundary identifiers | LIC-0224, LIC-0205 | ARC-00 L996, L873 | C-16 | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F05 | LOW | Reassess CHT-0159; OD-UXM-26 coverage | Environment stated per part (a)/(b)/(c); classification CONDITIONAL retained with reason; not split; OD-UXM-26 scope extended (owner-approved) | CHT-0159 | ARC-01 L1443; ARC-00 L841 | OD-UXM-26 (OPEN) | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F06 | LOW | LIC-0169 references L816 and LIC-0168 | Supporting references L816, L934 and LIC-0168 added to field A; environment and activation corrected (R2-F01) | LIC-0169 | ARC-00 L816, L821, L934 | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F07 | INFO | Map LIC-0226 beyond P12 | Mapped to P12, P13, P15–P19; intent widened | LIC-0226 | ARC-00 L998–999 | C-16 | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F08 | INFO | CHT-0167/CHT-0168 boundary at ARC-01 L1525 | CHT-0167 now L1510–1524; CHT-0168 now L1525–1529; extracts regenerated from source; 197/197 quotations re-validated | CHT-0167, CHT-0168 | ARC-01 L1510–1529 | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F09 | INFO | LIC-0488 non-activation sentence | Normalised text now states "No capability in this table is activated in production by this document" | LIC-0488 | ARC-00 L1686 | None | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F10 | INFO | Correct stale HANDOVER statements | HANDOVER decision totals (26 / 1 / 25), commit history, review status and outstanding requirements corrected; CURRENT_STATE not modified (F15) | — | ODR heading and status count; `git log` | F15 (CURRENT_STATE) | Close after verification | Required | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| R2-F11 | INFO | Owner adjudication of GA-04R ambiguity and task-file naming | Bounded owner adjudication recorded (R2 instruction §7; ODR §10): C-03a only; not a GA-04R or tasks-README amendment; GA-07 deferred | — | R2 instruction §7 | None | Record only | Not applicable | OWNER_ADJUDICATED (bounded) |

**RV-01…RV-12 after R2.** The review R2 disposition matrix (review §AE) is preserved here unchanged; the R2 column states only what R2 did.

| Finding | Review R2 disposition (preserved) | R2 action | Status |
|---|---|---|---|
| RV-01 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-02 | VERIFIED_REMEDIATED, with LOW residual (R2-F04) | Residual corrected (R2-F04, R2-F07) | Residual REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-03 | PARTIALLY_REMEDIATED (R2-F01, R2-F02, R2-F03) | Corrected through R2-F01…F03 | REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-04 | VERIFIED_REMEDIATED | F05 sweep added LIC-0191, -0394, CHT-0087 markers | Independently verified (R1 part); R2 additions pending verification |
| RV-05 | REMEDIATED_WITH_RESIDUAL (R2-F05) | Residual corrected (R2-F05) | Residual REMEDIATED / INDEPENDENT_VERIFICATION_PENDING |
| RV-06 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-07 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-08 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-09 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-10 | VERIFIED_REMEDIATED | None | Independently verified by review R2 |
| RV-11 | RETAINED_LIMITATION | None | DISCLOSED_LIMITATION |
| RV-12 | RETAINED_LIMITATION | None; review R2's completed governance reading found no classification or scope error caused by the earlier reading omissions | DISCLOSED_LIMITATION |

`OPEN_FINDINGS.md` is unchanged and no entry in it is closed.

## 14. Independent review R3 findings and owner dispositions at C-03a acceptance (appended 2026-12-03)

Sources: [04-review-r3.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md) (review of `47e75ea`; ACCEPT — READY FOR OWNER ACCEPTANCE DECISION; R3 findings 0 BLOCKER, 0 HIGH, 0 MEDIUM, 3 LOW, 2 INFO) and the owner's acceptance, [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md). Earlier rows in §10–§13 are preserved unchanged; the statuses below supersede their status columns from this date. IDs are prefixed `AIX-UI-MASTER-001-C03A-`.

### 14.1 R3 findings

| ID | Sev. | Finding (short) | Owner decision | Consumption gate | Status |
|---|---|---|---|---|---|
| R3-F01 | LOW | 46 records whose requirement is an experience obligation carry the "No direct UI implication" attribute D lead. Affected: LIC-0120–0123, 0135, 0143, 0217, 0255, 0308, 0321, 0370, 0373–0381, 0383–0389, 0391–0393, 0429, 0432, 0433, 0435–0438, 0517; CHT-0073, 0086, 0092–0095, 0097, 0166 | Correct at the next authorised registry-edit checkpoint | Before affected experience, field or interaction specifications rely on the attributes (relevant consumers include C-07, C-11, C-13, C-14) | **OPEN / NONBLOCKING** |
| R3-F02 | LOW | CHT-0159 Build, Synthetic demo and External demo fields carry one Exchange template and over-permit the Money Broking route | Correct per part; the MB route must not inherit securities Exchange permissions; OD-UXM-26 stays OPEN | Before C-15 or any earlier dependent specification relies on those attributes | **OPEN / NONBLOCKING** |
| R3-F03 | LOW | LIC-0320 compound record: one permanent-prohibition profile covers items of different character | Distinguish the permanent prohibitions, the permitted indicative depth display and the conditional LP execution-reference recording obligation | Before affected module, workflow, simulation or test specifications rely on the compound profile | **OPEN / NONBLOCKING** |
| R3-F04 | INFO | Count statements imprecise. Clarified: of the 51-record sweep list, 48 CORRECTED and 3 UNRESOLVED_SOURCE_CONFLICT; 7 further readiness corrections (LIC-0044…0049, 0053); 81 records with a changed field E; 84 CORRECTED plus UNRESOLVED_SOURCE_CONFLICT dispositions; 3 element-level records changed only in field F (LIC-0320, 0397, CHT-0162) | Record; preserve historical evidence unchanged; no substantive remediation | — | **RECORDED** (not declared closed) |
| R3-F05 | INFO | 428 ledger rows (as reported) give only a line citation as rationale; template residue in LIC-0562 and LIC-0043. R3 reassessed the dispositions and found no material defect | Retain as disclosed limitation; no remediation required for acceptance | — | **RETAINED_LIMITATION** |

None of these corrections was made at acceptance.

### 14.2 RV-01…RV-12 dispositions (owner-approved; R3 §AB)

| ID | Orig. sev. | Disposition | Residual or dependency | Status |
|---|---|---|---|---|
| RV-01 | MEDIUM | VERIFIED_REMEDIATED | — | CLOSED |
| RV-02 | MEDIUM | VERIFIED_REMEDIATED | Intents stay PROPOSED; C-16 | CLOSED |
| RV-03 | MEDIUM | VERIFIED_REMEDIATED_WITH_NONBLOCKING_RESIDUAL | R3-F02, R3-F03 | NOT FULLY RESOLVED; carried forward |
| RV-04 | MEDIUM | VERIFIED_REMEDIATED | OD-UXM-26 OPEN; source conflicts not closed | CLOSED (extraction defect) |
| RV-05 | LOW | VERIFIED_REMEDIATED_WITH_NONBLOCKING_RESIDUAL | R3-F02 | NOT FULLY RESOLVED; carried forward |
| RV-06 | LOW | VERIFIED_REMEDIATED | — | CLOSED |
| RV-07 | LOW | VERIFIED_REMEDIATED | Atomisation carried to C-05 / C-16 | CLOSED |
| RV-08 | LOW | VERIFIED_REMEDIATED | — | CLOSED |
| RV-09 | INFO | VERIFIED_REMEDIATED | — | CLOSED |
| RV-10 | INFO | VERIFIED_REMEDIATED | — | CLOSED |
| RV-11 | INFO | RETAINED_LIMITATION | Generator not preserved; instruction fidelity; GA-07 deferred | DISCLOSED_LIMITATION |
| RV-12 | INFO | RETAINED_LIMITATION | Earlier reading deviations; not represented as compliant | DISCLOSED_LIMITATION |

### 14.3 R2-F01…R2-F11 dispositions (owner-approved; R3 §AC)

| ID | Orig. sev. | Disposition | Residual or dependency | Status |
|---|---|---|---|---|
| R2-F01 | MEDIUM | VERIFIED_REMEDIATED_WITH_NONBLOCKING_RESIDUAL | R3-F02…F05 | NOT FULLY RESOLVED; carried forward |
| R2-F02 | MEDIUM | VERIFIED_REMEDIATED | — | CLOSED |
| R2-F03 | LOW | VERIFIED_REMEDIATED | OD-UXM-18 OPEN (C-03a F08) | CLOSED (marker defect) |
| R2-F04 | LOW | VERIFIED_REMEDIATED | Test design C-16 | CLOSED |
| R2-F05 | LOW | VERIFIED_REMEDIATED_WITH_NONBLOCKING_RESIDUAL | R3-F02; OD-UXM-26 OPEN | NOT FULLY RESOLVED; carried forward |
| R2-F06 | LOW | VERIFIED_REMEDIATED | C-02a (regulatory text) | CLOSED |
| R2-F07 | INFO | VERIFIED_REMEDIATED | — | CLOSED |
| R2-F08 | INFO | VERIFIED_REMEDIATED | — | CLOSED |
| R2-F09 | INFO | VERIFIED_REMEDIATED | — | CLOSED |
| R2-F10 | INFO | VERIFIED_REMEDIATED | F15 (`CURRENT_STATE.md`) carried forward | CLOSED |
| R2-F11 | INFO | OWNER_ADJUDICATED (C-03a only) | GA-07 deferred; no governance amendment | OWNER_ADJUDICATED (not marked resolved) |

### 14.4 Open totals and carried-forward items

- **Closed at acceptance (16):** RV-01, -02, -04, -06…-10; R2-F02, -F03, -F04, -F06…-F10.
- **Not closed (31):** BLOCKER 0; HIGH 0; **MEDIUM 6** (F01, F02, F08, F12, RV-03, R2-F01); **LOW 13** (F03, F04, F05, F06, F09, F10, F18, F19, RV-05, R2-F05, R3-F01, R3-F02, R3-F03); **INFO 12** (F07, F11, F13, F14, F15, F16, F17, RV-11, RV-12, R2-F11, R3-F04, R3-F05). Severities are as recorded; none is re-graded. RV-03 and R2-F01 are counted because they are not marked fully resolved; R3 reports no remaining MEDIUM review defect. **C-03a is not closed with zero findings.**
- **C-03a F01–F19** (§10) are preserved with their status unchanged (OPEN), as are the unresolved source conflicts.
- **IR-01** stays PARTIALLY_REMEDIATED (ARC-00 / ARC-01 portion only). The remaining authoritative masters need their scheduled discovery tasks.
- **F15 extension:** `CURRENT_STATE.md` §8 still describes C-03a as NOT_STARTED / NOT_AUTHORISED. The acceptance checkpoint was not authorised to change `CURRENT_STATE.md`, `DOCUMENT_REGISTER.md` or `MODULE_STATUS.md`, which STATE-004 says are updated on acceptance. Next authorised governance checkpoint.
- DOC-001 and GOV-001 carry-forwards are unchanged. `OPEN_FINDINGS.md` is unchanged and no entry in it is closed.

### 14.5 Mandatory downstream dependencies (R3-F01…F03)

- The next authorised correction is to be incorporated into an **appropriate existing downstream checkpoint**, not a standalone housekeeping workstream.
- If no authorised registry-edit checkpoint exists before a dependent task needs the affected fields, **bounded owner authorisation is required before that dependency is consumed**.
- No registry-edit checkpoint is authorised at this date. Sequencing note: [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md) §14.

## 15. `AIX-UI-MASTER-001-GOV-002` continuation — post-merge record (appended 2026-12-05)

Earlier rows are preserved unchanged. GOV-002 is a documentation-only reconciliation: **it closes no finding and re-grades none.** Owner rulings below come from the GOV-002 instruction §16 ([01-execution-instruction.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/01-execution-instruction.md); SESSION-RELAYED). IDs without a prefix are `AIX-UI-MASTER-001-C03A-` findings.

### 15.1 C-03a publication and merge

C-03a is **ACCEPTED / MERGED**: accepted discovery `47e75eabf458cb533982c4c332d11af069787666`, acceptance record `1ea7d782f39a258ae31338743df2c96ae25ecbb8`, PR #29 merge `761afeab6e3d796d524d952b06dd92c6271efc40`. The "publication pending" wording in §14 is superseded and not rewritten.

### 15.2 Finding-count convention (owner ruling A)

| Population | BLOCKER | HIGH | MEDIUM | LOW | INFO | Total |
|---|---:|---:|---:|---:|---:|---:|
| **Not closed** at C-03a acceptance (§14.4) | 0 | 0 | 6 | 13 | 12 | **31** |
| Closed at C-03a acceptance | 0 | 0 | 4 | 6 | 6 | **16** |
| All raised (19 F, 12 RV, 11 R2, 5 R3) | 0 | 0 | 10 | 19 | 18 | **47** |
| R3 review findings only (a subset of the above) | 0 | 0 | 0 | 3 | 2 | 5 |

The owner confirmed the totals 47 / 16 / 31, the severities of the 31 and the R3 totals. The "closed" and "all raised" severity rows are derived by GOV-002 from the recorded severities in §10 and §14. These are historical classifications across source findings, residuals, review findings and retained limitations, **not** outstanding R3 defects. The C-03a `task.json` schema is unchanged (no INFO key in its `open` object).

### 15.3 Correction timing for R3-F01…F03 (owner ruling B)

| Finding | Status | Existing consumption gate (§14.5; roadmap §14.1; unchanged) | Latest permitted correction checkpoint |
|---|---|---|---|
| R3-F01 (LOW) | **OPEN / NONBLOCKING** | Before affected experience, field or interaction specifications rely on the attributes | **C-06**, or earlier by the dependency gate |
| R3-F02 (LOW) | **OPEN / NONBLOCKING** | Before C-15 or any earlier dependent specification relies on those attributes | **C-06**, or earlier by the dependency gate |
| R3-F03 (LOW) | **OPEN / NONBLOCKING** | Before affected module, workflow, simulation or test specifications rely on the compound profile | **C-06**, or earlier by the dependency gate |

Earlier dependency gate: if C-03b…C-03f or another earlier authorised task requires reliance on an affected attribute, either bounded owner authorisation is obtained and the correction completed before reliance, or the dependency is preserved explicitly and the attribute is not relied on. No correction is made or authorised by GOV-002.

### 15.4 Retained evidence discrepancy (owner ruling C)

R3-F05: R3 reported 428 line-citation-only rationale rows; the acceptance session's heuristic gave 426. Both figures are retained; exact reproduction is not claimed.

### 15.5 Deferred STATE-004 index updates (owner ruling D)

The C-03a acceptance record §12 disclosed that the STATE-004 on-acceptance updates were not performed. C-03a was then published and merged with them outstanding. Under the owner's bounded interpretation the status-document update was deferred to GOV-002 and **not waived**. This does not establish that the earlier sequence literally complied with STATE-004. GOV-002's disposition: `CURRENT_STATE.md` and `DOCUMENT_REGISTER.md` updated; `MODULE_STATUS.md` reviewed and left unchanged ([02-implementation-report.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/02-implementation-report.md)). Whether this discharges the obligation is for independent review and owner acceptance.

### 15.6 Dispositions after GOV-002

| Item | Status |
|---|---|
| C03A-F15 | **REMEDIATED / INDEPENDENT_VERIFICATION_PENDING for this scope only:** the `CURRENT_STATE.md` statements (new §2 bullet, §4, §5, §8) and the `DOCUMENT_REGISTER.md` §4c GOV-001 publication marker. The UI governance README and programme README markers that F15 also names are protected and **unchanged**. F15 is **not closed** and stays among the 31 |
| R3-F01, R3-F02, R3-F03 | **OPEN / NONBLOCKING** |
| R3-F04 | **RECORDED** (not declared closed) |
| R3-F05 | **RETAINED_LIMITATION** |
| OD-UXM-18, -20, -23, -26 | **OPEN** |
| IR-01 | **PARTIALLY_REMEDIATED** for ARC-00 and ARC-01 only |
| `AIX-UI-MASTER-001-DOC-001` R2-F04 | **OPEN** until C-18 |
| `AIX-UI-MASTER-001-GOV-001` F02, F04, F05, F06, RV-05, RV-09 | Preserved. GOV-002 is **not** the full `CURRENT_STATE.md` re-verification deferred under GOV-001-F06, and the repository state has not been audited |

`OPEN_FINDINGS.md` is unchanged and no entry in it is closed.

### 15.7 Observations raised by GOV-002 (`AIX-UI-MASTER-001-GOV-002-F…`)

Severities are proposed by the implementing session. Neither is an `OPEN_FINDINGS.md` row.

| ID | Sev. (proposed) | Finding | Proposed handling |
|---|---|---|---|
| GOV-002-F01 | INFO | Stale programme statements remain in protected programme files beyond those C03A-F15 names: `PROPOSED_GOVERNANCE_AMENDMENTS.md` (front-matter `control`, update note and the Part 3 GA-01…03 rows still describe GOV-001 merge as pending), and the programme `README.md` §2 (layout lists 23 decisions, omits the C-03a report and `registries/`, and says `registries/` is not created) | A future task naming those files, together with the remaining C03A-F15 markers |
| GOV-002-F02 | INFO | `MODULE_STATUS.md`, "Controlled-task updates", states migration head **071**; protected `main` holds 72 migrations, head `072` (as `CURRENT_STATE.md` §2 records). Pre-existing, unrelated to C-03a and not corrected (GOV-002 instruction §14) | A future task naming `MODULE_STATUS.md` |

## 16. `AIX-UI-MASTER-001-GOV-002` owner acceptance — independent review findings and dispositions (appended 2026-12-07)

Earlier rows are preserved unchanged. The owner accepted GOV-002 on 2026-12-07 at `caa02b8e921564cc758e8ff098030de59b8295d5` ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md)), after an independent review ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md): ACCEPT — READY FOR OWNER ACCEPTANCE DECISION). **This acceptance closes no finding and re-grades none.** IDs are prefixed `AIX-UI-MASTER-001-GOV-002-` unless stated.

### 16.1 Independent review findings (origin: independent review; all INFO)

| ID | Sev. | Finding (summary of review §S) | Owner-approved disposition | Status |
|---|---|---|---|---|
| GOV-002-RV-01 | INFO | F02 understates a pre-existing `MODULE_STATUS.md` gap: no controlled-task entries for `IAM02-AUTHZ-REM-001` and `T-KEY-001`; migration head 071 against 72 migrations (head `072`) | **CARRY_FORWARD**: F02 is widened to include these omissions (§16.2). No `MODULE_STATUS.md` change now | Folded into F02; carried forward |
| GOV-002-RV-02 | INFO | The post-commit validation history (15 passed / 1 failed, corrected assertion, 16 passed / 0 failed) and the corrected script are not preserved in the repository | **RETAINED_LIMITATION.** The independent reviewer reproduced the applicable checks from the committed source and the actual baseline-to-head diff. The historical script was not independently inspected | Retained limitation |
| GOV-002-RV-03 | INFO | The GOV-002 instruction was captured by a script reading the session transcript; its limitation to the pasted block is UNVERIFIED because the script is not preserved | **OWNER_ADJUDICATED / PROCESS_OBSERVATION**: controlled capture boundaries (ODR §13 Ruling G). Historical scope stays UNVERIFIED and is accepted as a limitation for GOV-002; no retrospective certification; GA-11 not amended | Owner-adjudicated; retained limitation |

### 16.2 Implementation-session observations (origin: implementing session; both INFO)

| ID | Sev. | Observation | Disposition after acceptance | Status |
|---|---|---|---|---|
| GOV-002-F01 | INFO | Stale statements in the programme `README.md` and `PROPOSED_GOVERNANCE_AMENDMENTS.md` (§15.7) | The identified statements are corrected by the owner-authorised acceptance-record maintenance (§16.5). **REMEDIATED / INDEPENDENT_VERIFICATION_PENDING** | **Not closed** |
| GOV-002-F02 | INFO | `MODULE_STATUS.md` states migration head 071; 72 migrations exist, head `072` (§15.7). **Widened per RV-01 to include:** the missing controlled-task references to `IAM02-AUTHZ-REM-001` and `T-KEY-001`, and the related unresolved backend-baseline wording in `CURRENT_STATE.md` §2 | **OPEN / CARRY_FORWARD** to a separately authorised module-status maintenance checkpoint. Source-code acceptance, module implementation status, migration file existence, migration execution and production deployment remain distinct; **no live deployment is inferred** | **Not closed** |

### 16.3 Counting

- GOV-002 has **five recorded INFO IDs** (RV-01…RV-03 from the independent review; F01, F02 from the implementing session) and **four distinct open or retained items**: RV-01 and F02 describe the **same underlying discrepancy** and are counted once. No GOV-002 BLOCKER, HIGH, MEDIUM or LOW finding exists. These five IDs are **not** part of the C-03a 47 / 16 / 31 totals, which are unchanged.
- The GOV-002 `task.json` `open` object has no INFO key; the IDs appear in its ID lists.

### 16.4 C03A-F15

The owner accepted the independent verification of three remediated components: the `CURRENT_STATE.md` GOV-001 publication marker, the `CURRENT_STATE.md` C-03a NOT_STARTED marker and the `DOCUMENT_REGISTER.md` §4c GOV-001 publication marker. **F15 is not closed.** Its remaining UI README and programme README components are corrected by §16.5 and stay **REMEDIATED / INDEPENDENT_VERIFICATION_PENDING** until targeted verification and an owner disposition. F15 stays among the 31 not closed.

### 16.5 Additional bounded corrections (owner-authorised acceptance-record maintenance; not independently reviewed)

The acceptance-record commit corrects stale navigation statements in `docs/04_ui/README.md` (programme entry), `docs/04_ui/ux-master/README.md` and `docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md` (GA-01…GA-03 recorded as implemented through GOV-001 and effective through PR #28, merge `2b582da67798fe21d6ae80b03fd29c6b7323101a`). They are **not part of the independently reviewed `caa02b8`** and are not represented as accepted by that review. No wording, authority or substance of any proposed or adopted governance amendment is changed; GA-07 and other deferred amendments are not marked implemented. Before-and-after: [06-acceptance-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance-evidence.md) §6.

### 16.6 Dispositions preserved unchanged

C-03a `R3-F01`, `R3-F02`, `R3-F03` **OPEN / NONBLOCKING** (latest correction checkpoint **C-06**, with the earlier dependency gate, §15.3); `R3-F04` RECORDED; `R3-F05` RETAINED_LIMITATION; the 428-versus-426 discrepancy retained; **IR-01** PARTIALLY_REMEDIATED (ARC-00 and ARC-01 only); DOC-001 `R2-F04` OPEN until C-18; the GOV-001 carry-forwards F02, F04, F05, F06, RV-05 and RV-09; all unresolved authoritative source conflicts; OD-UXM-18, -20, -23 and -26 OPEN. GOV-002 is **not** the full `CURRENT_STATE.md` re-verification deferred under GOV-001-F06. `OPEN_FINDINGS.md` is unchanged and no entry in it is closed.
