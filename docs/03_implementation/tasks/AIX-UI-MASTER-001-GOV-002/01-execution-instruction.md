# 01 Execution instruction — AIX-UI-MASTER-001-GOV-002 (instruction as received)

> **Provenance header (added at preservation; not part of the instruction).** Preserved under the owner's task-specific authorisation for this exact path (instruction §3, §18, §20). This is not general implementation of GA-07 and creates no rule on task filenames.

| Item | Value |
|---|---|
| Source | Owner instruction pasted into the implementing session (2026-12-05); no original file was supplied |
| Session copy | Extracted by script from the implementing session's own transcript record (not retyped), without the paste wrapper tags and surrounding blank lines, with one final line feed. Written to the session scratchpad and hashed **before any repository access** |
| SHA-256 | `b6fd6404537ce6b29f89991d86f88aaf3677a5597a5cd5c8ccde5d92123e51cd` |
| Size | 32,141 bytes; 1,150 LF-terminated lines (754 non-blank); UTF-8; LF; no BOM; one trailing newline |
| Structure | 25 numbered sections (§1–§25), in order; completion-report items A–T (20) in §24; final line `END OF PROMPT.` (with a trailing period) |
| Owner confirmation | **Confirmed in-session before repository access:** "GA-11 CONFIRMED — proceed with GOV-002." The confirmation restated this SHA-256, 32,141 bytes, 1,150 lines, all 25 sections and all 20 report items. SESSION-RELAYED; no durable external record |
| Fidelity limitation | Original-source byte-level fidelity is **UNVERIFIED** (acknowledged in the confirmation). The copy shows what the session received, as recorded by its tool |
| Effort limitation | Equivalence of the observable effort setting to "High" is **UNVERIFIED** (acknowledged in the confirmation) |
| Preserved-block SHA-256 | The bytes between the line after `<!-- BEGIN PRESERVED INSTRUCTION -->` and the line `<!-- END PRESERVED INSTRUCTION -->` (the instruction's own trailing newline included) hash to the SHA-256 above |
| Redactions | None. The text contains no machine-specific absolute path, e-mail address or credential; `~/AIX-Full-Compliance` is the repository's home-relative name, already used in committed records |
| Later owner message | The confirmation message also acknowledged the two limitations and restated the authorised steps and stop condition (one local implementation commit, validation and the A–T report; no publication, merge, owner acceptance or C-03b). It is not part of this block and has no checksum |

<!-- BEGIN PRESERVED INSTRUCTION -->
# AIX-UI-MASTER-001-GOV-002
# GOVERNANCE INDEX RECONCILIATION AND POST-MERGE BASELINE SYNCHRONISATION

## 1. Owner instruction and objective

I authorise AIX-UI-MASTER-001-GOV-002 as a bounded, documentation-only governance reconciliation task.

The objective is to reconcile the canonical repository records following the successful publication and merge of C-03a through PR #29.

This task must:

1. Synchronise the local repository with the verified protected main.
2. Reconcile the outstanding STATE-004 acceptance-index obligations.
3. Correct stale programme status and continuation records.
4. Record the completed C-03a publication and merge.
5. Record the outstanding owner-approved publication decisions.
6. Preserve all substantive findings, dependencies and unresolved decisions.
7. Prepare an accurate canonical starting point for C-03b.

This is not another C-03a remediation round.

This is not a requirements-discovery, architecture, application implementation or regulatory interpretation task.

## 2. Execution configuration

- Task ID: AIX-UI-MASTER-001-GOV-002.
- Model: Claude Sonnet 5.5.
- Effort: High, if available.
- Session: Fresh.
- Execution: Serial.
- Risk classification: MODERATE.
- Scope: Documentation-only governance reconciliation.
- Sub-agents: Not authorised.
- Parallel repository writers: Not authorised.

Declare:

- Actual model.
- Observable effort.
- Session context.
- Automatically loaded instructions.
- Automatically loaded memory or context.
- Relevant limitations.

Do not use external memory as an authoritative source.

Do not create or modify memory records.

The repository is the canonical source of truth.

## 3. GA-11 instruction provenance

Before repository access:

1. Preserve this complete instruction as received in the authorised session scratchpad.
2. Calculate SHA-256.
3. Report byte count.
4. Report line count.
5. Confirm that all 25 numbered sections are present.
6. Confirm that all 20 completion-report items A–T are present.
7. Confirm the final line is END OF PROMPT.
8. Obtain owner confirmation before proceeding.

Do not claim original-source byte-level fidelity unless independently established.

The confirmed instruction may subsequently be preserved in the exact task-specific path authorised in §18.

This is a task-specific instruction-preservation authorisation and does not implement GA-07 generally.

## 4. Verified starting context

The authorised repository is:

`~/AIX-Full-Compliance`

Authorised GitHub repository:

`bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-`

Authorised origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

The owner reports the following completed merge, independently verified through ChatGPT's GitHub connection.

### C-03a implementation history

Previous protected main:

`2b582da67798fe21d6ae80b03fd29c6b7323101a`

Original C-03a implementation:

`6e77106ed6f3a60a37243376d303beda509acb55`

R1 remediation:

`0828473eeab0bf7c669129c276a1f73e0c11e71f`

R2 remediation and independently reviewed discovery:

`47e75eabf458cb533982c4c332d11af069787666`

Owner acceptance-record commit:

`1ea7d782f39a258ae31338743df2c96ae25ecbb8`

### PR #29 merge

Pull request:

https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-/pull/29

Verified merge commit:

`761afeab6e3d796d524d952b06dd92c6271efc40`

Merge timestamp:

- UTC: 2026-12-05T03:01:57Z.
- Asia/Kuching: 2026-12-05T11:01:57+08:00.

Merge parents, in order:

1. `2b582da67798fe21d6ae80b03fd29c6b7323101a`
2. `1ea7d782f39a258ae31338743df2c96ae25ecbb8`

Verified merged tree:

`9f1e660f6cbd001abeb1ee0f6798c29f6b9f7246`

The merged tree equals the approved PR head tree.

The owner explicitly authorised the merge at the exact PR head.

Do not treat this relayed information as personally verified until reproduced by the current session.

## 5. Hosted CI and publication evidence

The owner reports the following verified GitHub results:

- PR: #29.
- Workflow: AIX CI PR.
- Workflow run ID: 47470323388.
- Overall conclusion: SUCCESS.
- Changed files: 25.
- Insertions: 17,527.
- Deletions: 47.
- All changed files under docs/.
- Four branch commits before merge.
- Zero commits behind the approved base before merge.

All five hosted CI jobs passed:

1. A. Static and frontend checks.
2. B. Unit tests (tests/unit, no database).
3. CI verifier self-test (negative controls).
4. C. PostgreSQL 16 regression (iam2-migration-072).
5. PR verification result.

The applicable GitHub ruleset was `26356065`.

Reported protection requirements:

- Active enforcement.
- Required pull request.
- Strict required status check: PR verification result.
- Branch must be up to date.
- Normal merge commit only.
- Zero additional GitHub approving reviews required.
- No bypass actors.

The previous PR head is preserved as the second merge parent.

Record hosted results as OWNER-RELAYED unless independently retrieved in this session.

Do not rerun application tests solely to reproduce the already completed hosted CI.

## 6. Local repository preflight

Before network operations or repository changes, verify:

- Repository identity.
- Origin URL.
- Current branch.
- Current HEAD.
- Working tree.
- Untracked files.
- Staged changes.
- Stash count.
- Local main.
- Cached origin/main.
- Symbolic origin/HEAD.
- Existing refs.
- Local C-03a branch.
- Cached remote C-03a branch.
- FETCH_HEAD state.
- Repository integrity.
- Existing GOV-002 branch or task records.

The expected starting state, based on the publication report, is:

- Current branch: `docs/AIX-UI-MASTER-001-C03A`.
- Current HEAD: `1ea7d782f39a258ae31338743df2c96ae25ecbb8`.
- Local main: `2b582da67798fe21d6ae80b03fd29c6b7323101a`.
- Cached origin/main: `2b582da67798fe21d6ae80b03fd29c6b7323101a`.
- Working tree clean.
- Stash empty.
- C-03a branch published with an upstream.

An already correctly synchronised local main is acceptable if it equals the expected new main and no unauthorised changes exist.

Any other divergence, unexpected dirty state, existing conflicting GOV-002 work or unrelated local commit requires STOP and disclosure.

Do not delete, reset, stash or overwrite existing work.

## 7. GA-10 network authorisation

I explicitly authorise the minimum network operations necessary to verify and synchronise this repository with protected main.

Permitted operations:

- Inspect the remote main ref.
- Fetch main from the authorised origin without tags.
- Read-only inspection of PR #29 metadata.
- Read-only inspection of workflow run 47470323388.
- Read-only inspection of ruleset 26356065.

The GitHub metadata reads are optional when unavailable through an authorised mechanism.

Do not extract, inspect, copy, display, store or export credentials.

Use the existing authorised Git authentication mechanism.

Do not obtain credentials through git credential fill for API requests.

Unauthenticated public GitHub metadata reads are permitted for this repository only.

If the metadata reads are rate limited or inaccessible:

- Record the limitation.
- Retain the corresponding owner-relayed evidence.
- Do not obtain alternative credentials.
- Do not repeatedly retry failed requests.

Record every network operation and its effect on:

- Remote-tracking refs.
- FETCH_HEAD.
- Upstream configuration.
- Local Git configuration.

No push, pull request creation, remote branch deletion or remote repository modification is authorised.

## 8. Synchronise local main

The expected remote main is:

`761afeab6e3d796d524d952b06dd92c6271efc40`

First verify remote main.

If it differs from the expected commit, STOP before changing local branches or files.

Fetch only the authorised main ref.

Verify the fetched commit.

Verify:

- Exact commit SHA.
- Two merge parents.
- Expected parent order.
- Accepted C-03a branch ancestry.
- Merge tree equality with `1ea7d782`.
- Documentation-only change relative to the previous main.
- No unexpected commit or protected-path change.

Inspect the complete changed-path list from:

`2b582da67798fe21d6ae80b03fd29c6b7323101a`

to:

`761afeab6e3d796d524d952b06dd92c6271efc40`

I authorise:

1. Switching from the clean C-03a branch to local main.
2. Fast-forward-only integration of the verified fetched main.
3. Verification that local main and origin/main both equal the exact expected merge commit.

A fast-forward moves the branch reference; it must not create another merge commit.

Do not:

- Rebase.
- Reset.
- Force-update a branch.
- Amend.
- Create an additional merge commit.
- Delete the completed C-03a branch.
- Modify existing upstream settings unnecessarily.
- Fetch unrelated branches or tags.

If fast-forward-only integration is impossible, STOP.

After synchronisation, verify that the local C-03a branch remains at `1ea7d782`.

## 9. Create GOV-002 branch

After successful synchronisation, create:

`docs/AIX-UI-MASTER-001-GOV-002`

Its exact starting commit must be:

`761afeab6e3d796d524d952b06dd92c6271efc40`

Do not reuse an existing branch with unexpected content.

Do not perform any repository writes before establishing the verified branch and baseline.

Only GOV-002 may be active within the canonical repository during this task.

Any separate experimental Codex implementation remains outside this task's authority.

Do not access or modify that separate workspace.

## 10. Mandatory governance reading

Read the applicable repository instructions in their actual current versions.

At minimum:

- Root CLAUDE.md.
- STATE-004: `docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md`.
- `docs/03_implementation/tasks/README.md`.
- `docs/00_project_state/CURRENT_STATE.md`.
- `docs/DOCUMENT_REGISTER.md`.
- Relevant sections of `docs/00_project_state/MODULE_STATUS.md`.
- Applicable STATE-006 provisions.
- Relevant DECISION_LOG and OPEN_FINDINGS entries.
- `docs/04_ui/README.md`.
- `docs/04_ui/ux-master/README.md`.
- Programme status.
- Handover.
- Owner decision register.
- Findings register.
- Continuation roadmap.
- Proposed governance amendments.
- DOC-001 acceptance, including GA-04R, GA-10 and GA-11.
- GOV-001 independent review and acceptance.
- C-03a R3 independent review.
- C-03a acceptance record.
- C-03a acceptance evidence.
- C-03a task.json.
- Relevant C-03a publication and merge evidence available through authorised sources.

Read the applicable governance provisions before editing.

Respect repository size guards.

Maintain a reading ledger distinguishing:

- Read in full.
- Read in relevant ranges.
- Verified from Git.
- Cumulative evidence.
- Owner-relayed evidence.
- Not inspected.

Do not reopen the complete semantic assessment of all 775 C-03a requirements.

## 11. Bounded governance authority

STATE-004 requires acceptance-related updates to:

- CURRENT_STATE.md.
- MODULE_STATUS.md.
- DOCUMENT_REGISTER.md.

CURRENT_STATE.md also requires updates at accepted tasks or checkpoints.

GA-04R restricts ordinary Wave 00 planning tasks from modifying these governance files.

The C-03a acceptance and publication instructions therefore protected them.

GOV-002 is a separately authorised governance and record checkpoint, rather than an ordinary Wave 00 discovery task.

For this task only, I expressly authorise the exact existing and new files listed in §18.

This authorisation is limited to reconciling completed C-03a publication, previously approved governance facts, applicable indexes and the specified owner decisions.

It is not:

- A general amendment to GA-04R.
- A general amendment to STATE-004.
- A general amendment to the tasks README.
- Implementation of GA-07.
- Authorisation for unrestricted documentation changes.
- Retrospective ratification of unrelated governance deviations.

Verify this bounded checkpoint against all applicable stricter rules.

If a genuine conflict prevents these expressly named governance updates, STOP and report the exact provisions.

Do not invent a hierarchy or assume owner approval overrides every repository restriction.

## 12. CURRENT_STATE.md reconciliation

Update:

`docs/00_project_state/CURRENT_STATE.md`

Correct the stale programme statements identified in the current merged file.

In particular:

### Section 2 — Baseline

Distinguish:

- Retained implementation baseline.
- Latest accepted UI implementation.
- Programme repository baseline.
- Current governance merge evidence.

Preserve the existing implementation `baseline_commit` of `f35ae84` unless a separately approved decision expressly changes it.

Do not substitute `761afeab` for the implementation baseline.

Record PR #28 and PR #29 as governance/documentation-only changes following earlier accepted implementation work.

Do not claim a new backend or frontend implementation acceptance.

Preserve the existing unresolved backend-baseline discrepancy.

### Section 3 — Current phase

Maintain:

- AIX-UI-MASTER-001: planning programme.
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Programme architecture: NOT_ACCEPTED.
- Application implementation: NOT_AUTHORISED.

### Section 4 — Most recently accepted

Record:

- DOC-001 ACCEPTED / MERGED.
- GOV-001 ACCEPTED / MERGED.
- C-03a ACCEPTED / MERGED.

Link the corresponding authoritative acceptance records.

For C-03a distinguish the accepted discovery commit, acceptance-record commit and merge commit.

### Section 5 — Active task

Record GOV-002 according to the actual repository convention and current execution status.

Do not authorise C-03b.

### Section 8 — Next intended work

Remove or supersede the stale statements that:

- GOV-001 publication is pending.
- C-03a is NOT_STARTED / NOT_AUTHORISED.

Record C-03a as accepted and merged.

Record GOV-002's actual review-required status.

Identify C-03b as the next substantive planning task after the required GOV-002 review, acceptance and publication checkpoints.

C-03b remains NOT_STARTED / NOT_AUTHORISED.

### General constraints

Keep CURRENT_STATE.md compact.

Do not rewrite unrelated historical sections.

Do not change financial, regulatory, architectural or implementation decisions.

Do not claim the entire file has been reverified.

Record the specific sections actually reconciled and the limitations of this targeted update.

## 13. DOCUMENT_REGISTER.md reconciliation

Update:

`docs/DOCUMENT_REGISTER.md`

Inspect its established document-registration and acceptance-index conventions.

Within the AIX-UI-MASTER-001 programme entries:

1. Record that GOV-001 registration became effective through PR #28, merge `2b582da`.
2. Remove or supersede stale current-status wording that GOV-001 publication is pending.
3. Register or index the four accepted C-03a discovery outputs using the established register convention:
   - C-03a discovery report.
   - Licence Requirements Register.
   - Charter Requirements Register.
   - Environment Applicability Assessment.
4. Link C-03a's authoritative acceptance and independent review records.
5. Record the exact accepted discovery commit.
6. Record PR #29 and the exact merge commit.
7. Reconcile materially stale programme metadata, including the ODR population where the existing index describes only OD-UXM-01…23.
8. Preserve the distinction between living programme records, approved authoritative masters and accepted discovery outputs.

The four C-03a outputs are accepted within the discovery scope only.

They are not authoritative replacements for ARC-00 and ARC-01.

Do not promote:

- Proposed architecture.
- Proposed UI specifications.
- Proposed test intentions.
- Proposed product decisions.
- Unresolved regulatory interpretations.

Use actual document identifiers and versions where present.

Do not invent document identifiers, versions, certification or approval authority.

Where the register's existing historical verification columns refer to GOV-001, preserve their historical meaning or clearly separate the new verification evidence.

Do not claim every living document has been independently reviewed in its latest form.

Do not modify unrelated master, module or acceptance-register rows.

Do not resolve OD-UXM-20 or any other substantive owner decision through incidental register maintenance.

## 14. MODULE_STATUS.md applicability review

Review:

`docs/00_project_state/MODULE_STATUS.md`

I expressly authorise this exact path for the bounded STATE-004 reconciliation.

However, C-03a is requirements discovery, not module implementation.

Do not create module progress where none exists.

Do not change:

- Module implementation status.
- Module acceptance status.
- Architecture certification.
- Deployment readiness.
- Test coverage.
- Capability availability.
- Accepted implementation commits.

If no substantive update is applicable, leave MODULE_STATUS.md byte-identical to the baseline.

Record the explicit review and the reason for no change in GOV-002 evidence.

If the established controlled-task update section requires a brief governance-only entry, make only the minimum non-substantive addition needed to record C-03a's acceptance and scope.

Do not add unnecessary narrative.

Disclose whichever disposition is taken.

## 15. Programme status and handover reconciliation

Update:

- `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
- `docs/04_ui/ux-master/HANDOVER.md`

Reconcile all material current-tense statements concerning:

- Current programme baseline.
- C-03a acceptance.
- Branch publication.
- PR #29 creation.
- Hosted CI.
- Completed merge.
- Current governance obligations.
- Next intended work.

Record:

### C-03a

ACCEPTED / MERGED.

Accepted discovery:

`47e75eabf458cb533982c4c332d11af069787666`

Acceptance record:

`1ea7d782f39a258ae31338743df2c96ae25ecbb8`

Merge:

`761afeab6e3d796d524d952b06dd92c6271efc40`

### GOV-002

IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED after successful execution.

Use established repository status vocabulary where applicable.

### Remaining programme

- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Programme architecture: NOT_ACCEPTED.
- UXM-01…UXM-08: NOT_ACCEPTED.
- C-03b: NOT_STARTED / NOT_AUTHORISED.
- C-02a and subsequent tasks: unchanged.
- Application implementation: NOT_AUTHORISED.
- Production activation: NOT_AUTHORISED.

Correct the next-session starting instructions so they no longer direct the next operator to publish C-03a or verify the superseded baseline.

Keep historical descriptions clearly dated and distinguish them from the current state.

Do not rewrite historical task evidence.

Do not create circular or self-referential commit claims.

A local implementation commit cannot cite its own final SHA within its content.

## 16. Record owner-approved publication decisions

The following decisions were approved after the C-03a acceptance-record commit and must now be durably recorded.

### Decision A — Finding-count convention

I confirm:

- Total findings: 47.
- Closed: 16.
- Not closed: 31.
- BLOCKER: 0.
- HIGH: 0.
- MEDIUM: 6.
- LOW: 13.
- INFO: 12.

These are historical classifications across source findings, residuals, review findings and retained limitations.

They are not outstanding R3 defect totals.

R3 found:

- BLOCKER: 0.
- HIGH: 0.
- MEDIUM: 0.
- LOW: 3.
- INFO: 2.

Do not reclassify the historical findings.

Preserve the actual task.json schema, including any existing distinction between INFO findings and the open severity-count object.

### Decision B — Mandatory correction timing

I approve C-06 as the latest permitted checkpoint for correcting:

- C03A-R3-F01.
- C03A-R3-F02.
- C03A-R3-F03.

This is subject to an earlier dependency gate.

If C-03b, C-03c, C-03d, C-03e, C-03f or another earlier authorised task requires reliance on an affected attribute, either:

1. Obtain bounded owner authorisation and complete the correction before reliance; or
2. Preserve the dependency explicitly and avoid relying on the defective attribute.

C-06 is a latest deadline, not permission to consume incorrect data before C-06.

The actual requirement registry corrections are not authorised by GOV-002.

### Decision C — Evidence discrepancy

Retain the difference between:

- R3's reported 428 line-citation-only rationale rows.
- The acceptance session's heuristic count of 426.

Do not claim exact reproduction.

No new assessment or correction is required within GOV-002.

### Decision D — Publication and governance deferral

Record the completed C-03a push, PR #29 creation, hosted CI and separately authorised merge.

Record the bounded interpretation under which the status-document update was deferred to GOV-002.

The deferred obligation was not waived.

Do not retrospectively claim literal compliance where the earlier records disclosed limitations.

### Recording method

Append the applicable facts and decisions to:

- OWNER_DECISION_REGISTER.md.
- FINDINGS_REGISTER.md.
- CONTINUATION_ROADMAP.md.

Do not change historical entries or front matter.

Use a dated GOV-002 continuation section.

The owner decisions in this section are procedural decisions, not approvals of substantive OD-UXM architecture or business questions.

Preserve:

- 26 OD-UXM IDs.
- OD-UXM-01 resolved by evidence.
- OD-UXM-02…26 OPEN.
- Zero owner-approved substantive decisions.

No new substantive OD-UXM identifier is required merely to record these publication decisions.

## 17. Finding integrity and closure boundaries

GOV-002 may reconcile stale governance information, but it must not independently close findings without the required review and owner decision.

In particular:

- C03A-F15: record the targeted CURRENT_STATE reconciliation as REMEDIATED / INDEPENDENT_VERIFICATION_PENDING, limited to its actual corrected scope.
- R3-F01…F03: remain OPEN / NONBLOCKING.
- R3-F04…F05: retain existing dispositions.
- OD-UXM-18: OPEN.
- OD-UXM-26: OPEN.
- OD-UXM-20: OPEN.
- OD-UXM-23: OPEN.
- IR-01: PARTIALLY_REMEDIATED for ARC-00 and ARC-01 only.
- DOC-001 R2-F04: remains open until C-18.
- Existing GOV-001 carry-forwards: preserve.

Do not treat GOV-002 as completion of the broader GOV-001-F06 baseline re-verification obligation.

Do not claim the full repository state has been audited.

Any closure recommendation must be supported by exact before-and-after evidence and deferred to independent review and owner acceptance.

Do not modify OPEN_FINDINGS.md.

Do not close findings solely because a summary has been updated.

## 18. Exact authorised paths

### Existing files authorised for targeted modification

1. `docs/00_project_state/CURRENT_STATE.md`
2. `docs/00_project_state/MODULE_STATUS.md`
3. `docs/DOCUMENT_REGISTER.md`
4. `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
5. `docs/04_ui/ux-master/HANDOVER.md`
6. `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
7. `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
8. `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`

MODULE_STATUS.md is conditional as specified in §14.

The final three registers are strictly append-only.

### New task files authorised

Under:

`docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-002/`

Create only:

9. `01-plan.md`
10. `02-implementation-report.md`
11. `03-evidence.md`
12. `01-execution-instruction.md`
13. `task.json`

Maximum authorised changed paths: 13.

Expected changed paths: 12 if MODULE_STATUS.md requires no modification.

The execution-instruction filename is expressly authorised for this task.

Preserve the GA-11-confirmed instruction with its provenance and actual checksum.

Do not create independent review or acceptance files during this implementation checkpoint.

Do not create substitute paths without separate authorisation.

## 19. Protected paths and scope exclusions

Everything outside §18 is protected.

In particular, do not modify:

- All authoritative masters.
- All module blueprints.
- Existing C-03a requirement registries.
- C-03a discovery report.
- Environment applicability assessment.
- Existing C-03a task.json.
- Existing C-03a implementation, remediation, review or acceptance records.
- DOC-001 historical records.
- GOV-001 historical records.
- Existing planning reports.
- Preserved mandate.
- Historical source manifest.
- Existing prompts.
- Root CLAUDE.md.
- STATE-004.
- Tasks README.
- UI governance README.
- Programme README.
- PROPOSED_GOVERNANCE_AMENDMENTS.md.
- DECISION_LOG.md.
- OPEN_FINDINGS.md.
- Application source code.
- Tests.
- Dependencies.
- CI.
- Configurations.
- Database migrations.
- Runtime guards.
- Capability gates.
- Deployment infrastructure.

Do not begin C-03b or another C-task.

Do not undertake regulatory research.

Do not alter the Codex experimental application.

Do not perform a broad governance reform.

## 20. GOV-002 canonical task records

Create the authorised GOV-002 task records in accordance with the actual repository schema and conventions.

### 01-plan.md

Record:

- Objective.
- Exact baseline.
- Governance authority.
- Allowed scope.
- Protected scope.
- Deliverables.
- Acceptance criteria.
- Expected validation.
- Known limitations.

### 02-implementation-report.md

Record:

- Actual changes.
- Reason for each change.
- Reconciled sections.
- Conditional MODULE_STATUS disposition.
- Owner decisions recorded.
- Outstanding findings and obligations.
- Explicit exclusions.

### 03-evidence.md

Record:

- GA-11 provenance.
- Reading ledger.
- Local preflight.
- Authorised network operations.
- Fast-forward verification.
- Branch creation.
- PR #29 merge evidence.
- CI evidence classification.
- Before-and-after governance evidence.
- Finding integrity.
- Exact validation results.
- Changed-path verification.
- Remaining limitations.

### 01-execution-instruction.md

Preserve the owner-confirmed operative instruction.

Record:

- Instruction SHA-256.
- Byte count.
- Line count.
- Section completeness.
- Owner confirmation basis.
- Original-source fidelity limitation.

Do not silently alter the instruction.

### task.json

Use the actual established schema.

Record:

- Task ID.
- Baseline commit.
- Risk.
- Category.
- Implementation state.
- Acceptance status.
- Relevant record paths.
- Actual finding references.

The task remains NOT_ACCEPTED.

Do not invent an acceptance object, signature, conductor execution, review execution ID or review verdict.

Where the resulting commit cannot be recorded without self-reference, use the established repository convention and explain the limitation.

## 21. Independent verification and validation requirements

Before committing, reproduce applicable checks covering:

### Repository synchronisation

- Correct repository and origin.
- Exact previous baseline.
- Exact fetched main.
- Two-parent merge.
- Correct merge parent order.
- Merge tree identical to the approved C-03a branch head.
- Local main and origin/main synchronised.
- C-03a branch unchanged.
- GOV-002 branch created from the exact approved baseline.

### Authorised scope

- Every changed path authorised.
- No protected path changed.
- No application changes.
- No substantive architecture changes.
- No requirement-registry changes.
- No historical acceptance-record changes.

### Governance reconciliation

- CURRENT_STATE stale GOV-001 and C-03a markers corrected.
- Implementation baseline preserved.
- Relevant C-03a records registered correctly.
- GOV-001 merge status reconciled.
- MODULE_STATUS disposition appropriate.
- Programme status and handover agree.
- C-03a merge evidence correctly distinguished from accepted discovery.
- C-03b remains NOT_STARTED / NOT_AUTHORISED.
- No invented authority or approval.

### Finding and decision integrity

- 47 total findings.
- 16 closed and 31 not closed at the C-03a acceptance checkpoint.
- R3 severity totals remain distinct.
- All 26 substantive OD-UXM identifiers preserved.
- All 25 unresolved decisions remain OPEN.
- R3-F01…F03 correction deadline recorded.
- Earlier dependency gate preserved.
- Original 428-versus-426 discrepancy retained.
- Historical append-only content unchanged.
- Existing source conflicts preserved.

### Documentation integrity

- GOV-002 task JSON valid.
- Instruction checksum reproduced.
- Historical source manifest: 4/4.
- Preserved mandate: unchanged.
- Mandate structure: 66 sections / 13 Parts.
- Changed-document relative links valid.
- Whitespace check clean.
- No sensitive-data exposure.
- Git integrity check passes.

Report actual results, not merely planned tests.

Do not label the implementation session's validation as an independent review.

Do not run application tests or the conductor validator for this documentation-only checkpoint.

## 22. Local implementation commit

I authorise one local documentation-only GOV-002 implementation commit.

Expected branch:

`docs/AIX-UI-MASTER-001-GOV-002`

Expected parent:

`761afeab6e3d796d524d952b06dd92c6271efc40`

Suggested commit message:

`docs(ux-master): reconcile governance indexes after C-03a merge`

Inspect the complete staged diff before committing.

Verify all staged paths against §18.

Do not stage unrelated files.

Do not amend or combine previous commits.

After committing, verify:

- Exact implementation commit SHA.
- Exact parent.
- Working tree clean.
- Stash unchanged.
- Local main unchanged at `761afeab`.
- Cached origin/main unchanged at `761afeab`.
- C-03a branch unchanged.
- No unapproved ref changes.
- Git integrity.

Do not push the GOV-002 branch.

## 23. Review boundary

The expected completion status is:

IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED.

GOV-002 requires a focused independent governance and diff review.

The next reviewer should assess:

- Exact implementation diff.
- Governance authority.
- Baseline synchronisation evidence.
- Status consistency.
- Document-registration accuracy.
- Owner decision preservation.
- Finding integrity.
- Scope compliance.
- Any new defects.

The next reviewer must not repeat the complete C-03a semantic review.

The accepted 775 discovery records are unchanged.

Owner acceptance, acceptance-record writing, publication and merge require separate instructions.

The eventual GOV-002 acceptance checkpoint should expressly address applicable STATE-004 index obligations for GOV-002 itself, so that this governance issue is not repeated.

Do not pre-authorise that future checkpoint through this implementation instruction.

## 24. Completion report

Return the following 20 sections:

A. Actual model, effort, session and independence declaration.

B. GA-11 instruction provenance.

C. Initial local repository preflight.

D. Authorised network operations.

E. Verification of PR #29 and the merged baseline.

F. Local main synchronisation and GOV-002 branch creation.

G. Applicable governance authority and reading ledger.

H. CURRENT_STATE.md reconciliation.

I. DOCUMENT_REGISTER.md reconciliation.

J. MODULE_STATUS.md applicability decision.

K. Programme status and handover reconciliation.

L. Owner-approved publication decisions recorded.

M. Finding integrity and retained dependencies.

N. GOV-002 task records and metadata.

O. Actual validation methods and results.

P. Exact changed paths and diff statistics.

Q. Full local implementation commit SHA and parent.

R. Final repository integrity and ref changes.

S. Known limitations, unresolved governance obligations and required review.

T. Mandatory next checkpoint and confirmation that C-03b remains unauthorised.

Distinguish:

- VERIFIED.
- CUMULATIVE.
- OWNER-RELAYED.
- REPORTED.
- INFERRED.
- UNVERIFIED.

Do not present owner-relayed GitHub evidence as personally reproduced unless it actually was.

## 25. Mandatory stop

STOP after:

1. Authorised repository synchronisation.
2. Creation of the GOV-002 branch.
3. Bounded governance reconciliation.
4. Validation.
5. One local implementation commit.
6. Completion report.

Do not:

- Push.
- Create a pull request.
- Merge.
- Delete branches.
- Perform further requirements discovery.
- Correct R3-F01…F03.
- Resolve substantive owner decisions.
- Amend governance policies.
- Accept GOV-002.
- Close findings without independent verification and owner approval.
- Begin C-03b.
- Begin another planning task.
- Create final UXM specifications.
- Implement application functionality.

Await the next independent review instruction.

END OF PROMPT.
<!-- END PRESERVED INSTRUCTION -->
