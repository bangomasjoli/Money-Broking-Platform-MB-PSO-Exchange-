# 06 Acceptance instruction — AIX-UI-MASTER-001-C03A (instruction as received)

> **Provenance header (added at preservation; not part of the instruction).** Preserved under the owner's bounded, task-specific authorisation for C-03a only (instruction §3, §15). This is not general implementation of GA-07.

| Item | Value |
|---|---|
| Source | Owner instruction pasted into the acceptance recording session (2026-12-03); no original file supplied |
| Session copy | Written by the recording session to its scratchpad from the text received, without the paste wrapper tags and with one final line feed; SHA-256 computed before any repository access |
| SHA-256 | `3fe5d552857266482fb0d5ad84824fbcf6c12f0e179e884f3d90548f6eefc4d0` |
| Size | 19,333 bytes; 673 lines; UTF-8; LF; one trailing newline |
| Structure | 21 numbered sections (§1–§21), none missing or duplicated; completion-report items A–T |
| Owner confirmation | **Confirmed in-session before repository access:** "CONFIRMED — proceed." The confirmation message restated this SHA-256, 19,333 bytes, 673 lines, all 21 numbered sections and all 20 report items, and that original-source byte-level fidelity remains UNVERIFIED. SESSION-RELAYED |
| Fidelity limitation | The copy is the session's transcription of pasted text. Byte-level fidelity to the owner's original is **UNVERIFIED** |
| Preserved-block SHA-256 | The bytes between the line after `<!-- BEGIN PRESERVED INSTRUCTION -->` and the line `<!-- END PRESERVED INSTRUCTION -->` (the instruction's own trailing newline included) hash to the same `3fe5d552857266482fb0d5ad84824fbcf6c12f0e179e884f3d90548f6eefc4d0` |
| Redactions | None. The text contains no machine-specific absolute path (`~/AIX-Full-Compliance` is the repository's home-relative name, already used in committed C-03a records) |
| Later owner message | The confirmation message also supplied the R3 review file location and the timestamp basis. It is not part of this block and has no checksum; its operative statements are quoted in [06-acceptance.md](06-acceptance.md) §1 |

<!-- BEGIN PRESERVED INSTRUCTION -->
# AIX-UI-MASTER-001-C03A — OWNER ACCEPTANCE AND CANONICAL RECORD

## 1. Formal owner acceptance

I approve C-03a at the independently reviewed commit:

`47e75eabf458cb533982c4c332d11af069787666`

I approve the R3 independent review verdict:

ACCEPT — READY FOR OWNER ACCEPTANCE DECISION.

I approve the recommended finding dispositions, retained limitations and bounded carry-forward arrangements specified in this instruction.

No further remediation round is required before C-03a acceptance.

This acceptance is restricted to the C-03a requirements-discovery scope.

## 2. Execution configuration

- Model: Claude Sonnet 5.5, subject to STATE-004.
- Effort: High, if available.
- Session: Fresh.
- Execution: Serial.
- Scope: Documentation-only acceptance recording.
- Application implementation: NOT_AUTHORISED.

Declare actual model, observable effort, session independence, automatically loaded instructions and limitations.

Do not use memory as an authoritative source.

Do not create or modify memory records.

No sub-agents or parallel repository writers.

## 3. GA-11 provenance

Before repository access:

1. Preserve this entire instruction as received in the authorised session scratchpad.
2. Calculate SHA-256.
3. Report byte count, line count and numbered-section completeness.
4. Obtain owner confirmation.
5. Proceed only after confirmation.

Original-source byte-level fidelity remains UNVERIFIED unless independently established.

The confirmed instruction may be preserved in the exact task-specific path authorised in §15.

This does not implement GA-07 generally.

## 4. R3 independent review source

The owner will supply the complete R3 review output:

`AIX-UI-MASTER-001-C03A-R3 — Independent remediation and final coverage review`

Reviewed commit:

`47e75eabf458cb533982c4c332d11af069787666`

Verdict: ACCEPT — READY FOR OWNER ACCEPTANCE DECISION.

Expected owner-supplied file:

`Pasted text(20261203-093559).txt`

Expected SHA-256:

`454e93ad07e6e3077c81055f8e03e6880cdefcadfe091e7186182e372003bd39`

Expected size: 36,661 bytes.

Expected lines: 428.

Review instruction-as-received SHA-256:

`cfc3b1dcc3593f57e7da035f256f0a84f74df2c8c20e84865a444d499e5b2f0b`

Review instruction size: 31,847 bytes.

Review instruction lines: 1,118.

Review instruction sections: 32.

The review-output checksum is separate from the review-instruction checksum.

Verify the actual supplied review file against its expected checksum, size and completeness.

Verify all 33 report sections A–AG and findings C03A-R3-F01 through C03A-R3-F05.

Do not reconstruct the review from a summary.

Do not access another session's scratchpad.

If the file matches the expected checksum and completeness requirements, no additional review-output confirmation is required.

Stop if the review is missing, truncated or materially inconsistent.

## 5. Repository preflight

Authorised repository:

`~/AIX-Full-Compliance`

Authorised origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

Expected branch:

`docs/AIX-UI-MASTER-001-C03A`

Expected ancestry:

- Programme baseline: `2b582da67798fe21d6ae80b03fd29c6b7323101a`
- Original implementation: `6e77106ed6f3a60a37243376d303beda509acb55`
- R1 remediation: `0828473eeab0bf7c669129c276a1f73e0c11e71f`
- R2 remediation: `47e75eabf458cb533982c4c332d11af069787666`

Expected HEAD is the exact R2 remediation commit.

Verify:

- Repository identity and origin.
- Current branch.
- Exact HEAD.
- Ancestry and parent relationships.
- Clean working tree.
- Empty stash.
- Local main and cached origin/main.
- Symbolic origin/HEAD.
- Existing refs.
- FETCH_HEAD.
- Repository integrity.

Do not contact the remote.

Do not fetch, pull, push, switch branches, merge, reset, amend, rebase or stash.

Stop on any unexpected state.

## 6. Applicable governance

Read the applicable repository instructions and acceptance-record requirements.

In particular:

- Root CLAUDE.md.
- STATE-004.
- Tasks README.
- DOC-001 acceptance record, including GA-04R.
- GOV-001 acceptance record.
- Applicable GA-05, GA-08, GA-09, GA-10 and GA-11 provisions.
- The C-03a bounded owner adjudication.
- Current C-03a task metadata.
- Relevant programme records.
- Complete R3 independent review.

Use earlier independent reviews as cumulative evidence for unchanged material where appropriate.

Do not claim personal verification of reading performed in another session.

For C-03a only, I expressly authorise the acceptance recording and exact paths specified in §15.

This is a bounded task-specific authorisation, not an amendment to GA-04R or the tasks README.

## 7. Preserve the R3 independent review

Create:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md`

Preserve the complete supplied review output.

Add a clearly separated provenance header containing:

- Exact reviewed commit.
- Review verdict.
- Reviewer model.
- Effort limitation.
- Context independence.
- Different-model independence.
- Absence of model-family and organisational independence.
- Review instruction checksum.
- Owner-supplied review-output checksum.
- Preserved review-block checksum.
- Source fidelity limitations.
- Any required redactions.

Remove machine-specific absolute scratchpad paths only where required by repository rules.

Disclose every redaction.

Do not silently alter review findings or historical statements.

Calculate and record the actual preserved-block checksum.

The owner-supplied file checksum and redacted preserved-block checksum must remain distinct.

Do not claim that preservation establishes byte fidelity to the original Claude output.

## 8. Exact acceptance scope

I accept the following at `47e75eabf458cb533982c4c332d11af069787666`:

- ARC-00 and ARC-01 requirements discovery.
- Both source requirement registries.
- The environment applicability assessment.
- Source-conflict identification.
- Requirement traceability.
- Prohibition inventory.
- Proposed negative-test intentions.
- Future planning dependencies.
- C-03a documentation and evidence.

This is acceptance of discovery outputs, not approval of executable functionality or unresolved authoritative interpretations.

This acceptance does not approve:

- Wave 00 in full.
- Overall programme architecture.
- UXM-01 through UXM-08.
- Any open owner decision.
- Regulatory interpretations.
- Functional approval authorities.
- Application implementation.
- External demonstration deployment.
- Production activation.
- C-03b execution.

The 775 extracted records are not 775 unique platform obligations or implemented features.

## 9. Review coverage and acceptance evidence

Record the independently reported R3 coverage:

- Both masters read sequentially in full.
- Discovery report read sequentially in full.
- 775/775 quotation references reproduced.
- 775/775 environment applicability assessments.
- 775/775 attribute D assessments.
- 233/233 outstanding semantic queue records assessed.
- 247/247 prohibited records mapped.
- 247/247 prohibited records with negative-test intentions.
- P1–P55 identifiers preserved.
- 12 unresolved source-conflict dispositions.

Final R3 severity totals:

- BLOCKER: 0.
- HIGH: 0.
- MEDIUM: 0.
- LOW: 3.
- INFO: 2.

No acceptance-blocking review defect remains.

Distinguish these review findings from the existing unresolved authoritative source conflicts.

Verify the numerical claims against the committed records where mechanically reproducible.

Do not perform another full semantic review.

## 10. Original and R2 finding dispositions

I approve the complete recommended disposition matrices in R3 review §AB and §AC.

Record every original RV-01 through RV-12 finding and R2-F01 through R2-F11 finding separately.

Preserve exact residual limitations and dependencies.

Do not mark a finding fully resolved where R3 recommends:

- VERIFIED_REMEDIATED_WITH_NONBLOCKING_RESIDUAL.
- RETAINED_LIMITATION.
- OWNER_ADJUDICATED.

In particular:

- RV-03 and RV-05 retain their documented residual findings.
- RV-11 and RV-12 remain retained limitations.
- R2-F01 and R2-F05 retain their non-blocking residuals.
- R2-F11 remains OWNER_ADJUDICATED for C-03a only.

Do not close the underlying source conflicts merely because extraction defects were corrected.

## 11. R3 finding dispositions

I approve the following carry-forward arrangements.

### C03A-R3-F01 — LOW — OPEN / NONBLOCKING

Correct the 46 identified attribute D false negatives at the next authorised registry-edit checkpoint.

Preserve the exact affected requirement IDs from R3 §Z.

Correction must occur before affected experience, field or interaction specifications rely upon the incorrect attributes.

Relevant consumers include C-07, C-11, C-13 and C-14.

### C03A-R3-F02 — LOW — OPEN / NONBLOCKING

Correct CHT-0159's Build, Synthetic demo and External demo fields on a per-part basis.

The Money Broking route must not inherit securities Exchange permissions.

Complete the correction before C-15 or any earlier dependent specification relies on those attributes.

Preserve OD-UXM-26 as OPEN.

### C03A-R3-F03 — LOW — OPEN / NONBLOCKING

Correct LIC-0320's compound-record profile to distinguish:

- Permanent prohibitions.
- Permitted indicative depth display.
- The conditional LP execution-reference recording obligation.

Complete the correction before affected module, workflow, simulation or test specifications rely on the compound profile.

### C03A-R3-F04 — INFO

Record the independently verified historical count clarifications:

- 48 corrected and 3 unresolved within the reported 51-record sweep list.
- Seven additional readiness corrections.
- 81 records with changed field E.
- 84 combined CORRECTED and UNRESOLVED_SOURCE_CONFLICT dispositions.
- Three element-level records changed only in field F.

Preserve historical evidence unchanged.

No substantive remediation required.

### C03A-R3-F05 — INFO

Retain the disclosed rationale-depth limitation affecting 428 ledger rows and the identified LIC-0562 and LIC-0043 template residue.

Record that R3 independently reassessed the dispositions and found no material defect.

No additional remediation required for acceptance.

### Carry-forward enforcement

Record these dependencies in FINDINGS_REGISTER and CONTINUATION_ROADMAP.

The next authorised correction must be incorporated into an appropriate existing downstream checkpoint rather than creating an unnecessary standalone housekeeping workstream.

If no authorised registry-edit checkpoint exists before a dependent task needs the affected fields, obtain bounded owner authorisation before that dependency is consumed.

Do not perform these corrections now.

## 12. Owner decisions and unresolved source conflicts

Preserve all 26 OD-UXM identifiers.

Expected substantive status:

- OD-UXM-01 resolved by repository evidence.
- OD-UXM-02 through OD-UXM-26 OPEN.
- Zero owner-approved substantive decisions in that register.

Preserve OD-UXM-18 and OD-UXM-26 as OPEN.

Preserve OD-UXM-26's expanded scope covering RV-04a, RV-04b and RV-05.

C-03a acceptance does not approve any of those interpretations.

Preserve all C-03a F01–F19 historical findings and unresolved source conflicts.

IR-01 remains partially remediated for ARC-00 and ARC-01 only.

The remaining authoritative masters require their scheduled discovery tasks.

## 13. Retained evidence and governance limitations

Preserve the R3 §Y limitations, including:

- Actual model effort remains UNVERIFIED.
- Original-source byte fidelity remains UNVERIFIED.
- Historical generator-regeneration limitation.
- Original instruction-conformance limitations.
- Earlier mandatory-reading deviations.
- Regulatory meaning not independently verified.
- Same model-family and organisational independence limitations.

The R3 review relied cumulatively on unchanged historical records.

In particular, it did not fully re-read:

- `04-review.md`.
- `05-remediation-evidence.md`.
- `05-remediation-instruction.md`.

For this acceptance decision, I accept reliance on the earlier independent full reading of those unchanged records, together with the reproduced checksums and disclosed targeted checks.

This is a bounded acceptance of that evidence limitation, not a claim that R3 personally satisfied every full-reading instruction.

Do not retrospectively represent previous reading deviations as compliant.

Preserve GA-07 as deferred.

Preserve existing DOC-001 and GOV-001 carry-forwards.

## 14. Record formal acceptance

Create:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md`

Record:

- Task ID.
- Actual owner acceptance date and timezone.
- Actual owner acceptance timestamp where required.
- Exact owner instruction and confirmed provenance.
- Exact reviewed and accepted commit.
- Review verdict.
- Review evidence path and checksum.
- Review independence limitations.
- Acceptance scope.
- Explicit exclusions.
- Original and R2 finding dispositions.
- R3 carry-forward decisions.
- Open owner decisions.
- Retained evidence limitations.
- Regulatory verification dependency.
- Publication status.
- Mandatory next checkpoint.

Update task.json according to its actual repository schema.

Bind acceptance to the independently reviewed commit:

`47e75eabf458cb533982c4c332d11af069787666`

Do not bind acceptance to an unreviewed acceptance-record commit.

Use the repository's established conventions for acceptedCommit, resultingCommit, acceptance timestamp and review execution ID.

Do not invent an execution ID, signature or attestation.

Reconcile open-finding totals with the actual dispositions.

C-03a must not be represented as fully closed with zero remaining findings.

## 15. Exact authorised paths

Existing files permitted to change:

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/task.json`
- `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
- `docs/04_ui/ux-master/HANDOVER.md`
- `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
- `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
- `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`

New task files permitted:

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r3.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-instruction.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance-evidence.md`

Total authorised paths: 10.

The owner decision register, findings register and continuation roadmap are strictly append-only.

Do not modify their existing front matter.

The named task-specific acceptance evidence and instruction filenames are expressly authorised for C-03a only.

Do not create substitute paths without authorisation.

## 16. Protected scope

Do not modify:

- Both requirement registries.
- Environment applicability assessment.
- C-03a discovery report.
- Previous implementation, remediation and review records.
- Approved masters.
- Historical planning reports.
- Preserved mandate.
- Historical source manifest.
- Existing prompts.
- Programme README.
- Proposed governance amendments.
- DOCUMENT_REGISTER.
- DECISION_LOG.
- OPEN_FINDINGS.
- MODULE_STATUS.
- CURRENT_STATE.
- Root CLAUDE.md.
- STATE-004.
- Tasks README.
- UI governance README.
- Application code.
- Tests.
- Dependencies.
- CI.
- Configurations.
- Migrations.
- Runtime guards.
- Capability gates.

The acceptance-record commit must contain no substantive change to the independently reviewed discovery outputs.

## 17. Programme status

Update PROGRAMME_STATUS and HANDOVER accurately.

C-03a:

OWNER_ACCEPTED / PUBLICATION_PENDING.

Use the established repository status vocabulary where it differs.

Record the independent R3 ACCEPT verdict and exact accepted commit.

Wave 00:

IN_PROGRESS / NOT_ACCEPTED.

Overall programme architecture:

NOT_ACCEPTED.

UXM-01 through UXM-08:

NOT_ACCEPTED.

C-03b:

NOT_STARTED / NOT_AUTHORISED.

Next mandatory checkpoint:

Separately authorised publication and pull request.

Do not claim C-03a is merged or published.

## 18. Validation

Independently reproduce applicable documentation checks:

- Exact repository identity and starting commit.
- Commit ancestry.
- Exact authorised changed-path scope.
- Reviewed discovery outputs byte-identical to `47e75ea`.
- Historical task evidence unchanged.
- Protected paths unchanged.
- Preserved R3 review completeness and checksum.
- Preserved acceptance instruction checksum.
- Acceptance bound to the exact reviewed commit.
- All 12 original finding dispositions.
- All 11 R2 finding dispositions.
- All five R3 findings and their dispositions.
- Mandatory carry-forward dependencies.
- All 26 owner decision IDs.
- All 25 unresolved owner decisions remain OPEN.
- Append-only integrity.
- Accurate open-finding totals.
- Task JSON validity.
- Historical source manifest 4/4.
- Mandate structure.
- Documentation links.
- Whitespace.
- Sensitive-data scan.
- Git integrity.

Report actual checks and results.

Do not repeat the complete semantic assessment.

Do not run application tests or the external conductor validator.

If any acceptance-record change affects reviewed requirements or their substantive meaning, stop and report the discrepancy.

## 19. Local acceptance commit

I authorise one local documentation-only acceptance-record commit on the existing branch.

Expected parent:

`47e75eabf458cb533982c4c332d11af069787666`

Suggested commit message:

`docs(ux-master): record owner acceptance of C-03a requirements discovery`

Inspect the complete staged diff before committing.

Commit only the authorised files.

Report the full acceptance commit SHA and parent.

Verify the reviewed discovery outputs remain unchanged.

Local main and cached origin/main must remain unchanged.

Do not publish the branch.

## 20. Completion report

Return:

A. Model, effort and session declaration.

B. GA-11 acceptance instruction provenance.

C. R3 review preservation and provenance.

D. Repository preflight and ancestry.

E. Formal owner acceptance evidence.

F. Exact accepted commit and acceptance scope.

G. Original RV-01 through RV-12 dispositions.

H. R2-F01 through R2-F11 dispositions.

I. R3-F01 through R3-F05 dispositions.

J. Mandatory downstream carry-forward dependencies.

K. Owner decision integrity.

L. Retained evidence and governance limitations.

M. Task metadata and acceptance binding.

N. Updated programme status.

O. Validation methods and results.

P. Exact changed paths and diff statistics.

Q. Full local acceptance commit SHA and parent.

R. Final repository integrity.

S. Publication prerequisites and next action.

T. Confirmation of unchanged reviewed discovery outputs and application behaviour.

## 21. Mandatory stop

Execute only the owner acceptance recording.

Do not:

- Perform additional requirements remediation.
- Resolve open architecture or regulatory decisions.
- Amend authoritative masters.
- Modify the independently reviewed registries or report.
- Push.
- Create a pull request.
- Merge.
- Begin C-03b.
- Start another C-task.
- Create final UXM specifications.
- Implement application functionality.
- Change runtime guards or capability gates.

STOP after the authorised local acceptance commit and completion report.

Await explicit publication authorisation.

END OF PROMPT.
<!-- END PRESERVED INSTRUCTION -->
