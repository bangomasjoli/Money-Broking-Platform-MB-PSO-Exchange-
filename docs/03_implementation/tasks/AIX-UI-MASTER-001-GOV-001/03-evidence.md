# 03 Evidence — AIX-UI-MASTER-001-GOV-001

> Facts read from the repository and from check output, collected by the implementing session before its commit. The session is **not independent** of the work (GOV-001-F03), so an independent review should reproduce these checks. No large logs or diffs are pasted.

- **Collected:** 2026-11-30 (UTC), before the local commit.
- **Baseline commit:** `9ac9bd9a3e2548a28e6dcd47180efda23afc9875`
- **Resulting commit:** the local commit adding this file (see `git log`).
- **Branch:** `docs/AIX-UI-MASTER-001-GOV-001`
- **Working tree clean before the task:** true (0 porcelain lines, 0 stashes).

## 1. Repository synchronisation and GA-10 disclosure

**Preflight (before fetch).**
- Repository toplevel: the AIX clone.
- Origin: `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`, as expected.
- Branch: `docs/AIX-UI-MASTER-001-DOC-001` at `be6dd2f`.
- Local `main` = `origin/main` = `origin/HEAD` = `561f76fcc804dd84a7a22c7309246a4987b4632b`.
- Working tree clean; no stash. The expected merge `9ac9bd9` was not present locally.

**Authorised commands, as instructed:**
1. `git fetch origin` — exit 0; output `561f76f..9ac9bd9  main -> origin/main`;
2. `git switch main`;
3. `git merge --ff-only origin/main` — fast-forward.

**Remote-tracking refs** (full `for-each-ref` of `refs/heads` and `refs/remotes`, before and after, compared with `diff`). Exactly two refs changed:

| Ref | Before | After |
|---|---|---|
| `refs/remotes/origin/main` | `561f76fcc804dd84a7a22c7309246a4987b4632b` | `9ac9bd9a3e2548a28e6dcd47180efda23afc9875` |
| `refs/remotes/origin/HEAD` | `561f76fcc804dd84a7a22c7309246a4987b4632b` | `9ac9bd9a3e2548a28e6dcd47180efda23afc9875` |

No local branch changed during the fetch. The later fast-forward moved `refs/heads/main` from `561f76f` to `9ac9bd9`.

**FETCH_HEAD:**
- before: SHA-256 `0a758bee7482743dfd883f1f71fc00b51b4740a378b86b360fed72f4fcc4ab7d` (3,719 bytes, mtime 2026-11-29 21:14);
- after: SHA-256 `17b48fec91e8a3b7ce1a77fa1233a60fed48b4696fce3856df1017691ad912ac` (3,902 bytes, mtime 2026-11-30 15:16 local).

Content changes:
- the `main` entry moved from `561f76f` (for-merge) to `9ac9bd9` (not-for-merge, because `main` was not the current branch);
- an entry for `docs/AIX-UI-MASTER-001-DOC-001` (`be6dd2f`) was added.

**Credentials.** Normal configured Git authentication was authorised for synchronisation only. A credential helper is configured. No credential value was inspected, extracted or printed. Whether a stored credential was actually used by the fetch is **UNVERIFIED**.

**Verified baseline (VERIFIED):**
- After the fast-forward, local `main` = `origin/main` = `9ac9bd9a3e2548a28e6dcd47180efda23afc9875`.
- `9ac9bd9` is "Merge pull request #27 from bangomasjoli/docs/AIX-UI-MASTER-001-DOC-001", with parents `561f76f` and `be6dd2f`.
- `98f7bc5` and `be6dd2f` are ancestors of `main`.
- Task branch `docs/AIX-UI-MASTER-001-GOV-001` was created at `9ac9bd9`.

**Not verified here (owner-relayed):** the five CI jobs, workflow run `46364350105`, the PR verification result, ruleset `26356065`, and the merge-commit method and no-bypass statements for PR #27. Git shows a two-parent merge commit, which is consistent with the merge-commit method.

## 2. GA-11 provenance

| Check | Result |
|---|---|
| `shasum -a 256 ~/Downloads/AIX-UI-MASTER-001-GOV-001.md` before execution | `3a265bd03fbdf190526df1e8019802d1739bfcd030d99aa7ab5d76a622785663` = owner-confirmed value |
| Size / lines | 13,182 / 483 |
| Repository copy `docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md` | same SHA-256; `cmp` identical |

## 3. V2-SHELL-01 and CI-FIND-001 evidence

| Statement | Evidence | Result |
|---|---|---|
| V2-SHELL-01 ACCEPTED (technical; provisional visual) | `tasks/V2-SHELL-01/task.json`: `state` / `acceptanceStatus` `ACCEPTED`, `acceptedCommit` `d4103ec42b11dd7767e1bfdbe2a29888b2d1c179`; `06-acceptance.md` decision and binding addendum | VERIFIED |
| Binding commit | `18abf61` "docs(governance): bind V2-SHELL-01 acceptance to implementation commit" | VERIFIED (Git) |
| Merged | `561f76f` "Merge pull request #26 from bangomasjoli/task/V2-SHELL-01", parents `df18bb2`, `18abf61` | VERIFIED (Git) |
| `CI-FIND-001` state | `OPEN_FINDINGS.md` row: last column `CLOSED`; closure condition "merge of the closure PR" | VERIFIED |
| Closure canonical | `5270e8d` (closure commit; changes `OPEN_FINDINGS.md`, `CURRENT_STATE.md` and the L1 acceptance records) merged by `df18bb2` "Merge pull request #25", parents `fc2985c`, `5270e8d` | VERIFIED (Git) |
| `OPEN_FINDINGS.md` unchanged since | `git diff 561f76f 9ac9bd9 -- docs/OPEN_FINDINGS.md` empty | VERIFIED |
| Later accepted non-governance commits | `git log f35ae84..main -- platform .github`: `d4103ec` (V2-SHELL-01), `2e15878` (AIX-CI-HARD-001 L1; its `task.json` `acceptedCommit` is `2e15878…`) | VERIFIED |
| Governance-only after `561f76f` | `git diff --name-only 561f76f 9ac9bd9 -- platform .github`: 0 files | VERIFIED |

## 4. Discoverability (both directions)

| Direction | Link | Result |
|---|---|---|
| CURRENT_STATE → programme | §3, §8 and §10 link `../04_ui/ux-master/README.md`; §3 and §8 also link PROGRAMME_STATUS and HANDOVER | present; resolves |
| UI governance index → programme | Introduction pointer and Contents entry link `ux-master/README.md` and `ux-master/HANDOVER.md` | present; resolves (the `#contents` anchor resolves) |
| DOCUMENT_REGISTER → programme | §4c note links `04_ui/ux-master/README.md`; six rows and five preserved-record links | present; resolve |
| Programme README → HANDOVER | §6 reading order step 4 | present; resolves |
| HANDOVER → task records and roadmap | §2 and §10 link the GOV-001 and DOC-001 task records; §7, §10 and §11 link `CONTINUATION_ROADMAP.md` | present; resolve |

Fresh-session path: root `CLAUDE.md` §2 item 1 (`CURRENT_STATE.md`) → §3 / §10 → programme README → HANDOVER. It becomes effective on protected `main` only after merge.

## 5. Validation checks

| Check | Command / method | Status |
|---|---|---|
| Source manifest | `cd docs/04_ui/ux-master && shasum -a 256 -c SOURCE_MANIFEST.sha256` | PASS (4/4 OK) |
| Preserved sources unchanged | `git diff --quiet 9ac9bd9 -- mandate planning prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md SOURCE_MANIFEST.sha256` | PASS |
| Mandate structure | `grep -c '^## '` = 66; `grep -c '^# PART '` = 13 | PASS |
| §64A.F source text | the block "### F. Advanced operational coverage" to "### G." is identical to `9ac9bd9` | PASS |
| §64A.F allocation | roadmap §9: 40 rows; only 8 *Requirement* labels changed (rows 13, 14, 24, 30–33, 35); all other columns identical to `9ac9bd9`; primary totals C-04 2, C-05 3, C-07 2, C-08 10, C-09 3, C-11 3, C-12 3, C-13 5, C-14 1, C-15 8 | PASS |
| UXM deliverables | roadmap §10: 8 rows UXM-01…08 | PASS |
| OD-UXM IDs | 23 entry headings OD-UXM-01…23; matrix: 1 RESOLVED by repository evidence, 22 OPEN; no APPROVED status | PASS |
| Explicit dependencies | script (19 tasks, 74 edges; §2, §4, §4.1 union, C-15 set, C-02a after C-03, C-16…C-18): acyclic; no edge against the §6 order | PASS |
| R2-F07 metadata | DOC-001 `task.json`: 15 open IDs (8 LOW = `open.LOW`, 7 INFO); all 11 carry-forwards in the list | PASS (as recorded) |
| Relative links in the changed and new Markdown files | parser over inline Markdown links, with file and heading-anchor resolution | Run before the commit; result in the final report |
| `task.json` | parsed with `python3 -I` `json.load` | Run before the commit |
| Whitespace | `git diff --cached --check` | Run before the commit |
| Path scope | staged paths compared with the 15 authorised paths | Run before the commit |
| Sensitive data | scan of the staged files for absolute home paths, e-mail addresses, token and key patterns | Run before the commit |
| Application tests, typecheck, lint, build | — | NOT_RUN (no code changed; documentation only) |
| Conductor validator | — | NOT_RUN (outside the authorised repository; four known defects, `CURRENT_STATE.md` §8) |

## 6. Changed files

Modified (10): `docs/DOCUMENT_REGISTER.md`, `docs/04_ui/README.md`, `docs/00_project_state/CURRENT_STATE.md`, and in `docs/04_ui/ux-master/`: `README.md`, `PROGRAMME_STATUS.md`, `HANDOVER.md`, `CONTINUATION_ROADMAP.md`, `OWNER_DECISION_REGISTER.md`, `FINDINGS_REGISTER.md`, `PROPOSED_GOVERNANCE_AMENDMENTS.md`.

Added (5): `docs/04_ui/ux-master/prompts/AIX-UI-MASTER-001-GOV-001.md`, and in `docs/03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/`: `01-plan.md`, `02-implementation-report.md`, `03-evidence.md`, `task.json`.

## 7. Diff stat (modified files only, against `9ac9bd9`, before the task records were written)

```
 docs/00_project_state/CURRENT_STATE.md             |  20 ++-
 docs/04_ui/README.md                               |  23 ++++
 docs/04_ui/ux-master/CONTINUATION_ROADMAP.md       |  78 ++++++++---
 docs/04_ui/ux-master/FINDINGS_REGISTER.md          |  47 ++++---
 docs/04_ui/ux-master/HANDOVER.md                   | 142 +++++++++++----------
 docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md    |  13 +-
 docs/04_ui/ux-master/PROGRAMME_STATUS.md           |  13 +-
 .../ux-master/PROPOSED_GOVERNANCE_AMENDMENTS.md    |  14 +-
 docs/04_ui/ux-master/README.md                     |  26 +++-
 docs/DOCUMENT_REGISTER.md                          |  28 ++++
 10 files changed, 279 insertions(+), 125 deletions(-)
```

The final commit statistics, including the added files, are in the session's completion report and in `git show --stat`.
