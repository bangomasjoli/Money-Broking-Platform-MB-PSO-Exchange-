# 01 Plan — AIX-UI-MASTER-001-GOV-001: Programme governance index and state reconciliation

- **Task ID:** AIX-UI-MASTER-001-GOV-001
- **Risk:** MODERATE — reason: edits three governed indexes (`DOCUMENT_REGISTER.md`, `CURRENT_STATE.md`, `docs/04_ui/README.md`) that every session reads first; documentation only.
- **Category:** Governance records / index maintenance (UI programme)
- **Planner:** none (no conductor execution). The plan is the owner instruction itself.
- **Selected implementer:** Claude Sonnet 5.5 (`claude-sonnet-5-5`) / effort UNVERIFIED (High requested) — reason: owner selection, "Sonnet, subject to STATE-004"; STATE-004 lists doc editing under Sonnet.
- **Baseline commit:** `9ac9bd9a3e2548a28e6dcd47180efda23afc9875` (protected `main`, PR #27 merge), verified after the authorised fetch.
- **Human approval:** Aiman (project owner), 2026-11-30, SESSION-RELAYED. Operative instruction: [`prompts/AIX-UI-MASTER-001-GOV-001.md`](../../../04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md), SHA-256 `3a265bd03fbdf190526df1e8019802d1739bfcd030d99aa7ab5d76a622785663`, owner-confirmed (GA-11).

## Objective

Implement the approved-in-principle governance amendments GA-01, GA-02 and GA-03 so that a fresh session can find the AIX-UI-MASTER-001 programme from the repository's normal entry points. Reconcile the stale V2-SHELL-01, `CI-FIND-001` and programme statements in `CURRENT_STATE.md` against the evidence, and address the bounded documentation carry-forwards (K-4, DOC-001-F09, R2-F01…R2-F05). Verify R2-F06…R2-F08 and F10. One local documentation-only commit.

## Approved scope

- Authorised synchronisation: `git fetch origin`, `git switch main`, `git merge --ff-only origin/main`; then branch `docs/AIX-UI-MASTER-001-GOV-001` from verified `main`.
- GA-01: `docs/DOCUMENT_REGISTER.md` §4c.
- GA-02: `docs/04_ui/README.md` navigation entry.
- GA-03: `docs/00_project_state/CURRENT_STATE.md` pointers and reconciliation.
- Programme records: README, PROGRAMME_STATUS, HANDOVER, CONTINUATION_ROADMAP, OWNER_DECISION_REGISTER, FINDINGS_REGISTER, PROPOSED_GOVERNANCE_AMENDMENTS.
- New: `docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md` (byte-identical provenance copy) and this task directory (`01-plan.md`, `02-implementation-report.md`, `03-evidence.md`, `task.json`).

## Exclusions (must not be done)

- Root `CLAUDE.md`, STATE-004, `DECISION_LOG.md`, `OPEN_FINDINGS.md`, `MODULE_STATUS.md`, the tasks README, any master, the preserved mandate, planning reports and DOC-001 prompt, `SOURCE_MANIFEST.sha256`, every previous acceptance record.
- `platform/**`, `.github/**`, `.claude/**`; any code, test, dependency, migration, CI, guard or configuration change.
- Recording review or owner acceptance of GOV-001; push, PR, merge; C-03a, C-02, Wave 01; parallel development; external memory writes.
- Moving `baseline_commit`, inventing a baseline, closing `GOV-FIND-003`, approving any OD-UXM decision.

## Context references (explicit repo-relative files; no globs or directories)

| Category | Path | Why |
|---|---|---|
| control | `CLAUDE.md` | Reading order, status discipline, Git safety |
| control | `docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md` | STATE-004 model rule; index update after acceptance |
| control | `docs/03_implementation/tasks/README.md` | Record-checkpoint allowlist; record conventions |
| control | `docs/00_project_state/CURRENT_STATE.md` | GA-03 target |
| control | `docs/DOCUMENT_REGISTER.md` | GA-01 target (§4c index-only convention) |
| control | `docs/OPEN_FINDINGS.md` | `CI-FIND-001` row state (read only) |
| control | `docs/04_ui/README.md` | GA-02 target |
| decisions | `docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md` | GA dispositions, carry-forwards |
| module_docs | `docs/04_ui/ux-master/README.md` | Programme index |
| module_docs | `docs/04_ui/ux-master/HANDOVER.md` | Programme handover |
| source | `docs/03_implementation/tasks/V2-SHELL-01/06-acceptance.md` | V2-SHELL-01 acceptance and binding |
| source | `docs/03_implementation/tasks/AIX-CI-HARD-001-L1/06-acceptance.md` | L1 acceptance |
| source | `docs/04_ui/ux-master/mandate/AIX-UI-MASTER-001.md` | §57, §64A.F source wording (read only) |
| source | `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md` | §J.1 / §J.3 dependencies (read only) |

## Acceptance criteria (checkable from repository evidence)

- [ ] Local `main` = `origin/main` = `9ac9bd9a3e2548a28e6dcd47180efda23afc9875`; task branch created from it.
- [ ] Prompt copy SHA-256 = `3a265bd0…785663`.
- [ ] `CURRENT_STATE.md`, `docs/04_ui/README.md` and `DOCUMENT_REGISTER.md` §4c each link to `docs/04_ui/ux-master/README.md`; programme README → HANDOVER → roadmap and task records.
- [ ] V2-SHELL-01 and `CI-FIND-001` statements match the acceptance records, the register row and Git history; `baseline_commit` unchanged.
- [ ] 23 OD-UXM IDs present; 1 resolved by evidence, 22 OPEN, 0 approved.
- [ ] Mandate 66 sections / 13 Parts; `SOURCE_MANIFEST.sha256` passes; §64A.F source text unchanged; 8 UXM rows; explicit dependencies acyclic.
- [ ] Relative links resolve; `task.json` parses; `git diff --check` clean; every changed path is in the authorised list; no sensitive data.
