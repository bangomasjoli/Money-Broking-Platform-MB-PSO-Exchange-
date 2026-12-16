# 03 Evidence — AIX-UI-MASTER-001-GOV-002

Evidence of the implementing session. It is **not** an independent review and certifies nothing. Labels: **VERIFIED** (read or reproduced in this session) · **CUMULATIVE** (established by an earlier review of content verified unchanged by Git) · **OWNER-RELAYED** (stated by the owner, not reproduced) · **REPORTED** (stated by a record or commit message) · **INFERRED** · **UNVERIFIED**.

## 1. GA-11 instruction provenance

| Item | Result |
|---|---|
| Preservation before repository access | VERIFIED: copied by script from this session's own transcript record into the session scratchpad; paste wrapper tags and surrounding blank lines removed; one final line feed |
| SHA-256 | `b6fd6404537ce6b29f89991d86f88aaf3677a5597a5cd5c8ccde5d92123e51cd` (script and `shasum` agree) |
| Size and structure | 32,141 bytes; 1,150 lines; UTF-8, LF, no BOM; sections §1–§25 in order; report items A–T; final line `END OF PROMPT.` |
| Owner confirmation | SESSION-RELAYED, before repository access |
| Original-source fidelity; effort equivalence | **UNVERIFIED** |

## 2. Local preflight before any network operation or write (VERIFIED)

| Item | Result |
|---|---|
| Repository and origin | Top level `~/AIX-Full-Compliance`; the single `origin` URL is the authorised URL |
| Branch and HEAD | `docs/AIX-UI-MASTER-001-C03A`; `1ea7d782f39a258ae31338743df2c96ae25ecbb8` |
| Working state | 0 staged, 0 unstaged, 0 untracked; stash 0; no assume-unchanged or skip-worktree entry; no merge, rebase or other operation or lock |
| Main refs | `main` = cached `origin/main` = `2b582da67798fe21d6ae80b03fd29c6b7323101a`; `origin/HEAD` symbolic to `refs/remotes/origin/main` |
| C-03a branch | Local and cached remote-tracking ref both `1ea7d782…`; upstream configured, ahead 0 / behind 0 against the cached ref |
| Refs | 51 entries in the `for-each-ref` snapshot (including the symbolic `origin/HEAD`) |
| `FETCH_HEAD` | 131 bytes, modified 2026-12-05 10:49:27 (+0800), one line for `main` at `2b582da`; SHA-256 prefix `76e8dda3` |
| Config and hooks | `.git/config` SHA-256 prefix `ecce250a`; no active hook; `core.hooksPath` unset |
| Integrity | `git fsck --full` exit 0; 28 lines, all `dangling` |
| Existing GOV-002 work | No ref, tracked path or commit message naming GOV-002 |
| Other worktrees | Listed by `git worktree list`; none entered or changed |

## 3. Network operations (GA-10)

| # | UTC | Operation | Result and effect |
|---|---|---|---|
| 1 | 2026-12-05T03:27:35Z | `git ls-remote origin refs/heads/main` | `761afeab6e3d796d524d952b06dd92c6271efc40`. No change to refs, `FETCH_HEAD` or config (VERIFIED) |
| 2 | 2026-12-05T03:27:44Z | `git fetch --no-tags --no-prune --no-recurse-submodules --no-auto-maintenance origin refs/heads/main` | `FETCH_HEAD` rewritten (one line, `main` at `761afea`; SHA-256 prefix now `b0b6d361`). `refs/remotes/origin/main` `2b582da` → `761afea` (the symbolic `origin/HEAD` resolves with it). No other ref, no tag, no upstream or config change (config byte-identical) |
| 3–6 | 2026-12-05T03:28:07Z | Unauthenticated GET of PR #29, workflow run `47470323388`, its jobs, and ruleset `26356065` (generic client name; user curl configuration disabled) | **All HTTP 403, rate limit exhausted.** Nothing retrieved. Not retried; no alternative credential sought. No repository effect |

Git operations 1 and 2 used whatever authentication Git is already configured with. No credential was extracted, inspected, displayed, stored or exported; whether one was used is **UNVERIFIED**. The configured upstream of every branch is unchanged.

## 4. Merge verification and synchronisation (VERIFIED from Git unless labelled)

| Check | Result |
|---|---|
| Fetched commit | `761afeab6e3d796d524d952b06dd92c6271efc40` |
| Parents, in order | `2b582da67798fe21d6ae80b03fd29c6b7323101a`, `1ea7d782f39a258ae31338743df2c96ae25ecbb8`; no third parent |
| Tree | `9f1e660f6cbd001abeb1ee0f6798c29f6b9f7246`, equal to the `1ea7d782` tree; empty diff |
| Ancestry | `6e77106`, `0828473`, `47e75ea`, `1ea7d782` and `2b582da` are ancestors; merge base of `2b582da` and `1ea7d782` is `2b582da` (0 behind) |
| Commits `2b582da..761afea` | 5: the merge and the four branch commits, each with a single parent in line; no unexpected commit |
| Change from previous `main` | 25 files, +17,527 / −47; 20 added, 5 modified; all `100644`; all under `docs/` (16 in the C-03a task directory, 5 programme records, 1 report, 3 registries); no protected governance index, master or application path |
| Commit date | `2026-12-05T03:01:55Z` |
| Signature block | Present in the commit object; **not verified** |
| Fast-forward | Switched to `main`, then `git merge --ff-only 761afea…` (automatic maintenance disabled): reflog records "Fast-forward"; no new commit. Git set `ORIG_HEAD` to `2b582da` |
| After synchronisation | `main` = `origin/main` = `761afea…`; C-03a branch still `1ea7d782…`; working tree clean; stash 0 |
| Task branch | `git switch --no-track -c docs/AIX-UI-MASTER-001-GOV-002 761afea…`; no upstream; config byte-identical |

### 4.1 PR #29, CI and publication facts

| Fact | Class |
|---|---|
| Merge commit, parents, order, tree, changed paths and statistics | VERIFIED |
| Merge commit subject "Merge PR #29 …", and its statements that the owner authorised the merge at the exact head and that the required result and all five jobs passed (run `47470323388`) | REPORTED (commit message text) |
| C-03a branch published | VERIFIED only that a cached remote-tracking ref at `1ea7d782` existed locally before this task; the remote branch was not queried |
| PR #29 creation and metadata; merge timestamp `2026-12-05T03:01:57Z` (`11:01:57+08:00`) | OWNER-RELAYED |
| Workflow AIX CI PR, run `47470323388`, SUCCESS; jobs A static and frontend checks, B unit tests, CI verifier self-test, C PostgreSQL 16 regression (`iam2-migration-072`), PR verification result | OWNER-RELAYED |
| Ruleset `26356065`: active; pull request required; strict required check "PR verification result"; up to date; merge commit only; zero required approvals; no bypass actors | OWNER-RELAYED |
| Owner's merge authorisation at the exact head | OWNER-RELAYED |

The merge commit date and the relayed PR merge timestamp differ by two seconds; they are different fields. Application tests were not rerun.

## 5. Before and after (governance statements)

| Location | At `761afea` | After this change |
|---|---|---|
| `CURRENT_STATE.md` §4 | UI programme: DOC-001 only | Adds GOV-001 and C-03a ACCEPTED / MERGED with commits and records |
| `CURRENT_STATE.md` §8 | GOV-001 "**Publication and merge are pending**"; C-03a "**NOT_STARTED / NOT_AUTHORISED**" | Both quoted only as superseded; current state recorded; C-03b NOT_STARTED / NOT_AUTHORISED |
| `DOCUMENT_REGISTER.md` §4c | Registration effective "only from its merge … pending"; ODR "OD-UXM-01…23"; no C-03a entry | Effective via PR #28; ODR 01…26; four C-03a outputs indexed with acceptance and review links |
| `PROGRAMME_STATUS.md` | Baseline `2b582da`; C-03a "OWNER ACCEPTED / PUBLICATION PENDING … not merged" | Baseline `761afea`; C-03a ACCEPTED / MERGED; GOV-002 row |
| `HANDOVER.md` | Next session to compare with `2b582da` and publish C-03a; GA-01…03 "merge pending" | Compare with `761afea`; next step is GOV-002 review; GA-01…03 merged |
| `MODULE_STATUS.md` | — | Byte-identical (reviewed; [02-implementation-report.md](02-implementation-report.md) §3) |

## 6. Reading ledger

| Material | Coverage in this session |
|---|---|
| Operative instruction and confirmation | Full |
| Root `CLAUDE.md`; `STATE-004`; tasks README; `CURRENT_STATE.md` | Full |
| `PROGRAMME_STATUS.md`; `HANDOVER.md`; programme `README.md`; `PROPOSED_GOVERNANCE_AMENDMENTS.md` | Full |
| GOV-001 `04-review.md`, `06-acceptance.md`, `task.json`, `01-plan.md` | Full |
| C-03a `06-acceptance.md`, `06-acceptance-evidence.md`, `task.json` | Full |
| C-03a `04-review-r3.md` | Lines 1–70 and 196–453; sections E–M of the review **not read** |
| `DOCUMENT_REGISTER.md` | Lines 1–67 and 131–290 (some via truncated lines); lines 68–130 not read |
| `MODULE_STATUS.md` (size guard) | Lines 1–25, 45–60, 224–240, long rows truncated; searches |
| `OWNER_DECISION_REGISTER.md` | Lines 1–82, 203–238, 305–490 |
| `FINDINGS_REGISTER.md` | Lines 1–38 and 99–374; §2–§4 not read |
| `CONTINUATION_ROADMAP.md` | Lines 1–64, 166–211, 324–411 |
| DOC-001 `06-acceptance.md` | §6 and §9 in full; GA rows and carry-forward rows by search (including GA-04R, GA-10, GA-11) |
| STATE-006 | §1 and §14–§15 |
| `DECISION_LOG.md` | `DEC-005`, `DEC-006`; headings |
| `OPEN_FINDINGS.md`; `docs/04_ui/README.md` | Search matches and the programme entry only |
| C-03a report, registers and environment ledger | Front matter and opening lines only; blob identity from Git. **No semantic reassessment**; semantic coverage is CUMULATIVE (R3) |
| C-03a `01-plan.md`, `02-implementation-report.md` (at `6e77106`), `06-acceptance-instruction.md`; task template | Opening lines or whole template, for record format |
| C-03a publication and merge records | The merge commit message and Git objects; no repository record of the publication exists |
| Not inspected | Masters; module records; other task records; the memory files; any other workspace |

## 7. Finding and decision integrity

- 47 C-03a findings (19 F, 12 RV, 11 R2, 5 R3); 16 closed; 31 not closed (0 / 0 / 6 / 13 / 12). R3 itself 0 / 0 / 0 / 3 / 2. No finding is closed, re-graded or re-worded by this change.
- C03A-F15: corrected scope REMEDIATED / INDEPENDENT_VERIFICATION_PENDING; not closed. Before and after for that scope: §5 rows 1–3.
- R3-F01…F03 OPEN / NONBLOCKING, now with C-06 as latest checkpoint and the earlier dependency gate. R3-F04 RECORDED; R3-F05 RETAINED_LIMITATION.
- 26 OD-UXM IDs; 01 resolved by evidence; 25 OPEN; 0 substantive approvals. OD-UXM-18, -20, -23, -26 OPEN.
- IR-01 PARTIALLY_REMEDIATED (ARC-00, ARC-01 only); DOC-001 R2-F04 open until C-18; GOV-001 carry-forwards preserved.
- Retained discrepancy: 428 (R3) against 426 (heuristic). Existing source conflicts are untouched because no registry or master changed.

## 8. Validation (implementing session; not independent review)

Run by script against the staged change set, with HEAD at `761afea`, before the commit.

| Check | Result | Detail |
|---|---|---|
| Repository synchronisation | PASS | origin; `main` = `origin/main` = `761afea`; parents and order; merge tree = `1ea7d782` tree; C-03a branch unchanged; task branch at the approved baseline |
| Authorised scope | PASS | 12 paths (7 modified, 5 added), all among the 13 authorised; all `100644`; nothing else modified or untracked |
| Protected paths | PASS | application, CI, masters, modules, decision and findings logs, governance policies, protected programme files, DOC-001 / GOV-001 / C-03a records and `MODULE_STATUS.md` unchanged; the four C-03a outputs identical to `47e75ea` |
| CURRENT_STATE | PASS | front matter unchanged (`baseline_commit` `f35ae84`); stale GOV-001 and C-03a markers replaced; backend-discrepancy bullet byte-identical; 135 lines |
| DOCUMENT_REGISTER | PASS | 4 C-03a rows (13 columns; ID, version and status equal front matter; paths exist); six living rows keep their verification columns; only the §4c note line and ODR row rewritten |
| Programme status and handover | PASS | PROGRAMME_STATUS and HANDOVER agree on baseline, C-03a ACCEPTED / MERGED, GOV-002 status and C-03b; relayed evidence labelled; superseded next steps replaced; front matter differs only in `baseline_commit` |
| Append-only registers | PASS | 3/3 registers keep their `761afea` bytes as an exact prefix (front matter and earlier entries unchanged) |
| Finding integrity | PASS | recomputed from the register: 47 = 16 closed + 31 not closed (0/0/6/13/12); R3 0/0/0/3/2; 31 IDs equal C-03a `task.json`; closed [0, 0, 4, 6, 6]; §15.2 table matches |
| Decision integrity | PASS | 26 OD-UXM IDs; 01 resolved by evidence; 02…23 OPEN in the matrix, 24…26 OPEN in their entries; ruling B deadline and earlier gate in ODR, findings register and roadmap; 428 / 426 retained |
| task.json | PASS | valid JSON; GOV-001 key set without `acceptance`; `IDLE` / `NOT_ACCEPTED`; 12 record paths exist and equal the changed set; finding IDs present in the register |
| Instruction checksum | PASS | preserved block reproduces SHA-256 `b6fd6404…`, 32,141 bytes, 1,150 lines |
| Historical sources | PASS | source manifest 4/4 OK; mandate byte-identical, 66 sections / 13 Parts |
| Relative links | PASS | 428 relative links and anchors in the changed Markdown resolve (preserved block excluded) |
| Whitespace | PASS | `git diff --cached --check` clean; no trailing whitespace in added lines |
| Sensitive data | PASS | 1674 added lines scanned (home and temp paths, e-mail, IPv4, token and key patterns, session identifiers): 0 hits |
| Git integrity | PASS | `git fsck --full` exit 0, only dangling objects; stash empty |

**16 passed, 0 failed, 0 skipped.**

**Not run:** application tests, the external conductor validator, hosted CI, any further remote query.

## 9. Remaining limitations

- Hosted CI, PR metadata, ruleset, merge authorisation and merge timestamp are not personally reproduced.
- Original-source instruction fidelity and effort equivalence are UNVERIFIED.
- Scripted checks establish presence, counts and consistency, not semantic, governance or regulatory correctness.
- Whole-file re-verification of `CURRENT_STATE.md` (GOV-001-F06) was not performed; no repository-wide audit was made.
- Stale statements remain in protected files (C03A-F15 remainder; GOV-002-F01, F02).
- Facts after the commit (its hash, final integrity) cannot be recorded inside it; they are in the completion report.
