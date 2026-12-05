# 05 Remediation instruction — AIX-UI-MASTER-001-C03A round R2 (instruction as received)

> **Provenance header (added at preservation; not part of the instruction).** Preserved under the owner's bounded, task-specific authorisation for round R2 (instruction §24 lists this file). This is not general implementation of GA-07.

| Item | Value |
|---|---|
| Source | Owner instruction pasted into the R2 session (2026-12-02); no original file supplied |
| Session copy | Written by the R2 session to its scratchpad from the text received, with one final line feed appended by the session; SHA-256 computed before any repository access |
| SHA-256 | `75f295bc2ae2568640be6f8785331dbbcbba44c3ac8af40ee32bdcd27591f338` |
| Size | 24,704 bytes; 814 lines; UTF-8; LF; one trailing newline |
| Structure | 29 numbered sections (§1–§29), none missing or duplicated; completion-report items A–V |
| Owner confirmation | **Confirmed in-session before repository access:** "I confirm the R2 remediation instruction-as-received SHA-256: `75f295bc…7591f338` … 24,704 bytes. 814 lines. All 29 numbered sections. Original-source byte-level fidelity remains UNVERIFIED." SESSION-RELAYED |
| Fidelity limitation | The copy is the session's transcription of pasted text (final line feed added by the session). Byte-level fidelity to the owner's original is **UNVERIFIED** |
| Preserved-block SHA-256 | The bytes between the line after `<!-- BEGIN PRESERVED INSTRUCTION -->` and the line `<!-- END PRESERVED INSTRUCTION -->` (the instruction's own trailing newline included) hash to the same `75f295bc2ae2568640be6f8785331dbbcbba44c3ac8af40ee32bdcd27591f338` (VERIFIED by R2) |
| Redactions | None. The text contains no machine-specific absolute path (`~/AIX-Full-Compliance` is the repository's home-relative name, already used in committed C-03a records) |

<!-- BEGIN PRESERVED INSTRUCTION -->
# AIX-UI-MASTER-001-C03A — REMEDIATION ROUND R2

## 1. Owner authorisation

I authorise a second bounded remediation round for AIX-UI-MASTER-001-C03A, following the independent R2 review verdict REMEDIATE.

Reviewed target:

`0828473eeab0bf7c669129c276a1f73e0c11e71f`

Address all findings C03A-R2-F01 through C03A-R2-F10 and record the bounded owner adjudication of R2-F11.

The primary objective is to eliminate incorrect environment applicability, production activation classifications and unsupported narrowing or expansion of authoritative controls.

Do not restart the complete source extraction.

C-03a remains NOT_ACCEPTED.

## 2. Execution configuration

- Model: Claude Sonnet 5.5, subject to STATE-004.
- Effort: High, if available.
- Session: Fresh.
- Execution: Serial.
- Scope: Documentation-only remediation.
- Independent review: Required.

Declare actual model, observable effort, session status, automatically loaded instructions and limitations.

Do not use sub-agents, parallel writers or external memory as an authoritative source.

Do not create or modify memory records.

## 3. GA-11 provenance

Before repository access:

1. Preserve this complete instruction as received in the authorised scratchpad.
2. Calculate SHA-256.
3. Report byte count, line count and numbered-section completeness.
4. Request owner confirmation.
5. Proceed only after confirmation.

Original-source byte-level fidelity remains UNVERIFIED unless independently established.

Preserve the confirmed instruction in the exact authorised task-record path specified below.

## 4. Independent R2 review source

The owner will supply the complete R2 independent review:

`AIX-UI-MASTER-001-C03A-R2: Independent remediation and coverage review`

Verdict: REMEDIATE.

Reviewed commit:

`0828473eeab0bf7c669129c276a1f73e0c11e71f`

Expected owner-supplied review file:

`Pasted text(20261201-165118).txt`

Expected file SHA-256:

`670732f7dbe958aa969f427c9629b7e24b7d52c60a2309e7b27daa81f88a01a3`

Expected size: 19,936 bytes.

Expected lines: 295.

The review instruction checksum is separately:

`3267264b8e19ce316404cfcc57aa2b0ce2c82def75fde903e85ebeb389727bb6`

Verify the supplied review output against its expected checksum, size and completeness.

Verify all sections A–AH, including combined sections, and findings C03A-R2-F01 through C03A-R2-F11.

Do not reconstruct the review from a summary.

Do not access another session's scratchpad.

If the file matches and all prerequisites are satisfied, no additional checksum confirmation is required for the review-output file.

If it does not match, disclose the discrepancy and stop before substantive remediation.

## 5. Repository preflight

Authorised repository:

`~/AIX-Full-Compliance`

Origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

Branch:

`docs/AIX-UI-MASTER-001-C03A`

Expected ancestry:

- Programme baseline: `2b582da67798fe21d6ae80b03fd29c6b7323101a`
- Original implementation: `6e77106ed6f3a60a37243376d303beda509acb55`
- R1 remediation: `0828473eeab0bf7c669129c276a1f73e0c11e71f`

Verify identity, origin, branch, exact HEAD, ancestry, clean tree, empty stash, refs, local main, cached origin/main and FETCH_HEAD.

Do not contact the remote.

Do not fetch, pull, push, switch branches, merge, reset, amend, rebase or stash.

Stop on an unexpected repository state.

## 6. Mandatory reading checkpoint

Complete the applicable governance reading before modifying the registry.

Read in full:

- Root CLAUDE.md.
- CURRENT_STATE.
- STATE-004.
- STATE-006.
- DOCUMENT_REGISTER.
- DECISION_LOG.
- OPEN_FINDINGS.
- MODULE_STATUS.
- Tasks README.
- UI governance README.
- DOC-001 acceptance record.
- GOV-001 acceptance record.
- Programme README.
- PROGRAMME_STATUS.
- HANDOVER.
- CONTINUATION_ROADMAP.
- OWNER_DECISION_REGISTER.
- FINDINGS_REGISTER.
- PROPOSED_GOVERNANCE_AMENDMENTS.
- The complete C-03a task records.
- The complete supplied R2 review.

Read both primary masters and the current C-03a discovery report in consecutive ranges.

Read relevant preserved mandate, C-01 and Wave 00 provisions where needed for the findings.

Maintain a reading ledger with exact paths, total lines, read ranges and completion status.

Do not substitute a keyword search or parser for substantive reading.

Respect repository file-size limitations using sequential reads.

If mandatory reading cannot be completed, do not claim successful completion.

## 7. Owner adjudication — R2-F11

For C-03a only, I explicitly authorise remediation of the current task's unaccepted report and requirement registries, notwithstanding the identified literal ambiguity in GA-04R concerning creation versus modification of existing planning outputs.

This bounded adjudication applies to:

- The previously authorised R1 corrections.
- The R2 corrections expressly named in this instruction.
- The task-specific evidence and instruction filenames previously created during R1.
- The exact additional task records named below.
- One additional local remediation commit.

I accept these specific R1 actions as a bounded owner-approved deviation or interpretation, as applicable.

This does not establish that the original GA-04R wording was unambiguous or that R1 had demonstrated literal compliance before adjudication.

Do not create a permanent amendment to GA-04R or the tasks README.

Do not extend this authorisation to other tasks, approved masters, historical preserved planning records, application files or other protected paths.

Any stricter governing restriction not resolved by this explicit adjudication must still be observed.

General GA-07 implementation remains deferred.

## 8. Historical process limitations

Preserve all previously disclosed limitations:

- Incomplete reading by the original implementation and R1.
- Incomplete source and semantic coverage in the first and second independent reviews.
- Original instruction fidelity limitations.
- Historical generator-regeneration limitation.
- Previous instruction-conformance limitation.

The R2 review reported that its completed governance reading revealed no classification or scope errors caused by the previous reading omissions.

Record that finding accurately.

Do not retrospectively claim the earlier sessions completed mandatory reading.

Do not remove historical disclosures or classify every previous deviation as ratified.

## 9. Preserve the independent R2 review

Create `04-review-r2.md` in the current C-03a task directory.

Preserve the complete supplied review output.

Add a clearly separated provenance header containing:

- Reviewed commit.
- Review model, effort and independence limitations.
- Verdict.
- Review instruction checksum.
- Owner-supplied review-output checksum.
- Preserved review-block checksum.
- Fidelity limitations.
- Any required redactions.

Remove machine-specific absolute scratchpad paths only where repository rules require it.

Disclose all redactions.

Do not silently correct historical reviewer errors.

Record discrepancies separately in R2 remediation evidence.

In particular, investigate the statement that 775 records existed at both `6e77106` and `0828473`.

The expected original count is 769 and the expected R1 count is 775.

Verify actual values directly from the commits.

## 10. R2-F01 — Exhaustive environment applicability assessment

Do not repeat the earlier keyword-selection approach.

Independently enumerate the complete current registry population:

- ARC-00: expected 578 records.
- ARC-01: expected 197 records.
- Combined: expected 775 records.

Create a complete assessment ledger covering every current requirement ID.

For every record, inspect:

1. Authoritative source wording.
2. Normalised requirement.
3. Environment applicability.
4. Build authorisation.
5. Internal synthetic demonstration applicability.
6. External demonstration applicability.
7. Production-readiness requirements.
8. Production-activation requirements.
9. Applicable conditions and exceptions.
10. Relevant cross-referenced controls.

Every record must receive an individually traceable disposition.

The complete population is the denominator, not a selected keyword subset.

Assess the original 394 R-CTRL-default records and reproduce the reported 351 remaining records at `0828473`.

Reconcile these figures against the previous 63-candidate and 87-candidate assessments.

Explain any differences.

Do not assume that only records retaining the R-CTRL default can be incorrect.

## 11. Environment classification methodology

Distinguish the following:

- Universal control.
- Universal prohibition.
- Product-specific prohibition.
- Environment-specific prohibition.
- Production-readiness prerequisite.
- Production-activation gate.
- Product-classification gate.
- Build-time authorisation.
- Non-production capability availability.
- Internal synthetic demonstration permission.
- External demonstration permission.
- Conditional requirement.
- Environment applicability not established by source.
- Unresolved source conflict.

These are assessment categories, not new authoritative policy or runtime capability states.

A production activation requirement must not automatically prohibit non-production development.

A non-production capability allowance must not automatically relax universal controls.

A gated capability must not be described as a control that must be operational before production activation unless the source establishes that requirement.

An unresolved regulatory or classification question must not be represented as resolved.

Where source language does not establish an environment, record the uncertainty.

Do not invent permission or restrictions.

## 12. Complete disposition ledger

Create the authorised environment-assessment record containing every requirement ID and, at minimum:

- Source reference.
- Previous environment classification.
- Previous activation classification.
- Applicable authoritative condition.
- Assessment category.
- Corrected environment classification, if required.
- Corrected activation classification, if required.
- Carve-outs or exceptions.
- Conflict or decision reference.
- Rationale.
- Disposition.

Use dispositions such as:

- VERIFIED_RETAIN.
- CORRECTED.
- UNRESOLVED_SOURCE_CONFLICT.
- NOT_STATED_IN_SOURCE.

Do not generate rationales mechanically from the previous registry values.

Automation may support enumeration, completeness checking and reporting, but the classifications must be based on actual source meaning.

Validate that no registry ID is missing from the ledger.

Report complete population totals, corrected counts, retained counts and unresolved counts.

## 13. Mandatory R2-F01 corrections

Independently verify and correct the records identified by the reviewer:

- LIC-0169.
- LIC-0215.
- LIC-0112.
- LIC-0400.
- LIC-0218.
- CHT-0035.
- LIC-0234.
- LIC-0557.
- LIC-0558.
- LIC-0561.
- CHT-0025.
- LIC-0080.

Compare these against the relevant source provisions and corresponding requirements.

Pay particular attention to:

- Venue activation.
- Non-production order-type availability.
- Production order-type restrictions.
- Exchange feature activation.
- Unresolved regulatory questions.
- Securities Exchange versus Money Broking internal matching.
- PLAUSIBLE versus authorised capability status.

Correct any additional inaccuracies identified through the complete population assessment.

Do not narrow the correction scope to the examples above.

## 14. R2-F02 — LIC-0216 classification gate

Correct LIC-0216.

Read:

- ARC-00 §8A lock F3.
- §21A rules 2 and 5.
- §12A, including the environment applicability and synthetic-instrument provisions.
- Relevant LIC-0462, LIC-0464 and LIC-0465 records.

Preserve the distinction between:

1. Product-classification gates applicable across environments.
2. Regulatory production-activation gates.
3. Separately defined synthetic-instrument carve-outs.

The absence of an approved classification must not be represented as a production-only restriction.

Restore the applicable all-environment fail-closed requirement.

Record the synthetic-instrument carve-out separately and faithfully.

Do not broaden the synthetic carve-out to real, unclassified assets.

Check related records for the same erroneous narrowing.

No runtime guard or capability gate may be modified.

## 15. R2-F03 — Consistent F08 treatment

Inspect:

- LIC-0128.
- LIC-0135.
- LIC-0217.
- LIC-0556.
- LIC-0517.
- CHT-0086.

Identify any additional requirements affected by the same market-depth source conflict.

Apply consistent conflict markers referencing F08 and OD-UXM-18.

Preserve the actual applicable Spot LP-depth wording and environment-specific source statements.

Distinguish LP depth from securities Exchange depth where the sources support that distinction.

Do not invent a non-production exception.

Do not resolve OD-UXM-18.

Ensure no affected requirement incorrectly presents the unresolved conflict as settled.

## 16. R2-F04 and R2-F07 — Prohibition and test coverage quality

Inspect LIC-0224.

Its source covers five standing flags:

- Market making.
- Proprietary trading.
- Spread markup.
- Internal fallback pricing.
- Executable price-target request.

Ensure the prohibition mapping and negative-test intentions cover every applicable flag, not only executable PTR.

Inspect LIC-0205 and tighten its negative-test intention to match the actual source.

Inspect LIC-0226.

Ensure its group mappings and negative-test coverage include every applicable prohibition identified in its source, including the relevant margin, staking, self-custody, privacy-asset, algorithmic-stablecoin and MYR-pair restrictions.

Preserve exact source qualifiers and exceptions.

Review all affected prohibition groups.

Retain P1–P55 identifiers.

Add a new group only where necessary for faithful coverage.

Do not invent executable test details.

C-16 remains responsible for full acceptance-test specifications.

## 17. R2-F05 — CHT-0159 and OD-UXM-26

Reassess CHT-0159's classification and environment attributes.

Preserve the distinction between the Money Broking route, securities Exchange capability and the different approval conditions in the sources.

Determine whether a single record can faithfully express the compound requirement.

Split only where necessary, using backward-compatible identifiers.

The owner approves extending the recorded scope of OD-UXM-26 to include the RV-05 approval-condition inconsistency.

Append the scope extension.

OD-UXM-26 remains OPEN.

This does not approve any particular interpretation, master-document amendment or authorisation path.

## 18. R2-F06 — Seven-day source traceability

Correct LIC-0169's source references.

Independently verify the seven-day qualification in the relevant source, including the reported:

- ARC-00 L816.
- ARC-00 L821.
- ARC-00 L934.
- LIC-0168.

Preserve the exact trigger, condition and applicability.

Do not generalise the seven-day requirement to unrelated regulatory notifications.

Ensure the source quotation, normalised requirement and additional source references are mutually consistent.

C-02a remains responsible for external regulatory verification.

## 19. R2-F08 — Record boundaries

Correct the source boundary involving CHT-0167 and CHT-0168.

Independently verify ARC-01 L1525 and the surrounding success criteria.

Ensure success criterion 30 is cited by the record that normalises it.

Do not lose or duplicate material obligations.

Preserve existing stable identifiers.

Reproduce the quotation validation after correction.

## 20. R2-F09 — Explicit non-activation wording

Inspect LIC-0488 and its authoritative source.

Preserve the explicit meaning:

"No capability in this table is activated in production by this document".

The normalised requirement must not omit this statement merely because similar meaning appears in another attribute.

Do not infer operational or regulatory activation.

## 21. R2-F10 — Living programme records

Correct stale HANDOVER statements concerning:

- Owner decisions: 26 IDs, one resolved by evidence, 25 OPEN.
- Current task commit history.
- Independent review status.
- Outstanding remediation and review requirements.

Verify actual counts.

Do not anticipate acceptance.

CURRENT_STATE's existing stale GOV-001 publication marker remains outside the authorised write scope and is already tracked by F15.

Do not modify CURRENT_STATE.

Do not introduce another governance housekeeping task.

## 22. Original finding dispositions

Preserve the independent R2 disposition matrix for RV-01 through RV-12.

Record the additional corrections and residual findings without rewriting historical review evidence.

Distinguish:

- Previously independently verified corrections.
- Previously identified residual defects.
- New R2 remediation changes awaiting verification.
- Retained evidence limitations.
- Owner adjudications.

Do not mark the latest corrections independently verified or closed.

Record R2-F01 through R2-F10 as remediated only where the actual correction and validation support that status.

R2-F11 must reference the bounded owner adjudication in §7.

Do not interpret that adjudication as a general governance amendment.

## 23. Outstanding semantic review coverage

The R2 review reported:

- A deduplicated review queue of 432 records.
- 248 long and new records individually assessed.
- 184 changed short records not individually assessed semantically.
- Incomplete assessment of attribute D.
- Incomplete adjudication of the environment-default population.
- Incomplete sequential reading of the primary masters and discovery report.

Reproduce the reported populations where possible.

Prepare a stable-ID review continuation ledger.

Include:

- The 184 previously outstanding changed records.
- Every record modified or added in this remediation.
- Every environment or activation disposition requiring independent review.
- Any other identified material unverified attributes.
- The outstanding experience-implication assessment.

Deduplicate overlapping populations.

Do not claim that this implementation session has independently closed the review's outstanding coverage.

The next review must independently assess the complete environment ledger, not merely sample its corrected records.

## 24. Exact authorised write paths

### Existing discovery outputs

- `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md`
- `docs/04_ui/ux-master/registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md`
- `docs/04_ui/ux-master/registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md`

### New environment-assessment ledger

- `docs/04_ui/ux-master/registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md`

### Existing programme records

- `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
- `docs/04_ui/ux-master/HANDOVER.md`
- `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
- `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
- `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`

The last three are strictly append-only.

Do not modify their existing front-matter baseline values.

### Existing task metadata

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/task.json`

### New task records

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-evidence.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-instruction.md`

Total authorised paths: 14.

Only necessary files may be modified.

These exact task-specific outputs are included in the bounded owner adjudication.

Preserve all previous implementation, review and remediation records.

## 25. Protected paths and actions

Do not modify:

- Approved masters.
- Preserved original mandate.
- Historical planning reports.
- SOURCE_MANIFEST.sha256.
- Existing prompts.
- Programme README.
- PROPOSED_GOVERNANCE_AMENDMENTS.
- DOCUMENT_REGISTER.
- DECISION_LOG.
- OPEN_FINDINGS.
- MODULE_STATUS.
- CURRENT_STATE.
- Root CLAUDE.md.
- STATE-004.
- Tasks README.
- UI governance README.
- Previous task evidence.
- Application code.
- Tests.
- Dependencies.
- CI.
- Configurations.
- Migrations.
- Runtime guards.
- Capability gates.

No external research, regulatory interpretation, operational approval, production activation or new architecture approval is authorised.

No general GA-07 implementation.

## 26. Validation and change control

Preserve stable requirement IDs.

Avoid indiscriminate registry regeneration.

Every modified requirement must have a source-backed change-ledger entry.

Reproduce:

- Repository identity and ancestry.
- Original and R1 source counts.
- Complete current registry population.
- Complete environment-assessment ledger coverage.
- Original 394 and remaining 351 R-CTRL populations, or corrected evidence-backed figures.
- All confirmed R2-F01 corrections.
- LIC-0216 fail-closed applicability.
- F08 conflict-marker consistency.
- Complete prohibition and negative-test traceability.
- Corrected CHT-0159 attributes.
- Seven-day source traceability.
- Corrected source boundaries.
- Explicit production non-activation wording.
- Source hashes and Git blobs.
- All requirement quotation references.
- Unique stable IDs.
- Owner decision integrity.
- Append-only integrity.
- Historical manifest 4/4.
- Original mandate 66 sections and 13 Parts.
- Preserved review and instruction checksums.
- Documentation links.
- Task JSON validity.
- Whitespace.
- Sensitive-data scan.
- Repository integrity.
- Authorised changed-path scope.

Do not run application tests or the external conductor validator.

Report any check that cannot be reproduced.

Do not describe a validation as passed when it only establishes field presence rather than semantic accuracy.

## 27. Completion and status gate

R2 remediation is complete only if:

1. Mandatory reading is complete.
2. Every current requirement has an environment and activation disposition.
3. Every identified inaccurate classification is corrected or explicitly recorded as an unresolved source conflict.
4. LIC-0216's control is restored.
5. R2-F03 through R2-F10 are addressed.
6. R2-F11 is recorded accurately.
7. Outstanding independent review coverage is enumerated.
8. Protected scope remains unchanged.

If execution limits prevent complete assessment, record INCOMPLETE / NOT_ACCEPTED.

Provide exact completed and outstanding requirement IDs.

Do not replace comprehensive assessment with another sample.

Do not begin a further task.

After successful remediation:

- C-03a: REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Programme architecture: NOT_ACCEPTED.
- UXM-01 through UXM-08: NOT_ACCEPTED.
- C-03b: NOT_STARTED / NOT_AUTHORISED.

## 28. Commit and completion report

Create at most one additional local documentation-only commit on the existing C-03a branch.

Expected ancestry:

`2b582da` → `6e77106` → `0828473` → R2 remediation commit.

Suggested commit message:

`docs(ux-master): complete C-03a environment applicability remediation`

Inspect the entire staged diff before committing.

Return:

A. Model, effort and session declaration.

B. Instruction and review provenance.

C. Repository preflight and ancestry.

D. Mandatory reading ledger.

E. Bounded GA-04R adjudication.

F. Original and current requirement counts.

G. Complete environment-assessment coverage.

H. R2-F01 corrections and population reconciliation.

I. R2-F02 classification-gate correction.

J. R2-F03 through R2-F10 dispositions.

K. R2-F11 adjudication record.

L. Owner decision integrity.

M. Requirement-level change ledger.

N. Remaining independent semantic review population.

O. Validation methods and results.

P. Exact changed paths and diff statistics.

Q. Full remediation commit SHA and parent.

R. Remaining findings and limitations.

S. Final task status.

T. Recommended R3 independent review scope.

U. Final repository integrity.

V. Confirmation of unchanged application and production behaviour.

## 29. Mandatory stop

Execute only this bounded R2 remediation.

Do not:

- Record owner acceptance.
- Resolve open architecture or regulatory decisions.
- Amend authoritative masters.
- Push.
- Create a pull request.
- Merge.
- Start C-03b.
- Begin another C-task.
- Create final UXM specifications.
- Implement application functionality.
- Modify runtime guards or capability gates.

STOP after the authorised local documentation commit and completion report.

Await independent review and further explicit owner instructions.

END OF PROMPT.
<!-- END PRESERVED INSTRUCTION -->
