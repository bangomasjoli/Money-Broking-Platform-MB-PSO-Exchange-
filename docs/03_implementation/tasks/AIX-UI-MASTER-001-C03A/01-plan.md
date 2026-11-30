# 01 Plan — AIX-UI-MASTER-001-C03A: Licence Scope and Charter requirements discovery

- **Task ID:** AIX-UI-MASTER-001-C03A
- **Risk:** MODERATE. Documentation-only requirements discovery, but it covers licence-scope, prohibition, Travel Rule and financial-control requirements that later design work will rely on.
- **Category:** Requirements discovery / planning records (UI programme, Wave 00 continuation task C-03, sub-slice a)
- **Planner:** none (no conductor execution). The plan is the owner instruction itself.
- **Selected implementer:** Claude Sonnet 5.5 (`claude-sonnet-5-5`); effort UNVERIFIED (High requested). Reason: the owner's per-task selection under GA-08 (DOC-001 `06-acceptance.md` §5, §9). STATE-004 is unchanged; this is not a standing exception and does not resolve OD-UXM-23.
- **Baseline commit:** `2b582da67798fe21d6ae80b03fd29c6b7323101a` (protected `main`, PR #28 merge), verified after the authorised fetch.
- **Human approval:** Aiman (project owner), 2026-11-30, SESSION-RELAYED. The operative instruction is the session-pasted text, saved in the session scratchpad only. Its owner-confirmed SHA-256 is `f1884209c81efdd47de064b14836e0ef935c492e6f7961f5d2993641c97fa49d` (47,514 bytes, 1,663 lines, sections 1–45). It is not stored under `prompts/`, because GA-04R clause 3 excludes that directory and the instruction says so.

## Objective

Extract, classify, reconcile and trace every material requirement of ARC-00 v1.6 (Licence Scope and Feature Lock) and ARC-01 v1.6 (Project Charter) into the AIX-UI-MASTER-001 programme. Reassess N-01…N-04 and related findings. Record conflicts, owner decisions and downstream dependencies. Do not implement anything.

## Approved scope (instruction §36; GA-04R clause 2)

**New files:**
- `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md`
- `docs/04_ui/ux-master/registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md`
- `docs/04_ui/ux-master/registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/` (`task.json`, `01-plan.md`, `02-implementation-report.md`, `03-evidence.md`)

**Updated:** `PROGRAMME_STATUS.md`, `HANDOVER.md`.

**Appended:** `OWNER_DECISION_REGISTER.md`, `FINDINGS_REGISTER.md`, `CONTINUATION_ROADMAP.md`.

**Authorised Git:**
- `git fetch origin`, `git switch main`, `git merge --ff-only origin/main`;
- branch `docs/AIX-UI-MASTER-001-C03A` from verified `main`;
- at most one local documentation-only commit.

## Exclusions (must not be done)

- **Files:** masters; preserved mandate, planning reports and `prompts/`; `SOURCE_MANIFEST.sha256`; programme README; PROPOSED_GOVERNANCE_AMENDMENTS; `DOCUMENT_REGISTER.md`; `DECISION_LOG.md`; `OPEN_FINDINGS.md`; `MODULE_STATUS.md`; `CURRENT_STATE.md`; STATE-004; root `CLAUDE.md`; `docs/04_ui/README.md`; previous task or acceptance records; `platform/**`; `.github/**`; `.claude/**`.
- **Changes:** code, tests, dependencies, migrations, configuration, CI, guards or capability locks; final UXM specifications.
- **Git:** push, PR, merge.
- **Tasks:** C-03b, C-02a/b, C-04…C-18; Wave 01; parallel development; sub-agents; external memory writes; external research.

## Method

1. Read both masters in full in consecutive line ranges, recording atomic requirements in line-anchored data files as reading proceeds, so that the work survives context limits.
2. Generate the two registries from those data files with a deterministic script that:
   - verifies every quotation inside its cited lines;
   - checks that every non-blank source line is assigned;
   - writes a forward coverage ledger.
3. Write the report (A–Z) with claims linked to record IDs, then cross-check every cited ID.
4. Update and append to the programme records; write the task records; validate; make one commit.

## Acceptance criteria (instruction §41)

1. Both sources read in full.
2. Every material requirement individually traceable.
3. Every source unit classified.
4. Both registries complete within scope.
5. Qualifiers and prohibitions preserved.
6. N-01…N-04 reassessed.
7. Decisions explicit.
8. Conflicts recorded.
9. Downstream ownership assigned.
10. Forward and reverse traceability pass.
11. Programme scope preserved.
12. No concealed violation.

**Final status stays NOT_ACCEPTED** pending independent review and owner acceptance.

## Stopping criteria

Stop after the authorised records, validation, one local commit and the completion report. If context limits prevented complete discovery, follow instruction §40 (INCOMPLETE / NOT_ACCEPTED with an exact checkpoint). That did not occur.
