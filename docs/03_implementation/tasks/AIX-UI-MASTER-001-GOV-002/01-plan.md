# 01 Plan — AIX-UI-MASTER-001-GOV-002: Governance index reconciliation and post-merge baseline synchronisation

- **Task ID:** AIX-UI-MASTER-001-GOV-002
- **Risk:** MODERATE. Reason: edits governed indexes (`CURRENT_STATE.md`, `DOCUMENT_REGISTER.md`) and programme records that later sessions rely on. Documentation only.
- **Category:** Governance records / index maintenance (UI programme)
- **Planner:** none (no conductor execution). The plan is the owner instruction itself.
- **Selected implementer:** Claude Sonnet 5.5 (`claude-sonnet-5-5`), the owner's selection; effort High requested "if available", equivalence of the observable setting **UNVERIFIED**.
- **Baseline commit:** `761afeab6e3d796d524d952b06dd92c6271efc40` (protected `main`, PR #29 merge), verified after the authorised remote read, fetch and fast-forward.
- **Branch:** `docs/AIX-UI-MASTER-001-GOV-002`, created from that commit.
- **Human approval:** the project owner, 2026-12-05, SESSION-RELAYED. Operative instruction: [01-execution-instruction.md](01-execution-instruction.md), SHA-256 `b6fd6404537ce6b29f89991d86f88aaf3677a5597a5cd5c8ccde5d92123e51cd`, owner-confirmed before repository access (GA-11).

## Objective

Synchronise the local repository with protected `main`, reconcile the outstanding STATE-004 acceptance-index obligations and stale status records after the C-03a publication and merge (PR #29), record the owner's publication rulings, preserve all findings, dependencies and open decisions, and leave an accurate canonical starting point for C-03b. This is not a C-03a remediation, discovery, architecture, implementation or regulatory task.

## Governance authority

| Source | Bearing |
|---|---|
| Instruction §11, §18 | Bounded authority for exactly 13 named paths |
| Root `CLAUDE.md` §6 | A documentation-only task may edit specifically authorised documentation files |
| `STATE-004` "Working discipline" | On documented human acceptance, update `CURRENT_STATE.md`, `MODULE_STATUS.md`, `DOCUMENT_REGISTER.md` |
| Tasks README, "Record checkpoint" | Other governed files change only when the task names that exact file |
| DOC-001 `06-acceptance.md` §6 (GA-04R) | Governs Wave 00 task writes. GOV-002 is a separately authorised governance checkpoint, not a Wave 00 task (instruction §11). No amendment of GA-04R |

## Approved scope (maximum 13 paths)

- **Targeted modification:** `CURRENT_STATE.md`, `MODULE_STATUS.md` (conditional, §14), `DOCUMENT_REGISTER.md`, `PROGRAMME_STATUS.md`, `HANDOVER.md`.
- **Strictly append-only:** `OWNER_DECISION_REGISTER.md`, `FINDINGS_REGISTER.md`, `CONTINUATION_ROADMAP.md`.
- **New:** this task directory's `01-plan.md`, `02-implementation-report.md`, `03-evidence.md`, `01-execution-instruction.md`, `task.json`.
- **Git:** read remote `main`; fetch that ref only without tags; switch to `main`; fast-forward only; create the task branch; one local documentation commit.

## Protected scope

Everything else, including all masters and blueprints; the C-03a report, registers, environment ledger and task records; DOC-001 and GOV-001 records; planning reports, mandate, source manifest and prompts; root `CLAUDE.md`, `STATE-004`, tasks README, UI governance README, programme README, `PROPOSED_GOVERNANCE_AMENDMENTS.md`, `DECISION_LOG.md`, `OPEN_FINDINGS.md`; application code, tests, dependencies, CI, configuration, migrations, guards, capability gates and deployment. No push, pull request, merge, branch deletion, C-03b, regulatory research or sub-agents.

## Deliverables

1. Local `main` fast-forwarded to the verified merge commit.
2. Reconciled indexes and programme records within the authorised paths.
3. Appended owner rulings A–D and continuation notes.
4. Task records and preserved instruction.
5. One local commit and the A–T completion report.

## Acceptance criteria (checkable from repository evidence)

- [ ] `main` = `origin/main` = `761afea…`; C-03a branch still `1ea7d782…`; task branch parented on `761afea…`.
- [ ] Every changed path is authorised; no protected path differs from `761afea`.
- [ ] `baseline_commit` of `CURRENT_STATE.md` stays `f35ae84`; backend-baseline discrepancy preserved.
- [ ] No current-state statement in the edited files still says GOV-001 publication is pending or C-03a is not started or unpublished.
- [ ] Four C-03a outputs indexed as accepted discovery outputs, not authoritative masters.
- [ ] 26 OD-UXM IDs; 01 resolved by evidence; 25 OPEN; 0 substantive approvals.
- [ ] 47 findings = 16 closed + 31 not closed; R3 totals kept distinct; no finding closed or re-graded.
- [ ] Three append-only registers keep their previous bytes as an exact prefix.
- [ ] Instruction checksum reproduces; source manifest 4/4; mandate 66 sections / 13 Parts; relative links resolve; whitespace clean; no sensitive data; `git fsck` passes.
- [ ] Task status IMPLEMENTED / REVIEW_REQUIRED / NOT_ACCEPTED.

## Expected validation

Read-only Git and script checks over the staged change set. Application tests and the conductor validator are not run (documentation only; instruction §21).

## Known limitations at planning

Hosted CI, PR metadata and ruleset facts are owner-relayed unless independently retrieved. Original-source fidelity of the instruction and effort equivalence are UNVERIFIED. This session's own validation is not independent review.
