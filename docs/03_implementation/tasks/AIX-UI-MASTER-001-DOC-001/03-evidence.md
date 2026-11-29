# 03 Evidence — AIX-UI-MASTER-001-DOC-001

> Facts read from the repository and from check output, not from the implementation report. §1 is **reported by the independent reviewer** (2026-11-29, against `dc79de1`) and is copied from [04-review.md](04-review.md) §B–§D and §J. §2 was **reproduced independently** in the DOC-001 remediation round 1 session (DOC-001-R1), read-only, before the remediation commit. A check that appears only in §1 was not reproduced.

- **Collected:** 2026-11-29 (R1 checks run between 14:00Z and 14:45Z, approximately)
- **Programme baseline:** `561f76fcc804dd84a7a22c7309246a4987b4632b` (protected `main`; PR #26 merge)
- **DOC-001 commit (reviewed):** `dc79de1b0d506a5944b1d7fe9092750d0a95c56d`
- **Resulting commit:** the DOC-001-R1 remediation commit that adds this file, a child of `dc79de1`. It cannot cite its own hash. §2 was run on the working tree immediately before that commit.
- **Branch:** `docs/AIX-UI-MASTER-001-DOC-001` (local; not pushed)
- **Working tree clean:** true before R1 started (VERIFIED). At collection time it held only the R1 changes listed below.

## Checks (template)

| Check | Command | Status | Exit | Evidence reference |
|---|---|---|---|---|
| tests | — | NOT_RUN | — | Documentation-only; no code changed |
| typecheck | — | NOT_RUN | — | As above |
| lint | — | NOT_RUN | — | As above |
| migrations | n/a | NOT_RUN | — | No migration exists or changed |
| conductor validator | — | NOT_RUN | — | Lives outside the authorised repository (`CURRENT_STATE.md` §8 records four known defects) |

## 1. Reviewer-reported evidence (not reproduced unless repeated in §2)

| # | Check | Reviewer's result (04-review) |
|---|---|---|
| V-1 | Preflight | Branch `docs/AIX-UI-MASTER-001-DOC-001`; HEAD `dc79de1`; single parent `561f76f`; ancestry passes; tree clean; stash empty (§B) |
| V-2 | Diff inspection | 14 files, all `A`, mode `100644`, no symlinks; nothing outside the two authorised directories; only `.md`, `.json`, `.sha256` (§C) |
| V-3 | Source checksums | `b94d11d1…`, `87c1300a…`, `02ede2a6…` match README §4 and C-01 §A; manifest 4/4 OK (§D, §J) |
| V-4 | Mandate byte identity | `cmp` identical (§D) |
| V-5 | Redaction | Exactly 3 changed lines (Wave 00 line 27; C-01 lines 39 and 423); reversal reproduces both original hashes (§D) |
| V-6 | Mandate structure | 66 H2 sections, 13 Parts, ends "END OF PROMPT." (§D, §J) |
| V-7 | Originals hygiene | No CR, no trailing whitespace, final LF (§D) |
| V-8 | Decision register | 23 entries; 0 approved; attributes incomplete ("16 of 23", scripted; method not supplied) (§F, §J) |
| V-9 | Findings traceability | Y-1…18 statuses match C-01 §G; N-01…15 and IR-01…10 present (§J) |
| V-10 | Links | 79 relative links, 0 broken, on disk and in the `dc79de1` tree (§J) |
| V-11 | JSON | `task.json` valid (§J) |
| V-12 | Whitespace | `git diff --check` clean; no CR (§J) |
| V-13 | Sensitive data | No account name, e-mail, key pattern, private key or scratchpad path; one generic `/Users/<account-name>` in the README notice (§J) |
| V-14 | Integrity | `fsck` rc 0; 11 dangling objects, local only, not a defect (§J) |
| V-15 | F07 facts | `.git/FETCH_HEAD` mtime 21:14; no `origin/main` reflog entry after 20:49; `osxkeychain` configured (§H) |
| V-16 | Not reproducible (reviewer) | DOC-001 prompt transcription fidelity; scratchpad → Downloads chain for the Wave 00 report; hosted CI; conductor validator (§J) |

## 2. Reproduced in DOC-001-R1 (read-only)

The command script was kept in the session scratchpad and is not stored, because the tasks README excludes machine-specific paths. Each check's command is described below.

| # | Check | Method | Result |
|---|---|---|---|
| R-0 | Preflight before any change | `git rev-parse --show-toplevel`, `git branch --show-current`, `git rev-parse HEAD`, `git status --porcelain -uall`, `git merge-base --is-ancestor 561f76f HEAD`, `git stash list` | Branch `docs/AIX-UI-MASTER-001-DOC-001`; HEAD `dc79de1b…`; `561f76f` is an ancestor and the only commit after it is `dc79de1`; tree clean; stash empty. Local `main` and cached `origin/main` = `561f76f` (no fetch) |
| R-1 | Source manifest | `shasum -a 256 -c SOURCE_MANIFEST.sha256` in `docs/04_ui/ux-master/` | **4/4 OK** |
| R-2 | Originals and redaction reversal | `shasum -a 256` of the three owner-supplied originals (read-only); `cmp` mandate; `sed "s#<OWNER_HOME>#$HOME#g"` on each planning copy, then `shasum` | Originals `b94d11d1…`, `87c1300a…`, `02ede2a6…` (match README §4); mandate byte-identical; reversal reproduces `87c1300a…` and `02ede2a6…` (**2/2**) |
| R-3 | Historical and preserved files unchanged | `git diff --quiet dc79de1 --` the mandate, planning and prompt copies, `SOURCE_MANIFEST.sha256`, `README.md`, `PROPOSED_GOVERNANCE_AMENDMENTS.md`, `02-implementation-report.md` | **Unchanged** |
| R-4 | Mandate structure | `grep -c '^## [0-9]'`, `grep -c '^# PART '`, `grep -c '^## 64A\.'`, `tail -1` | **66** sections; **13** Parts; §64A present (1); last line "**END OF PROMPT.**" |
| R-5 | Decision register | Count `### OD-UXM-nn` headings; matrix and §6 rows per ID; compare headings (ID + subject) and every Authority / Status line with `git show dc79de1:` | **23** unique headings (01…23, none missing); each ID appears in exactly 2 table rows (§2 matrix, §6 audit); headings **identical** to `dc79de1`; Authority and Status lines **identical** to `dc79de1`; no matrix row APPROVED or ACCEPTED |
| R-6 | Register §6 completeness | Manual comparison of each C-01 §I entry against the 21 atomic §64A.G attributes (method in register §6) | Every attribute of all 23 entries is marked ✓ / NSS / UNR / *gen* / *impl* / *sum*; 23/23 entries have at least one gap; 1 UNR (OD-UXM-11). Manual, not scripted. The reviewer's "16 of 23" is not reproducible (method not supplied) |
| R-7 | §64A.F allocation | Count numbered rows in roadmap §9; tally the Primary column; list the §64A.F line column | **40** rows; primary C-04 2, C-05 3, C-07 2, C-08 10, C-09 3, C-11 3, C-12 3, C-13 5, C-14 1, C-15 8 (= 40); lines 1–11 all covered; matches the 40 items named in the R1 instruction §6 |
| R-8 | UXM mapping | Count `UXM-0n` rows in roadmap §10 | **8** (UXM-01…08) |
| R-9 | STATE-004 quote | `diff` of STATE-004 lines 19–23 with the HANDOVER §12 block quote (prefix stripped); `git diff --quiet dc79de1 -- STATE-004` | **Byte-identical**; STATE-004 **unchanged** |
| R-10 | 04-review preserved block | `awk` the lines strictly between `<!-- BEGIN VERBATIM REVIEW TEXT -->` and `<!-- END VERBATIM REVIEW TEXT -->`, then `shasum -a 256` | 217 lines; SHA-256 `57652716921dd81cad054afa1d895ba82c46e8a7b1186390f263c97b90d8cbb9` (equals the value in the 04-review header). **Not** an original-review hash: none exists |
| R-11 | F07 facts (K-5) | `stat` of `.git/FETCH_HEAD`; `git reflog show --date=iso` for `refs/remotes/origin/main` and for each of the 23 `refs/remotes/*`; `git config --show-origin --get-all credential.helper` (configuration read only; no credential retrieved) | FETCH_HEAD mtime **2026-11-29T21:14:36+0800** (rewritten); last `origin/main` reflog entry **2026-11-29 20:49:09** (`561f76f`); **no** reflog entry on any remote-tracking ref between 21:00 and 23:59 that day; helper `osxkeychain` (system gitconfig). Whether credentials were used: **UNVERIFIED**. Limitation: reflog-based; a ref update without a reflog entry would not show |
| R-12 | Discoverability (K-4) | `grep -n "ux-master\|AIX-UI-MASTER"` in `CURRENT_STATE.md`, `docs/04_ui/README.md`, `DOCUMENT_REGISTER.md` | **No match** in any of the three |
| R-13 | JSON | `python3 -I -c "json.load(...)"` on `task.json` | **Valid** |
| R-14 | Whitespace | `git diff --check dc79de1`; CR, trailing-space and final-LF scan of every changed or new file | **Clean**; no CR; no trailing spaces; every file ends with LF |
| R-15 | Sensitive data | `grep -E` over every changed or new file for absolute home paths, the account name, `/private/tmp`, "scratchpad", e-mail addresses, GitHub / AWS / API-key patterns, private-key blocks, `password=` | Only matches: the word "scratchpad" (never a path) in three lines of the review's own text and in four descriptive lines of this file. No absolute path, account name, e-mail address or key. One redaction applied in `04-review.md` (header disclosure) |
| R-16 | Relative links | Python scan of every inline Markdown link target in every changed or new Markdown file (external URLs and `#` anchors excluded), resolved from the file's directory | Run after this file was written: see the result line below |
| R-17 | Diff scope | `git status --porcelain -uall`; `git diff --name-only dc79de1`; `git ls-files -o` | Modified: `task.json` and five living records (`CONTINUATION_ROADMAP`, `FINDINGS_REGISTER`, `HANDOVER`, `OWNER_DECISION_REGISTER`, `PROGRAMME_STATUS`). Added: `03-evidence.md`, `04-review.md`, `05-remediation.md`. **0** out of scope |
| R-18 | No application or governed path | `git diff --name-only dc79de1` filtered for `platform/`, `.github/`, `.claude/`, `DECISION_LOG`, `DOCUMENT_REGISTER`, `OPEN_FINDINGS`, `MODULE_STATUS`, `CURRENT_STATE`, `01_masters` | **None** |
| R-19 | Repository integrity | `git fsck --no-dangling`; `git stash list` | rc **0**; stash empty |

**R-16 result:** **91** relative links checked across the 8 changed or new Markdown files, **0** broken (run after every file, including this one, was in its final form). The preserved historical reports were excluded because they are unchanged.

## Changed files (DOC-001-R1)

- `docs/04_ui/ux-master/OWNER_DECISION_REGISTER.md` — K-1, K-3 (OD-UXM-23 note), K-6
- `docs/04_ui/ux-master/FINDINGS_REGISTER.md` — K-1 (IR-07), K-5, F08–F10, §6 K-1…K-10
- `docs/04_ui/ux-master/CONTINUATION_ROADMAP.md` — K-2, K-3 (§7), K-8, K-9
- `docs/04_ui/ux-master/HANDOVER.md` — K-3, K-4, K-10; consolidated owner decisions
- `docs/04_ui/ux-master/PROGRAMME_STATUS.md` — status, metrics, restrictions
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/task.json` — round counts, findings summary, paths, `updatedAt`
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/03-evidence.md` — this file (new)
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md` — the review (new)
- `docs/03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/05-remediation.md` — the remediation record (new)

## Diff stat

The full stat is in the remediation commit (`git show --stat <R1 commit>`). A file cannot record its own final size.

## Targeted evidence references

- [04-review.md](04-review.md) — verdict REMEDIATE and the findings remediated
- [05-remediation.md](05-remediation.md) — K-1…K-10 matrix and the remaining findings
- `docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md` lines 18–23 — STATE-004 model selection (R-9)
- `docs/04_ui/ux-master/mandate/AIX-UI-MASTER-001.md` §57, §64A.F, §64A.G — sources for K-9, K-2 and K-1
- `docs/04_ui/ux-master/planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md` §I, §J.1–§J.3, §L — sources for K-1, K-8 and K-3
