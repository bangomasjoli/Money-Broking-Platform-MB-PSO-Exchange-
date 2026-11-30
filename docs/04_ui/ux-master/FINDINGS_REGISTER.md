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
- §2–§5 and §8 hold the programme's **planning findings**: observations raised by the Wave 00 report (Y-1…Y-18), the C-01 report (N-01…N-15 and the assessment of review observations IR-01…IR-10), DOC-001 (`AIX-UI-MASTER-001-DOC-001-F01…`) and GOV-001 (`AIX-UI-MASTER-001-GOV-001-F01…`). **None is an `OPEN_FINDINGS.md` row.** Severities are planner-proposed, not register severities. Promotion to `OPEN_FINDINGS.md` is a human decision (tasks README).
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
| `CI-FIND-001` | LOW · **CLOSED** in the register; canonical since PR #25 merged closure commit `5270e8d` as `df18bb2` (2026-11-28) | `CURRENT_STATE.md` §5–§6 called it a "prepared closure, not yet canonical" (stale summary; the register wins, root `CLAUDE.md` §2). Part of N-07. **Reconciled in `CURRENT_STATE.md` by GOV-001** (REVIEW_REQUIRED). The register row still carries its preparation-time conditional wording (GOV-001-F02). |

## 2. Wave 00 findings Y-1…Y-18 (reassessed in C-01 §G)

| ID | Finding (short) | C-01 status | Sev. (proposed) | Continuation | Blocks |
|---|---|---|---|---|---|
| Y-1 | The 17 roles added in Role Matrix v1.3 have no action-level permission rows | CONFIRMED (precision improved) | HIGH | C-04; OD-UXM-07 | A, I |
| Y-2 | Baseline `561f76f` unavailable locally | **RESOLVED** | — | — | — |
| Y-3 | CURRENT_STATE says V2-SHELL-01 is "not started, not authorised" while the task is ACCEPTED | CONFIRMED (extended by N-07; now on protected `main`) | LOW–MED | OD-UXM-20 (separate governance task). *GOV-001: the `CURRENT_STATE.md` statement is reconciled (REVIEW_REQUIRED); the C-01 status here is unchanged.* | None for P |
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
| N-07 | No post-merge governance reconciliation for V2-SHELL-01; CURRENT_STATE also stale on `CI-FIND-001` | None for planning; separate governance task. *GOV-001: `CURRENT_STATE.md` part reconciled (REVIEW_REQUIRED); the other indexes are not (OD-UXM-20 OPEN; GOV-001-F05).* | OD-UXM-20 |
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
| DOC-001-F09 | **LOW** (INFO proposed by DOC-001-R1; raised to LOW on the delta review's recommendation, applied at DOC-001 acceptance) | **Residual stale text in records outside the R1 write scope.** [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) lists only GA-01…GA-09 (GA-04R, GA-10 and GA-11 are recorded in [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) §I and in [HANDOVER.md](HANDOVER.md) §14). [README.md](README.md) §6 assumes that `CURRENT_STATE.md` leads a fresh session to the handover, which it does not (K-4). The R1 instruction authorised edits only to five living records and the task directory, so neither file was changed. | A later authorised task updates both, for example the GA-04R-scoped next task or the GA-01…03 governance bundle. Until then the handover is authoritative for GA status. **Owner disposition (DOC-001 acceptance, 2026-11-30): APPROVED CARRY-FORWARD**, to be resolved in the separately authorised governance index update ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8). The acceptance checkpoint added GA-04R, GA-10 and GA-11 and the owner dispositions to [PROPOSED_GOVERNANCE_AMENDMENTS.md](PROPOSED_GOVERNANCE_AMENDMENTS.md) Part 3; README §6 is unchanged. **GOV-001 (2026-11-30): addressed.** README §1 and §6 were rewritten (entry points and reading order); PROPOSED_GOVERNANCE_AMENDMENTS has a GA-04 supersession notice and the GA-01…03 implementation state. Open pending independent review. |
| DOC-001-F10 | **LOW** (INFO proposed by DOC-001-R1; raised to LOW on the delta review's recommendation, applied at DOC-001 acceptance) | **The R1 instruction is session-relayed and not preserved as a file**, the same evidence limitation as F05. No hash of it exists. The independent review text was also supplied as a paste, so its byte-level fidelity to the reviewer's output is UNVERIFIED (04-review header). | Owner confirmation when accepting; GA-11 if adopted. **Owner disposition (DOC-001 acceptance, 2026-11-30):** the owner confirms the intended R1 remediation scope and the supplied independent review as the basis for the task. Byte-level fidelity to unavailable original outputs remains **UNVERIFIED**. Source hashes, preserved-block hashes and owner confirmation are kept distinct. GA-11 APPROVED (prospective). Carry-forward: addressed in the acceptance record ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §7, §8, §11). |

## 6. Independent review findings K-1…K-10 (04-review §K) and remediation round 1

Source: [04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) (REMEDIATE; 2026-11-29; reviewed commit `dc79de1`). The severities are the reviewer's. "Remediated (R1)" means the DOC-001-R1 commit contains a change addressing the finding. That alone did not close it (root `CLAUDE.md` §4). The remediation detail is in [05-remediation.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md).

**Update at DOC-001 acceptance (2026-11-30).** The independent delta review ([04-review-r2.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review-r2.md) §D) reproduced evidence at `98f7bc5`. It found K-1…K-3 and K-5…K-10 **CLOSED**, and K-4 **PROPOSED_CARRY_FORWARD**. The owner accepted DOC-001 with those closures and the K-4 carry-forward ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §8). The "State" column below now shows that result.

| ID | Sev. | Finding (short) | R1 action | State |
|---|---|---|---|---|
| K-1 | MEDIUM | Decision register overstates completeness; IR-07 shown as "Supplied" | Register §6 gap table; §0 correction; IR-07 → PARTIALLY_REMEDIATED; carry-forward to C-03/C-18 | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-2 | MEDIUM | Mandate §64A.F has no owning C-task | Roadmap §9 allocates all 40 items (PROPOSED) | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-3 | MEDIUM | HANDOVER §12 misstates STATE-004 | HANDOVER §12 quotes STATE-004 exactly; C-03a model listed as an owner decision; OD-UXM-23 note | **CLOSED** (delta review §D, reproduced at `98f7bc5`; owner-accepted 2026-11-30) |
| K-4 | LOW | Programme not discoverable from the reading order | Gap recorded in HANDOVER §0 and §10; instructions must name paths until GA-01…03 | **OPEN — approved carry-forward** (delta review: PROPOSED_CARRY_FORWARD). The gap persists until GA-01…03 are implemented in the governance index update. **GOV-001: addressed.** GA-01…03 implemented on branch `docs/AIX-UI-MASTER-001-GOV-001`; discoverability verified in both directions ([03-evidence.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md)). Effective on `main` only after merge; final closure pending independent review |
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
| R2-F01 | LOW | Roadmap §9 row labels narrow seven §64A.F source terms (cut-offs, histories, datasets, queues, tables, simulated real-time data, controlled asset return); "40" is a counting convention (39 source terms) | **Before C-07/C-08**; preserve all original §64A.F meanings across all applicable platform contexts | OPEN — carry-forward. **GOV-001: addressed.** Roadmap §9 now has a source-term table and relabelled rows 13, 14, 24 and 30–35 (row contexts are examples, not exclusions). Allocations are unchanged and the mandate is unedited. Open pending independent verification. |
| R2-F02 | LOW | Roadmap §9 "Contributing" column contradicts its definition in 31 of 40 rows; cycles would appear if read as dependencies (none exists in the declared dependency table) | Next roadmap documentation update | OPEN — carry-forward. **GOV-001: addressed.** "Contributing" is redefined in roadmap §9 (applied to §10): upstream inputs or downstream elaboration, verification and integration; not automatically a prerequisite. The explicit dependencies were verified acyclic (roadmap §4.1). Open pending independent verification. |
| R2-F03 | INFO | C-15's additional input OD-UXM-04 (C-01 §J.3) not disclosed in roadmap §4.1 | Next roadmap documentation update | OPEN — carry-forward. **GOV-001: addressed** (roadmap §4.1 C-15 disclosure; approved union preserved). Open pending independent verification. |
| R2-F04 | INFO | Master §57 "Identify existing documents that may eventually require an approved update" has no task | C-18 | OPEN — carry-forward. **GOV-001: C-18 ownership recorded** (roadmap §5, §10); no document amended. Stays open until C-18 produces the inventory. |
| R2-F05 | INFO | Stale "GA-04" in roadmap §2 and in OWNER_DECISION_REGISTER §5 item 3 | Governance index update (with F09) | OPEN — carry-forward. **GOV-001: addressed** (roadmap §2 and §7; GA-04 supersession notice in PROPOSED_GOVERNANCE_AMENDMENTS Part 2). The register §5 item 3 location is not reproducible (GOV-001-F01). Open pending independent verification. |
| R2-F06 | INFO | HANDOVER §13 acceptance gate omitted F10 | Acceptance record | Addressed in the acceptance record (HANDOVER §13 restated) — open pending verification. **GOV-001 check:** at `be6dd2f`/`9ac9bd9` the HANDOVER §13 owner-rulings gate names F10. Recorded treatment VERIFIED; not closed. |
| R2-F07 | INFO | `task.json` `openFindingIds` omitted open INFO IDs | Acceptance record and task-metadata reconciliation | Addressed in the acceptance record (`task.json` lists all open IDs) — open pending verification. **GOV-001 check:** DOC-001 `task.json` lists 15 open IDs (8 LOW, matching `open.LOW` = 8, and 7 INFO), and all 11 `carryForwardIds` are among them. Recorded treatment VERIFIED; not closed. |
| R2-F08 | INFO | R1's "16 of 23 not reproducible" statement understated; both counts are consistent under their own methods | Record the counting-method explanation | Addressed in the acceptance record (06-acceptance §8) — open pending verification. **GOV-001 check:** 06-acceptance §8 contains the counting-method explanation. Recorded treatment VERIFIED; not closed. |

**DOC-001-F10 (GOV-001 check).** 06-acceptance §7 records the owner's confirmation of the R1 scope and review basis; §4 and §11 keep the provenance limitations; HANDOVER §13 at `be6dd2f` names F10. Recorded treatment VERIFIED; the finding is not closed, and the historical acceptance record is not edited.

**Process observation (not a finding).** `DOC-001-ACC-PO1`: the acceptance recording session made a read-only search of local folders outside the authorised repository before the delta review was supplied. No content was opened and nothing was modified. It is recorded in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §12.

## 8. Findings raised by GOV-001 (`AIX-UI-MASTER-001-GOV-001-F…`)

Raised by the implementing session; severities are proposed. None is an `OPEN_FINDINGS.md` row, and none blocks planning. All are OPEN.

| ID | Sev. (proposed) | Finding | Proposed handling |
|---|---|---|---|
| GOV-001-F01 | INFO | **R2-F05 location not reproducible.** R2-F05 and the DOC-001 status-log line cite a stale "GA-04" in OWNER_DECISION_REGISTER §5 item 3. No such text exists there at `dc79de1`, `98f7bc5`, `be6dd2f` or `9ac9bd9`. The other cited location, roadmap §2, was stale and is corrected. | Correction recorded in the register status log (append-only). The reviewer confirms or rejects. |
| GOV-001-F02 | INFO | **`CI-FIND-001` row wording.** The `OPEN_FINDINGS.md` row is `CLOSED`, and its closure condition ("merge of the closure PR") is met: PR #25, `df18bb2`. But its text still says the state "becomes canonical only when the separately authorised closure PR merges" and that `main` (`fc2985c`) records it as OPEN. GOV-001 was not authorised to edit `OPEN_FINDINGS.md`. | Owner decides whether a register hygiene update is wanted; the state itself is correct. |
| GOV-001-F03 | LOW | **Session not fresh.** The instruction (§2) asked for a fresh session. The owner explicitly authorised continuation in the session that had first found the placeholder checksum and then saved and hashed the instruction. The session is therefore not independent of the provenance step. The auto-loaded user-level memory index was in context. It was not used as a source, and no memory was written. | Disclosed; owner-authorised. The independent review must run in a fresh context. |
| GOV-001-F04 | INFO | **Prompt not in the source manifest.** `prompts/AIX-UI-MASTER-001-GOV-001.md` is byte-identical to the owner-confirmed file (SHA-256 `3a265bd0…785663`), but `SOURCE_MANIFEST.sha256` was not an authorised path, so the manifest does not cover it. Its hash is recorded in README §4 and in DOCUMENT_REGISTER §4c. | A later authorised task may add it to the manifest. |
| GOV-001-F05 | LOW | **OD-UXM-20 remainder.** Beyond `CURRENT_STATE.md`, V2-SHELL-01 is not reflected in `docs/04_ui/README.md` (whose Status and Contents predate UI V2), `MODULE_STATUS.md` or the tasks README. GA-02 authorised only the programme entry. | OD-UXM-20 stays OPEN; a separately authorised reconciliation. |
| GOV-001-F06 | INFO | **Baseline and naming notes.** (a) `CURRENT_STATE.md` `baseline_commit` stays `f35ae84`, although `2e15878` and `d4103ec` are later accepted non-governance commits. This is recorded, not resolved (CURRENT_STATE §2). (b) `DOCUMENT_REGISTER.md`'s own `document_id` is `GOV-001`. It is unrelated to task `AIX-UI-MASTER-001-GOV-001`; always use the full task ID. | Human decision on (a); (b) needs no action. |
