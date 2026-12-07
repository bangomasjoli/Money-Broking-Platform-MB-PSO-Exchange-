# 06 Acceptance instruction — AIX-UI-MASTER-001-GOV-002 (instruction as received)

> **Provenance header (added at preservation; not part of the instruction).** Preserved under the owner's bounded, task-specific authorisation for GOV-002 only (instruction §3, §16). This is not general implementation of GA-07 and creates no rule on task filenames.

| Item | Value |
|---|---|
| Source | Owner instruction pasted into the acceptance recording session (2026-12-07); no original file was supplied |
| Session copy | Written by the recording session (the model, with a file-write tool, from the text it received; **not** script-extracted from any transcript) to its scratchpad, without the paste wrapper tags, with no final line feed; SHA-256 computed before any repository access. Method limitation: this is a weaker capture method than script extraction (GOV-002 review RV-03); no session transcript was read |
| SHA-256 | `7a1181a3c18ab27f7b773d087a9cd13a3d0eb70a72b7451c89decfef56d315bd` |
| Size | 24,743 bytes; 842 LF characters; 843 logical lines (the last line has no terminating LF); UTF-8 (23 lines contain non-ASCII characters such as em dashes and ellipses); no CR; no BOM; **no final newline** |
| Structure | 20 numbered sections (§1–§20), in order, none missing or duplicated; completion-report items A–T (20) in §19; final line `END OF PROMPT.` (with a trailing period) |
| Owner confirmation | **Confirmed in-session before repository access:** "GA-11 CONFIRMED — proceed with GOV-002 acceptance recording." The confirmation restated this SHA-256, 24,743 bytes, 842 LF characters and 843 logical lines, all 20 numbered sections and all 20 report items A–T, and that original-source byte-level fidelity remains UNVERIFIED. SESSION-RELAYED; no durable external record |
| Fidelity limitation | The copy is the session's reproduction of pasted text. Byte-level fidelity to the owner's original is **UNVERIFIED** (acknowledged in the confirmation) |
| Preserved-block SHA-256 | The bytes between the line after `<!-- BEGIN PRESERVED INSTRUCTION -->` and the newline before `<!-- END PRESERVED INSTRUCTION -->` (that newline excluded, because the instruction has no final newline of its own) hash to the same `7a1181a3c18ab27f7b773d087a9cd13a3d0eb70a72b7451c89decfef56d315bd` |
| Redactions | None. The text contains no machine-specific absolute path, e-mail address or credential. It names a repository-relative location, a home-relative repository name (`~/AIX-Full-Compliance`) already used in committed records, and a review-file name in the owner's download-style naming |
| Later owner messages | The confirmation message also acknowledged the limitations and restated the authorised steps and stop condition (one local acceptance-record commit and the A–T report; no push, pull request, merge or C-03b), and said the original review file would be supplied separately. The review text was then supplied in a further message and verified by checksum ([04-review.md](04-review.md) header). Those messages are not part of this block and have no checksum; their operative statements are quoted in [06-acceptance.md](06-acceptance.md) §1.1 |

<!-- BEGIN PRESERVED INSTRUCTION -->
# AIX-UI-MASTER-001-GOV-002
# OWNER ACCEPTANCE AND BOUNDED GOVERNANCE RECORD COMPLETION

## 1. Formal owner acceptance

I approve GOV-002 at the exact independently reviewed implementation commit:

`caa02b8e921564cc758e8ff098030de59b8295d5`

I approve the independent review verdict:

**ACCEPT — READY FOR OWNER ACCEPTANCE DECISION.**

Review severity totals:

- BLOCKER: 0.
- HIGH: 0.
- MEDIUM: 0.
- LOW: 0.
- INFO: 3.

No further substantive remediation round is required before acceptance.

I approve the finding dispositions, retained limitations and bounded governance decisions specified in this instruction.

This acceptance is confined to the independently reviewed GOV-002 implementation and its authorised governance reconciliation scope.

It does not accept:

- Wave 00.
- Programme architecture.
- UXM-01…UXM-08.
- Any substantive OD-UXM decision.
- Any regulatory interpretation.
- Application implementation.
- Production readiness.
- C-03b execution.

Publication and merge require separate owner instructions.

## 2. Execution configuration

- Model: Claude Sonnet 5.5.
- Effort: High, if available.
- Session: Fresh.
- Execution: Serial.
- Risk: MODERATE.
- Task: GOV-002 acceptance recording.
- Sub-agents: Not authorised.
- Network operations: Not authorised.
- Memory modifications: Not authorised.

Declare the actual model, observable effort, session context and automatically loaded information.

Do not treat external memory as project authority.

This is an acceptance-recording session, not an independent review.

## 3. GA-11 instruction provenance

Before repository access:

1. Preserve this complete instruction as received in the authorised scratchpad.
2. Calculate SHA-256.
3. Report byte count and line count.
4. Verify all 20 numbered sections.
5. Verify all 20 completion-report items A–T.
6. Confirm the final line is END OF PROMPT.
7. Obtain owner confirmation.

Do not claim original-source byte-level fidelity unless independently established.

Preserving this instruction is expressly authorised for this checkpoint only.

Do not access unrelated session transcripts or memory records.

## 4. Independent review source and preservation

The owner supplies the independent review file:

`Pasted text(20261207-072740).txt`

Expected properties of the uploaded review file:

- SHA-256: `61998212ef88002f04fcbc526ce827b26b6cd896595b81543d5ef4a671aff7ad`
- Size: 31,762 bytes.
- Logical lines: 393.
- LF characters: 392.
- No final newline.
- Report sections: A–V.
- Independent findings: GOV-002-RV-01 through RV-03.
- Final verdict: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION.

These properties were independently calculated from the file supplied to ChatGPT.

Read the owner-supplied review file in full.

If the file is unavailable in this session, STOP and request the original file or its exact local location.

Do not reconstruct the review from summaries.

If its checksum differs, STOP and report the discrepancy. Do not substitute another version without owner confirmation.

Preserve the complete review in:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/04-review.md`

Where necessary, redact private machine-specific paths and sensitive account information before committing.

Record:

- Original supplied-file checksum.
- Preserved review-block checksum.
- Original and preserved byte counts.
- Original and preserved line counts.
- Redaction categories and locations.
- Whether redactions are reversible using the supplied source.
- Original-source fidelity limitation.

Do not publish absolute private scratchpad paths.

Do not silently rewrite or abridge the independent review.

## 5. Repository preflight

Expected repository:

`~/AIX-Full-Compliance`

Expected origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

Expected branch:

`docs/AIX-UI-MASTER-001-GOV-002`

Expected HEAD:

`caa02b8e921564cc758e8ff098030de59b8295d5`

Expected parent:

`761afeab6e3d796d524d952b06dd92c6271efc40`

Expected local main and cached origin/main:

`761afeab6e3d796d524d952b06dd92c6271efc40`

Expected C-03a branch:

`1ea7d782f39a258ae31338743df2c96ae25ecbb8`

Verify:

- Repository identity and origin.
- Exact HEAD and parent.
- Clean working tree.
- Empty stash.
- Expected refs.
- No GOV-002 upstream.
- No GOV-002 remote-tracking branch.
- FETCH_HEAD and ORIG_HEAD.
- Git configuration.
- Repository integrity.

Do not fetch, pull, switch branches, rebase, reset or stash.

If the expected state differs materially, STOP.

## 6. Mandatory source reading

Read the applicable governance provisions and task evidence.

At minimum:

- Root CLAUDE.md.
- STATE-004.
- Tasks README.
- Relevant STATE-006 provisions.
- DEC-006.
- DOC-001 acceptance, including GA-04R, GA-10 and GA-11.
- GOV-001 acceptance.
- All five GOV-002 implementation records.
- The supplied GOV-002 independent review in full.
- C-03a acceptance and relevant findings.
- All documents expressly authorised for modification in §16, using relevant ranges where size guards require.

Read the GOV-001 review sections relevant to the authority and governance-index precedent.

Preserve a reading ledger.

Distinguish:

- Full reading.
- Targeted reading.
- Cumulative evidence.
- Git verification.
- Owner-relayed evidence.
- Unverified evidence.

Do not repeat the C-03a semantic review or all 775 requirement assessments.

## 7. Acceptance authority and scope

This is a separately authorised governance and acceptance-record checkpoint.

The GOV-002 independent review concluded that the implementation's treatment of explicitly named governance files was reasonable and that no unavoidable governance conflict existed.

I approve that interpretation for GOV-002 only.

The expressly named paths in §16 are authorised for the limited purposes stated in this instruction.

This is not:

- An amendment to GA-04R.
- An amendment to STATE-004.
- An amendment to the tasks README.
- A general expansion of Wave 00 write authority.
- A standing permission to alter all governance documents.

Preserve the distinction between the independently reviewed implementation and the additional acceptance-record updates.

The independent review verdict binds to `caa02b8`, not to the later acceptance-record commit.

Additional bounded documentation corrections made during this checkpoint must be identified separately as not yet independently reviewed.

If an unavoidable conflict with a stricter applicable rule exists, STOP and disclose it.

## 8. Record formal owner acceptance

Create:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/06-acceptance.md`

Record:

- Task ID.
- Owner decision: ACCEPTED.
- Actual acceptance date and timestamp.
- Asia/Kuching and UTC timestamp equivalents.
- Exact timestamp basis.
- Session-relayed owner authorisation.
- Exact accepted commit.
- Independent review verdict.
- Finding severity totals.
- Accepted scope.
- Acceptance exclusions.
- Owner-approved finding dispositions.
- Retained limitations.
- Publication and merge boundaries.

Use the actual time when the recording session processes the owner's confirmed acceptance instruction.

Do not backdate the decision to the implementation or review date.

Do not fabricate a signed approval, GitHub review, conductor execution or external acceptance artifact.

The accepted implementation commit remains:

`caa02b8e921564cc758e8ff098030de59b8295d5`

Programme status after recording:

**OWNER ACCEPTED / PUBLICATION PENDING.**

## 9. Owner-approved independent finding dispositions

### GOV-002-RV-01 — INFO

Disposition: CARRY_FORWARD.

I approve widening GOV-002-F02 to include the historical MODULE_STATUS omissions.

The discrepancy includes:

- Migration head recorded as 071 despite migration 072 existing in the repository.
- Missing controlled-task reference to IAM02-AUTHZ-REM-001.
- Missing controlled-task reference to T-KEY-001.
- Related unresolved backend-baseline wording in CURRENT_STATE.md.

Preserve the distinction between:

- Source-code acceptance.
- Module implementation status.
- Migration file existence.
- Migration execution.
- Production deployment.

Do not infer live deployment.

Carry this work to an appropriate separately authorised module-status maintenance checkpoint.

Do not change MODULE_STATUS.md in this acceptance checkpoint.

### GOV-002-RV-02 — INFO

Disposition: RETAINED_LIMITATION.

The historical post-commit validation sequence was reported as:

- 15 passed, 1 failed.
- Corrected assertion.
- 16 passed, 0 failed.

The original corrected validation script is not preserved.

Consequently, the exact scope of the corrected post-commit checks cannot be independently reconstructed.

Record that the independent reviewer reproduced the applicable checks from the committed source and actual baseline-to-head diff.

Do not retroactively claim that the historical validation script was independently inspected.

### GOV-002-RV-03 — INFO

Disposition: OWNER_ADJUDICATED / PROCESS_OBSERVATION.

I approve controlled instruction capture for GA-11, with the following boundaries:

1. Prefer an original instruction file supplied directly by the owner.
2. Where unavailable, preserve the instruction as received and disclose fidelity limitations.
3. Automated extraction from the current session's transcript may be used only when expressly authorised for that session and restricted to the identified owner instruction.
4. Do not read unrelated conversations, memory records, account information or private context to reconstruct an instruction.
5. Do not preserve or transmit unrelated transcript content.
6. Temporary extraction artifacts must remain in the authorised scratchpad.
7. Preserve sufficient extraction-method evidence when required for later verification.

The GOV-002 historical extraction script was not preserved, so its exact extraction scope remains UNVERIFIED.

I accept that retained limitation for GOV-002.

This does not retrospectively certify the historical extraction method.

This does not amend GA-11 or implement GA-07 generally.

Future transcript access still requires appropriate task-specific authorisation.

## 10. Existing finding dispositions

### C03A-F15

Accept independent verification of the following remediated components:

- CURRENT_STATE GOV-001 publication marker.
- CURRENT_STATE C-03a NOT_STARTED marker.
- DOCUMENT_REGISTER GOV-001 publication marker.

The complete F15 finding is not automatically closed.

Remaining stale UI README and programme README components are addressed under §12 of this instruction.

Any new corrections made under §12 remain subject to targeted verification before their affected findings may be closed.

### GOV-002-F01

Severity remains INFO.

I authorise the bounded correction of the identified stale programme README and proposed governance-amendment statements under §12.

Record the correction as:

REMEDIATED / INDEPENDENT_VERIFICATION_PENDING.

Do not claim closure before verification and owner disposition.

### GOV-002-F02

Severity remains INFO.

Widen its description in accordance with RV-01.

Status: OPEN / CARRY_FORWARD.

No module-status correction is authorised now.

### Other findings

Preserve:

- C-03a R3-F01…F03 OPEN.
- R3-F04 and R3-F05 existing dispositions.
- C-06 latest correction deadline and earlier dependency gate.
- IR-01 partial remediation.
- DOC-001 R2-F04 until C-18.
- Existing GOV-001 carry-forwards.
- All unresolved authoritative source conflicts.
- The 428-versus-426 rationale-count discrepancy.

Do not close unrelated findings.

## 11. MODULE_STATUS non-applicability

I approve the independent reviewer's recommendation to leave MODULE_STATUS.md unchanged.

Authority and rationale:

- STATE-004 requires acceptance-related index consideration.
- DEC-006 limits MODULE_STATUS to actual module implementation status.
- Neither C-03a nor GOV-002 implements or accepts a module.
- The established controlled-task update convention records module implementation tasks.

For this specific acceptance checkpoint, the explicit applicability assessment and no-change disposition satisfy the applicable obligation.

Record this decision in `06-acceptance.md` and supporting evidence.

Preserve MODULE_STATUS.md byte-identical to the independently reviewed baseline.

Do not use this ruling as permission to omit future applicable module-status updates.

The historical omissions identified by F02 and RV-01 remain outstanding.

## 12. Bounded correction of remaining stale navigation records

I expressly authorise targeted updates to the following three files:

1. `docs/04_ui/README.md`
2. `docs/04_ui/ux-master/README.md`
3. `docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`

This is limited acceptance-record maintenance arising from the independent review's identified discrepancies.

### UI README

Correct the stale programme-entry statements concerning:

- GOV-001 publication and merge.
- Effective programme navigation.
- C-03a acceptance and merge.
- Current GOV-002 acceptance status, where applicable.

Preserve all unrelated UI governance rules.

### Programme README

Reconcile:

- The current programme layout.
- The 26 OD-UXM identifiers.
- OD-UXM-01 resolved by evidence.
- 25 unresolved decisions remaining OPEN.
- Zero owner-approved substantive decisions.
- The existing C-03a discovery report.
- The existing `registries/` directory and its three files.
- GOV-001 and C-03a accepted-and-merged status.
- GOV-002 owner-accepted/publication-pending status.
- Appropriate navigation to current programme status and handover.

Do not rewrite the README beyond the verified discrepancies.

### Proposed governance amendments

Correct current-state statements indicating that GA-01 through GA-03 remain pending publication or merge.

Record their implementation and effective status through:

- GOV-001.
- PR #28.
- Merge `2b582da67798fe21d6ae80b03fd29c6b7323101a`.

Correct affected status notes, table entries and front-matter descriptive wording only where needed.

Preserve historical proposal language and previous dispositions.

Do not change the authority, substance or wording of any proposed or adopted governance amendment.

Do not mark GA-07 or other deferred amendments implemented.

Do not claim that the proposed-amendments document itself becomes an authoritative policy.

### Verification boundary

Record these corrections as additional owner-authorised acceptance-record maintenance.

They are not part of the previously independently reviewed `caa02b8` implementation.

Verify their exact diff and preserve before-and-after evidence.

Do not misrepresent them as independently accepted by the earlier review.

## 13. GOV-002 acceptance-index reconciliation

Update the expressly authorised living records.

### CURRENT_STATE.md

Reconcile sections 4, 5 and 8.

Record GOV-002 as owner-accepted within its bounded scope.

Record publication pending as a dated status.

Preserve:

- Implementation baseline `f35ae84`.
- Latest accepted UI implementation `d4103ec`.
- Existing backend-baseline discrepancy.
- Programme repository baseline `761afeab`.

Do not claim full CURRENT_STATE re-verification.

### DOCUMENT_REGISTER.md

Record GOV-002's owner acceptance and exact accepted commit.

Link the independent review and acceptance record.

Do not claim GOV-002 publication or merge has occurred.

Preserve unrelated document registrations and statuses.

### PROGRAMME_STATUS.md and HANDOVER.md

Record:

- DOC-001: ACCEPTED / MERGED.
- GOV-001: ACCEPTED / MERGED.
- C-03a: ACCEPTED / MERGED.
- GOV-002: OWNER ACCEPTED / PUBLICATION PENDING.
- C-03b: NOT_STARTED / NOT_AUTHORISED.
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Programme architecture: NOT_ACCEPTED.
- UXM-01…08: NOT_ACCEPTED.
- Application implementation: NOT_AUTHORISED.

The next mandatory checkpoint is separately authorised GOV-002 publication.

Use dated current-status statements.

Do not invent the future acceptance-record commit hash within its own content.

## 14. Future governance-drift prevention

I approve the independent reviewer's proposed mechanism as an owner-directed operating preference for future separately authorised acceptance checkpoints, subject to existing repository rules.

For each subsequent acceptance instruction:

1. Expressly name CURRENT_STATE.md.
2. Expressly name DOCUMENT_REGISTER.md.
3. Expressly name the applicable programme living records.
4. Assess and document MODULE_STATUS.md applicability.
5. Authorise MODULE_STATUS.md modification only where applicable.
6. Verify and reconcile the preceding task's actual publication and merge.
7. Preserve historical acceptance records unchanged.
8. Distinguish accepted implementation from pending publication.
9. Use dated publication-status statements.
10. Reconcile completed merges during the next appropriate authorised record checkpoint.

The objective is to avoid creating standalone governance tasks solely because a preceding acceptance-record checkpoint omitted an applicable index.

This mechanism does not grant standing write authority.

Every task still requires its own exact scope and owner authorisation.

Do not amend GA-04R, STATE-004, the tasks README or the master programme mandate.

Record this owner ruling in the append-only decision and continuation records.

## 15. Task metadata and append-only records

Update GOV-002 `task.json` according to the established schema.

Required:

- `state`: ACCEPTED.
- `acceptanceStatus`: ACCEPTED.
- `resultingCommit`: `caa02b8e921564cc758e8ff098030de59b8295d5`.
- `acceptance.acceptedCommit`: same exact commit.
- Actual acceptance timestamp.
- Owner acceptance basis.
- `reviewExecutionId`: null.

Preserve appropriate historical findings.

Do not invent a new lifecycle state or execution identifier.

Append to:

- OWNER_DECISION_REGISTER.md.
- FINDINGS_REGISTER.md.
- CONTINUATION_ROADMAP.md.

Record the owner rulings, finding dispositions, additional bounded documentation corrections and future checkpoint mechanism.

Preserve historical bytes and front matter.

All 26 substantive OD-UXM identifiers remain intact.

OD-UXM-02…26 remain OPEN.

No substantive owner decision is approved through this acceptance.

Distinguish the three independent INFO findings from the two implementation-session INFO observations.

Avoid double-counting RV-01 and the expanded F02 when describing the underlying discrepancy.

## 16. Exact authorised paths

The maximum authorised changed set comprises the following 15 files.

### GOV-002 task directory

Under:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/`

1. `04-review.md` — new.
2. `06-acceptance.md` — new.
3. `06-acceptance-instruction.md` — new.
4. `06-acceptance-evidence.md` — new.
5. `task.json` — existing.

### Governance indexes

6. `docs/00_project_state/CURRENT_STATE.md`
7. `docs/DOCUMENT_REGISTER.md`

### Programme living records

8. `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
9. `docs/04_ui/ux-master/HANDOVER.md`

### Append-only programme registers

10. `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
11. `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
12. `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`

### Additional bounded navigation reconciliation

13. `docs/04_ui/README.md`
14. `docs/04_ui/ux-master/README.md`
15. `docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`

All other paths are protected.

In particular:

- MODULE_STATUS.md.
- All previous task records other than the named GOV-002 task.json.
- All independently reviewed C-03a discovery outputs.
- All requirement registries.
- All authoritative masters.
- All module blueprints.
- STATE-004.
- STATE-006.
- Tasks README.
- Root CLAUDE.md.
- DECISION_LOG.md.
- OPEN_FINDINGS.md.
- Preserved mandate and source manifest.
- Application code.
- Tests.
- Configuration.
- CI.
- Dependencies.
- Migrations.
- Capability gates.
- Deployment infrastructure.

Do not modify any separate Codex experimental workspace.

## 17. Validation and evidence requirements

Before committing, verify:

### Review and acceptance evidence

- Exact independent review source checksum.
- Complete preserved review.
- Redaction integrity.
- GA-11-confirmed acceptance instruction.
- Exact accepted implementation commit.
- Actual owner acceptance timestamp.
- All owner-approved dispositions.
- Retained independence and fidelity limitations.

### Governance reconciliation

- Correct GOV-002 acceptance status.
- Applicable STATE-004 obligations addressed.
- MODULE_STATUS remains unchanged.
- CURRENT_STATE and DOCUMENT_REGISTER reconciled.
- Programme status and handover consistent.
- Three additional navigation-document corrections confined to their authorised scope.
- No substantive governance amendment.
- No future merge falsely recorded.

### Finding integrity

- RV-01 carried forward.
- RV-02 retained limitation.
- RV-03 bounded owner adjudication.
- F01 corrections pending independent verification.
- F02 expanded and carried forward.
- F15 not prematurely closed.
- C-03a historical totals preserved.
- All 25 unresolved OD-UXM decisions remain open.
- R3-F01…F03 correction deadline preserved.

### Repository integrity

- Exact changed-path allowlist.
- No protected path changed.
- No accepted C-03a output changed.
- GOV-002 implementation instruction unchanged.
- Three append-only prefixes preserved.
- Task JSON valid.
- Source manifest 4/4.
- Preserved mandate unchanged.
- Mandate structure: 66 sections / 13 Parts.
- Relative links and anchors checked.
- Whitespace clean.
- Sensitive-data exposure scan.
- Git integrity passes.

Verify the actual staged diff before committing.

After committing, use the actual baseline-to-head diff, not an empty staged diff, to reproduce applicable post-commit checks.

Do not claim that implementation-session or acceptance-session verification constitutes independent review.

Do not run application tests or the conductor validator.

## 18. Local acceptance-record commit

I authorise one local documentation-only acceptance-record commit.

Expected branch:

`docs/AIX-UI-MASTER-001-GOV-002`

Expected parent:

`caa02b8e921564cc758e8ff098030de59b8295d5`

Suggested commit message:

`docs(ux-master): record GOV-002 acceptance and reconcile governance indexes`

Verify after committing:

- Exact new commit SHA.
- Exact parent.
- Single local acceptance-record commit.
- Clean working tree.
- Empty stash.
- No unauthorised ref movement.
- Local main unchanged.
- Cached origin/main unchanged.
- C-03a branch unchanged.
- Git configuration unchanged.
- Git integrity passes.

Do not push.

The next publication checkpoint should include targeted verification of the acceptance-record diff, especially the three newly authorised navigation-document corrections.

Do not require another complete GOV-002 implementation review unless material discrepancies are found.

## 19. Completion report

Return all 20 sections:

A. Actual model, effort, session and independence.

B. GA-11 acceptance-instruction provenance.

C. Independent review preservation and source verification.

D. Repository preflight and ancestry.

E. Formal owner acceptance evidence and timestamp.

F. Exact accepted scope and exclusions.

G. Independent finding dispositions RV-01…RV-03.

H. Existing finding dispositions F01, F02 and C03A-F15.

I. MODULE_STATUS non-applicability decision.

J. Three bounded navigation-document corrections.

K. CURRENT_STATE and DOCUMENT_REGISTER reconciliation.

L. Programme status and handover.

M. Governance-drift prevention ruling.

N. Append-only owner decisions, findings and roadmap.

O. GOV-002 task metadata.

P. Actual pre-commit and post-commit validation results.

Q. Exact changed paths and diff statistics.

R. Full acceptance-record commit SHA and parent.

S. Final repository integrity, retained limitations and remaining obligations.

T. Publication prerequisites and mandatory next checkpoint.

Distinguish:

- VERIFIED.
- REPORTED.
- CUMULATIVE.
- OWNER-RELAYED.
- INFERRED.
- UNVERIFIED.

## 20. Mandatory stop

STOP after recording acceptance, completing the bounded documentation updates, performing validation and creating one local acceptance-record commit.

Do not:

- Push.
- Create a pull request.
- Merge.
- Fetch.
- Perform further substantive remediation.
- Modify MODULE_STATUS.md.
- Correct C-03a requirement attributes.
- Close unverified findings.
- Approve substantive OD-UXM decisions.
- Amend standing governance policies.
- Start C-03b.
- Start another planning or implementation task.
- Activate any production functionality.

Final GOV-002 status:

**OWNER ACCEPTED / PUBLICATION PENDING.**

C-03b remains:

**NOT_STARTED / NOT_AUTHORISED.**

Await the separate publication instruction.

END OF PROMPT.
<!-- END PRESERVED INSTRUCTION -->
