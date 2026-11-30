# 03 Evidence — AIX-UI-MASTER-001-C03A

> Facts read from the repository, and command results observed in the C-03a session before the commit. Results are reproducible with the commands given. **The session that produced this evidence also produced the work, so this is not independent review.** Application tests and the conductor validator were **not run** (not authorised; documentation only).

## 1. GA-11 instruction provenance

| Check | Result |
|---|---|
| Instruction-as-received SHA-256 (scratchpad copy) | `f1884209c81efdd47de064b14836e0ef935c492e6f7961f5d2993641c97fa49d`; re-computed before commit and unchanged |
| Bytes / lines | 47,514 / 1,663 |
| Numbered sections | 45 (`^## N.` for N = 1…45; 0 missing, 0 duplicates) |
| Owner confirmation | In-session, before any repository action (SESSION-RELAYED) |
| Original-source byte fidelity | **UNVERIFIED** (no original file) |
| Stored under `prompts/` | No (GA-04R clause 3; instruction §3) |

## 2. Repository identity and baseline (VERIFIED)

| Check | Result |
|---|---|
| `git rev-parse --show-toplevel` | the authorised repository `~/AIX-Full-Compliance` |
| `git remote get-url origin` | `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git` |
| Start state | branch `docs/AIX-UI-MASTER-001-GOV-001` @ `39babc05`; clean; 0 stashes; no C-03a ref |
| `main` / `origin/main` before fetch | `9ac9bd9a3e2548a28e6dcd47180efda23afc9875` / same |
| After fetch and `merge --ff-only` | `main` = `origin/main` = `2b582da67798fe21d6ae80b03fd29c6b7323101a` |
| `2b582da` parents | `9ac9bd9`, `39babc0`; subject "Merge pull request #28 from bangomasjoli/docs/AIX-UI-MASTER-001-GOV-001" |
| Checkpoint chain | `98f7bc5` → `be6dd2f` → `9ac9bd9` (PR #27; parents `561f76f`, `be6dd2f`) → `edebc64` → `39babc0` → `2b582da` (PR #28): each parent relation VERIFIED with `git log --format='%H %P'` |
| Task branch | `docs/AIX-UI-MASTER-001-C03A` created from `2b582da` |
| Relayed, not reproduced | PR #28 hosted CI run `46385499249` (five jobs passed), ruleset `26356065`, the merge-commit method and the owner's merge authorisation |

## 3. GA-10 synchronisation disclosure

| Item | Result |
|---|---|
| Commands (each once) | `git fetch origin`; `git switch main`; `git merge --ff-only origin/main` |
| Fetch output | `9ac9bd9..2b582da  main -> origin/main` |
| Refs compared (`git for-each-ref`, 49 refs) | changed: `refs/remotes/origin/main` and `refs/remotes/origin/HEAD` (symbolic; resolves to `origin/main`), both `9ac9bd9` → `2b582da`; all others unchanged |
| `.git/FETCH_HEAD` | rewritten. SHA-256 before `17b48fec91e8a3b7ce1a77fa1233a60fed48b4696fce3856df1017691ad912ac`, after `8dcdc0ed1d4c2f03025bc7a6cf1ac89d491d5e160b402e05d4552cac8e5a861e`. Differences: the `main` line moved to `2b582da`; a line was added for `docs/AIX-UI-MASTER-001-GOV-001` (`39babc05`), whose remote-tracking ref was already at `39babc05` and did not change |
| Credentials | configured helper `osxkeychain` (key name read only; no value inspected, printed or stored). Whether a stored credential was presented is **UNVERIFIED** |
| Unexpected ref changes | none |
| Other network operations | none |

## 4. Primary source integrity (VERIFIED)

| Source | SHA-256 | Git blob | Lines / bytes | Register | Changed `9ac9bd9..2b582da` |
|---|---|---|---|---|---|
| `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` (ARC-00) | `a82ee5a40d6d00dfbc30d75241c930693db4d2c868c05bbc47a5bc2d18f0b32a` | `5eccca7e4ddb403155388eb3538d1a005a772f38` | 2,491 / 164,449 | v1.6 APPROVED | no |
| `docs/01_masters/01_Project_Charter_v1.6.md` (ARC-01) | `15ad9db13a2130b52589fbb6570ba719b1df2773ba50402dc49bdad95c46778f` | `f5da635edd6d71a6099febd2c2281f089f51010d` | 1,958 / 84,318 | v1.6 APPROVED | no |

Both were promoted in `def108b` ("docs(control): promote Doc 00 and Charter v1.6 (DOC-ALIGN-001)"), owner acceptance `tasks/DOC-ALIGN-001/06-acceptance.md` (2026-10-22). Archives v1.0–v1.5 / v1.1–v1.5 are present in `docs/90_archive/masters/`. Hashes were re-computed before the commit and are unchanged.

## 5. Extraction verification (script-reproduced)

| Check | ARC-00 | ARC-01 |
|---|---|---|
| Source units (records + non-requirement units) | 606 (572 + 34) | 213 (197 + 16) |
| Quotations found verbatim in cited lines (after normalising emphasis, backtick and blockquote markers and whitespace) | 572/572 | 197/197 |
| Unassigned non-blank content lines | 0 | 0 |
| Structural lines (headings, table headers/separators, fences, blank quote lines, lead-in labels) | 198 | 138 |
| Unique record IDs (`^### C03A-…`) | 572 unique of 572 | 197 unique of 197 |
| Registry file regenerated from the data files and compared (`cmp`) | identical | identical |
| Classes M / P / C / R / I | 256 / 207 / 83 / 1 / 25 | 100 / 40 / 35 / 2 / 20 |
| Primary-or-refining / restatement | 475 / 97 | 141 / 56 |
| Profiles R-PERM / R-OOS / R-GATED / R-APPR / R-CTRL / R-UI / R-GOV / R-INFO / C-PROG | 72 / 12 / 32 / 17 / 329 / 49 / 43 / 18 / — | 13 / 4 / 18 / 23 / 66 / 1 / 18 / 9 / 45 |
| Records with a future task | 572 | 197 |

**Report citations.** Every `LIC-nnnn` / `CHT-nnnn` cited in the report exists (0 missing; the summary-table ranges cover all 769 records). Each individually cited ID was compared with its record text. 38 citation errors found during drafting were corrected before commit (`02-implementation-report.md` §4).

**Method limitation.** The data files and scripts are session-scratchpad artefacts, not repository records. A reviewer can verify any record directly: read the cited lines of the source and compare them with the record's "operative wording" and "faithful extract".

## 6. Output files (SHA-256 at evidence time)

| File | SHA-256 | Bytes | Lines |
|---|---|---|---|
| `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md` | `ae9822b2c6a8accd9cb257e24c481200773f18153fd0680ce5016ca5d0b7c20f` | 115,291 | 1,041 |
| `docs/04_ui/ux-master/registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md` | `a591d8f2ebc46a48986df06dbdaf3817229e6ce71d73398417294ac68f303822` | 1,700,285 | 6,559 |
| `docs/04_ui/ux-master/registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md` | `619f6a3d96b982cef533cd6e39546732b1c834854a1538246cacd4b0c74ff8aa` | 640,728 | 2,401 |

## 7. Validation results (instruction §39)

| Check | Method | Result |
|---|---|---|
| Repository identity / baseline / branch | §2 | PASS |
| GA-10 disclosures | §3 | PASS (recorded) |
| GA-11 provenance | §1 | PASS (owner-confirmed; fidelity UNVERIFIED) |
| Both primary sources read in full | consecutive line ranges; §5 line coverage | PASS (2,491 / 1,958 lines; 0 unassigned) |
| Primary source authority | `DOCUMENT_REGISTER.md` §1 rows; DOC-ALIGN-001 acceptance | PASS (v1.6 = expected) |
| Source hashes recorded | §4 | PASS |
| Coverage ledger complete | registry §5 ledgers; `UNCLASSIFIED` occurrences | PASS (0) |
| Unique requirement IDs | §5 | PASS |
| No untraceable record | every record has section, lines and a verified quotation | PASS |
| No unclassified material section | §5 | PASS |
| Qualifiers preserved | quotations; "where currently prohibited" reproduced; differences flagged (F03) | PASS (self-assessed) |
| Contradictions recorded | report §T (F01–F19) | PASS (self-assessed) |
| Required registry attributes present | generator emits A–F for every record | PASS |
| INFERRED / PROPOSED labelled | section D and profiles INFERRED; test intents PROPOSED | PASS |
| 23 OD-UXM IDs retained | `grep '^### OD-UXM-'` | PASS: 26 headings (01…26), each once; the original 23 unchanged |
| No unauthorised decision approval | statuses unchanged; new entries OPEN | PASS |
| Findings traceable | FINDINGS_REGISTER §10, §11; report §T, §U | PASS |
| Master mandate unchanged; 66 sections / 13 Parts | `git diff --quiet`; `grep -c '^## '` / `'^# PART '` | PASS: 66 / 13 |
| Historical source manifest | `shasum -a 256 -c SOURCE_MANIFEST.sha256` | PASS (4/4 OK) |
| Preserved and protected paths unchanged vs `2b582da` | `git diff --quiet 2b582da --` over `platform`, `.github`, `.claude`, `CLAUDE.md`, `docs/01_masters`, `DECISION_LOG`, `DOCUMENT_REGISTER`, `OPEN_FINDINGS`, `docs/00_project_state`, tasks README, `docs/04_ui/README.md`, programme README, PROPOSED_GOVERNANCE_AMENDMENTS, manifest, `mandate/`, `prompts/`, the two preserved planning reports, and the DOC-001, GOV-001 and V2-SHELL-01 task records | PASS |
| Append-only registers | `git diff -U0` removed lines in ODR, FINDINGS_REGISTER and ROADMAP | PASS: only the front-matter `baseline_commit: 9ac9bd9` line in each (replaced by `2b582da`) |
| Documentation links | relative links and heading anchors in every changed Markdown file | See §8 |
| Task metadata | `python3 -I` `json.load`; fields | PASS: `state` IDLE, `acceptanceStatus` NOT_ACCEPTED, no `acceptance` object, 19 open IDs, `open` {BLOCKER 0, HIGH 0, MEDIUM 4, LOW 8} (INFO IDs listed in `openFindingIds` only; the `open` object has no INFO key) |
| Whitespace | `git diff --check` | See §8 |
| Changed paths restricted to §36 | `git diff --name-status 2b582da` (with intent-to-add for new files) | See §8 |
| No sensitive data | added lines scanned for absolute home/temp paths, e-mail addresses, token and key patterns | PASS (none) |
| Repository integrity | `git fsck --connectivity-only --no-dangling` | PASS (exit 0) |
| No application or production behaviour changed | no path under `platform/`, `.github/` or `.claude/`; no guard, gate, configuration or dependency file | PASS |
| Not reproduced | hosted CI, PR metadata, ruleset (no network beyond the fetch); application tests; conductor validator | NOT RUN |

## 8. Final pre-commit checks (with this file included)

| Check | Result |
|---|---|
| Changed paths | PASS: 12 staged paths, 12 within the §36 list, 0 outside; all regular files (mode 100644); nothing unstaged or untracked |
| Documentation links | PASS: 189 relative links and heading anchors across the 11 changed Markdown files; 0 problems |
| Whitespace (`git diff --cached --check`) | PASS (clean) |
| Diff size (`git diff --cached --shortstat`) | 12 files changed, 10,628 insertions(+), 49 deletions(-) |
