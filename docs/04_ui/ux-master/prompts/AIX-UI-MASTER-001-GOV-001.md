# AIX-UI-MASTER-001-GOV-001 — PROGRAMME GOVERNANCE INDEX AND STATE RECONCILIATION

## 1. Owner authorisation

I authorise:

- Local repository synchronisation with protected main.
- Implementation of the previously approved-in-principle GA-01, GA-02 and GA-03.
- Bounded reconciliation of stale programme references and specified project-state discrepancies.
- One local documentation-only implementation commit.

No application implementation, architecture promotion or publication is authorised.

## 2. Execution configuration

- Model: Sonnet, subject to STATE-004.
- Effort: High, if available.
- Session: Fresh.
- Mode: Serial.
- Task ID: AIX-UI-MASTER-001-GOV-001.
- Scope: Documentation and governance index maintenance.

Declare actual model, effort and session independence.

Mark unobservable settings UNVERIFIED.

Do not create external memory records.

## 3. Prompt provenance — GA-11

Verify the SHA-256 of the owner-supplied instruction file against the checksum supplied at handoff.

Record the source, checksum, verification result and owner authorisation in the task implementation report.

Do not fabricate checksums or claim historical source fidelity.

## 4. Repository synchronisation — explicitly authorised

Repository:

`~/AIX-Full-Compliance`

Origin:

`https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`

Previous local main:

`561f76fcc804dd84a7a22c7309246a4987b4632b`

Expected protected remote main:

`9ac9bd9a3e2548a28e6dcd47180efda23afc9875`

DOC-001 accepted target:

`98f7bc5dbecf39fc0eb630675546424a148ac766`

DOC-001 publication head:

`be6dd2f7da050c02ea630051b3e4a1c0edf6bb79`

PR #27 was merged on 30 November 2026 after:

- Five successful CI jobs.
- Workflow run 46364350105.
- Successful required PR verification result.
- Verification of active ruleset 26356065.
- Explicit owner merge authorisation.
- Merge-commit method.
- No branch protection bypass.

Verify repository identity, origin, current branch, local refs, working tree and stash.

Stop if the working tree is dirty or unexpected local changes exist.

I explicitly authorise:

1. `git fetch origin`
2. `git switch main`
3. `git merge --ff-only origin/main`

Normal configured Git authentication is authorised solely for synchronisation.

Do not inspect, extract or print credential values.

Record pre-fetch and post-fetch refs and FETCH_HEAD changes under GA-10.

Verify that local main and origin/main both equal the expected merge commit.

If the remote baseline differs, stop and report it.

Do not reset, rebase, force-push, delete branches or discard local changes.

After synchronisation, create:

`docs/AIX-UI-MASTER-001-GOV-001`

from verified main.

## 5. Mandatory repository reading

Read the applicable governing instructions and:

- `CLAUDE.md`
- `docs/00_project_state/CURRENT_STATE.md`
- `docs/00_project_state/MODULE_STATUS.md`
- `docs/DOCUMENT_REGISTER.md`
- `docs/DECISION_LOG.md`
- `docs/OPEN_FINDINGS.md`
- `docs/03_implementation/tasks/README.md`
- `docs/04_ui/README.md`
- Applicable STATE-004 document.

Read the programme records under:

`docs/04_ui/ux-master/`

Including:

- README.md
- PROGRAMME_STATUS.md
- HANDOVER.md
- CONTINUATION_ROADMAP.md
- OWNER_DECISION_REGISTER.md
- FINDINGS_REGISTER.md
- PROPOSED_GOVERNANCE_AMENDMENTS.md

Read the DOC-001 independent reviews, acceptance record and task metadata.

Read the relevant V2-SHELL-01 and CI-FIND-001 closure evidence.

Search before editing.

## 6. GA-01 — Programme registration

Update `docs/DOCUMENT_REGISTER.md` §4c using its existing document-registration conventions.

Register the programme navigation entry:

`AIX-UI-MASTER-001-IDX`

Use the established index-only convention where applicable.

Register the appropriate programme records as DRAFT planning documents or historical programme records, according to their actual nature.

Distinguish:

- Preserved historical source records.
- Living programme records.
- Proposed planning deliverables.
- Accepted documentation migration.
- Unaccepted programme architecture.

Do not register UXM-01 through UXM-08 as completed or accepted specifications.

Do not alter authoritative master versions.

Do not close GOV-FIND-003 unless its complete closure requirements are separately satisfied and authorised.

## 7. GA-02 — UI governance index

Update:

`docs/04_ui/README.md`

Add a clear navigation entry for:

`ux-master/README.md`

Describe AIX-UI-MASTER-001 as the comprehensive full-platform experience programme.

Record:

- DOC-001: ACCEPTED / MERGED.
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Full programme architecture: NOT_ACCEPTED.
- Application implementation under this programme: NOT_AUTHORISED.

The programme does not supersede accepted masters or activate regulated capabilities.

Preserve all previous UI phase records.

## 8. GA-03 — Project current-state reconciliation

Update:

`docs/00_project_state/CURRENT_STATE.md`

Add discoverable references to the programme README, programme status and HANDOVER.md.

Record DOC-001 acceptance and PR #27 publication.

Reconcile the outdated references to:

- V2-SHELL-01 implementation and acceptance.
- CI-FIND-001 closure.
- Relevant programme continuation status.

Verify each change against the authoritative acceptance records, register entries and Git history.

Preserve the distinction between:

- Latest repository HEAD.
- Latest accepted non-governance implementation baseline.
- Latest accepted backend implementation.
- Latest accepted UI implementation.
- Governance-only commits.

Do not automatically replace baseline_commit with the latest repository HEAD.

Do not invent a new baseline or resolve unrelated historical baseline discrepancies.

Only update supported current-state statements within this task's scope.

If an underlying authoritative register conflicts with the evidence, record the conflict rather than silently overriding it.

## 9. Programme discoverability

Update the programme README and HANDOVER.md to establish the correct reading order.

A fresh session following root CLAUDE.md must be able to discover the programme through the normal repository entry points.

Verify discoverability in both directions:

- CURRENT_STATE → programme.
- UI governance index → programme.
- DOCUMENT_REGISTER → programme.
- Programme README → HANDOVER.
- HANDOVER → task records and continuation roadmap.

Address K-4 and DOC-001-F09 to the extent supported by the completed changes.

Keep their final closure pending independent review.

## 10. Carry-forward corrections

Address the following bounded documentation findings:

### R2-F01 — Preserve original operational terminology

Correct narrowed §64A.F labels in the continuation roadmap.

Preserve the full original meaning of:

- Cut-offs.
- Histories.
- Datasets.
- Queues.
- Tables.
- Simulated real-time data.
- Controlled asset return.

Trading, settlement, client and financial contexts are examples, not exclusions.

Preserve source traceability and distinguish original source requirements from proposed decomposition.

Do not change substantive task scope.

### R2-F02 — Contributor definition

Clarify that contributing tasks may supply upstream inputs or downstream elaboration, verification and integration.

A contributing task is not automatically a prerequisite.

Verify that the explicit dependency structure remains acyclic.

### R2-F03 — C-15 dependency disclosure

Document the C-01 §J.1 versus §J.3 discrepancy concerning OD-UXM-04.

Preserve the approved dependency union.

### R2-F04 — Existing document amendment inventory

Confirm C-18 owns the inventory of existing documents that may eventually require approved amendments.

Do not amend those documents now.

### R2-F05 — Superseded GA-04 references

Correct stale operative references to GA-04.

Identify GA-04R as the approved operative authorisation.

Preserve historical proposal wording where appropriate, with clear supersession notices.

### Acceptance-record observations

Verify the recorded treatment of F10, R2-F06, R2-F07 and R2-F08 against DOC-001 acceptance evidence.

Record verification results.

Do not rewrite the historical DOC-001 acceptance record or silently close its findings.

## 11. Outstanding owner decisions

Preserve all 23 OD-UXM decision IDs.

OD-UXM-01 remains resolved by evidence.

The remaining 22 decisions remain OPEN unless separately supported by explicit owner decisions.

In particular, distinguish completion of the GA-03 index reconciliation from substantive resolution of OD-UXM-20.

Do not invent additional approvals.

## 12. Governance boundaries

GA-01, GA-02 and GA-03 are authorised for implementation by this instruction.

GA-07 remains approved in principle, requiring a separate governance amendment.

GA-06 remains deferred.

STATE-004 remains unchanged.

GA-04R, GA-10 and GA-11 remain applicable.

Do not amend:

- Root CLAUDE.md.
- STATE-004.
- DECISION_LOG.
- OPEN_FINDINGS.
- MODULE_STATUS.
- Tasks README.
- Approved master documents.
- Preserved historical mandate or planning reports.
- Previous acceptance records.

This is not a repository-wide governance rewrite.

## 13. Exact authorised changed paths

Existing governed records:

- `docs/DOCUMENT_REGISTER.md`
- `docs/04_ui/README.md`
- `docs/00_project_state/CURRENT_STATE.md`

Existing programme records:

- `docs/04_ui/ux-master/README.md`
- `docs/04_ui/ux-master/PROGRAMME_STATUS.md`
- `docs/04_ui/ux-master/HANDOVER.md`
- `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md`
- `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md`
- `docs/04_ui/ux-master/FINDINGS_REGISTER.md`
- `docs/04_ui/ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md`

New provenance record, where existing governance permits:

- `docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md`

New task records:

- `docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/task.json`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/01-plan.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/02-implementation-report.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/03-evidence.md`

Use existing task conventions. Do not create unnecessary files.

If an authorised file conflicts with a stricter governing rule, do not edit it; report the conflict.

No other paths are authorised.

## 14. Programme status

Record:

- DOC-001: ACCEPTED / MERGED.
- PR #27: merged at `9ac9bd9a3e2548a28e6dcd47180efda23afc9875`.
- GOV-001: IMPLEMENTED / REVIEW_REQUIRED after completion, using permitted repository status conventions.
- C-03a: NOT_STARTED / NOT_AUTHORISED.
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Overall architecture: NOT_ACCEPTED.
- UXM-01 through UXM-08: not accepted.
- Application implementation: not authorised.

Record C-03a as the next intended programme discovery task following GOV-001 review, acceptance and publication.

## 15. Validation

Verify:

- Local synchronisation and exact baseline.
- GA-11 instruction provenance.
- All three index entry points.
- Fresh-session discoverability.
- Correct register classifications.
- V2-SHELL-01 and CI-FIND-001 statements against evidence.
- All 23 OD-UXM IDs preserved.
- No unauthorised decision approval.
- Carry-forward findings remain traceable.
- Original mandate retains 66 sections and 13 Parts.
- Historical source manifest passes.
- Complete §64A.F source meanings preserved.
- Eight UXM deliverables remain mapped.
- Explicit task dependencies remain acyclic.
- All applicable documentation links resolve.
- Task metadata is valid.
- Whitespace validation passes.
- Changed paths remain within scope.
- No sensitive data is introduced.
- No application or production behaviour changes.

Report any check that cannot be reproduced.

Do not execute unrelated application tests or inspect excluded repositories.

## 16. Local commit

Create one local documentation-only commit, subject to governing instructions.

Suggested message:

`docs(governance): register UI master programme and reconcile project state`

Do not push, open a PR or merge.

## 17. Completion report

Return:

A. Actual model, effort and session.

B. GA-11 instruction provenance.

C. Repository synchronisation and GA-10 disclosures.

D. Verified main baseline and task branch.

E. GA-01 implementation.

F. GA-02 implementation.

G. GA-03 implementation.

H. V2-SHELL-01 and CI-FIND-001 evidence reconciliation.

I. Programme discoverability verification.

J. Carry-forward finding disposition.

K. Owner decision register verification.

L. Validation evidence.

M. Complete changed-file list and diff statistics.

N. Full local implementation commit SHA.

O. Remaining findings and governance limitations.

P. Recommended independent review scope.

Q. Final repository integrity.

R. Recommended next task.

## 18. Mandatory stop

Execute GOV-001 only.

Do not:

- Record independent review acceptance.
- Record owner acceptance of GOV-001.
- Push.
- Open a pull request.
- Merge.
- Amend approved governance policies.
- Start C-03a.
- Start C-02.
- Start Wave 01.
- Implement application functionality.
- Activate parallel development.

STOP after the implementation report and local commit.

END OF PROMPT.
