# 05 Remediation — AIX-UI-MASTER-001-DOC-001 (round 1)

> The implementer's account of a bounded documentation remediation. It closes no finding, accepts nothing and approves no owner decision or governance amendment. Closure needs an independent delta review and owner acceptance (root `CLAUDE.md` §4).

- **Approved by:** owner, 2026-11-29. Two session-relayed instructions:
  - "AIX-UI-MASTER-001-DOC-001 — REMEDIATION ROUND 1";
  - a covering note supplied with the review text. It authorises preserving the review as `04-review.md`, subject to the data-protection requirements, and directs the round to proceed in full: address K-1…K-10, preserve GA-04R and GA-01…GA-11 as proposed amendments, reproduce the validation checks and make one local documentation-only commit, without approving outstanding decisions, pushing, merging or beginning C-03a.

  Neither instruction is preserved as a file (`DOC-001-F10`).
- **Implementation agent:** no conductor execution. Model: Claude Sonnet 5.5 (`claude-sonnet-5-5`). Requested effort: High; actual effort **UNVERIFIED** (not observable as a named setting). Session: a fresh conversation. The user-level memory index was loaded automatically into its context (one line summarising the review outcome). The memory note itself was not opened or relied on, and no memory was written.
- **STATE-004:** read before substantive work. Documentation remediation falls under the Sonnet row ("doc editing"), so no model conflict was found (INFERRED). See [HANDOVER.md](../../../04_ui/ux-master/HANDOVER.md) §12.
- **Baseline commit:** `dc79de1b0d506a5944b1d7fe9092750d0a95c56d` (the reviewed commit); programme baseline `561f76f`.
- **Resulting commit:** the single local documentation-only commit that adds this file, a child of `dc79de1`. A commit cannot cite its own hash. `dc79de1` is not amended or replaced. **Not pushed; no pull request; not merged.**
- **Review remediated:** [04-review.md](04-review.md) (REMEDIATE). Evidence: [03-evidence.md](03-evidence.md).

## Approved remediation scope

- **Modified:** `docs/04_ui/ux-master/` `OWNER_DECISION_REGISTER.md`, `FINDINGS_REGISTER.md`, `CONTINUATION_ROADMAP.md`, `HANDOVER.md` and `PROGRAMME_STATUS.md`. In this task directory: `task.json`.
- **Created:** `04-review.md`, `03-evidence.md`, `05-remediation.md`.
- **Not modified, as instructed:**
  - the preserved mandate, Wave 00 and C-01 reports and the DOC-001 prompt copy;
  - `SOURCE_MANIFEST.sha256`;
  - `README.md`;
  - `PROPOSED_GOVERNANCE_AMENDMENTS.md`;
  - `02-implementation-report.md`;
  - every master;
  - `DECISION_LOG.md`, `DOCUMENT_REGISTER.md`, `OPEN_FINDINGS.md`, `MODULE_STATUS.md` and `CURRENT_STATE.md`;
  - `STATE-004` and root `CLAUDE.md`;
  - `platform/**`, `.github/**` and `.claude/**`.
- **Not created:** `06-acceptance.md`.

## Remediation matrix (K-1…K-10)

The K-numbers are the reviewer's (04-review §K) and match the numbering in the R1 instruction. "State" is the implementer's account. **Every finding stays open until the delta review.**

| K | Sev. | Instruction requirement | Change made | Where | State |
|---|---|---|---|---|---|
| K-1 | MEDIUM | Check all 23 decisions attribute by attribute; mark each missing one; name the resolving task; preserve IDs and statuses; invent nothing; reclassify IR-07; carry gaps to C-03 and C-18; separate structural from substantive completeness | Per-attribute audit table for all 23 entries (NSS / UNR / generic / implicit), with a responsible task per entry; §0 correction of the "not stated in source" claim; §3 completeness note; carry-forward to C-03 and C-18 (also added as roadmap §5 deliverables); structural vs substantive statement; IR-07 → PARTIALLY_REMEDIATED. No recommendation, rationale, impact, authority or dependency added. IDs, subjects, authority lines and status lines byte-identical to `dc79de1` (03-evidence R-5). | OWNER_DECISION_REGISTER §0, §3, §5 items 4–6, §6; FINDINGS_REGISTER §4; CONTINUATION_ROADMAP §5 | Remediated (R1); delta review pending. **Decisions not resolved.** |
| K-2 | MEDIUM | Allocate every §64A.F requirement (the 40 named items) to a continuation task, with traceability; do not implement | 40-row allocation: §64A.F line, applicability task, primary task, contributing tasks, constraints. Primary owners: C-04 2, C-05 3, C-07 2, C-08 10, C-09 3, C-11 3, C-12 3, C-13 5, C-14 1, C-15 8. C-16 and C-17 apply to all rows. Every allocation is PROPOSED. | CONTINUATION_ROADMAP §9, §5; PROGRAMME_STATUS §3 | Remediated (R1); delta review pending |
| K-3 | MEDIUM | Quote STATE-004 exactly; correct HANDOVER; record the DOC-001 conflict, the review interpretation, GA-08, OD-UXM-23 and the need for a model selection before C-03a; ratify nothing; do not amend STATE-004 | HANDOVER §12 rewritten: exact STATE-004 table (lines 19–23, verified by `diff`) and guardrail quote; misstatement withdrawn; model-use table (DOC-001 F03, review interpretation, R1, GA-08, OD-UXM-23), none ratified; explicit owner model selection required before C-03a. OD-UXM-23 entry note. Roadmap §7 precondition. | HANDOVER §12, §13; OWNER_DECISION_REGISTER OD-UXM-23; CONTINUATION_ROADMAP §7; PROGRAMME_STATUS §4 | Remediated (R1); delta review pending |
| K-4 | LOW | Record the discoverability gap; future instructions must name the README and HANDOVER paths until GA-01…03 are implemented; claim no existing link; edit neither CURRENT_STATE nor the UI README | HANDOVER §0 (gap verified by search; required paths named); §10 reading order annotated; PROGRAMME_STATUS §4. README §6's inaccurate assumption recorded as `DOC-001-F09` (README not in scope). | HANDOVER §0, §10, §11; PROGRAMME_STATUS §4; FINDINGS_REGISTER F09 | Records remediated (R1); **the gap itself persists** until GA-01…03 |
| K-5 | LOW | F05: keep the evidence limitation, apply LOW, owner confirmation, GA-11 proposed. F07: accurate disclosure, FETCH_HEAD rewritten, no tracked remote ref changed, credential use UNVERIFIED, LOW, GA-10 proposed. Neither ratified or resolved. | F05 and F07 rows rewritten as specified. The F07 facts were reproduced read-only (03-evidence R-11). The previous severity is shown in each row. | FINDINGS_REGISTER §5 | Remediated (R1); delta review pending. **Neither incident ratified or resolved.** |
| K-6 | LOW | Correct the OD-UXM-01 matrix; keep the authority consistent with the entry; distinguish evidence resolution, approval authority and actual approval | Owner column "✓ (authority only)"; note separating resolution by evidence (VERIFIED), authority (owner) and actual approval (none recorded). Status unchanged; counts unchanged (0 approved). | OWNER_DECISION_REGISTER §2, §5 item 4 | Remediated (R1); delta review pending |
| K-7 | LOW | Preserve the review at `04-review.md` with only the necessary redactions, documented; create `03-evidence.md`; separate reviewer-reported from reproduced evidence; claim no original review hash | `04-review.md`: a record header (outside the verbatim markers) with provenance, redaction disclosure and the preserved-block SHA-256 (explicitly not an original hash), then the review verbatim between markers. One line redacted. `03-evidence.md` §1 (reviewer-reported) and §2 (reproduced). | `04-review.md`; `03-evidence.md` | Remediated (R1); delta review pending |
| K-8 | INFO | Record the §J.1/§J.3 discrepancy for C-11 and C-13; propose and justify an interpretation; restore G-01, R-01 and the source-requirement information; resolve nothing silently | §4.1 disclosure table, proposed union interpretation with reasons (PROPOSED, for owner confirmation); §2 rows annotated, values unchanged; §5 table restored with the "Source requirement" column and the G-01 and R-01 labels | CONTINUATION_ROADMAP §2, §4.1, §5 | Remediated (R1); delta review pending; **interpretation not decided** |
| K-9 | INFO | Map UXM-01…08: contributing and primary tasks, inputs, dependencies, outputs, acceptance; identify unassigned items; create no canonical UXM specification | 8-row mapping; unassigned items identified (canonical authoring is §62 step 4 and has no task ID by design; the document plan goes to C-18; supporting artefacts follow their producing tasks) | CONTINUATION_ROADMAP §10; PROGRAMME_STATUS §1, §3 | Remediated (R1); delta review pending |
| K-10 | INFO | Correct the GA references in HANDOVER; preserve GA-01…GA-11 including GA-04R; distinguish existing, proposed, deferred, owner-approval and separate-implementation categories; approve nothing | HANDOVER §11 now refers to GA-01…GA-11 including GA-04R; §14 status table with all 12 entries and the five categories; reviewer dispositions marked as recommendations. GA-04R, GA-10 and GA-11 are defined in `04-review.md` §I. `PROPOSED_GOVERNANCE_AMENDMENTS.md` is out of scope (`DOC-001-F09`). | HANDOVER §11, §14 | Remediated (R1); delta review pending |

## Additional process observation (instruction §15)

`DOC-001-F08` (LOW, proposed) records the reviewer's external memory write in [FINDINGS_REGISTER.md](../../../04_ui/ux-master/FINDINGS_REGISTER.md) §5.
- **Assessment (INFERRED):** it exceeded a strictly read-only authorisation, unless the owner's review instruction permitted it. That instruction is not preserved, so this is UNVERIFIED.
- **Severity LOW because:** the reviewer disclosed it; there is no repository effect; but it creates a non-authoritative continuation record outside the repository that later sessions may load automatically.
- The memory files were not inspected, modified or deleted. The repository remains the authoritative record.

## Explicit assumptions (low-risk; testable)

1. `PROPOSED_GOVERNANCE_AMENDMENTS.md` and `README.md` are not on the instruction's list of modifiable files. GA-04R, GA-10 and GA-11 are therefore recorded in HANDOVER §14, pointing to `04-review.md` §I, and the remaining stale text is recorded as `DOC-001-F09`.
2. `task.json`:
   - `state` stays `IDLE`;
   - `resultingCommit` stays `null` (DOC-001 precedent; self-citation is impossible);
   - `planner`, `implementer` and `reviewer` stay `null` (no conductor execution);
   - `roundCounts` review 1 / remediation 1;
   - `findingsSummary` counts open BLOCKER…LOW findings only, as DOC-001 did: K-1…K-7, F01–F03, F05–F08;
   - INFO findings (K-8…K-10, F04, F09, F10) are listed in the findings register but not counted, because the schema has no INFO key.
3. The attribute audit uses a manual, per-attribute method. Its count (23 of 23 entries with a gap) differs from the reviewer's scripted 16 of 23 because the methods differ. The reviewer's script was not supplied.
4. The review text is preserved as received in the session, including the reviewer's opening "Written for:" line and closing completion report, because both were part of the supplied text.

## Preservation of the A-to-Z mandate (instruction §16)

- The mandate is byte-identical to its source (SHA-256 `b94d11d1…`):
  - 66 second-level sections;
  - 13 Parts;
  - §64A present in full;
  - ends with "END OF PROMPT." (03-evidence R-1, R-3, R-4).
- Every line R1 deleted from a living record (checked with `git diff -U0 dc79de1`) was replaced with text that keeps its content, with two exceptions:
  - the HANDOVER §12 misstatement of STATE-004, withdrawn as inaccurate (K-3);
  - the HANDOVER §11 and §13 next-step items that the completed review has overtaken. Their successors are HANDOVER §11, §13 and §16.
- No requirement, product, actor, Travel Rule or financial-crime control, field-level or calculation requirement, operational, exception or recovery requirement, or completeness check was removed or narrowed.
- No screen-count restriction was introduced.
- The programme remains **Wave 00 planning only**.

## Remaining findings after R1

- **Open pending delta review:** K-1…K-10.
- **Open:** DOC-001-F01, F02 (GA-04R decision), F03 (not ratified), F04 (GA-07), F05 (owner confirmation), F06, F07 (not ratified), F08 (owner decision), F09 (residual stale text out of scope), F10 (provenance).
- **Substantive:** 22 OD-UXM decisions OPEN, 0 approved; attribute gaps carried to C-03, C-18 and the domain tasks; the K-4 discoverability gap persists until GA-01…03.

## Recommended independent delta-review scope

A fresh session with a declared model under an explicit owner ruling (HANDOVER §12), read-only:
1. The diff `dc79de1..<R1 commit>`: exactly 9 paths (6 modified, 3 added), all within the authorised list; nothing else changed.
2. `04-review.md`: compare the verbatim block with the review as the owner supplied it; check the one redaction and the header claims; reproduce the block SHA-256.
3. Owner register §6: spot-check the NSS/UNR classifications against C-01 §I. Confirm that nothing was invented and that IDs, subjects, authorities and statuses are unchanged.
4. Roadmap §9: 40 items, consistent with the 11 bullets of master §64A.F, each with a primary task. Roadmap §10: 8 UXM rows consistent with master §57. Roadmap §4.1 and §5 against C-01 §J.
5. HANDOVER §12 STATE-004 quote (byte comparison), §14 GA table and §16 decision list against 04-review §I and §M.
6. F05 and F07 wording; F08 assessment.
7. Re-run the checks in [03-evidence.md](03-evidence.md) §2.

**Out of scope for the delta review:** re-verifying the DOC-001 migration, which the review already verified, unless the diff touches the preserved files.

## Owner decisions required

See [HANDOVER.md](../../../04_ui/ux-master/HANDOVER.md) §16. **No owner decision, governance amendment, incident ratification or architecture is accepted by this remediation.**
