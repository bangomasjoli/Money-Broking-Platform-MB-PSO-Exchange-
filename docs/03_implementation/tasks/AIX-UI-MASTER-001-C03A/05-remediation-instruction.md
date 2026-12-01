# 05 Remediation instruction — AIX-UI-MASTER-001-C03A round R1 (instruction as received)

> **Provenance header (added at preservation; not part of the instruction).** Preserved under the owner's bounded, task-specific preservation authorisation (instruction §3, §20, §23). This is not general implementation of GA-07.

| Item | Value |
|---|---|
| Source | Owner instruction pasted into the R1 session (2026-12-01); no original file supplied |
| Session copy | Written by the R1 session to its scratchpad from the text received; SHA-256 computed before any repository access |
| SHA-256 | `ded8f892a31e7cc3f57ba35e8d66b9b25e40bfab18452fd705f164f22ff1c0b1` |
| Size | 28,579 bytes; 966 lines; UTF-8; LF; one trailing newline |
| Structure | 30 numbered sections (§1–§30), none missing or duplicated; 30 completion-report items (A–Z, AA–AD) |
| Owner confirmation | **Confirmed in-session before repository access:** "I confirm the C-03a R1 remediation instruction-as-received SHA-256: `ded8f892…ff1c0b1` … Original-source byte-level fidelity remains UNVERIFIED." SESSION-RELAYED |
| Fidelity limitation | The copy is the session's transcription of pasted text. Byte-level fidelity to the owner's original is **UNVERIFIED** |
| Preserved-block SHA-256 | The bytes between the line after `<!-- BEGIN PRESERVED INSTRUCTION -->` and the line `<!-- END PRESERVED INSTRUCTION -->` (the instruction's own trailing newline included) hash to the same `ded8f892a31e7cc3f57ba35e8d66b9b25e40bfab18452fd705f164f22ff1c0b1` (VERIFIED by R1) |
| Redactions | None. The text contains no machine-specific absolute path (`~/AIX-Full-Compliance` is the repository's home-relative name, already used in committed C-03a records) |

<!-- BEGIN PRESERVED INSTRUCTION -->
# AIX-UI-MASTER-001-C03A-R1 — BOUNDED REQUIREMENTS DISCOVERY REMEDIATION

## 1. Owner authorisation

I authorise one bounded remediation round for AIX-UI-MASTER-001-C03A, following the independent Opus review verdict REMEDIATE.

The reviewed implementation is:

`6e77106ed6f3a60a37243376d303beda509acb55`

The objective is to correct the identified extraction, traceability, classification and documentation-governance defects without restarting the complete requirements extraction.

C-03a remains NOT_ACCEPTED.

This authorisation does not approve the existing source conflicts, owner decisions, programme architecture, regulatory interpretations or application implementation.

## 2. Execution configuration

- Task: AIX-UI-MASTER-001-C03A.
- Remediation round: R1.
- Requested model: Claude Sonnet 5.5.
- Requested effort: High, if available.
- Session: Fresh.
- Execution mode: Serial.
- Scope: Documentation-only remediation.
- Independent review: Required after remediation.

Declare the actual model, observable effort, session independence, automatically loaded instructions and execution limitations.

This is a task-specific model selection subject to STATE-004.

No permanent exception is introduced.

Do not use external memory as an authoritative source.

Do not create or modify memory records.

No parallel repository writers or sub-agents.

## 3. GA-11 provenance checkpoint

Before repository access:

1. Save this entire remediation instruction in the authorised session scratchpad.
2. Calculate its SHA-256.
3. Report byte count, line count and numbered-section completeness.
4. Request owner confirmation.
5. Proceed only after confirmation.

The instruction-as-received becomes operative after owner confirmation.

Original-source byte fidelity remains UNVERIFIED unless independently established.

The owner additionally authorises preservation of the confirmed remediation instruction in the exact C-03a task-record path specified in §23, subject to stricter repository governance.

This is a bounded task-specific preservation authorisation, not general implementation of GA-07.

## 4. Independent review source

The owner will supply the complete C-03a independent review output headed:

`AIX-UI-MASTER-001-C03A — Independent Requirements and Source-Coverage Review`

It reviews implementation commit:

`6e77106ed6f3a60a37243376d303beda509acb55`

Review verdict: REMEDIATE.

Independent findings:

- 0 BLOCKER.
- 0 HIGH.
- 4 MEDIUM.
- 4 LOW.
- 4 INFO.

Review instruction-as-received SHA-256:

`35834c104849dc33d4128651e1bbc11136e9659dab8e27996fb3ea649875b1ee`

That is the review instruction checksum, not the review output checksum.

Preserve the supplied review output in the authorised session scratchpad.

Calculate a separate checksum for that output.

Report its size, line count, sections and fidelity limitations.

Confirm that sections A–AH and findings C03A-RV-01 through C03A-RV-12 are present.

Do not reconstruct the full review from a summary.

Do not access another session's scratchpad.

If the complete review has not been supplied, stop and request it before substantive remediation.

## 5. Repository preflight

Authorised repository:

`~/AIX-Full-Compliance`

Authorised origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

Expected current branch:

`docs/AIX-UI-MASTER-001-C03A`

Expected HEAD:

`6e77106ed6f3a60a37243376d303beda509acb55`

Expected local main and cached origin/main:

`2b582da67798fe21d6ae80b03fd29c6b7323101a`

Verify:

- Repository identity.
- Origin.
- Current branch.
- Exact HEAD.
- Parent commit.
- Clean working tree.
- Empty stash.
- Existing branch history.
- Local main.
- Cached origin/main.
- FETCH_HEAD.
- Existing refs.

The original implementation commit must remain unchanged.

Do not contact the remote.

Do not fetch, pull, push, switch branches, reset, amend, rebase, merge or stash.

Stop if the repository does not match the expected state.

## 6. Governance and source reading

Follow the prescribed repository reading order.

Read the applicable governing instructions, including:

- Root CLAUDE.md.
- STATE-004.
- STATE-006.
- Tasks README.
- DOC-001 acceptance record and complete GA-04R clauses.
- GOV-001 acceptance record.
- Applicable programme records.

Read the entire independent C-03a review.

Read the C-03a report, relevant registry sections and original task records.

Use sequential reading for large files.

Read the actual authoritative source provisions necessary to reproduce each finding.

Primary sources remain:

`docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md`

`docs/01_masters/01_Project_Charter_v1.6.md`

Both are approved architecture sources, jointly promoted under DOC-ALIGN-001.

Do not amend them.

If governing instructions conflict, follow the stricter rule and disclose the conflict.

## 7. Preserve the independent review

Create the authorised:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md`

Preserve the complete independent review text, including sections A–AH.

Add a clearly separated provenance header stating:

- Reviewed implementation SHA.
- Reviewer model and effort declaration.
- Context and model independence limitations.
- Review verdict.
- Review instruction checksum.
- Review output as-received checksum.
- Source fidelity limitations.
- Owner-supplied source.
- Preservation method.
- Any redactions.

Preserve substantive findings and review wording unchanged.

Remove machine-specific absolute scratchpad paths only where required by repository rules.

Disclose each redaction without reproducing sensitive paths in the committed record.

Calculate the checksum of the actual preserved review block.

Do not confuse the preserved review-block checksum with an independently verified original review checksum.

Do not silently correct errors in the historical review.

Record any discrepancies separately in remediation evidence.

Preservation does not constitute owner acceptance.

## 8. RV-01 — Complete prohibition inventory

The reviewer identified 85 non-restatement prohibited records absent from the P1–P40 cross-reference inventory:

- 71 ARC-00 records.
- 14 ARC-01 records.

Reproduce these counts independently.

Do not treat them as unquestioned denominators.

Complete the prohibition and exclusion inventory.

The owner selects the comprehensive inventory option, not the selective-summary option.

Every prohibited registry record must be mapped to at least one appropriate prohibition group.

At minimum, address:

- Venue activation before due diligence and required notification.
- Travel Rule missing-data transfer restrictions.
- Settlement and FX prohibitions.
- Market-data redistribution rights.
- Rejected, suspended and frozen client restrictions.
- Partial-fill and slippage absorption.
- Cross-client data access.
- Customer Support negative permissions.
- Continuous executable depth streams.

Preserve all existing P1–P40 identifiers.

Add new groups only where existing groups cannot faithfully represent the requirement.

For every group, preserve:

- Authoritative source.
- Affected requirement IDs.
- Product.
- Scope.
- Prohibition class.
- Applicable environment.
- Conditions.
- Exceptions.
- Carve-outs.
- Negative-test intent.

Do not broaden a product-specific prohibition into a platform-wide prohibition.

Do not weaken a permanent prohibition by describing it as an MVP limitation.

Report final prohibited-record coverage with explicit denominators.

No prohibited record may remain without an inventory mapping.

## 9. RV-02 — Negative-test intent

Reproduce the original reported negative-test gaps:

- ARC-00: 149 of 207 prohibited records.
- ARC-01: 37 of 40 prohibited records.

Correct every non-restatement prohibited record, previously reported as 110 records in total.

Each must have either:

1. A specific proposed negative-test intent; or
2. A valid prohibition-group reference containing an applicable negative-test intent.

Restatements must retain their own source references and traceable negative-test coverage through the primary obligation or appropriate group.

Correct P14, P15, P20, P27, P33 and P34.

Each proposed negative-test intent should identify, where the source supports it:

- Actor or system attempting the action.
- Prohibited action.
- Relevant precondition.
- Applicable product and environment.
- Expected rejection or prevention.
- Required absence of prohibited side effects.
- Expected audit or operational evidence.

Do not invent exact API error codes, interface behaviour or implementation details.

Label test intentions PROPOSED.

Detailed executable acceptance-test design remains C-16.

No application test files may be created.

## 10. RV-03 — Environment classification

Reproduce the candidate population:

- 46 ARC-00 records.
- 17 ARC-01 records.

Inspect all 63 candidates individually.

Verify each against its actual source wording.

Pay particular attention to:

- LIC-0531.
- LIC-0564.
- LIC-0447 through LIC-0453.
- LIC-0266.
- LIC-0299.
- LIC-0457.
- CHT-0173.
- CHT-0181.
- CHT-0194.

The existing R-CTRL profile default must not be used to transform production-specific readiness or activation requirements into universal environment requirements.

Distinguish:

- Controls that must never be bypassed.
- Controls applicable in every environment.
- Production-readiness prerequisites.
- Production-activation gates.
- Build restrictions.
- Internal synthetic demonstration restrictions.
- External demonstration restrictions.
- Conditional environment requirements.

ARC-00 §21A rule 7 does not automatically make every production gate applicable to every environment.

Correct incorrect environment fields.

Retain valid universal restrictions.

Do not apply a wholesale replacement without individual source verification.

Produce a 63-candidate disposition matrix containing the old classification, source evidence, corrected classification and rationale.

Inspect any additional records using the same faulty profile default if they are discovered.

Report the actual number corrected.

## 11. RV-04a — Travel Rule and parameter conflicts

Read ARC-00 §10.4 items 13 and 15 and §16 in their full context.

Independently reproduce the identified tension between:

- Counterparty VASP due diligence described as conditional.
- `counterparty_vasp_dd_required = true`.
- Transfer blocking described as conditional.
- `travel_rule_block_on_missing_data = true`.

Inspect LIC-0301, LIC-0303 and NR-022.

Correct the classification that caused distinct §16 parameter values to be treated as non-requirement material.

Inspect the entire NR-022 source range for additional material parameter values that may have been omitted.

Also inspect the Source of Funds and Source of Wealth distinctions identified in RV-07.

Preserve each relevant source statement and parameter separately.

Record the exact source conditions.

Identify unresolved inconsistencies without silently resolving them.

Extend F10 where appropriate or create a separately traceable finding.

Add the relevant conflicts to OD-UXM-26 by append-only entry.

Do not invent:

- Travel Rule thresholds.
- Mandatory data fields not established by these sources.
- Regulatory retention periods.
- Exception permissions.
- Regulatory interpretations.

Binding regulatory primary-source research remains C-02a.

Preserve the existing VASP directory ownership dependency.

## 12. RV-04b — Executable PTR conflict

Read ARC-00 §9.2 and §11.2 item 9 in context.

Inspect LIC-0224 and LIC-0394.

Reproduce the apparent inconsistency between:

- Executable PTR classified as a standing restriction.
- The statement that the relevant disabled capabilities are not licence locks.

Verify exact scope, terminology and source qualifications.

Extend F05 to include the intra-ARC-00 tension.

Flag both affected requirements.

Append the source conflict to OD-UXM-26.

Do not authorise executable PTR or reinterpret the applicable restriction.

Record the consequences for future trading experience design, product gating and acceptance-test planning.

## 13. RV-04c and RV-04d — Additional source references

Extend F17 to include the corresponding SUR-01 tension at ARC-00 L1696 and L2415, subject to source verification.

Extend F04 to include ARC-01 L434 and CHT-0044 concerning self-custody wording.

Preserve the original source qualifications.

Do not create duplicate findings where an existing finding can be extended.

## 14. RV-05 — Incorrect restatement equivalence

Inspect CHT-0159 and ARC-00 §8.1 item 5.

Independently verify the difference involving "unless separately approved".

Correct the relationship classification to REFINES, CROSS-DOC or another permitted source-supported classification.

Do not use RESTATES where the two obligations have materially different approval conditions.

Clarify the normalised wording so the Money Broking route and Exchange capability are not conflated.

Record the unresolved approval-condition difference.

Do not grant a new authorisation path.

Recalculate primary, refining and restatement counts after correction.

## 15. RV-06 — Summary accuracy

Correct the reported N-01 wording.

Distinguish:

- §12.3 item 1: confirmed literal conflict.
- §12.3 items 9 and 14: inferred design conflicts conditional on the synthetic ledger or clock operating within browser code.

Preserve the actual source rules.

Do not represent the proposed synthetic service boundary as accepted.

Append a superseding clarification to the OD-UXM-18 record.

Independently verify the number of Binance occurrences in ARC-01.

The review reports five occurrences across four records:

L1073, L1370, L1410, L1468 and L1479.

Distinguish occurrence count from requirement-record count.

Correct all relevant C-03a summary statements.

Do not modify the authoritative Charter or select a provider.

## 16. RV-07 — Atomicity corrections

Correct these three requirement records:

### LIC-0265

Separate Source of Funds and Source of Wealth requirements.

Preserve the different conditionality and §16 parameter values.

### LIC-0416

Separate unconditional client-status validation from conditional AML validation.

### LIC-0454

Separate §12.5 item 11 concerning real LP keys only after approval.

Record the approval gate independently and classify it correctly.

Preserve existing stable IDs.

Allocate new IDs after the existing registry range or use another explicitly documented backward-compatible identifier scheme.

Do not renumber unaffected records.

Maintain a one-to-many traceability mapping for each split requirement.

For LIC-0531, LIC-0564 and LIC-0168:

- Preserve all individual activation, go-live and venue gate conditions.
- Explicitly carry per-condition atomisation or sub-ID requirements to C-05 and C-16.
- Do not unnecessarily redesign the full registry.

## 17. RV-08 — GA-04R governance deviation

Owner decision:

I do not ratify the earlier front-matter metadata changes as a general interpretation of GA-04R.

Restore the exact previous `baseline_commit` line in:

- OWNER_DECISION_REGISTER.md.
- FINDINGS_REGISTER.md.
- CONTINUATION_ROADMAP.md.

Use the value and exact text from baseline commit:

`2b582da67798fe21d6ae80b03fd29c6b7323101a`

The reviewer reports the previous front-matter value was `9ac9bd9`.

Verify rather than assume.

This is an explicitly authorised, narrowly scoped restoration of the earlier unauthorised edit.

After restoration, all further changes to these three records must be append-only.

Preserve the substantive C-03a additions already made.

Record the current verified programme baseline through appended entries and the authorised PROGRAMME_STATUS and HANDOVER updates.

Do not modify GA-04R or create a standing metadata exception.

## 18. RV-09 — Counting terminology

Establish consistent and distinct terminology for:

- Heading-delimited source units.
- Atomic requirement records.
- Primary and refining records.
- Restatements.
- Non-requirement classifications.
- Mechanically verified quotations.
- Semantically verified requirements.

The existing 121/106 source-unit denominator must not be confused with the 606/213 combined counting convention.

Verify the actual counts after remediation.

Correct relevant report, registry and evidence terminology.

Do not present the total record count as the number of unique platform obligations.

## 19. RV-10 — Classification accuracy

Inspect:

- LIC-0004.
- LIC-0510.
- LIC-0501 through LIC-0503.
- CHT-0166 through CHT-0168.

Correct requirement classifications according to actual normative source wording.

Distinguish binding obligations, recommendations, informational text and prohibited actions.

Where a record contains both informational and binding statements, preserve the binding requirement separately where necessary.

Do not automatically align classifications across different source documents if their normative force differs.

Recalculate all affected classification totals.

Document any remaining source inconsistency.

## 20. RV-11 and RV-12 — Evidence limitations

The owner directs:

- General GA-07 implementation remains deferred.
- Do not open a new governance housekeeping workstream.
- Preserve the current review and remediation evidence within the exact authorised task records.
- Retain the historical generator-regeneration limitation.
- Do not claim the original execution generator has been recovered or reproduced.
- Retain the original execution instruction fidelity limitation.
- Do not inspect other sessions' scratchpads.

Preserve the new remediation instruction-as-received in the authorised task record, subject to repository rules.

Include sufficient reproducible validation methods, commands and logic in the remediation evidence for subsequent independent verification.

Temporary scripts may exist only within the authorised session scratchpad.

Do not introduce an unapproved repository generator or executable script.

For RV-12, retain the historical reading limitation and its actual impact assessment.

Do not claim that the first implementation or first review completed mandatory reading that they explicitly disclosed as incomplete.

The next independent review must complete its outstanding full-reading obligations.

## 21. Outstanding independent review coverage

The first review established:

- 769/769 mechanically verified source quotations.
- 527 records with fully reviewed normalised text.
- 242 long records with partial semantic review.
- Limited detailed inspection of attributes D, E and F.
- Incomplete full governance reading.

Preserve these facts accurately.

The remediation round does not convert them into independently verified full semantic coverage.

Prepare a reproducible continuation list identifying the remaining long-record IDs.

Use the original implementation records at `6e77106` and the review's stated method to identify the remaining population.

Map any affected original ID to its remediated successor or split records.

Identify newly created or modified records requiring full independent review.

The subsequent reviewer must inspect:

1. Every changed and newly created requirement.
2. Every remaining partially reviewed long requirement.
3. All material high-risk attributes, particularly D, E and F.
4. The outstanding full governance and programme reading requirements.
5. All remediation dispositions and coverage claims.

Do not claim independent review of your own corrections.

## 22. Owner decisions and findings

Append appropriate updates to the programme decision and findings registers.

Preserve all existing 26 OD-UXM identifiers.

Expected substantive status:

- One resolved by repository evidence.
- 25 OPEN.
- Zero approved.

Extend OD-UXM-26 to include RV-04a and RV-04b.

This approves expansion of the decision's recorded scope only.

It does not resolve OD-UXM-26 or authorise amendment of either master.

Do not resolve OD-UXM-18, OD-UXM-19, OD-UXM-21, OD-UXM-22, OD-UXM-24 or OD-UXM-25.

Preserve all 19 original C-03a findings.

Add or extend evidence and findings without silently erasing historical conclusions.

Record each independent finding RV-01 through RV-12 with:

- Original severity.
- Required remediation.
- Actual correction or retained limitation.
- Affected requirement IDs.
- Source evidence.
- Remaining dependencies.
- Proposed disposition.
- Independent verification required.

Do not mark corrected defects independently CLOSED.

Use an appropriate status such as REMEDIATED / INDEPENDENT_VERIFICATION_PENDING.

RV-11 and RV-12 remain disclosed evidence limitations.

## 23. Exact authorised output paths

The owner authorises modification of the following existing files:

### Discovery outputs

- `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md`
- `docs/04_ui/ux-master/registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md`
- `docs/04_ui/ux-master/registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md`

### Programme records

- `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
- `docs/04_ui/ux-master/HANDOVER.md`
- `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
- `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
- `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`

The last three are append-only except for the exact metadata restoration authorised in §17.

### Existing task metadata

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/task.json`

The owner authorises creation of the following four new task records:

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-instruction.md`

Total authorised paths: 13.

Modify only files necessary to complete this remediation.

Do not edit the original 01-plan, 02-implementation-report or 03-evidence records.

Retain them as historical implementation evidence.

If stricter repository rules prohibit a named output, stop the affected operation and disclose the conflict.

Do not create substitute paths without authorisation.

## 24. Protected scope

Do not modify:

- Approved masters.
- Original programme mandate.
- Original Wave 00 or C-01 reports.
- Historical source manifest.
- Existing prompts directory.
- Programme README.
- PROPOSED_GOVERNANCE_AMENDMENTS.
- CURRENT_STATE.
- DOCUMENT_REGISTER.
- DECISION_LOG.
- OPEN_FINDINGS.
- MODULE_STATUS.
- Root CLAUDE.md.
- STATE-004.
- UI governance README.
- Previous acceptance records.
- Application code.
- Tests.
- Dependencies.
- CI workflows.
- Configurations.
- Migrations.
- Runtime guards.
- Capability gates.

No regulatory, operational or production approval is granted.

No unrelated source-document correction or governance housekeeping is authorised.

## 25. Stable identifiers and change control

Do not regenerate the entire registry indiscriminately.

Preserve unchanged records byte-for-byte where practical.

Every material modification must map to a review finding or an explicitly identified correction required by that finding.

Create a requirement-level change ledger containing:

- Original ID.
- New ID, where applicable.
- Finding addressed.
- Changed attributes.
- Old meaning or classification.
- Corrected meaning or classification.
- Exact source evidence.
- Impact on downstream traceability.

Preserve references to all previous requirement IDs.

Do not delete meaningful source obligations.

Where new requirements are extracted, record why they were absent from the original extraction.

## 26. Remediation validation

Reproduce independently designed documentation checks for:

- Exact baseline and original implementation commit.
- Original reviewed diff.
- Actual added and modified file breakdown.
- Current remediation changed-path scope.
- Original source hashes and blob identities.
- Source manifest 4/4.
- Mandate 66 sections and 13 Parts.
- All requirement IDs unique.
- All source quotations valid.
- Source-unit coverage.
- Complete prohibition-to-record mapping.
- Complete traceable prohibited-record negative-test coverage.
- Environment candidate disposition coverage.
- Travel Rule parameter extraction.
- PTR conflict traceability.
- Atomicity corrections.
- Restatement accuracy.
- Consistent counting terminology.
- Updated classification counts.
- All 26 owner decision IDs retained.
- No unauthorised owner approvals.
- Append-only integrity and exact metadata restoration.
- Historical implementation evidence unchanged.
- Review provenance and preserved-block checksum.
- Remediation instruction provenance.
- Documentation links.
- Task metadata validity.
- Whitespace.
- Sensitive-data scan.
- Repository integrity.

Record actual denominators and results.

Do not reuse pre-remediation totals as current totals.

Distinguish mechanical validation from semantic assessment.

Do not claim the full original generator has been reproduced.

Do not run application tests or the external conductor validator.

## 27. Programme status

Update PROGRAMME_STATUS and HANDOVER to record:

- C-03a original implementation SHA.
- Independent review verdict REMEDIATE.
- Remediation round R1.
- Exact finding dispositions.
- Current extraction counts.
- Remaining limitations.
- Required fresh-context delta review.
- Outstanding independent semantic coverage.
- Outstanding independent governance reading.
- Next intended task C-03b, still NOT_AUTHORISED.

C-03a status after successful remediation:

REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.

Wave 00 remains IN_PROGRESS / NOT_ACCEPTED.

Overall programme architecture remains NOT_ACCEPTED.

UXM-01 through UXM-08 remain unaccepted.

Application implementation remains NOT_AUTHORISED.

## 28. Local commit authorisation

The owner authorises one additional local documentation-only remediation commit on the existing C-03a branch.

Do not amend the original implementation commit.

Suggested commit message:

`docs(ux-master): remediate C-03a requirement coverage and traceability findings`

Verify the complete staged diff.

Commit only authorised changes.

Report the full remediation commit SHA and its parent.

Expected final ancestry:

`2b582da` → `6e77106` → remediation commit.

Local main and cached origin/main must remain unchanged.

Do not publish the branch.

## 29. Completion report

Return the complete remediation report containing:

A. Model, effort and session declaration.

B. GA-11 remediation instruction provenance.

C. Independent review preservation and provenance.

D. Repository preflight.

E. Reviewed implementation ancestry.

F. RV-01 prohibition coverage.

G. RV-02 negative-test coverage.

H. RV-03 environment disposition matrix.

I. RV-04a Travel Rule and parameter corrections.

J. RV-04b PTR conflict corrections.

K. RV-04c and RV-04d additional references.

L. RV-05 restatement correction.

M. RV-06 summary corrections.

N. RV-07 atomicity corrections.

O. RV-08 metadata restoration.

P. RV-09 counting terminology.

Q. RV-10 classification corrections.

R. RV-11 and RV-12 evidence limitations.

S. Owner decision and finding-register integrity.

T. Updated source and requirement counts.

U. Requirement-level change ledger.

V. Outstanding independent review coverage.

W. Validation methods and results.

X. Exact changed paths and diff statistics.

Y. Full remediation commit SHA.

Z. Remaining blockers and proposed finding dispositions.

AA. Final task status.

AB. Recommended fresh-context independent review scope.

AC. Final repository integrity.

AD. Confirmation of unchanged application and production behaviour.

## 30. Mandatory stop

Execute only the bounded C-03a R1 remediation.

Do not:

- Record owner acceptance.
- Approve open decisions.
- Resolve regulatory interpretations.
- Amend authoritative masters.
- Push.
- Open a pull request.
- Merge.
- Start C-03b.
- Start another C-task.
- Implement GA-07 generally.
- Create final canonical UXM specifications.
- Begin application implementation.
- Modify production or capability controls.

If the remediation cannot be completed within session limits, preserve only authorised completed work, report exact remaining scope and use an accurate incomplete status.

Do not claim completion prematurely.

STOP after the authorised local documentation commit and completion report.

Await independent review and further explicit owner instructions.

END OF PROMPT.
<!-- END PRESERVED INSTRUCTION -->
