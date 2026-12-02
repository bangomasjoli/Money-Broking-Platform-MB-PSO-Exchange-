---
document_id: AIX-UI-MASTER-001-C03A
title: AIX-UI-MASTER-001 C-03a — Licence Scope and Charter Requirements Discovery Report
version: 0.3
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Wave 00 continuation task C-03a — source-level requirements discovery for ARC-00 v1.6 and ARC-01 v1.6
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-12-02
supersedes: none
baseline_commit: 2b582da
---

# AIX-UI-MASTER-001 C-03a — Licence Scope and Charter Requirements Discovery Report

> **Status (R2, 2026-12-02): REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.** The R1 result `0828473` was independently reviewed (review R2: REMEDIATE; [04-review-r2.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md)) and remediated in round R2 ([05-remediation-r2.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md)). R2 assessed the environment applicability of all 775 records individually against source ([C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](../registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md)). Text changed by R2 is marked "R2". The R2 corrections are the remediating session's own work and are not independently reviewed.

> **Status (R1, 2026-12-01): REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.** The original implementation `6e77106` was independently reviewed (REMEDIATE; [04-review.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md)) and remediated in round R1 ([05-remediation.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md)). Text changed by R1 is marked "R1". *(Original status line: REPORTED_COMPLETE within the C-03a source scope / REVIEW_REQUIRED / NOT_ACCEPTED.)* This is a planning record of task `AIX-UI-MASTER-001-C03A`. It accepts, approves, closes and authorises nothing. It is not accepted architecture, not a canonical UXM deliverable, not an implementation and not a regulatory or legal position. The masters win over anything here (root `CLAUDE.md` §2). Programme labels follow GA-05.

**Evidence labels:** **VERIFIED** (inspected in source or Git, or reproduced by a command in this session) · **INFERRED** (reasoned from evidence) · **PROPOSED** (recommendation) · **UNVERIFIED** (not established).

**Companion records (detail lives there, not here):**
- [C03A_LICENCE_REQUIREMENTS_REGISTER.md](../registries/C03A_LICENCE_REQUIREMENTS_REGISTER.md): 578 atomic requirement records `C03A-LIC-0001…0578` for ARC-00 v1.6 (0573–0578 added by R1), with 34 non-requirement units and a forward coverage ledger.
- [C03A_CHARTER_REQUIREMENTS_REGISTER.md](../registries/C03A_CHARTER_REQUIREMENTS_REGISTER.md): 197 atomic requirement records `C03A-CHT-0001…0197` for ARC-01 v1.6, with 16 non-requirement units and a forward coverage ledger.

In this report, `LIC-nnnn` means `C03A-LIC-nnnn` and `CHT-nnnn` means `C03A-CHT-nnnn`.

---

## A. Executive task status

| Item | Status |
|---|---|
| C-03a scope (ARC-00 v1.6 + ARC-01 v1.6) | **REPORTED_COMPLETE within its source scope.** Both masters read in full; 769 atomic requirement records and 50 non-requirement units (after R1: 775 records; 50 non-requirement units); 0 unclassified content lines; every quotation script-verified against its cited lines |
| Independent review | **Performed twice.** Review 1 of `6e77106` (Claude Opus 5.5; REMEDIATE; 0 BLOCKER, 0 HIGH, 4 MEDIUM, 4 LOW, 4 INFO) led to R1. Review R2 of `0828473` (Claude Opus 5.5; REMEDIATE; 0 BLOCKER, 0 HIGH, 2 MEDIUM, 4 LOW, 5 INFO; [04-review-r2.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md)) led to R2. **R2 remediation applied; a fresh-context delta review is REQUIRED** (§R2) |
| Acceptance | **NOT_ACCEPTED** |
| Wave 00 | **IN_PROGRESS / NOT_ACCEPTED** (unchanged) |
| Programme architecture; UXM-01…08 | **NOT_ACCEPTED**; none exists (unchanged) |
| Application implementation | **NOT_AUTHORISED** (unchanged) |
| IR-01 | ARC-00/ARC-01 portion addressed; **not closed** (masters 02–11 unread) |
| Owner decisions | 23 existing IDs retained, statuses unchanged; notes appended; **3 new decisions proposed** (OD-UXM-24…26), all OPEN |
| New programme findings | `AIX-UI-MASTER-001-C03A-F01…F19` (0 BLOCKER, 0 HIGH; see §T, §U) |

**Main results (each traced in the sections below):**
1. **N-01 is VERIFIED.** ARC-00 §12.3 item 1 ("must hide disabled features") conflicts literally with mandate §42 (explained disabled actions). Items 9 and 14 are **inferred design conflicts**: they conflict with the mandate's connected synthetic experience (§50 balances and simulated time; §64A.F simulated time advancement) only if the synthetic ledger or clock runs in browser code. A separate synthetic service boundary is an option, not an accepted design. *(R1, RV-06: the original wording said all three "conflict literally".)* Item 13, with ARC-00 §20.1, adds a further open point (F08). OD-UXM-18 stays OPEN (§N).
2. **N-03 is VERIFIED.** ARC-00 v1.6 carries the Exchange carve-outs in §8.1 items 5, 10 and 13 and §12.1 items 1–2. But the DOC-ALIGN-001 acceptance expressly leaves "recording `D-3` as closed" to the owner, and no closure record exists. OD-UXM-21 stays OPEN (§O).
3. **N-02 is PARTIALLY_VERIFIED.** The literal tension exists in the Role Matrix itself; the §27 lead-in says "must not exist in MVP" while rule 1 says "in any environment". ARC-00 gives an "MB-boundary, not securities Exchange" compatibility meaning to the equivalent feature flags and `exchange.*` identifiers, but not to Role Matrix permission codes (§O).
4. **N-04 is PARTIALLY_VERIFIED.** v1.6 of both masters now states expressly that the software is independently owned and holds no licence (LIC-0019, CHT-0008). Mandate D-1 is still OPEN, and the licence position is still described as the reference operator's (§O).
5. **Nine cross-document and four intra-document inconsistencies** are recorded, none resolved (§T). *R1 extends F05 and F17 to intra-ARC-00 tensions, F10 to two Travel Rule parameters and F04 to ARC-01 L434 (§T R1 extensions).* The material ones: the Charter names a liquidity provider ("Binance") five times, on five lines (L1073, L1370, L1410, L1468, L1479) across four records (*R1, RV-06*; originally "four times"), against ARC-00's provider neutrality (F01); it qualifies the internal-matching prohibitions with "in MVP" against ARC-00's permanent prohibition (F02); and it states the MYR-pair and algorithmic-stablecoin prohibitions without "where currently prohibited" (F03).
6. **No regulatory value is supplied by either master** for the Travel Rule threshold, record-retention years, price-deviation limit, exposure limits, asset whitelist, fiat scope, jurisdiction allowlist, transaction limits or data residency. All are `to_be_defined` (LIC-0507, CHT-0075) and none is invented here (§P, §Q).

---

## B. Model, effort and session declaration

| Item | Declaration |
|---|---|
| Model | **Claude Sonnet 5.5 (`claude-sonnet-5-5`)**, as stated by the session environment (requested: Sonnet; owner selection under GA-08) |
| Effort | High requested. Actual effort **UNVERIFIED** (not observable as a named setting) |
| Session | A new conversation; no previous turns. The user-level memory index was loaded automatically into context. It was **not** used as a source; no memory file was opened, written or changed (`DOC-001-F08` owner disposition; instruction §2) |
| Mode | Serial. One repository writer. No sub-agents, no parallel sessions, no web access |
| Governance interpretation | STATE-004 lists "doc editing" under Sonnet and "Architecture, security, compliance, and fund-flow review only" under Opus. It does not name requirements extraction. The owner selected Sonnet for C-03a as a per-task ruling (GA-08; DOC-001 `06-acceptance.md` §5, §9). This is not a standing exception and does not resolve OD-UXM-23. ARC-00 §18 ("Do not use Claude Sonnet yet. Coding has not started", LIC-0511) concerns review of Doc 00 itself and is recorded as a stale assumption (F11). It does not override STATE-004 |
| Capabilities and limits | Local shell, Git, file read/write, SHA-256. No `gh`. No network beyond the authorised `git fetch`. Context is finite; the extraction was written to scratchpad data files as it progressed, so that it would survive context compaction |

---

## C. Repository and governance baseline

### C.1 Identity and preflight (VERIFIED)

| Check | Result |
|---|---|
| Repository | `~/AIX-Full-Compliance`, toplevel verified |
| Origin (fetch and push) | `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git` (authorised) |
| Starting branch / HEAD | `docs/AIX-UI-MASTER-001-GOV-001` at `39babc05…` |
| Working tree / stash | clean (0 porcelain lines) / 0 stashes |
| Conflicting C-03a branch | none (no ref matching `C03A`) |
| Local `main` = `origin/main` before fetch | `9ac9bd9a3e2548a28e6dcd47180efda23afc9875` (as expected) |

### C.2 Authorised synchronisation and GA-10 disclosure

The owner authorised exactly three commands (instruction §5), each run once after GA-11 confirmation: `git fetch origin`, `git switch main`, `git merge --ff-only origin/main`.

| Item | Before | After |
|---|---|---|
| `refs/remotes/origin/main` | `9ac9bd9…` | `2b582da67798fe21d6ae80b03fd29c6b7323101a` |
| `refs/remotes/origin/HEAD` (symbolic; resolves to `origin/main`) | `9ac9bd9…` | `2b582da…` |
| Every other ref (49 refs compared) | unchanged | unchanged |
| `.git/FETCH_HEAD` | rewritten. SHA-256 before `17b48fec91e8…ad912ac`, after `8dcdc0ed1d4c…5a8e61e`. The `main` line moved `9ac9bd9` → `2b582da`, and one line was added for `docs/AIX-UI-MASTER-001-GOV-001` (`39babc05`; its remote-tracking ref already pointed there and did not change) | |
| Local `main` | `9ac9bd9…` | fast-forwarded to `2b582da…`; `main` = `origin/main` |

- **Credential use:** the repository's configured Git authentication was used only for the fetch. The configured helper is `osxkeychain`. Its values were not inspected, printed or stored. Whether a stored credential was actually presented is **UNVERIFIED** (the repository's visibility was not checked).
- **Unexpected ref changes:** none.
- **Task branch:** `docs/AIX-UI-MASTER-001-C03A` was created from verified `main` at `2b582da…`.

### C.3 Checkpoint verification

**Reproduced from Git (VERIFIED):**

| Checkpoint | Commit | Parents / relation |
|---|---|---|
| DOC-001 accepted implementation | `98f7bc5dbecf…` | parent `dc79de1` |
| DOC-001 publication head | `be6dd2f7da05…` | parent `98f7bc5` |
| PR #27 merge | `9ac9bd9a3e25…` | parents `561f76f`, `be6dd2f` |
| GOV-001 accepted implementation | `edebc649b0f8…` | parent `9ac9bd9` |
| GOV-001 publication head | `39babc053bf8…` | parent `edebc64` |
| PR #28 merge | `2b582da67798…` | parents `9ac9bd9`, `39babc0`; subject "Merge pull request #28 from bangomasjoli/docs/AIX-UI-MASTER-001-GOV-001" |

**Relayed by the owner, not reproduced (no further network operation was authorised):**
- hosted CI run `46385499249` with five passing jobs, including the required PR verification result;
- active ruleset `26356065`;
- the owner's separate merge authorisation and the use of the merge-commit method without bypass.

The merge commit's two-parent shape is consistent with the merge-commit method (INFERRED).

**Effect recorded here.** GA-01, GA-02 and GA-03, and the closure of K-4, are now **effective on protected `main`**, as the GOV-001 acceptance record anticipated ("effective on protected `main` only upon merge"). Records written before the merge still say "publication pending". The authorised programme records (PROGRAMME_STATUS, HANDOVER, the registers' status logs) now record the superseding merge. The DOC-001 and GOV-001 acceptance records and the governed indexes are **not** rewritten. `CURRENT_STATE.md` §8 therefore still reads "Publication and merge are pending" for GOV-001, and C-03a is not authorised to edit it (F15).

### C.4 Governance reading (in prescribed order) and applied rules

The per-file read coverage is in §E.2.

**Rules applied:**
- root `CLAUDE.md` §1–§7;
- STATE-004;
- STATE-006 (subordinate to the masters);
- the tasks README record-checkpoint rules (GA-04R clause 8: the stricter rule prevails);
- GA-04R clauses 1–8 (DOC-001 `06-acceptance.md` §6);
- GA-10 and GA-11;
- the user-level accuracy protocol.

**Instruction conflicts identified and how they were resolved:**
1. **Root `CLAUDE.md` §2 vs instruction §9.** `CLAUDE.md` §2 says "Never load very large files whole"; instruction §9 requires reading in full. Both were satisfied by reading every line in consecutive ranges (CURRENT_STATE §11 lists Doc 00 among the files not to load whole).
2. **Mandate §63/§65 vs this task's writes.** The mandate forbids repository writes, but GA-04R clause 6 overrides that for the named paths only.
3. **GA-04R clause 3 vs §36.** Clause 3 excludes `planning/` existing files. The new report is a new file under `planning/`, which clause 2 authorises.

No other conflict was found.

**Programme baseline vs retained implementation baseline:** the programme repository baseline for C-03a is protected `main` `2b582da`. `CURRENT_STATE.md` keeps `baseline_commit: f35ae84` as the retained accepted non-governance baseline (owner direction at GOV-001 acceptance). The two are different concepts and neither is changed here.

---

## D. Source authority and provenance (VERIFIED)

| Item | ARC-00 | ARC-01 |
|---|---|---|
| Path | `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` | `docs/01_masters/01_Project_Charter_v1.6.md` |
| Version / status | v1.6 / APPROVED (front matter and register) | v1.6 / APPROVED |
| Authority | `DOCUMENT_REGISTER.md` §1, ARC-00 row: "v1.6 \| APPROVED". Promotion note: "ARC-00 and ARC-01 promoted jointly to v1.6 (`DOC-ALIGN-001`). Neither is authoritative alone" | same register; same joint promotion |
| Acceptance evidence | `tasks/DOC-ALIGN-001/06-acceptance.md`: "Final decision: ACCEPTED — joint promotion…", owner 2026-10-22; delta note `01_masters/reviews/00-01_v1.5_to_v1.6_Delta_Note.md` (independent review "as reported"; no signed artefact) | same |
| Not acceptance of | the Charter §16.4 functional sign-offs (register note; CHT-0004, CHT-0140) | same |
| Supersession | v1.0–v1.5 archived at `docs/90_archive/masters/` (v1.0–v1.5 present) | v1.1–v1.5 archived |
| Promotion commit (Git history) | `def108b` "docs(control): promote Doc 00 and Charter v1.6 (DOC-ALIGN-001)" | same |
| Lines / bytes | 2,491 / 164,449 | 1,958 / 84,318 |
| SHA-256 | `a82ee5a40d6d00dfbc30d75241c930693db4d2c868c05bbc47a5bc2d18f0b32a` | `15ad9db13a2130b52589fbb6570ba719b1df2773ba50402dc49bdad95c46778f` |
| Git blob (`HEAD:<path>` = `hash-object`) | `5eccca7e4ddb403155388eb3538d1a005a772f38` | `f5da635edd6d71a6099febd2c2281f089f51010d` |
| Unchanged `9ac9bd9..2b582da` | yes (`git diff --quiet`) | yes |

The registered authoritative versions equal the expected versions, so no discrepancy stop was needed.

**Source hierarchy applied (from root `CLAUDE.md` §2 and STATE-006 §1), highest first:**
1. `DOCUMENT_REGISTER` (versions), `OPEN_FINDINGS` (findings), `DECISION_LOG` (decisions) and the approved masters (scope and architecture), each in its own domain;
2. accepted decisions DEC-010…014, within their stated limits;
3. regulation **as cited by** a master; the citation is not independent verification (C-02a);
4. STATE-006, subordinate to all of the above;
5. unaccepted proposals (DEC-015 / `STR-04`, ACC-01, AST-01);
6. historical planning reports (Wave 00, C-01);
7. this report's INFERRED implications and PROPOSED recommendations.

**Accepted decision verification (DECISION_LOG read for DEC-010…014 headings and status clauses; VERIFIED):**

| Decision | Recorded status and limit |
|---|---|
| DEC-010 | "ARCHITECTURE ACCEPTED FOR IMPLEMENTATION" (L521); production pre-auth policy not approved (C-01 §D; not re-read in full) |
| DEC-011 | "ACCEPTED (architecture and direction). This is not schema approval" (L891) |
| DEC-012 | "ACCEPTED — architecture only. Not an approval of: any specific LP or venue … any production order type … any specific asset … the scope of AIX's Exchange approval … Model C …" (L1068). Records the 1 January 2027 temporal rule |
| DEC-013 | "ACCEPTED — architecture, specification and governance semantics only", with the full non-approval list (L1211). Clause 3 refers to "Doc 00 §21's thirteen activation conditions"; Doc 00 v1.6 §21 lists **14** (condition 14 was added in v1.5). Recorded as F11 |
| DEC-014 | "ACCEPTED — a naming/semantic decision only" (L1261) |
| DEC-015 | not in `DECISION_LOG` (no heading); **PROPOSED / NOT_ACCEPTED** (CURRENT_STATE §7) |
| ACC-01 / AST-01 | branch-only, not human-accepted (CURRENT_STATE §7B; not re-read) |

C-03a did not review these workstreams beyond their status.

---

## E. Complete source-reading coverage

### E.1 Primary sources

| Source | Lines read | Method | Units classified | Unclassified content lines |
|---|---|---|---|---|
| ARC-00 v1.6 | **2,491 / 2,491** | Consecutive ranges: L1–270, 271–606, 606–943, 944–1290, 1291–1727, 1728–2110, 2111–2491 | 606 units (572 requirement records + 34 non-requirement units) + 198 structural lines | **0** |
| ARC-01 v1.6 | **1,958 / 1,958** | L1–400, 401–820, 817–1206, 1199–1597, 1597–1958 | 213 units (197 + 16) + 138 structural lines | **0** |

Front matter, banners, document control, every heading and subheading, paragraphs, tables, numbered rules, code-block parameter lists, diagrams (Mermaid), regulatory questions, approval conditions, historical prompts and change-control text were all read and classified. Neither document has footnotes or appendices. Historical review prompts (ARC-00 §19, ARC-01 §31) and superseded diagrams (ARC-00 §14–§15) are classified as non-requirement units with reasons.

### E.2 Governance and programme reading coverage

| File | Coverage |
|---|---|
| root `CLAUDE.md`; `CURRENT_STATE.md`; STATE-004; STATE-006; tasks README | **Full** |
| DOC-001 `06-acceptance.md` (incl. GA-04R §6); GOV-001 `06-acceptance.md` | **Full** |
| GOV-001 `04-review.md` | **Sectioned:** §K–§S in full; §A–§J headings only |
| ux-master README, PROGRAMME_STATUS, HANDOVER, CONTINUATION_ROADMAP, OWNER_DECISION_REGISTER, FINDINGS_REGISTER | **Full** |
| PROPOSED_GOVERNANCE_AMENDMENTS | **Sectioned:** every line read but cut at 400 characters (file excluded from change; Part 3 statuses read) |
| Mandate `AIX-UI-MASTER-001.md` | **Full** (2,834 lines; 66 `##` sections and 13 `# PART` headings verified by count; §64A present) |
| C-01 report | **Full** (442 lines) |
| Wave 00 report | **Not re-read.** Its findings are used only through the FINDINGS_REGISTER and C-01 reassessment, as the instruction permits ("as needed") |
| `DOCUMENT_REGISTER.md` | **Sectioned:** header, §1 ARC-00/ARC-01/ARC-02 rows and promotion notes |
| `DECISION_LOG.md` | **Sectioned:** DEC-010…014 headings and status clauses; DEC-012 scope and temporal rule; DEC-013 clauses 1–12 scanned |
| `OPEN_FINDINGS.md` | **Sectioned:** the rows of FND-FIND-001, IAM2-FIND-003/005, CFG-FIND-002, WDR-FIND-001, FND-FIND-013 and GOV-FIND-003 located; file unchanged since `561f76f` (diff) |
| `MODULE_STATUS.md` (302 KB) | **Sectioned:** headings and implementation-status rows only |
| `docs/04_ui/README.md` | **Sectioned:** intro, Contents, "Relationship to Backend Governance", "Future Structure" |
| Role Matrix v1.3 | **Sectioned:** §27 (L1110–1181) and the §3.7 and §19 lines found by search (supporting evidence for N-02 only) |
| DOC-ALIGN-001 `06-acceptance.md` L27; `01-delta-and-verification.md` L67 | **Targeted** (D-3 status) |

**Limitation.** The sectioned governance reads do not affect the primary-source extraction. They do limit this report's statements about those files to the parts cited.

---

## F. Requirement extraction methodology

1. **Unit of extraction.** One record per independently enforceable obligation, restriction, precondition, control, definition or classification.
   - A numbered item with several distinct obligations was split. Examples: §1.E rule 1 → four DEMO prohibitions (LIC-0045…0048); §12.3 → 14 records (LIC-0426…0439).
   - A single obligation that enumerates elements of the same kind at one enforcement point stays one record, with every element named. Examples: the audit-log fields of §10.9 items 3–9 (LIC-0354); the nine venue gates of §7A (LIC-0168).
   - This grouping is a methodology choice, disclosed for the reviewer.
2. **Verbatim anchor.** Every record quotes operative wording. A script checked that the quote occurs inside the cited line range after normalisation (emphasis, backtick and blockquote markers removed; whitespace collapsed). Results: **769/769 pass**.
3. **Restatements.** Kept and marked `RESTATES:<primary>`, so that every source location stays traceable without inflating unique counts (§Y).
4. **Attributes.** All §12 schema attributes are present in every record. Absent values use NOT_STATED_IN_SOURCE, NOT_APPLICABLE, UNVERIFIED, UNRESOLVED (with owner task), INFERRED or PROPOSED. Section E readiness values come from nine profiles (registry §2.2) that apply the source's own lock classes, plus per-record overrides. The profile values are INFERRED classifications, not new rules.
5. **Coverage proof.** A second script assigned every non-blank source line to a requirement record, a non-requirement unit or a structural category. Result: 0 unassigned content lines in either source.
6. **Generation.** The registries are generated from line-anchored data files by a deterministic script. The data files and scripts are kept in the session scratchpad and are **not** repository records. The repository registries are the authoritative output; a fresh session can verify each quote against the cited source lines without the scripts.

---

## G. ARC-00 discovery results (summary)

| Domain | Key records | Summary of source position |
|---|---|---|
| Product architecture vs permission | LIC-0005…0009 | Never conflated; designing and naming are not permission; "Unresolved regulation blocks production activation, not software development" (LIC-0008) |
| Software ownership and reference licence position | LIC-0019…0027 | Software is not a licensed FI and holds no licence. The MB/PSO-approved / Exchange-pending position is the **reference operator's** design assumption. D-1/D-2 open |
| Capability state model | LIC-0028…0033, LIC-0512, LIC-0539…0546 | Four independent states; never one boolean; unknown → DENY; access is the conjunction of permission, availability, activation, eligibility and (production) the regulatory gate |
| Permanent prohibitions | LIC-0034…0042, LIC-0162…0165, LIC-0518, LIC-0521 | Model C, an MB order book, crossing/netting, principal dealing, market making and principal liquidity: no build, every environment |
| Environments | LIC-0043…0054 | Five; DEMO is not public production; no real order, money, settlement or issuance; no real PII or live credentials; external Exchange/RWA demo fails closed (R6-Q1) |
| Regulatory references | LIC-0055…0060, LIC-0547…0563 | Ten LFSA areas cited; three sources recorded as verified by STR-02; 20 open questions plus R-MODEL-C; 1 Jan 2027 temporal rule |
| Products | LIC-0061…0072, LIC-0466…0496, LIC-0513…0529 | Four pillars plus one securities-market capability; shared core mandatory |
| Accounts and eligibility | LIC-0073…0080, LIC-0257…0273, LIC-0458…0465 | Four-layer hierarchy; legal entity holds no balance; institutional/HNWI only; platform-wide classification gate, UNRESOLVED by default |
| Execution, revenue and LP model | LIC-0082…0101, LIC-0117…0171 | Agency back-to-back; zero inventory; disclosed fee only; Model A required, Model B gated, Model C prohibited; provider-neutral; nine venue gates incl. 7-day LFSA notification |
| Prohibitions | LIC-0172…0219 | §8.1 (17 items, item 5 split into three), §8.2 (6), §8.3 (15), §8A new locks F1–F6 |
| Feature flags and frozen identifiers | LIC-0220…0248, LIC-0572 | Backend-enforced; frontend hiding is not a control; identifiers frozen; `assertNoExchangeRuntime` unweakened; MIG-001 not authorised |
| Core system rules | LIC-0249…0371 | Licence boundary, eligibility, AML/KYC (15), Travel Rule (15), RFQ (10), Spot (12), payment/settlement (11), ledger (15), audit (8), maker-checker (6), best execution (6) |
| UI naming and frontend | LIC-0372…0402, LIC-0426…0439 | See §M |
| Development, backend, database, production safety | LIC-0403…0457 | Including server-authoritative UTC, idempotency, encryption at rest, KMS/vault, data residency before production |
| Production gate, go-live, change control | LIC-0530…0538, LIC-0564, LIC-0568…0571 | 14 conditions; 12 go-live gates; ARC-00 must never be cited as approving the listed items; §23 questions close only by external confirmation recorded in `DECISION_LOG` |

---

## H. ARC-01 discovery results (summary)

| Domain | Key records | Summary of source position |
|---|---|---|
| Joint authority; v1.6 changes | CHT-0001…0004 | Joint promotion with ARC-00 v1.6; status APPROVED does not substitute for the §16.4 functional sign-offs |
| Ownership, vision, objectives | CHT-0008…0027 | Independent software; "The platform must be built as a real production platform, not a demo" (CHT-0013); 1,000+ users; 24 objectives incl. statement generation |
| Licence scope summary | CHT-0028…0038 | Mirrors ARC-00 lock classes; §6.4 build-unlocked delivery targets for all five products |
| Execution, revenue, client type | CHT-0039…0042 | Restates ARC-00; adds "proprietary trading gain" and "client trade loss becoming AIX gain" as blocked revenue (CHT-0040) |
| Custody and safeguarding | CHT-0043…0058 | Third-party custody; no client private keys; bank-level segregation; blocking dependency before SRS (custodian, bank, account model, reconciliation, exit plan) |
| Settlement / DvP and FX | CHT-0059…0075 | No sequence may create AIX principal, credit or settlement exposure; seven posting states; three-way reconciliation defined (LP execution, custodian/bank, ledger); FX policy gate; server-UTC rate timestamps |
| Scope and exclusions | CHT-0076…0090 | MVP scope per product; §10.2A–E reclassified exclusions; native mobile app out of delivery scope |
| User groups | CHT-0091…0098 | Seven groups with their actions; Customer Support negative permissions; Super Admin bound by controls |
| Modules and target architecture | CHT-0099…0120 | Baseline module lists; 16-domain shared core; product architectures; Exchange boundary |
| Delivery and governance | CHT-0123…0142 | Repository is the control plane; regulatory assumptions never implicit; blueprint packs; no coding before reviewed blueprint; nine governance roles (all "to be named"); RACI; six functional sign-offs **outstanding**; change control (13 items) |
| Stack, performance, security, vendors | CHT-0143…0149 | Proposed stack; planning targets (RPO ≤ 15 min, RTO ≤ 1 h, 99.9%); 25 security principles; 12 external dependencies; vendor controls; outsourcing notification |
| Assumptions, constraints, risks, success, deliverables | CHT-0150…0170 | Including the stale or weaker items in §T; 34 success criteria; 29 documentation deliverables (client agreement, risk disclosure, policies) |
| Delivery controls, build priority, AI governance | CHT-0171…0197 | Environment matrix; definition of done; CI/CD controls; 80% coverage target for core logic; go-live gates; build priority ("must not start with the trading screen"); AI governance rules |

---

## I. Cross-document requirement mapping

| Relationship | Count / examples |
|---|---|
| **Consistent duplicates (ARC-01 restates ARC-00)** | 56 ARC-01 records carry `RESTATES:`, for example ownership CHT-0008 ↔ LIC-0019; environments CHT-0171…0177 ↔ LIC-0043…0053; Exchange boundary CHT-0119 ↔ LIC-0489…0493 |
| **Complementary (ARC-01 adds detail ARC-00 lacks)** | Custody and safeguarding (CHT-0043…0058); settlement sequencing and DvP (CHT-0059…0068); FX policy (CHT-0069…0075); governance roles, RACI and sign-off (CHT-0134…0142); vendor dependencies and controls (CHT-0146…0149); definition of done and CI/CD (CHT-0178…0181); build priority (CHT-0182…0184); AI governance (CHT-0185…0190); user groups (CHT-0091…0098); documentation deliverables (CHT-0169) |
| **Complementary (ARC-00 adds detail ARC-01 lacks)** | Four-state model and access conjunction; frozen identifiers; Travel Rule rules; RFQ, Spot, ledger and audit rules; frontend rules; the 20 open questions; the go-live gates |
| **Different terminology for equivalent controls** | ARC-00 balance states "pending, available, frozen" (LIC-0342) vs ARC-01 posting states "pending, held, cleared, settled, failed, reversed, disputed" (CHT-0065). These are different objects (balances vs postings); the vocabularies must be reconciled, not merged (C-05/C-08, INFERRED) |
| **Different scope boundaries** | ARC-01 §26.1 DEMO is "mock / synthetic / non-live only", without ARC-00's "unless the applicable environment design explicitly permits otherwise" (F07) |
| **Missing definitions** | "normal trading hours", "high-risk" settlement and flag changes, "critical vendor", "where required" (SoF/SoW, MFA), "where applicable" (Travel Rule data), the RFQ status sequence, the three-way reconciliation parties (defined only in ARC-01) |
| **Conflicts and stale references** | §T (F01–F12) |
| **Cross-references to superseded documents** | ARC-00 §17 names "Charter v1.5" in the re-baseline sequence (LIC-0509); ARC-01 §31 historical prompt cites Charter v1.3 and Doc 00 v1.4 (annotated historical); DEC-013 clause 3 "thirteen" conditions (F11) |
| **Different approval conditions** | ARC-00 §9.3 rule 8: locked Exchange features need "management and regulatory approval confirmation" (LIC-0234). ARC-01 §16.5 needs "formal approval" with no named authority (CHT-0141). ARC-01 §29: `charter_change_control_authority = defined` (CHT-0191). The approving authority is NOT_STATED_IN_SOURCE (F12) |

---

## J. Product and capability coverage

The sources establish **four product pillars plus one securities-market capability** (LIC-0068, CHT-0014). They are not collapsed below.

| Attribute | AIX Spot (pillar 1) | AIX OTC (pillar 2) | AIX Pay (pillar 3) | AIX RWA (pillar 4) | AIX Exchange (securities-market capability) |
|---|---|---|---|---|---|
| Business purpose | Digital Money Broking for eligible **non-security** digital currencies, externally routed (LIC-0062, CHT-0005) | Digital Money Broking RFQ / institutional block execution (LIC-0062) | Payment product subject to the **actual PSO scope** (LIC-0062, LIC-0478) | Real-world-asset tokenisation and full asset-lifecycle platform; route depends on classification (LIC-0466, LIC-0467) | Securities / financial-instrument / security-token market; **not** BTC/USDT Spot (LIC-0486) |
| Client eligibility | Institutional and HNWI/professional only; approved status; KYC/KYB passed (LIC-0073, LIC-0257…0272) | Same; only approved clients create RFQs (LIC-0304) | Merchants and payers: **NOT_STATED_IN_SOURCE** beyond merchant onboarding as a target (LIC-0481) | Issuer DD (KYB/UBO); investor eligibility reuses client classification (LIC-0467) | Client/investor eligibility and market permissions are target capabilities (LIC-0488); defined participant role is outside these sources (N-06) |
| Permitted activities | Model A order recording, pre-trade controls, external routing, partial fills, external depth display, post-trade information (LIC-0129, LIC-0513, LIC-0516) | RFQ intake, LP sourcing, quote comparison, executable quote, pre-funded hold, DvP settlement (LIC-0519, CHT-0114) | §5.2 baseline approved (LIC-0522); beyond-baseline is build-only (LIC-0523) | Build and test all lifecycle stages against synthetic assets (LIC-0471, LIC-0526) | Build and test the full market incl. order book and matching engine, **securities domain only**, synthetic instruments (LIC-0487, LIC-0488, LIC-0527) |
| Prohibited activities | Model C, MB order book, crossing, principal, market making, maker/taker, executing against depth (pending R3-Q2b), securities assets (LIC-0035…0040, LIC-0128, LIC-0177) | Internal matching of RFQs (LIC-0521); principal exposure (LIC-0313) | Represent unverified capability as ENABLED in production (LIC-0479); third-party websites as authority (LIC-0484) | Production activation of any stage (LIC-0472); self-custody (LIC-0473) | Production activation (LIC-0487); reachable from an MB-domain module (LIC-0490); asserting approval scope (LIC-0476) |
| Required controls | Pre-trade controls, sufficient funds, server-UTC expiry, outage fail-closed, evidence ≥ 6 years, surveillance (LIC-0136, LIC-0147, LIC-0322, LIC-0145, LIC-0149, LIC-0516) | Expiry, firm/indicative status, disclosed fee, status sequence (LIC-0306…0313) | Perimeter analysis before checkout exposure (LIC-0482); fee basis (LIC-0483) | Classification first; transfer restrictions; custody constraint (LIC-0467, LIC-0470) | Classification and secondary-market eligibility before admission (LIC-0496); surveillance; trading halts (LIC-0488) |
| External stakeholders | Approved external LPs/venues; market-data providers (LIC-0166, LIC-0126) | LPs/counterparties (LIC-0520) | Merchants, payers, banks: NOT_STATED_IN_SOURCE beyond the PSO baseline | Issuers, investors, custodian (R4-Q5) | Participants, clearing/settlement infrastructure (mock), LFSA/MOF approvals (LIC-0474) |
| Relevant modules | TRD-01, OMS-01, EXE-01, MKD-01, LQD-01, SUR-01 | TRD-01/OTC, LQD-01, EXE-01, LED-01, REC-01 | PAY-01, FEE-01, API-01, DEP-01, WDR-01 | RWA-01…04, AST-01 | EXM-01, EXO-01, EXC-01, EXP-01 (+ SUR-01, RPT-01, API-01, AST-01 extended) |
| Workflows (sources) | Model A sequence (LIC-0129); ARC-01 §14 flow is stale (F06) | ARC-01 §12A.3 flow (CHT-0114) | Payment status lifecycle (LIC-0481) | 19-stage lifecycle (LIC-0467) | RWA → Exchange route (LIC-0496) |
| Financial / operational | Zero inventory; reversal entries; three-way reconciliation | Pre-funded hold; DvP | Settlement, payout, refund, fee engine | Distributions, redemption, holder registry | Clearing/settlement interfaces (mock) |
| Readiness (source terms) | BUILD; AVAILABLE; APPROVED SCOPE; production NOT BUILT; §21 gates | Same; multi-LP DISABLED per counterparty | Baseline APPROVED SCOPE; beyond PENDING / FEATURE-LOCKED | BUILD; AVAILABLE; UNRESOLVED; DISABLED | BUILD; AVAILABLE (synthetic); UNRESOLVED (R1-Q1b); DISABLED; external demo fails closed (R6-Q1) |
| Dependencies | R3-Q2b, R3-Q3, R3-Q6; LFSA-DMB-2025 (2027) | R3-Q6; DEC-015 (settlement) | R5-Q1, R5-Q2; DEC-015; FND-FIND-001 | R4-Q1…Q7; AST-01; DEC-015 | R1-Q1b, R4-Q2, R6-Q1, R1-Q3; MIG-001, MIG-003, MIG-007; Role Matrix §27 (N-02) |
| Unresolved questions | Normal trading hours; click-to-trade in synthetic UI (F08) | RFQ status sequence not in ARC-00 | Merchant/payer eligibility; Y-15 | Classifier of record (R4-Q3) | Public naming (R1-Q3); D-3 closure (N-03) |

The programme must eventually design connected experiences for all five, subject to these controls (instruction §15). No product is expanded beyond these source boundaries here.

---

## K. Actor and stakeholder coverage

**Formally defined in these two sources.** These are not the authorised role list; the Role Matrix governs roles (C-03e, C-04).

| Actor (as named in source) | Defined at | Responsibilities (source) | Interaction method (source or INFERRED) |
|---|---|---|---|
| Client (user group) | CHT-0091 | 13 actions: register through support request | Direct UI |
| Compliance Officer | CHT-0092 | 13 actions incl. freeze, suspend, Travel Rule review, STR preparation | Direct UI (staff) |
| Operations Officer | CHT-0093 | 10 actions incl. quote issue/review, booking, failed trades, settlement proof | Direct UI (staff) |
| Finance Officer | CHT-0094 | 10 actions incl. ledger, reconciliation, trial balance | Direct UI (staff) |
| Customer Support | CHT-0095, CHT-0096 | 5 actions; **cannot** approve KYC, process settlement or change financial records | Direct UI (staff) |
| Admin | CHT-0097 | 10 actions incl. users, roles, permissions, flags, assets, fee rules, limits | Direct UI (admin) |
| Super Admin | CHT-0098 | High-level control, still bound by maker-checker, audit, safety rules, feature locks, no self-approval, no own-audit modification | Direct UI (admin) |
| Governance roles: Project Sponsor; Product Owner (incl. "user journey approval"); Principal Officer; Compliance Officer/MLRO; Operations Lead; Finance Lead; Technical Lead; Security Lead; External Legal/Regulatory Advisor (optional) | CHT-0134 | Programme governance and sign-off; **all "To be named"** | Manual governance / document exchange (INFERRED); **not** platform roles |
| Six sign-off roles | CHT-0139 | Charter approval before SRS finalisation; **outstanding** (CHT-0140) | Document sign-off |

**Non-role stakeholders named in the sources:**

| Stakeholder | Source | Interaction method |
|---|---|---|
| Reference operator (AIX Investment Group) | LIC-0022, CHT-0009 | Not a platform actor; reference licence position only |
| Buyer / operator of the software | LIC-0020, CHT-0008 | Unresolved (D-1/D-2) |
| Labuan FSA (incl. seven-day prior venue notification; outsourcing notification; STR/regulatory filing) | LIC-0168, LIC-0285, CHT-0149 | External communication / document exchange; no direct UI (INFERRED) |
| LFSA / MOF approvals (Exchange) | LIC-0474 | External; unresolved |
| Management ("management and regulatory approval confirmation") | LIC-0234 | Staff-mediated governance; role mapping UNRESOLVED (C-03e) |
| Approved external LPs / counterparties / venues | LIC-0166…0170 | API/integration (sandbox only outside production) |
| Market-data providers | LIC-0126, CHT-0147 | Integration plus licence agreement |
| Crypto custodian; fiat banking partner | CHT-0044…0058 | Integration, statements, reconciliation; unresolved selection |
| Sanctions/PEP, blockchain-analytics, KYC/IDV, on-chain node, cloud, email/SMS, e-sign vendors; backup LP | CHT-0147 | API/integration; vendor management |
| Counterparty VASPs / financial institutions | LIC-0293, LIC-0301 | Unresolved interaction method (no Travel Rule provider named; OD-UXM-11) |
| Issuers, investors, merchants, payers, exchange participants | LIC-0467, LIC-0481, LIC-0488 | Direct UI expected (INFERRED from target capabilities); not defined as roles in these sources |
| Auditors ("authorised staff" searching audit logs; audit rights over custodian) | LIC-0355, CHT-0050 | Not defined as a role in these sources; Role Matrix governs |
| System actors | Not defined in ARC-00/ARC-01 | — (C-03e) |

No permission is created here. Whether any stakeholder needs a direct login is not stated in these sources unless shown.

---

## L. Prohibition and exclusion register

**Classes (ARC-00 §6, LIC-0107):**
- **STANDING** — no build, every environment, never lifted by any approval;
- **PRODUCT-SCOPE** — no development effort; lifts only by a new owner scope decision and licence-scope revision;
- **GATED** — build authorised, production closed;
- **CONTROL** — a control prohibition that applies wherever the capability exists.

"Synthetic demo" states what the source establishes for the programme's synthetic demonstration; anything beyond the source is INFERRED.

| # | Prohibition (source wording) | Source records (primary first; restatements after) | Product / domain | Class and environments | Qualifiers and carve-outs | Prohibited action; staff/admin; backend; frontend | Synthetic demo | Negative-test intent (PROPOSED) | Open interpretation |
|---|---|---|---|---|---|---|---|---|---|
| P1 | "MB Spot internal client-to-client matching" (Model C) | LIC-0035, 0162, 0164; LIC-0014, 0057, 0089, 0121, 0132, 0144, 0189, 0518, 0563; CHT-0033, 0083, 0105, 0113 | Spot, OTC / execution | STANDING; all five incl. DEV | Recording a client's own order and external depth are not prohibited (LIC-0164) | No path may make client orders mutually executable; no admin toggle; backend refuses | **Not permitted**, not even as illustration | No route, component or scenario yields client-to-client execution | — |
| P2 | "an AIX-operated central order book for Money Broking Spot" | LIC-0036; LIC-0122, 0188, 0403, 0518; CHT-0033, 0083, 0105 | Spot / execution | STANDING | Does **not** apply to the securities Exchange order book (EXO-01) (LIC-0403) | No AIX order-book view for MB Spot | Not permitted for Spot; Exchange book permitted (securities only) | Spot UI has no order-book component; Exchange components unreachable from MB | — |
| P3 | "crossing, netting or internalising one AIX client's order against another's" | LIC-0037; LIC-0089, 0189; CHT-0033, 0083 | Spot, OTC | STANDING | — | Same as P1 | Not permitted | Netting scenario absent | — |
| P4 | "AIX principal dealing" / "Act as principal" | LIC-0038, 0083; LIC-0015, 0173, 0251, 0518; CHT-0023, 0083, 0156 | Spot, OTC / revenue and execution | STANDING | "under the Money Broking operating model" | No principal book or house account | Not permitted | No principal-fill path | — |
| P5 | "AIX proprietary market making" / "Market making" | LIC-0039, 0085; LIC-0013, 0175, 0389, 0572; LIC-0224 (R2, R2-F04) | Spot, OTC | STANDING | — | No market-maker panel (LIC-0389) | Not permitted | No MM panel or quote-streaming as maker | — |
| P6 | "AIX providing its own principal liquidity" | LIC-0040, 0086 | Spot, OTC / treasury | STANDING | Treasury = platform-side position management (CHT-0111; read with zero inventory) | No AIX liquidity source | Not permitted | No internal liquidity in pricing | TRE-01 scope (STATE-006 C-4) |
| P7 | Proprietary trading / position | LIC-0084, 0174, 0012; CHT-0023, 0040; LIC-0224 (R2, R2-F04) | All | STANDING | — | No house trading | Not permitted | R1 (RV-02): No house or proprietary trading account, position or P&L can be created for AIX; a booking with AIX trading for its own account is refused | — |
| P8 | "Presenting AIX as operating a public digital-currency exchange" | LIC-0108, 0010, 0315, 0392; CHT-0006 | All / representation | STANDING | "AIX Exchange" reserved for securities | No exchange framing for MB/PSO | Not permitted in copy or labels | Copy check rejects exchange framing | — |
| P9 | Maker/taker fee model | LIC-0124, 0388; CHT-0035, 0083 | Spot, OTC / fees | STANDING (MB boundary and revenue) | — | No maker/taker tiers | Not permitted | No maker/taker labels | — |
| P10 | Spread markup / hidden spread / undisclosed markup / principal-risk absorption / MM revenue / "client trade loss becoming AIX gain" | LIC-0087, 0092, 0190, 0209, 0413; CHT-0040; LIC-0224 (R2, R2-F04) | Spot, OTC / revenue | STANDING | LP spread must be disclosed pre-trade (LIC-0505) | Pricing contains no AIX margin | Not permitted; fee shown is the disclosed fee | Price = LP price + disclosed fee only | — |
| P11 | Public market API for an AIX-operated market | LIC-0111; CHT-0083, 0105 | Spot / API | STANDING | Exchange APIs are a gated securities capability (LIC-0527) | No public AIX-market API | Not permitted for MB | No such endpoint in demo API docs | — |
| P12 | Derivatives, perpetual futures, futures | LIC-0176, 0529; CHT-0038, 0084 | All | PRODUCT-SCOPE; all five DISABLED | — | No instrument type | **Exclusion only** | No derivative type in fixtures | — |
| P13 | Margin trading for digital assets; leveraged trading | LIC-0180, 0529; CHT-0084; LIC-0226 (R2, R2-F07) | All | PRODUCT-SCOPE | "for digital assets" (ARC-00 §8.1 item 6) | No margin/leverage parameter | Exclusion only | No leverage or margin field | — |
| P14 | Lending or borrowing of client assets | LIC-0181, 0529; CHT-0084 | All | PRODUCT-SCOPE | "of client assets" | — | Exclusion only | R1 (RV-02): No product, instrument, flag or workflow lends client assets or borrows against them, in any environment; such a record or flow cannot be created (scope: "of client assets") | — |
| P15 | Staking service; yield product; yield/earn; DeFi yield | LIC-0182, 0183, 0529; CHT-0084; LIC-0226 (R2, R2-F07) | All | PRODUCT-SCOPE | — | — | Exclusion only | R1 (RV-02): No staking, yield, earn or DeFi-yield product, instrument type, flag or workflow exists or can be enabled in any environment | — |
| P16 | Privacy coin support | LIC-0185, 0529; CHT-0084, 0158; LIC-0226 (R2, R2-F07) | Asset eligibility | PRODUCT-SCOPE / admissibility lock | — | Not listable | Exclusion only | Asset registry rejects | — |
| P17 | "Algorithmic stablecoin support **where currently prohibited**" | LIC-0184, 0529; CHT-0038, 0084; **CHT-0158 omits the qualifier**; LIC-0226 (R2, R2-F07) | Asset eligibility | PRODUCT-SCOPE / admissibility lock | Qualifier "does not authorise, enable or approve the product"; admissibility is an asset-gate decision | Not listable where prohibited | Exclusion only; the qualifier is not an approval | No admission without asset-gate decision | Where it is "currently prohibited" is NOT_STATED_IN_SOURCE; ARC-01 §22 wording (F03) |
| P18 | "MYR trading pair **where currently prohibited**" | LIC-0187, 0529; CHT-0038, 0084; **CHT-0158 omits the qualifier**; LIC-0226 (R2, R2-F07) | Spot, OTC / pairs | PRODUCT-SCOPE | Same as P17 | Pair not offered where prohibited | Exclusion only | R1 (RV-02): No MYR pair is offered or activatable without an asset-gate decision; where MYR pairs are "currently prohibited" is NOT_STATED_IN_SOURCE and the qualifier is not treated as an approval | Same as P17 (F03) |
| P19 | Self-custody wallet service | LIC-0192, 0529; CHT-0038, 0084; **CHT-0160 "unless separately approved"**; LIC-0226 (R2, R2-F07) | Custody | PRODUCT-SCOPE | External-wallet interaction for permitted transfers is not a self-custody product (mandate §4: a programme statement, **not** a master statement) | No wallet creation, key backup or seed phrase | Exclusion only | No self-custody journey | Approval path wording (F04) |
| P20 | Private key custody by AIX unless separately approved / AIX must not hold client private keys in MVP | LIC-0193; CHT-0045 | Custody | CONTROL (conditional) | "unless separately approved"; "in MVP" | — | Custody shown as third-party (synthetic) | R1 (RV-02): No MVP flow generates, stores or uses client private keys under AIX control; custody appears only as third-party; the "unless separately approved" path is not assumed (DEC-015 NOT_ACCEPTED) | DEC-015 not accepted |
| P21 | Securities token trading **through the Money Broking route** | LIC-0177, 0461, 0464; CHT-0159 | Spot, OTC / asset gate | STANDING-grade, every environment (LIC-0464) | Live production securities trading is separately GATED (LIC-0178); Exchange build against synthetic instruments is not prohibited (LIC-0179) | Spot/OTC asset selectors never list security tokens | Not permitted on the MB route, **including synthetic** | Security token cannot be ordered via Spot/OTC | D-3 closure (N-03) |
| P22 | Unapproved asset listing / admitting securities-featured assets / activation on unresolved classification | LIC-0186, 0016, 0214, 0216, 0462 | All / asset gate | CONTROL | UNRESOLVED is the default | Listing needs registry approval | Synthetic instruments only where designed (LIC-0465) | Unresolved asset cannot activate | Classifier of record (R4-Q3) |
| P23 | Executing against displayed depth / click-to-trade | LIC-0128, 0135, 0217, 0321, 0393, 0438; LIC-0517; CHT-0086; R2 (R2-F03): uniform F08 marker on LIC-0128, 0135, 0217, 0321, 0393, 0438, 0517, 0556 and CHT-0086, and on the depth element of LIC-0159, 0320, 0397 and CHT-0162 | Spot | GATED / CONTROL (R3-Q2b) | ARC-00 §20.1 / ARC-01 §10.2C: BUILD behind a product gate, AVAILABLE in non-production | Depth non-clickable | **UNRESOLVED** (F08); PROPOSED: non-clickable in all programme UI until clarified | Clicking depth never creates an order | F08; OD-UXM-18 |
| P24 | Order types not activated (Stop, Stop-Limit, IOC, FOK, GTC, post-only); executable price target request | LIC-0112, 0127, 0218, 0394, 0400; LIC-0191, 0224, 0324; CHT-0087 | Spot | GATED (product-rule review); executable PTR STANDING per ARC-00 §9.2 | PTR "if retained, must be alert-only and non-resting" (LIC-0324) | Only activated types usable | Display as disabled concept depends on OD-UXM-18 | Non-activated type cannot be submitted | PTR classification (F05) |
| P25 | Internal fallback pricing during LP outage | LIC-0146, 0210, 0323, 0413; LIC-0224 (R2, R2-F04) | Spot, OTC | STANDING (§9.2) | — | Prices unavailable during outage | Outage scenario must show no fallback price | No price during outage | — |
| P26 | Executable quote without a firm/secured LP leg; quote acceptance after expiry | LIC-0097, 0211, 0202, 0411 | Spot, OTC | CONTROL | — | Accept disabled; server-side expiry | Synthetic expiry must be server-authoritative (OD-UXM-18) | Expired quote refused | Item 14 (§N) |
| P27 | Direct client access to LP account / venue API | LIC-0142, 0208 | Spot, OTC / integration | CONTROL | — | No proxying of venue API | Not permitted | R1 (RV-02): A client cannot reach the LP account or venue API or obtain its credentials; no client-facing endpoint proxies venue API calls | — |
| P28 | Client asset commingling; company/client asset mixing; client money used for AIX costs | LIC-0194, 0195; CHT-0053, 0055 | All / safeguarding | CONTROL | — | Segregated views | Synthetic ledger must keep segregation | No mixed account | DEC-015 |
| P29 | Off-ledger balance adjustment; manual balance edit; balance update without ledger entry; direct balance editing | LIC-0196, 0197, 0198, 0338, 0407 | All / ledger | CONTROL; permanent bypass prohibition (LIC-0042) | — | No balance edit control anywhere | Not permitted, incl. demo admin | Balance edit refused | — |
| P30 | Sensitive admin action without audit log; deletion of audit logs; admin modifying own audit trail | LIC-0199, 0207, 0353, 0359; CHT-0098 | All / audit | CONTROL; permanent (LIC-0042) | — | Append-only | Synthetic audit events must be produced and not deletable (INFERRED) | Audit delete refused | — |
| P31 | Staff self-approval | LIC-0204, 0361; CHT-0098 | All / maker-checker | CONTROL; permanent | — | Approve disabled on own requests | Distinct synthetic actors for maker-checker | Self-approval refused | — |
| P32 | Feature activation from frontend only; API bypass of disabled features; production activation of locked Exchange features | LIC-0203, 0206, 0205, 0447 | All | CONTROL | — | Server-side activation | A presentation toggle is not activation | API refuses disabled feature | — |
| P33 | Trade booking without approved status; withdrawal without compliance and settlement checks | LIC-0200, 0201 | All | CONTROL | — | — | Synthetic flows must enforce | R1 (RV-02): Trade booking for a client without approved status is refused; a withdrawal without completed compliance and settlement checks is refused; an RFQ cannot advance by skipping a required status; no booking, ledger or transfer side effect results | — |
| P34 | Naked/unhedged position; inventory above zero | LIC-0088, 0099, 0212 | Spot, OTC | STANDING | — | — | — | R1 (RV-02): No partial fill, hedge failure or position leaves AIX inventory above zero or a naked position; the flow voids, re-quotes or reverses instead | — |
| P35 | Control bypass (audit, permission, KYC, AML, Travel Rule, ledger/balance direct edit, client approval, LP settlement approval, break-glass logging) | LIC-0042, 0545; CHT-0176 | All | Permanent, every environment | — | No bypass affordance | **Not permitted in demos** (persona switching must not bypass) | Each bypass refused | — |
| P36 | Real execution in DEMO (route a real order, move real money, settle, issue); real PII or live credentials outside production | LIC-0044…0049; CHT-0172, 0174 | All | Every non-production environment | DEMO non-live "unless the applicable environment design explicitly permits otherwise" (ARC-00 only; F07) | — | Binding on the programme | Network-isolation tests | Which design may permit (F07) |
| P37 | Exchange matching engine reachable from MB modules | LIC-0489…0493, 0528; CHT-0119, 0163 | Exchange / Spot | STANDING | — | Domain separation | Simulation must keep the domains separate | No MB → EXO path | — |
| P38 | Retail onboarding | LIC-0269; CHT-0041, 0089 | All | CONTROL (unless separately approved) | Future retail needs approval, documentation, risk assessment and flag change | Retail applicant blocked | — | Retail cannot complete onboarding | — |
| P39 | Citing ARC-00 as approving any listed item; asserting Exchange approval scope; describing LFSA-DMB-2025 as effective before 1 Jan 2027 | LIC-0569, 0476, 0547 | All / representation | Representation | — | — | Demo copy must comply | Copy review | — |
| P40 | Native mobile app (delivery scope) | CHT-0090 | All | Out of delivery scope for this phase (not a licence prohibition) | — | — | Not planned this phase (INFERRED) | R1 (RV-02): Delivery-scope check: no native mobile app deliverable is planned this phase (not an application test; P40 has no PROHIBITED member) | Responsive web not excluded (INFERRED) |

**Explicit examination of the instruction §17 list:**
- derivatives P12;
- margin and leverage P13;
- lending P14;
- staking and yield P15;
- DeFi-related services P15 (DeFi **yield** only; the sources prohibit no other DeFi service);
- privacy assets P16;
- algorithmic stablecoins P17;
- MYR pairs P18;
- internal matching in Money Broking P1–P3;
- principal dealing P4;
- market making P5;
- self-custody wallet functionality P19;
- unauthorised product activation P22, P32, LIC-0017 and LIC-0530.


### L.1 Prohibition groups added by R1 (RV-01): P41–P55

R1 added these groups because no existing group could represent the records faithfully (reason per group). Product-specific prohibitions stay product-specific; a permanent prohibition is never described as an MVP limitation. Test intents are **PROPOSED**; executable test design remains C-16. No error code or interface behaviour is specified.

| # | Prohibition | Authoritative source | Records | Product / domain | Scope | Class | Applicable environment | Conditions | Exceptions and carve-outs | Negative-test intent (PROPOSED) | Why a new group |
|---|---|---|---|---|---|---|---|---|---|---|---|
| P41 | Activating a venue for routing before due diligence is recorded and the notification period has elapsed | ARC-00 §7A gate 6 L821; §8A F2 L934 (LFSA-MB-2024 ¶7.5 cited by the master, not verified here: C-02a) | LIC-0169, LIC-0215 | SPOT, OTC / venue and LP routing | Activation of a specific venue for routing (venue registry) | CONTROL / GATED (§8A NEW LOCK F2, class F) | Activation for live routing (PRODUCTION). Non-production venues are mock or sandbox only (§1.E, §12.5 item 12). Whether the gate also binds sandbox venue configuration is NOT_STATED_IN_SOURCE | Due diligence recorded **and** the notification period elapsed (L821 says "the notification period"; L934 says "the seven-day prior notification") | None stated. "Gate 6 is an external dependency with a waiting period, not a configuration toggle" (L821) | An operator or configuration attempt to make a venue routable while due diligence is unrecorded or the notification period has not elapsed is refused by the venue registry; the venue stays non-routable and no order is routed to it; the refused attempt is evidenced (INFERRED). | Venue activation lock (§8A F2) had no P-group |
| P42 | Releasing a digital-asset transfer with missing required Travel Rule data; post-facto Travel Rule submission as the design | ARC-00 §10.4 items 6, 7 and 15 (L1153, L1154, L1162); §16 L1964 `travel_rule_block_on_missing_data = true` | LIC-0294, LIC-0295, LIC-0574 | ALL, wherever digital-asset transfers occur (§10.4 item 1) | Digital-asset transfers subject to Travel Rule data capture | CONTROL (Travel Rule) | Every environment in which the transfer capability is built; non-production transfers are synthetic (§1.E) | "required Travel Rule data" (item 6); item 15 adds "where required" while §16 L1964 is unqualified (RV-04a; F10 extension; OD-UXM-26). Which data is required, and the threshold (`travel_rule_threshold = to_be_defined`, L1961), are NOT_STATED_IN_SOURCE | No exception permission is stated. Exceptions must be recorded (item 9, LIC-0297); sunrise-issue and self-hosted-wallet handling are to be defined (items 12, 14) | A digital-asset transfer whose required Travel Rule data is missing is not released and is not posted as complete; it is held with a recorded reason; no movement occurs; a design that relies on post-facto submission fails design review. No threshold, mandatory field set or exception path is assumed (C-02a). | Travel Rule missing-data restriction had no P-group |
| P43 | Settlement sequencing that creates AIX exposure; absorbing FX movement | ARC-01 §9.4 rules 2-3 (L512-513); §9.5 rule 6 (L544) | CHT-0061, CHT-0062, CHT-0072 | CHT-0061 ALL; CHT-0062 SPOT, OTC; CHT-0072 ALL incl. PAY (FX conversion) | Ledger credit timing, LP payment release, FX movement between quote and settlement | CONTROL (financial integrity) | Every environment in which settlement or FX conversion is built; synthetic in non-production | CHT-0061 applies "where doing so creates AIX exposure"; CHT-0062 applies "unless an approved DvP or safeguarded settlement mechanism exists"; CHT-0072 applies "unless separately approved as a permitted model" | The three source carve-outs above. None is approved (DEC-015 NOT_ACCEPTED; OD-UXM decisions OPEN) | (a) No final client ledger credit is posted before confirmed bank or custodian receipt where that would create AIX exposure; (b) an LP payment release is refused until the client-side asset or fund control is confirmed, absent an approved DvP or safeguarded mechanism; (c) an FX movement between quote and settlement is not booked to AIX (void or re-quote, ARC-01 §9.5 rule 7) absent a separately approved model. No AIX exposure entry results; each refusal is evidenced. | Settlement and FX prohibitions had no P-group |
| P44 | Redistributing external counterparty, venue or market-data-provider data without the required rights | ARC-00 §7.2 item 7 (L636); related §16 L1957 `lp_market_data_redistribution_licensed = required`; ARC-01 §22 item 17 (L1451, "confirmed before production") | LIC-0126 | SPOT, OTC / market data | Display, export or API redistribution of third-party market data | CONTROL (third-party data rights) | Wherever third-party data is displayed or redistributed; rights confirmation is a production-readiness prerequisite in ARC-01 (CHT-0161) | "without the required market-data rights"; the rights scope is NOT_STATED_IN_SOURCE | None stated | Third-party market data is not exposed to clients or third parties through UI, export or API beyond the recorded rights; such a request is refused and no data leaves the permitted scope. | Market-data redistribution prohibition had no P-group |
| P45 | Trading, depositing or withdrawing by rejected, suspended or frozen clients | ARC-00 §10.2 items 4-6 (L1096-1098); §12.1 item 10 (L1411) | LIC-0260, LIC-0261, LIC-0262, LIC-0412 | ALL | Client-status restrictions on trading, deposit and withdrawal | CONTROL (client eligibility) | Every environment (never bypassed; synthetic clients in non-production) | Rejected: cannot trade. Suspended: cannot trade, deposit or withdraw. Frozen: cannot withdraw. Whether a frozen client may trade or deposit is NOT_STATED_IN_SOURCE and is not assumed | None stated | A rejected client's trade request is refused; a suspended client's trade, deposit and withdrawal requests are refused; a frozen client's withdrawal request is refused. No order, quote acceptance, ledger movement or transfer is created; the refusal reason and actor are evidenced. | Client-status prohibitions had no P-group |
| P46 | Client access to another client's data | ARC-00 §12.1 item 7 (L1408) | LIC-0409 | ALL | Any UI, export or API data path | CONTROL (data protection) | Every environment | Unconditional in the source | None stated. Staff access is governed by permission checks (P35), not by this group | A client principal requesting another client's account, orders, balances, documents or statements through any UI, export or API path receives no data; the request is refused and evidenced. | Cross-client data access prohibition had no P-group |
| P47 | Customer Support approving KYC, processing settlement or changing financial records | ARC-01 §11.5 items 6-8 (L798-800) | CHT-0096 | ALL | Customer Support role permissions | CONTROL (role permission; segregation of duties) | Every environment | Applies to the Customer Support user group | None stated. Other roles' permissions belong to C-04 (Role Matrix) | A Customer Support actor's attempt to approve KYC, process settlement or change a financial record is refused; no KYC status, settlement state or financial record changes; the attempt is evidenced. | Customer Support negative permissions had no P-group |
| P48 | Indicative LP depth becoming a continuous executable order-book stream | ARC-01 §22 item 19 (L1453); §29 L1879 `lp_depth_stream_mode = indicative_snapshot_not_continuous` | CHT-0162, CHT-0195 | SPOT / market data | Delivery mode of LP depth to clients | CONTROL (MB boundary); related to P23 and F08 but distinct | NOT_STATED_IN_SOURCE; the source wording is unqualified (INFERRED: every environment) | Unqualified in the source | None stated | LP depth reaches clients only as indicative snapshots; no client-facing feed or API exposes it as a continuous executable order-book stream; no order is created from a depth update. | Depth-stream constraint had no P-group; P23 (click-to-trade, F08) cannot represent it faithfully |
| P49 | Frontend trust-boundary prohibitions (ARC-00 §12.3 items 7, 8, 9, 14) | ARC-00 §12.3 items 7, 8, 9 and 14 (L1441, L1442, L1443, L1448) | LIC-0432, LIC-0433, LIC-0434, LIC-0439 | ALL; item 14 SPOT, OTC, PAY | Client-facing frontend code and storage | CONTROL (frontend rule) | Every environment in which a frontend exists (R-UI). Whether items 9 and 14 bind a synthetic ledger or clock is OPEN (N-01, OD-UXM-18): a conflict arises only if that ledger or clock runs in browser code (INFERRED) | Unconditional in the source | None stated; any synthetic-mode interpretation is OD-UXM-18 | No client-facing view exposes internal system settings; no secret is present in client bundles or browser storage; displayed final balances are ledger-provided, not computed in the UI; changing the device clock does not change a quote-expiry outcome. | Frontend prohibitions 7, 8, 9 and 14 had no P-group |
| P50 | Secrets and sensitive data in code, production logs and AI prompts | ARC-00 §12.5 items 4-5 (L1473-1474); ARC-01 §28.5 items 1-3 (L1785-1787) | LIC-0450, CHT-0187 | ALL | Source code, production logs, AI-tool prompts | CONTROL (security) | LIC-0450: PRODUCTION secrets and logs (RV-03). CHT-0187: all AI-assisted development activity | As worded in each source item | None stated | Secret scanning finds no production secret in source code; production logs contain no passwords, tokens or sensitive documents; no real client PII, production secret, API or private key, token, password or live LP credential appears in AI prompts (process evidence, not an application test). | Secret-handling prohibitions had no P-group |
| P51 | Weakening, renaming or reusing runtime guards, seeded identifiers, the exchange.* namespace or the sealed baseline | ARC-00 Banner v1.6 L35-39; §2A rule 4 (L335); §7.7 (L791); §9.2 (L995); §9A (L1045-1064); §12E.5 (L1704); §25.3 (L2421-2438) | LIC-0002, LIC-0067, LIC-0165, LIC-0223, LIC-0239, LIC-0240, LIC-0241, LIC-0245, LIC-0494, LIC-0567 | ALL (MB-boundary identifiers concern SPOT, OTC) | Code, configuration, seeded identifiers, sealed hash | STANDING (MB-boundary namespace) / CONTROL (change control) | Every environment (code and configuration) | Changes only through the named, separately authorised migration (MIG-001…MIG-010; MIG-008 for the reseal); none is authorised | The named migrations, once separately authorised | A change that renames a seeded identifier, reuses the exchange.* namespace, removes or weakens the exchange.-prefix mutation block, the boot-time route-guard fragments or assertNoExchangeRuntime, or relabels or reseals the CFG-01 vendored baseline without its authorising migration is rejected in review or CI; a runtime attempt to set an exchange.* MB-boundary identifier is refused. | Guard and identifier preservation prohibitions had no P-group |
| P52 | Collapsing the capability-state model, propagating non-production state, or activating without an affirmative decision | ARC-00 §1.A L141; §1.B items 1, 8, 9 (L148, L154, L155); §1.D rule 1 (L192); §1.E rule 3 (L251); §21A rule 1 (L2269); §23 (L2326-2328) | LIC-0009, LIC-0011, LIC-0017, LIC-0018, LIC-0029, LIC-0050, LIC-0539, LIC-0550 | ALL | Capability state model and activation decisions | CONTROL (fail-closed capability model) | State-model rules: every environment. Activation rules: PRODUCTION_ACTIVATION_STATE (RV-03 disposition of LIC-0017) | Activation requires an affirmative decision; §23 questions close only by external confirmation recorded as the master requires | None | No capability record exposes one combined enabled field for the four states; a capability whose activation decision is absent, unknown or unresolved is denied; non-production configuration is not inherited by PRODUCTION without an affirmative maker-checker promotion; no artefact answers a §23 question or opens production activation on it; no ungated trading path exists. | Capability-model prohibitions had no P-group |
| P53 | Lifting, reclassifying or making reachable a permanent prohibition | ARC-00 §1.D.4 (L213-220, L231); §12C (L1610); §21A rule 6 (L2287); ARC-01 §6.3 (L321-322); §16.5 item 13 (L1276-1277) | LIC-0034, LIC-0041, LIC-0477, LIC-0544, CHT-0034, CHT-0142 | SPOT, OTC and every MB-domain module | The P1-P6 permanent prohibitions | STANDING (no activation path) | Every environment including DEVELOPMENT | Unconditional | None. An Exchange approval of any scope does not unlock Model C (LIC-0477) | No environment value, capability state, feature flag, permission grant, configuration, kill switch, Charter change or Exchange approval enables a P1-P6 capability; any such attempt is refused or rejected in review; no state model contains a reachable enabled state for a permanent prohibition. | The general non-liftability rules had no P-group; P1-P6 name the capabilities, not the non-liftability rule |
| P54 | Treating the legal entity as a ledger account; parallel membership systems; re-implementing the shared core | ARC-00 §2C (L379, L382); §12B.1 (L1554); DEC-011 | LIC-0075, LIC-0078, LIC-0468 | ALL; LIC-0468 RWA | Account hierarchy and shared institutional core | CONTROL (architecture boundary) | Every environment | Unconditional | None stated | No ledger posting or balance attaches directly to a legal-entity record; no second organisation-membership store grants authority outside the client-membership and IAM chain; RWA modules use the shared identity, KYB/UBO, AML, account, registry, ledger, settlement, reconciliation and audit services instead of re-implementing them (architecture-review evidence). | Account-hierarchy prohibitions had no P-group |
| P55 | Delivery-sequencing, historical-record and AI-tooling process prohibitions | ARC-00 §2A rule 3 (L334); §7.5 (L737); ARC-01 §15.3 (L1177); §27 (L1722); §28.5 items 7-9 (L1791-1793); §31 (L1920) | LIC-0066, LIC-0158, CHT-0133, CHT-0183, CHT-0189, CHT-0197 | ALL | Governance and delivery process | GOVERNANCE / PROCESS | NOT_APPLICABLE to runtime environments, except CHT-0189 item 7 (production feature flags) | As worded | None stated. LIC-0510 (ARC-00 §17, "should") is related but reclassified RECOMMENDED by RV-10, so it is not a prohibited member | Review evidence shows no historical record silently rewritten; no provider hard-coded in the licence-scope baseline; no coding before a reviewed blueprint; build order not starting with the trading screen; the §31 historical prompt not used to gate work; no direct AI-tool write path to production feature flags or licence locks; AI output passing pull request, test and review (process evidence, not application tests). | Process prohibitions had no P-group |

### L.2 Records added to existing groups by R1 (RV-01)

Each record below was a PROHIBITED record not cited by any P1–P40 row. Its own negative-test intent is in its register record (field F, marked `R1 (RV-02)`). Group negative-test intents that were "—" (P7, P14, P15, P18, P20, P27, P33, P34, P40) are now filled in the table above (marked R1).

| Group | Records added by R1 |
|---|---|
| P1 | LIC-0120, LIC-0252, LIC-0320, LIC-0390, LIC-0397, LIC-0404, LIC-0477, LIC-0500, LIC-0521, CHT-0011, CHT-0157 |
| P2 | LIC-0115, LIC-0120, LIC-0123, LIC-0143, LIC-0223, LIC-0320, LIC-0387, LIC-0437 |
| P4 | CHT-0195 |
| P8 | LIC-0063, LIC-0065, LIC-0071, LIC-0125, LIC-0391, CHT-0007 |
| P10 | LIC-0100, LIC-0152, LIC-0156 |
| P11 | LIC-0223, LIC-0240 |
| P12 | LIC-0110, LIC-0172, LIC-0226, LIC-0500 |
| P19 | CHT-0043 |
| P20 | CHT-0043 |
| P22 | LIC-0472 |
| P24 | LIC-0386, LIC-0402 |
| P29 | LIC-0441 |
| P30 | LIC-0408, LIC-0441 |
| P32 | LIC-0006, LIC-0219, LIC-0233, LIC-0405, LIC-0406, LIC-0472, LIC-0474, CHT-0120 |
| P33 | LIC-0312 |
| P34 | LIC-0151 |
| P35 | LIC-0406, LIC-0408, LIC-0410, CHT-0002, CHT-0189 |
| P36 | LIC-0455 |
| P37 | CHT-0034, CHT-0195 |
| P39 | LIC-0006, LIC-0007, LIC-0009, LIC-0019, LIC-0059, LIC-0064, LIC-0402, LIC-0474, LIC-0475, LIC-0478, LIC-0484, CHT-0003, CHT-0008 |
| P50 | LIC-0433 |

**R2 (R2-F04, R2-F07).** LIC-0224 (five STANDING flags) was mapped only to P24 (executable price target request); R2 adds it to P5 (market making), P7 (proprietary trading), P10 (spread markup) and P25 (internal fallback pricing). LIC-0226 (PRODUCT-SCOPE flags) was mapped only to P12; R2 adds it to P13, P15, P16, P17, P18 and P19. Both records' negative-test intents are widened in the register (field F, marked `R2`), and LIC-0205's intent is tightened. No record changed classification, so the L.4 denominators are unchanged.

### L.3 Complete group index (all prohibited records; R1)

Derived mechanically from the P1–P55 rows and the register classifications after R1. "Sources" lists the section and lines of each prohibited member (register record heading). Conditions, exceptions and carve-outs are in each group's row ("Qualifiers and carve-outs" for P1–P40).

| Group | Prohibited members | Count | Sources of the prohibited members | Other cited records (not PROHIBITED) |
|---|---|---:|---|---|
| P1 | CHT-0011, CHT-0033, CHT-0083, CHT-0105, CHT-0157, LIC-0014, LIC-0035, LIC-0057, LIC-0089, LIC-0120, LIC-0121, LIC-0132, LIC-0144, LIC-0162, LIC-0189, LIC-0252, LIC-0320, LIC-0390, LIC-0397, LIC-0404, LIC-0477, LIC-0500, LIC-0518, LIC-0521, LIC-0563 | 25 | CHT-0011: ARC-01 §3, L193–197; CHT-0033: ARC-01 §6.3, L307–320; CHT-0083: ARC-01 §10.2A, L673–685; CHT-0105: ARC-01 §12.6, L916–926; CHT-0157: ARC-01 §22, L1439; LIC-0014: ARC-00 §1.B, L151; LIC-0035: ARC-00 §1.D.4, L224; LIC-0057: ARC-00 §2.1, L300; LIC-0089: ARC-00 §4.1, L418; LIC-0120: ARC-00 §7.2, L628–630; LIC-0121: ARC-00 §7.2, L631; LIC-0132: ARC-00 §7.3, L689–699; LIC-0144: ARC-00 §7.4, L714–715; LIC-0162: ARC-00 §7.7, L771–785; LIC-0189: ARC-00 §8.1, L851; LIC-0252: ARC-00 §10.1, L1084; LIC-0320: ARC-00 §10.6, L1192–1196; LIC-0390: ARC-00 §11.2, L1323; LIC-0397: ARC-00 §11A, L1360–1362; LIC-0404: ARC-00 §12.1, L1403; LIC-0477: ARC-00 §12C, L1610; LIC-0500: ARC-00 §13.2, L1778–1799; LIC-0518: ARC-00 §20.1, L2143–2145; LIC-0521: ARC-00 §20.2, L2155; LIC-0563: ARC-00 §23, L2352 | CHT-0113, LIC-0164 |
| P2 | CHT-0033, CHT-0083, CHT-0105, LIC-0036, LIC-0115, LIC-0120, LIC-0122, LIC-0123, LIC-0143, LIC-0188, LIC-0223, LIC-0320, LIC-0387, LIC-0403, LIC-0437, LIC-0518 | 16 | CHT-0033: ARC-01 §6.3, L307–320; CHT-0083: ARC-01 §10.2A, L673–685; CHT-0105: ARC-01 §12.6, L916–926; LIC-0036: ARC-00 §1.D.4, L225; LIC-0115: ARC-00 §6.1, L586; LIC-0120: ARC-00 §7.2, L628–630; LIC-0122: ARC-00 §7.2, L632; LIC-0123: ARC-00 §7.2, L633; LIC-0143: ARC-00 §7.4, L713; LIC-0188: ARC-00 §8.1, L850; LIC-0223: ARC-00 §9.2, L995; LIC-0320: ARC-00 §10.6, L1192–1196; LIC-0387: ARC-00 §11.2, L1318–1320; LIC-0403: ARC-00 §12.1, L1402; LIC-0437: ARC-00 §12.3, L1446; LIC-0518: ARC-00 §20.1, L2143–2145 | — |
| P3 | CHT-0033, CHT-0083, LIC-0037, LIC-0089, LIC-0189 | 5 | CHT-0033: ARC-01 §6.3, L307–320; CHT-0083: ARC-01 §10.2A, L673–685; LIC-0037: ARC-00 §1.D.4, L226; LIC-0089: ARC-00 §4.1, L418; LIC-0189: ARC-00 §8.1, L851 | — |
| P4 | CHT-0023, CHT-0083, CHT-0156, CHT-0195, LIC-0015, LIC-0038, LIC-0083, LIC-0173, LIC-0518 | 9 | CHT-0023: ARC-01 §5, L239–242; CHT-0083: ARC-01 §10.2A, L673–685; CHT-0156: ARC-01 §22, L1437–1438; CHT-0195: ARC-01 §29, L1878–1884; LIC-0015: ARC-00 §1.B, L152; LIC-0038: ARC-00 §1.D.4, L227; LIC-0083: ARC-00 §4.1, L412; LIC-0173: ARC-00 §8.1, L837; LIC-0518: ARC-00 §20.1, L2143–2145 | LIC-0251 |
| P5 | LIC-0013, LIC-0039, LIC-0085, LIC-0175, LIC-0224, LIC-0389, LIC-0572 | 7 | LIC-0013: ARC-00 §1.B, L150; LIC-0039: ARC-00 §1.D.4, L228; LIC-0085: ARC-00 §4.1, L414; LIC-0175: ARC-00 §8.1, L839; LIC-0224: ARC-00 §9.2, L996; LIC-0389: ARC-00 §11.2, L1322; LIC-0572: ARC-00 §9A, L1054 | — |
| P6 | LIC-0040, LIC-0086 | 2 | LIC-0040: ARC-00 §1.D.4, L229; LIC-0086: ARC-00 §4.1, L415 | — |
| P7 | CHT-0023, CHT-0040, LIC-0012, LIC-0084, LIC-0174, LIC-0224 | 6 | CHT-0023: ARC-01 §5, L239–242; CHT-0040: ARC-01 §7.2, L384–397; LIC-0012: ARC-00 §1.B, L149; LIC-0084: ARC-00 §4.1, L413; LIC-0174: ARC-00 §8.1, L838; LIC-0224: ARC-00 §9.2, L996 | — |
| P8 | CHT-0006, CHT-0007, LIC-0010, LIC-0063, LIC-0065, LIC-0071, LIC-0108, LIC-0125, LIC-0315, LIC-0391, LIC-0392 | 11 | CHT-0006: ARC-01 §2, L145–153; CHT-0007: ARC-01 §2, L155–159; LIC-0010: ARC-00 §1.B, L145–147; LIC-0063: ARC-00 §2A, L331; LIC-0065: ARC-00 §2A, L333; LIC-0071: ARC-00 §2B, L358; LIC-0108: ARC-00 §6, L561–567; LIC-0125: ARC-00 §7.2, L635; LIC-0315: ARC-00 §10.6, L1186; LIC-0391: ARC-00 §11.2, L1324; LIC-0392: ARC-00 §11.2, L1325 | — |
| P9 | CHT-0083, LIC-0124, LIC-0388 | 3 | CHT-0083: ARC-01 §10.2A, L673–685; LIC-0124: ARC-00 §7.2, L634; LIC-0388: ARC-00 §11.2, L1321 | CHT-0035 |
| P10 | CHT-0040, LIC-0087, LIC-0092, LIC-0100, LIC-0152, LIC-0156, LIC-0190, LIC-0209, LIC-0224, LIC-0413 | 10 | CHT-0040: ARC-01 §7.2, L384–397; LIC-0087: ARC-00 §4.1, L416; LIC-0092: ARC-00 §4.2, L432–440; LIC-0100: ARC-00 §4.3, L459; LIC-0152: ARC-00 §7.6, L726; LIC-0156: ARC-00 §7.6, L731; LIC-0190: ARC-00 §8.1, L852; LIC-0209: ARC-00 §8.3, L877; LIC-0224: ARC-00 §9.2, L996; LIC-0413: ARC-00 §12.1, L1412–1413 | — |
| P11 | CHT-0083, CHT-0105, LIC-0111, LIC-0223, LIC-0240 | 5 | CHT-0083: ARC-01 §10.2A, L673–685; CHT-0105: ARC-01 §12.6, L916–926; LIC-0111: ARC-00 §6, L575; LIC-0223: ARC-00 §9.2, L995; LIC-0240: ARC-00 §9A, L1053 | — |
| P12 | CHT-0038, CHT-0084, LIC-0110, LIC-0172, LIC-0176, LIC-0226, LIC-0500, LIC-0529 | 8 | CHT-0038: ARC-01 §6.5, L351–355; CHT-0084: ARC-01 §10.2B, L687–699; LIC-0110: ARC-00 §6, L573–574; LIC-0172: ARC-00 §8, L831; LIC-0176: ARC-00 §8.1, L840; LIC-0226: ARC-00 §9.2, L998–999; LIC-0500: ARC-00 §13.2, L1778–1799; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P13 | CHT-0084, LIC-0180, LIC-0226, LIC-0529 | 4 | CHT-0084: ARC-01 §10.2B, L687–699; LIC-0180: ARC-00 §8.1, L842; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P14 | CHT-0084, LIC-0181, LIC-0529 | 3 | CHT-0084: ARC-01 §10.2B, L687–699; LIC-0181: ARC-00 §8.1, L843; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P15 | CHT-0084, LIC-0182, LIC-0183, LIC-0226, LIC-0529 | 5 | CHT-0084: ARC-01 §10.2B, L687–699; LIC-0182: ARC-00 §8.1, L844; LIC-0183: ARC-00 §8.1, L845; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P16 | CHT-0084, CHT-0158, LIC-0185, LIC-0226, LIC-0529 | 5 | CHT-0084: ARC-01 §10.2B, L687–699; CHT-0158: ARC-01 §22, L1440–1442; LIC-0185: ARC-00 §8.1, L847; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P17 | CHT-0038, CHT-0084, CHT-0158, LIC-0184, LIC-0226, LIC-0529 | 6 | CHT-0038: ARC-01 §6.5, L351–355; CHT-0084: ARC-01 §10.2B, L687–699; CHT-0158: ARC-01 §22, L1440–1442; LIC-0184: ARC-00 §8.1, L846; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P18 | CHT-0038, CHT-0084, CHT-0158, LIC-0187, LIC-0226, LIC-0529 | 6 | CHT-0038: ARC-01 §6.5, L351–355; CHT-0084: ARC-01 §10.2B, L687–699; CHT-0158: ARC-01 §22, L1440–1442; LIC-0187: ARC-00 §8.1, L849; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | — |
| P19 | CHT-0038, CHT-0043, CHT-0084, LIC-0192, LIC-0226, LIC-0529 | 6 | CHT-0038: ARC-01 §6.5, L351–355; CHT-0043: ARC-01 §9, L424–426; CHT-0084: ARC-01 §10.2B, L687–699; LIC-0192: ARC-00 §8.2, L857; LIC-0226: ARC-00 §9.2, L998–999; LIC-0529: ARC-00 §20.6, L2213–2224 | CHT-0160 |
| P20 | CHT-0043, CHT-0045 | 2 | CHT-0043: ARC-01 §9, L424–426; CHT-0045: ARC-01 §9.1, L439 | LIC-0193 |
| P21 | LIC-0177, LIC-0461, LIC-0464 | 3 | LIC-0177: ARC-00 §8.1, L841; LIC-0461: ARC-00 §12A, L1509; LIC-0464: ARC-00 §12A, L1516 | CHT-0159 |
| P22 | LIC-0016, LIC-0186, LIC-0214, LIC-0216, LIC-0472 | 5 | LIC-0016: ARC-00 §1.B, L153; LIC-0186: ARC-00 §8.1, L848; LIC-0214: ARC-00 §8A, L933; LIC-0216: ARC-00 §8A, L935; LIC-0472: ARC-00 §12B.2, L1583–1585 | LIC-0462 |
| P23 | LIC-0128, LIC-0135, LIC-0217, LIC-0321, LIC-0438 | 5 | LIC-0128: ARC-00 §7.2, L641; LIC-0135: ARC-00 §7.4, L705; LIC-0217: ARC-00 §8A, L936; LIC-0321: ARC-00 §10.6, L1197; LIC-0438: ARC-00 §12.3, L1447 | CHT-0086, LIC-0393, LIC-0517 |
| P24 | CHT-0087, LIC-0127, LIC-0191, LIC-0218, LIC-0224, LIC-0386, LIC-0402 | 7 | CHT-0087: ARC-01 §10.2C, L707; LIC-0127: ARC-00 §7.2, L637; LIC-0191: ARC-00 §8.1, L853; LIC-0218: ARC-00 §8A, L937; LIC-0224: ARC-00 §9.2, L996; LIC-0386: ARC-00 §11.1, L1314; LIC-0402: ARC-00 §11B, L1394 | LIC-0112, LIC-0324, LIC-0394, LIC-0400 |
| P25 | LIC-0146, LIC-0210, LIC-0224, LIC-0323, LIC-0413 | 5 | LIC-0146: ARC-00 §7.4, L717; LIC-0210: ARC-00 §8.3, L878; LIC-0224: ARC-00 §9.2, L996; LIC-0323: ARC-00 §10.6, L1199–1201; LIC-0413: ARC-00 §12.1, L1412–1413 | — |
| P26 | LIC-0097, LIC-0202, LIC-0211, LIC-0411 | 4 | LIC-0097: ARC-00 §4.3, L455; LIC-0202: ARC-00 §8.3, L870; LIC-0211: ARC-00 §8.3, L879; LIC-0411: ARC-00 §12.1, L1410 | — |
| P27 | LIC-0142, LIC-0208 | 2 | LIC-0142: ARC-00 §7.4, L712; LIC-0208: ARC-00 §8.3, L876 | — |
| P28 | CHT-0055, LIC-0194, LIC-0195 | 3 | CHT-0055: ARC-01 §9.2, L469; LIC-0194: ARC-00 §8.2, L859; LIC-0195: ARC-00 §8.2, L860 | CHT-0053 |
| P29 | LIC-0196, LIC-0197, LIC-0198, LIC-0338, LIC-0407, LIC-0441 | 6 | LIC-0196: ARC-00 §8.2, L861; LIC-0197: ARC-00 §8.2, L862; LIC-0198: ARC-00 §8.3, L866; LIC-0338: ARC-00 §10.8, L1227; LIC-0407: ARC-00 §12.1, L1406; LIC-0441: ARC-00 §12.4, L1453–1454 | — |
| P30 | LIC-0199, LIC-0207, LIC-0353, LIC-0359, LIC-0408, LIC-0441 | 6 | LIC-0199: ARC-00 §8.3, L867; LIC-0207: ARC-00 §8.3, L875; LIC-0353: ARC-00 §10.9, L1250; LIC-0359: ARC-00 §10.9, L1263; LIC-0408: ARC-00 §12.1, L1407; LIC-0441: ARC-00 §12.4, L1453–1454 | CHT-0098 |
| P31 | LIC-0204, LIC-0361 | 2 | LIC-0204: ARC-00 §8.3, L872; LIC-0361: ARC-00 §10.10, L1268 | CHT-0098 |
| P32 | CHT-0120, LIC-0006, LIC-0203, LIC-0205, LIC-0206, LIC-0219, LIC-0233, LIC-0405, LIC-0406, LIC-0447, LIC-0472, LIC-0474 | 12 | CHT-0120: ARC-01 §12A.6, L1043–1044; LIC-0006: ARC-00 §1.A, L135; LIC-0203: ARC-00 §8.3, L871; LIC-0205: ARC-00 §8.3, L873; LIC-0206: ARC-00 §8.3, L874; LIC-0219: ARC-00 §8A, L938; LIC-0233: ARC-00 §9.3, L1035; LIC-0405: ARC-00 §12.1, L1404; LIC-0406: ARC-00 §12.1, L1405; LIC-0447: ARC-00 §12.5, L1470; LIC-0472: ARC-00 §12B.2, L1583–1585; LIC-0474: ARC-00 §12C, L1593–1601 | — |
| P33 | LIC-0200, LIC-0201, LIC-0312 | 3 | LIC-0200: ARC-00 §8.3, L868; LIC-0201: ARC-00 §8.3, L869; LIC-0312: ARC-00 §10.5, L1177 | — |
| P34 | LIC-0088, LIC-0099, LIC-0151, LIC-0212 | 4 | LIC-0088: ARC-00 §4.1, L417; LIC-0099: ARC-00 §4.3, L457–458; LIC-0151: ARC-00 §7.6, L725; LIC-0212: ARC-00 §8.3, L880 | — |
| P35 | CHT-0002, CHT-0176, CHT-0189, LIC-0042, LIC-0406, LIC-0408, LIC-0410, LIC-0545 | 8 | CHT-0002: ARC-01 Banner v1.5, L71–76; CHT-0176: ARC-01 §26.1, L1630–1632; CHT-0189: ARC-01 §28.5, L1791–1793; LIC-0042: ARC-00 §1.D.4, L233; LIC-0406: ARC-00 §12.1, L1405; LIC-0408: ARC-00 §12.1, L1407; LIC-0410: ARC-00 §12.1, L1409; LIC-0545: ARC-00 §21A, L2289 | — |
| P36 | CHT-0172, CHT-0174, LIC-0044, LIC-0045, LIC-0046, LIC-0047, LIC-0048, LIC-0049, LIC-0455 | 9 | CHT-0172: ARC-01 §26.1, L1616–1618; CHT-0174: ARC-01 §26.1, L1621–1622; LIC-0044: ARC-00 §1.E, L249; LIC-0045: ARC-00 §1.E, L249; LIC-0046: ARC-00 §1.E, L249; LIC-0047: ARC-00 §1.E, L249; LIC-0048: ARC-00 §1.E, L249; LIC-0049: ARC-00 §1.E, L250; LIC-0455: ARC-00 §12.5, L1482 | — |
| P37 | CHT-0034, CHT-0119, CHT-0163, CHT-0195, LIC-0489, LIC-0490, LIC-0491, LIC-0492, LIC-0493, LIC-0528 | 10 | CHT-0034: ARC-01 §6.3, L321–322; CHT-0119: ARC-01 §12A.6, L1031–1041; CHT-0163: ARC-01 §22, L1454; CHT-0195: ARC-01 §29, L1878–1884; LIC-0489: ARC-00 §12E.4, L1690–1692; LIC-0490: ARC-00 §12E.4, L1696; LIC-0491: ARC-00 §12E.4, L1697; LIC-0492: ARC-00 §12E.4, L1698; LIC-0493: ARC-00 §12E.4, L1699–1700; LIC-0528: ARC-00 §20.5, L2209 | — |
| P38 | CHT-0089, LIC-0269 | 2 | CHT-0089: ARC-01 §10.2D, L713; LIC-0269: ARC-00 §10.2A, L1110–1119 | CHT-0041 |
| P39 | CHT-0003, CHT-0008, LIC-0006, LIC-0007, LIC-0009, LIC-0019, LIC-0059, LIC-0064, LIC-0402, LIC-0474, LIC-0475, LIC-0476, LIC-0478, LIC-0484, LIC-0547, LIC-0569 | 16 | CHT-0003: ARC-01 Banner v1.5, L78–83; CHT-0008: ARC-01 §3, L165; LIC-0006: ARC-00 §1.A, L135; LIC-0007: ARC-00 §1.A, L135; LIC-0009: ARC-00 §1.A, L141; LIC-0019: ARC-00 §1.C, L159; LIC-0059: ARC-00 §2.2, L311; LIC-0064: ARC-00 §2A, L332; LIC-0402: ARC-00 §11B, L1394; LIC-0474: ARC-00 §12C, L1593–1601; LIC-0475: ARC-00 §12C, L1605–1606; LIC-0476: ARC-00 §12C, L1608; LIC-0478: ARC-00 §12D, L1616–1618; LIC-0484: ARC-00 §12D, L1645; LIC-0547: ARC-00 §22, L2297–2305; LIC-0569: ARC-00 §26, L2478–2487 | — |
| P40 | — | 0 | — | CHT-0090 |
| P41 | LIC-0169, LIC-0215 | 2 | LIC-0169: ARC-00 §7A, L821; LIC-0215: ARC-00 §8A, L934 | — |
| P42 | LIC-0294, LIC-0295, LIC-0574 | 3 | LIC-0294: ARC-00 §10.4, L1153; LIC-0295: ARC-00 §10.4, L1154; LIC-0574: ARC-00 §16, L1964 | — |
| P43 | CHT-0061, CHT-0062, CHT-0072 | 3 | CHT-0061: ARC-01 §9.4, L512; CHT-0062: ARC-01 §9.4, L513; CHT-0072: ARC-01 §9.5, L544 | — |
| P44 | LIC-0126 | 1 | LIC-0126: ARC-00 §7.2, L636 | — |
| P45 | LIC-0260, LIC-0261, LIC-0262, LIC-0412 | 4 | LIC-0260: ARC-00 §10.2, L1096; LIC-0261: ARC-00 §10.2, L1097; LIC-0262: ARC-00 §10.2, L1098; LIC-0412: ARC-00 §12.1, L1411 | — |
| P46 | LIC-0409 | 1 | LIC-0409: ARC-00 §12.1, L1408 | — |
| P47 | CHT-0096 | 1 | CHT-0096: ARC-01 §11.5, L798–800 | — |
| P48 | CHT-0162, CHT-0195 | 2 | CHT-0162: ARC-01 §22, L1453; CHT-0195: ARC-01 §29, L1878–1884 | — |
| P49 | LIC-0432, LIC-0433, LIC-0434, LIC-0439 | 4 | LIC-0432: ARC-00 §12.3, L1441; LIC-0433: ARC-00 §12.3, L1442; LIC-0434: ARC-00 §12.3, L1443; LIC-0439: ARC-00 §12.3, L1448 | — |
| P50 | CHT-0187, LIC-0433, LIC-0450 | 3 | CHT-0187: ARC-01 §28.5, L1785–1787; LIC-0433: ARC-00 §12.3, L1442; LIC-0450: ARC-00 §12.5, L1473–1474 | — |
| P51 | LIC-0002, LIC-0067, LIC-0165, LIC-0223, LIC-0239, LIC-0240, LIC-0241, LIC-0245, LIC-0494, LIC-0567 | 10 | LIC-0002: ARC-00 Banner v1.6, L35–39; LIC-0067: ARC-00 §2A, L335; LIC-0165: ARC-00 §7.7, L791; LIC-0223: ARC-00 §9.2, L995; LIC-0239: ARC-00 §9A, L1045–1049; LIC-0240: ARC-00 §9A, L1053; LIC-0241: ARC-00 §9A, L1055; LIC-0245: ARC-00 §9A, L1060–1064; LIC-0494: ARC-00 §12E.5, L1704; LIC-0567: ARC-00 §25.3, L2421–2438 | — |
| P52 | LIC-0009, LIC-0011, LIC-0017, LIC-0018, LIC-0029, LIC-0050, LIC-0539, LIC-0550 | 8 | LIC-0009: ARC-00 §1.A, L141; LIC-0011: ARC-00 §1.B, L148; LIC-0017: ARC-00 §1.B, L154; LIC-0018: ARC-00 §1.B, L155; LIC-0029: ARC-00 §1.D, L192; LIC-0050: ARC-00 §1.E, L251; LIC-0539: ARC-00 §21A, L2269; LIC-0550: ARC-00 §23, L2326–2328 | — |
| P53 | CHT-0034, CHT-0142, LIC-0034, LIC-0041, LIC-0477, LIC-0544 | 6 | CHT-0034: ARC-01 §6.3, L321–322; CHT-0142: ARC-01 §16.5, L1276–1277; LIC-0034: ARC-00 §1.D.4, L213–220; LIC-0041: ARC-00 §1.D.4, L231; LIC-0477: ARC-00 §12C, L1610; LIC-0544: ARC-00 §21A, L2287 | — |
| P54 | LIC-0075, LIC-0078, LIC-0468 | 3 | LIC-0075: ARC-00 §2C, L379; LIC-0078: ARC-00 §2C, L382; LIC-0468: ARC-00 §12B.1, L1554 | — |
| P55 | CHT-0133, CHT-0183, CHT-0189, CHT-0197, LIC-0066, LIC-0158 | 6 | CHT-0133: ARC-01 §15.3, L1177; CHT-0183: ARC-01 §27, L1722; CHT-0189: ARC-01 §28.5, L1791–1793; CHT-0197: ARC-01 §31, L1920; LIC-0066: ARC-00 §2A, L334; LIC-0158: ARC-00 §7.5, L737 | — |

### L.4 Prohibited-record coverage after R1 (denominators)

| Measure | ARC-00 | ARC-01 | Total |
|---|---:|---:|---:|
| Records classified PROHIBITED (after R1: LIC-0510 reclassified RECOMMENDED, LIC-0574 added) | 207 | 40 | 247 |
| — non-restatement | 143 | 19 | 162 |
| Mapped to at least one P-group | 207 | 40 | 247 |
| Carrying a negative-test intent (record-specific, group-derived or, for restatements, a group and primary reference) | 207 | 40 | 247 |
| Before R1: not cited by P1–P40 (non-restatement / restatement) | 71 / 18 | 14 / 7 | 85 / 25 |
| Before R1: negative intent "UNRESOLVED — C-16" or "—" | 149 of 207 | 37 of 40 | 186 of 247 |

These are mechanical mapping counts. Whether each mapping and test intent is semantically right is for the independent delta review.

---

## M. Frontend requirements register

**Common attributes:**
- **Applicable product and environment:** all products, every environment in which a frontend exists, unless stated (profile R-UI).
- **Server authority:** the backend is the source of truth for availability (LIC-0220, LIC-0229, LIC-0536), permissions (LIC-0415), validation (LIC-0420), error codes (LIC-0421), expiry (LIC-0424) and ledger (LIC-0417).

### M.1 ARC-00 §12.3 (binding frontend rules, items 1–14)

| Item | Record | Rule (exact) | Type | Server authority | Implication for future screens and journeys (INFERRED) | Synthetic demonstration implication | Dependencies | Verification intent (PROPOSED) | Unresolved |
|---|---|---|---|---|---|---|---|---|---|
| 1 | LIC-0426 | "Frontend must hide disabled features." | Mandatory | Flags enforced by backend; UI hiding is not a control (LIC-0229, LIC-0536) | Disabled features hidden | **Conflicts literally** with mandate §42 (explain disabled actions) and with visibly gated product demos (N-01) | OD-UXM-18 | Disabled feature not actionable or shown as available | Whether "hide" permits a visible, explained, non-actionable state |
| 2 | LIC-0427 | "Frontend must show account status clearly." | Mandatory | Status from backend | Account status in every client workspace | Synthetic status must be shown | C-05 | Status visible | — |
| 3 | LIC-0428 | "Frontend must show quote expiry clearly." | Mandatory | Server UTC (LIC-0424) | Expiry visible on quotes | Expiry display from authoritative time | Item 14 | Expiry shown | — |
| 4 | LIC-0429 | "Frontend must show fee and settlement details before confirmation." | Mandatory | Fee calculated server-side (INFERRED) | Review step before confirmation | Fee from synthetic parameters (IR-08) | C-08 | Review step present | — |
| 5 | LIC-0430 | "Frontend must prevent duplicate submission." | Mandatory | Idempotency keys (LIC-0423) | Disable-on-submit | Synthetic command handler idempotent | C-13, C-15 | Double submit yields one effect | — |
| 6 | LIC-0431 | "Frontend must display compliance pending status." | Mandatory | — | Pending states visible | — | Anti-tipping-off content (mandate §22) is not stated in ARC-00 | Status visible | Wording limits |
| 7 | LIC-0432 | "Frontend must not expose internal system settings to client." | Prohibited | — | Client workspaces exclude settings | Persona switch must not leak settings to client personas | C-04 | Client cannot reach settings | — |
| 8 | LIC-0433 | "Frontend must not store secrets." | Prohibited | — | — | Synthetic credentials only (mandate §38) | — | No secrets in bundle | — |
| 9 | LIC-0434 | "Frontend must not calculate final ledger balances." | Prohibited | Ledger service (LIC-0417) | Balances server-provided | **Conflicts only if** the synthetic ledger runs in browser code (INFERRED design conflict; R1, RV-06) (N-01, OD-UXM-13) | OD-UXM-18, OD-UXM-13 | No UI component computes a final balance | Whether a client-side simulation layer is "frontend" |
| 10 | LIC-0435 | "Frontend must show proper error messages from backend." | Mandatory | Consistent error codes (LIC-0421) | Error mapping | Synthetic errors use backend codes (incl. FEATURE_DISABLED, EXCHANGE_MODULE_LOCKED) | C-13 | Error codes mapped | — |
| 11 | LIC-0436 | "Frontend must label LP data as external LP market depth." | Mandatory | — | Depth labels | Synthetic depth labelled external | C-14 | Label present | — |
| 12 | LIC-0437 | "Frontend must not label external LP depth as AIX order book." | Prohibited | — | — | Same | — | No "AIX Order Book" | — |
| 13 | LIC-0438 | "Frontend must not allow clickable execution from LP depth." | Prohibited | R3-Q2b fail-closed | Non-clickable depth | ARC-00 §20.1 allows the capability in non-production behind a product gate (F08) | OD-UXM-18 | Click on depth creates nothing | Environment scope of "DISABLED" |
| 14 | LIC-0439 | "Frontend must not rely on client-side clock for expiry." | Prohibited | Server UTC (LIC-0322, LIC-0424) | Countdowns derived from server time | **Conflicts only if** a simulated clock runs in browser code (INFERRED design conflict; R1, RV-06) (N-01) | OD-UXM-18 | Changing the device clock does not change outcomes | Whether simulated scenario time is "client-side clock" |

### M.2 ARC-00 §11.1 (preferred UI terms), §11.2 (disabled UI concepts) and §11.3 (disclaimer)

| Source | Records | Rule | Implication |
|---|---|---|---|
| §11 lead-in | LIC-0372 | Terminology must reflect MB/PSO scope and not imply AIX already operates a public exchange | Copy/terminology check for every surface |
| §11.1 | LIC-0373…0386 | Use "AIX Spot", "AIX Spot / institutional terminal", "External/Aggregated Market Depth", "Client Order", "Open Orders", "Order History", "Trade History", "Price Alert", "Order Validity / Time in Force" (activated types only), "External Market Activity", "Brokered Trade", "Disclosed Brokerage Fee". Avoid "AIX Exchange" (digital currency), "Exchange Terminal", "AIX Order Book", "Order Book History", "Exchange Trade Feed", "Price Target Request as execution instruction", "AIX Market Activity", "Matched Trade", "AIX Spread". Vocabulary enables no capability | Controlled vocabulary for C-14 copy and C-11 labels; ARC-01 adds "AIX Matching Engine", "AIX Market Maker", "AIX Public Trading Market" (CHT-0006) |
| §11.2 items 1–6 | LIC-0387…0392 | Permanently prohibited concepts: AIX-operated order book; maker/taker fee model; market maker panel; internal matching engine status; public trade tape implying AIX venue execution; any presentation of AIX as a digital-currency exchange | Never designed, including as demo products |
| §11.2 item 7 | LIC-0393 | Click-to-trade depth ladder: disabled pending R3-Q2b | F08 |
| §11.2 items 8–9 | LIC-0394 | Order types and executable PTR: disabled pending order-type activation | Visible-disabled vs hidden: OD-UXM-18 |
| §11.3 | LIC-0395 | The Spot interface must display a clear disclaimer (external data; not an AIX order book; AIX acts as intermediary; routing subject to eligibility, pre-trade controls and available funds) | Persistent Spot disclaimer; wording "such as" (elements fixed, text flexible) |

### M.3 Other frontend-relevant rules discovered

| Records | Rule |
|---|---|
| LIC-0220, LIC-0229, LIC-0536 | Frontend hiding is not enough; the backend must also block. Hiding a capability in the UI is not a control |
| LIC-0115, LIC-0116, LIC-0122…0128, LIC-0134 | Market-data presentation and terminal prohibitions (§6.1, §7.2, §7.4) |
| LIC-0317, LIC-0321, LIC-0322 | Spot price, fee and settlement shown before confirmation; depth non-clickable; server-UTC expiry (§10.6) |
| LIC-0007, LIC-0019, LIC-0023, LIC-0024, LIC-0547 | Representation rules affecting public and legal copy (§1.A, §1.C, §22) |
| LIC-0236 | Locked-feature API routes should not be publicly documented (developer portal) |
| CHT-0145 | Session timeout; MFA (staff; clients where required); secure file upload; device/IP logging (§19) |
| CHT-0187 | No real client PII in AI prompts (programme content) |

Visual demonstration is **not** treated as exempt from any binding rule here (instruction §18). Where the synthetic design conflicts with a rule, §N records it as a conflict, not an exemption. The UI governance index also states that "A UI decision that contradicts an approved backend/regulatory position is a defect in the UI decision" (`docs/04_ui/README.md`, "Relationship to Backend Governance").

---

## N. Synthetic demonstration conflicts (N-01 and OD-UXM-18)

**Distinctions applied:**
- Production capability activation (ARC-00 state 3) ≠ internal synthetic scenario availability (state 2, DEMO).
- A **visible but disabled** control ≠ a **hidden** feature.
- **Financially authoritative** ledger state (LED-01; LIC-0337) ≠ **synthetic** records, which must never be represented as genuine (mandate §50, §52).
- **Real server-authoritative time** (LIC-0322, LIC-0424) ≠ **synthetic scenario time** (mandate §50 "Simulated time", §64A.F "simulated time advancement").

**Governing precedence:** the masters prevail over the planning mandate (STATE-006 §1; root `CLAUDE.md` §2; UI README "Relationship to Backend Governance"). The mandate is a PROPOSED execution mandate.

### N.1 Item 1: "Frontend must hide disabled features" (LIC-0426; restated LIC-0229)

| # | Element | Finding |
|---|---|---|
| 1 | Conflicting sources | ARC-00 §12.3 item 1 (L1435) and §9.3 rule 3 (L1031) vs mandate §42 ("Where an action is intentionally disabled, explain the actual governing reason and expected user experience"), §32 (simulated activation governance) and §53 (readiness classes shown) |
| 2 | Confirmed? | **CONFIRMED as a literal conflict.** It is partly mitigated in the source itself: ARC-00 §11.2 lists "Disabled UI Concepts" (LIC-0393, LIC-0394) and §11.1 allows "Order Validity / Time in Force" only for activated types (LIC-0382), which presupposes that some disabled concepts may be referred to. Whether a non-actionable, explained control counts as "hiding" is NOT_STATED_IN_SOURCE |
| 3 | Affected | Every product, especially Exchange and RWA (production-gated), Pay beyond baseline and gated Spot order types; staff capability-activation workbenches |
| 4 | Regulatory / operational | Showing a gated capability as available could amount to holding out (R6-Q1, for external audiences). An internal explained-disabled state does not activate anything, but it must never be actionable (LIC-0236: locked routes not publicly documented) |
| 5 | Options | (a) Hide literally in every client-facing context. Staff and admin capability views show state as **data** (four-state records), not as disabled product controls. (b) A visible, non-actionable, explained disabled state, after a recorded interpretation or controlled clarification of item 1. (c) Synthetic-only scenario visibility inside an enforced internal boundary, with the production-equivalent client view hiding the feature |
| 6 | Recommendation (**PROPOSED**) | (a) as the default now, because it is the only option consistent with the literal rule. Pursue (b) only through a recorded interpretation by the approval authority below; until then no visible-disabled product control is designed as accepted |
| 7 | Approval authority | Owner, plus architecture review; a master clarification needs governance (ARC-00 change control LIC-0571; joint promotion LIC-0568) |
| 8 | Dependencies | OD-UXM-18; C-10 (UI-01…04, V2-SHELL-01 labels); C-13; C-15 |
| 9 | Negative-test implications | Disabled feature never actionable; API refuses (`FEATURE_DISABLED`, LIC-0235); no client route to a hidden feature; a demo persona switch cannot reveal it |
| 10 | If unresolved | C-13 disabled-state design and C-14 component states cannot be finalised. V2-SHELL-01's visible "production-gated" labels (C-01 N-01) remain an unreconciled precedent |

### N.2 Item 9: "Frontend must not calculate final ledger balances" (LIC-0434)

| # | Element | Finding |
|---|---|---|
| 1 | Sources | ARC-00 §12.3 item 9 (L1443), ledger rules (LIC-0337…0351), ARC-01 CHT-0047 ("ledger-based records backed by custodian records") vs mandate §50 (balances, ledger entries, financial consistency) and OD-UXM-13 (in-memory / browser-local persistence) |
| 2 | Confirmed? | **CONFIRMED if** the synthetic ledger computes balances in browser code. **Not a conflict if** a separate synthetic service plays the ledger role and UI components only display its results (INFERRED) |
| 3 | Affected | Every money-moving experience, all five products; finance, treasury and reconciliation workbenches |
| 4 | Regulatory / operational | A browser-computed balance shown as "the balance" would model exactly the anti-pattern the rule prohibits. Synthetic figures must never be represented as genuine financial records (mandate §52) |
| 5 | Options | (a) A separate synthetic service boundary (a process or worker outside UI components) owning balances, with double-entry, idempotency and reversal invariants; UI displays only. (b) Pre-computed deterministic fixtures, with no runtime calculation in UI. (c) Seek a controlled clarification that synthetic, non-authoritative balances are outside item 9 |
| 6 | Recommendation (**PROPOSED**) | (a), with (b) for static scenarios. Whether a boundary *inside the browser bundle* satisfies the rule is an interpretation the approval authority must record. This report does **not** find any synthetic boundary compliant |
| 7 | Approval authority | Architecture review plus owner (OD-UXM-18, OD-UXM-13) |
| 8 | Dependencies | C-08 (calculation registry), C-15, DEC-015 (balance states and custody), OD-UXM-12 |
| 9 | Negative tests | No UI component computes a final balance; ledger invariants hold (debits = credits, LIC-0339; trial balance zero, LIC-0347); displayed balance equals the synthetic ledger's |
| 10 | If unresolved | C-15 architecture cannot be accepted; any Wave 01 simulation core risks building a non-compliant pattern |

### N.3 Item 14: "Frontend must not rely on client-side clock for expiry" (LIC-0439)

| # | Element | Finding |
|---|---|---|
| 1 | Sources | ARC-00 §12.3 item 14 (L1448), §10.6 item 14 (LIC-0322), §12.2 item 14 (LIC-0424); ARC-01 §19 item 23, §9.5 rule 2 (CHT-0070) vs mandate §50 "Simulated time", §64A.F "Simulated time advancement", §51 |
| 2 | Confirmed? | **CONFIRMED if** simulated time is advanced by browser code and drives quote expiry. **Not a conflict if** scenario time is held by an authoritative synthetic clock service and the UI only displays it (INFERRED) |
| 3 | Affected | OTC/RFQ and Spot quotes, Pay payment expiry, Travel Rule and approval deadlines, cut-offs |
| 4 | Regulatory / operational | Expiry acceptance after expiry is prohibited (LIC-0202). Synthetic time must never be confused with real UTC in evidence (mandate §52) |
| 5 | Options | (a) A synthetic authoritative clock in the simulation service; UI countdowns derived from it. (b) Real server time only; no time advancement. (c) Clarification that synthetic scenario time is outside item 14 |
| 6 | Recommendation (**PROPOSED**) | (a), with every displayed time labelled as synthetic scenario time. Not found compliant here; interpretation required |
| 7 | Authority | Architecture review plus owner (OD-UXM-18) |
| 8 | Dependencies | C-08 (cut-offs, calendars; RV-05 meanings preserved), C-13, C-15 |
| 9 | Negative tests | Changing the device clock does not change any expiry or acceptance outcome; accepting after synthetic expiry is refused |
| 10 | If unresolved | Time-dependent journeys (quotes, payment expiry, cut-offs) cannot be finalised |

### N.4 The other §12.3 items

| Item | Assessment |
|---|---|
| 2, 3, 4, 6, 10 | Mandatory display rules. **No conflict**; they shape C-13 states |
| 5 | No conflict; it needs an idempotent synthetic command handler (C-15) |
| 7 | No conflict; persona switching must not expose settings to client personas (mandate §9: "Demo role switching must be clearly separate from genuine authentication") |
| 8 | No conflict; synthetic credentials only |
| 11, 12 | No conflict; terminology |
| 13 | **Open (F08).** The rule says depth must not be clickable for execution. ARC-00 §20.1 marks "Execute against displayed depth" as "BUILD behind a product gate / AVAILABLE" in non-production (LIC-0517), and ARC-01 §10.2C likewise (CHT-0086). **PROPOSED:** keep depth non-clickable in all programme UI until the owner records an interpretation (stricter reading) |

The previously proposed separate synthetic service boundary (OD-UXM-18 option (a)) is evaluated **as an option only**. No compliance determination is made. OD-UXM-18 is **not** approved. No synthetic engine is designed or implemented by this task.

---

## O. Exchange and public representation conflicts

### O.1 N-02: Role Matrix §27 vs the build-authorised securities Exchange

**Source facts (VERIFIED):**
- Role Matrix v1.3 §27 (L1110): "The following permissions must not exist in MVP." The list includes `ENABLE_MATCHING_ENGINE` (L1116) and `ENABLE_PUBLIC_EXCHANGE_TRADING` (L1118).
- Rule 1 (L1171): "These permissions must not exist in any environment, including local development."
- The v1.3 additions name MB-specific forms (`ENABLE_MB_SPOT_INTERNAL_MATCHING`, `CALL_EXCHANGE_DOMAIN_FROM_MB_CONTEXT`, `EXECUTE_MB_ORDER_ON_EXCHANGE_MATCHING_ENGINE`) without qualifying the originals.

**ARC-00 position:**
- Exchange order book and matching engine are build-authorised in the securities domain only (LIC-0403, LIC-0404, LIC-0487, LIC-0489, LIC-0527).
- ARC-00 assigns an "MB-boundary, not securities Exchange" compatibility meaning to the **feature flags** `feature_matching_engine` and `feature_public_exchange_trading` (LIC-0223: "Not the securities Exchange") and to the `exchange.*` identifiers (LIC-0240, LIC-0241).
- ARC-00 does **not** address Role Matrix permission codes.
- A permission never activates a capability (LIC-0541).

**Distinctions kept:**
- MB execution is external routing (P1–P3).
- Securities matching is EXO-01.
- Build-time authorisation (LIC-0008) ≠ synthetic demonstration (LIC-0179) ≠ external demonstration (LIC-0053, fails closed) ≠ production trading (LIC-0487, disabled).

**Assessment:** **PARTIALLY_VERIFIED.** The literal tension exists, and it sits **inside the Role Matrix**: its "in MVP" lead-in conflicts with rule 1's "any environment" (F13). ARC-00 supports, by analogy only, reading the unqualified codes as MB-boundary prohibitions; analogy is not resolution.
- Full Role Matrix extraction: C-03e.
- Permission adjudication: C-04.
- **OD-UXM-19 stays OPEN.** No permission is created or reinterpreted.

### O.2 N-03: Mandate D-3 and the Exchange carve-outs

**What the current source explicitly permits (VERIFIED):**
- Building and testing AIX Exchange securities-domain software against synthetic instruments in DEV/TEST/UAT/DEMO (§8.1 item 5, LIC-0179).
- An Exchange order book and matching engine in the securities domain (§12.1 items 1–2, LIC-0403, LIC-0404).
- The §8A item 5 class E row is now production-only (L903, record LIC-0213 context).

**What remains prohibited:**
- Securities tokens through the MB route in every environment (LIC-0177, LIC-0464).
- Live production securities trading (LIC-0178).
- An MB order book or matching engine permanently (LIC-0403, LIC-0404).
- Algorithmic stablecoins and MYR pairs "where currently prohibited" (LIC-0184, LIC-0187; the qualifier is not an approval).

**Does the v1.6 wording address the original conflict?** It addresses the four text locations D-3 names (STATE-006 C-5 (a)–(c)). The DOC-ALIGN-001 acceptance (`06-acceptance.md` L27) states D-3 is "delivered in substance by Doc 00 v1.6; recording `D-3` as closed is left to the owner's own decision record" (VERIFIED).

**Is there a formal D-3 resolution record?** **No.** None was found in `DECISION_LOG.md`, STATE-006 or any task record searched.

**Residual items D-3 did not name (INFERRED):**
- the §8 lead-in "must not be developed or activated unless separately approved…" (F09);
- ARC-01 §22 items 6 and 8 (F03);
- Role Matrix §27 (N-02).

**Assessment:** **VERIFIED.** The text was amended; closure is not recorded. **OD-UXM-21 stays OPEN.** The next checkpoint is an owner decision record (see OD-UXM-26 for the residual wording).

### O.3 N-04: Independent software and licensing representations

**Distinctions (VERIFIED from source):**
- **Independently developed software.** "The software itself is not a licensed financial institution and holds no regulatory licence; owning, acquiring or licensing it confers no operating authority" (LIC-0019; CHT-0008).
- **Intended regulatory operating model.** A "reference regulatory design assumption" for the reference operator (LIC-0022; CHT-0009).
- **A separately licensed entity.** A buyer/operator "may hold its own licences, but that must be established independently" (LIC-0020).
- **Actual operating authorisation.** Not established by any document; D-1 and D-2 open.
- **External demonstration.** Exchange/RWA externally fails closed (LIC-0053); ordinary commercial discussion "must not imply operating authority" (LIC-0024).
- **Public-facing licence claims.** "'AIX' inside a product name … is a product name; 'AIX' in a licence … statement refers to the reference operator" (LIC-0023).

**Assessment:** **PARTIALLY_VERIFIED.** C-01's claim that master text "describes a licence position" remains true. v1.6 now frames that position explicitly as the reference operator's design assumption, which reduces but does not remove the representation risk. `CURRENT_STATE.md` §1 still reads "Labuan FSA **Money Broking + PSO** platform" without that framing (observation; not editable here). **Mandate D-1 and OD-UXM-22 stay OPEN.**

**Source-backed wording principles (PROPOSED; not final copy):**
1. Describe the software as independently developed and holding no licence (LIC-0019).
2. Never attribute an approval to the software, its owner or a buyer (LIC-0019, LIC-0569).
3. Where a licence position is mentioned, attribute it to the reference operator **and** label it a design assumption (LIC-0022).
4. Use product names without implying permission (LIC-0006, LIC-0061).
5. Never describe LFSA-DMB-2025 as in force before 1 January 2027 (LIC-0547).
6. Never assert the scope of any Exchange approval (LIC-0476).
7. Mark every demonstration output as a demonstration (mandate §52).

**Affected surfaces:** public website, About, product pages, legal pages, risk disclosures (CHT-0169 lists a Risk Disclosure Statement deliverable), client onboarding (agreements, consent: CHT-0104), security descriptions, product availability statements, and external demonstration material.

**Provisional options:** (a) neutral independent-software copy reviewed by compliance before Wave 02 (OD-UXM-22, PROPOSED); (b) defer all licence-related copy until D-1 is decided.

### O.4 External demonstration, public naming and exposure

| Item | Source fact (VERIFIED within C-03a scope) | Status |
|---|---|---|
| R6-Q1 | External DEMO exposure of Exchange and RWA fails closed; internal controlled demo permitted (LIC-0053, LIC-0562; CHT-0177) | OPEN; Y-4 confirmed (§U) |
| R1-Q3 | Public product naming held (LIC-0553) | OPEN; Y-5 confirmed |
| IMP-02 exposure | Not in ARC-00/ARC-01. ARC-00 requires perimeter analysis and closure of pre-auth findings before internet exposure (LIC-0564 gate 10; LIC-0482; LIC-0524 "not internet-exposed") | IMP-02 itself not read (C-06) |
| Audience restriction | DEMO is for "named audiences" (LIC-0043, CHT-0171); "internal" vs "external" is NOT_STATED_IN_SOURCE | OD-UXM-02/04 |
| Hosting | Public hosted checkout is DISABLED for exposure (LIC-0524); no hosting rule for the demo itself | OD-UXM-04 |
| Environment separation | No non-production state propagates to production (LIC-0050) | Binding |
| Required approvals | Promotion is maker-checker-approved (LIC-0050, LIC-0542); external Exchange/RWA demo needs R6-Q1 answered (LIC-0053) | — |
| Access control | A presentation toggle is not a control: UI hiding is not a control (LIC-0536); IR-09 requires an enforced boundary | Binding interpretation of IR-09 confirmed by source |

**Outstanding source discovery:** IMP-02 README, DEC-010 (full), System Rules §30 item 35. Being able to build or plan a synthetic feature does **not** establish permission to expose it externally (LIC-0008 vs LIC-0053). No external service was opened, nothing was deployed, and no exposure restriction was relaxed.

---

## P. Travel Rule and financial-crime requirements

**Travel Rule** (ARC-00 §10.4 LIC-0289…0303; §5.3 item 7 LIC-0105; §12.2 item 8 LIC-0419; §12.4 item 15 LIC-0446; §16 parameters LIC-0507; ARC-01 CHT-0024, 0077, 0092, 0101, 0161, 0165, 0167, 0188):

| Topic | Source statement | Gap (not invented) |
|---|---|---|
| Inbound / outbound | "Digital asset transfers must support Travel Rule data capture" (LIC-0289); deposits pass wallet screening disposition (LIC-0286) | Direction-specific rules **NOT_STATED_IN_SOURCE** |
| Originator information | "must be stored where applicable" (LIC-0290) | Fields and "applicable" criteria NOT_STATED_IN_SOURCE |
| Beneficiary information | "must be stored where applicable" (LIC-0291) | Same |
| Counterparty VASP | Data stored where applicable (LIC-0293); due diligence where applicable (LIC-0301) | **VASP directory owner not stated** (OD-UXM-11 preserved) |
| Self-hosted wallets | "handling must be defined" (LIC-0300); `self_hosted_wallet_handling = required` | Handling rule NOT_STATED_IN_SOURCE |
| Screening | Wallet screening status recorded (LIC-0277); deposit wallet screening disposition (LIC-0287); tainted funds/mixer → quarantine or review (LIC-0288) | Provider: blockchain analytics vendor "to be selected" (CHT-0147) |
| Missing / incomplete data | Transfer must not proceed (LIC-0294); block where required (LIC-0303) | "Required" data set NOT_STATED_IN_SOURCE |
| Exceptions | "Travel Rule exceptions must be recorded" (LIC-0297) | Approval path NOT_STATED_IN_SOURCE |
| Sunrise issue | "handling must be defined" (LIC-0302) | Undefined |
| Timing | "Post-facto … must not be the intended design" (LIC-0295) | — |
| Record retention / audit | "audit-ready" (LIC-0296); retention years `to_be_defined` (LIC-0507) | Retention period NOT_STATED_IN_SOURCE |
| Compliance decisions | Compliance Officer reviews Travel Rule data (CHT-0092); decisions record user, date, reason, evidence (LIC-0280) | — |
| Regulatory reporting | Not Travel-Rule-specific; STR and threshold reporting exist (LIC-0285, LIC-0286) | — |
| Sensitive data | Protected as sensitive (LIC-0298); encrypted at rest (LIC-0446); backend protects (LIC-0419) | Masking per role → C-04 |
| Threshold | "must be configured before production" (LIC-0299); `travel_rule_threshold = to_be_defined` | **No value; none invented** (OD-UXM-10) |
| External providers | No Travel Rule messaging provider is named in either master | C-09 |
| AI review | AI-generated Travel Rule logic must be reviewed by the Compliance Officer/MLRO (CHT-0188) | MLRO unnamed (CHT-0134) |

**Other financial-crime controls:**
- CDD and EDD (LIC-0274, LIC-0275);
- PEP and sanctions status (LIC-0276);
- compliance case on suspicion (LIC-0278);
- freeze and suspend (LIC-0279 context, LIC-0280);
- AML check before booking and withdrawal (LIC-0281);
- transaction monitoring (LIC-0282);
- risk-based refresh (LIC-0283);
- re-screening on list update (LIC-0284 context);
- STR/regulatory filing (LIC-0285);
- threshold reporting (LIC-0286);
- sanctioned-country blocking (LIC-0267);
- risk profile before approval (LIC-0263).

The cited guidelines are the Labuan FSA "Guidelines on Travel Rule for Labuan Digital Financial Services" and "Guidelines on AML/CFT/CPF and TFS for Labuan Key Reporting Institutions" (LIC-0055). Both are **cited, not verified**: C-02a must read them. Nothing here assumes that the Travel Rule is implemented (Y-11: not implemented).

**Verification route:**
- C-02a — the guideline texts;
- C-03b — SRS CMP/OPS requirements;
- C-03c — System Rules incl. §30 item 3;
- C-03d — WF-17 states;
- C-06 — AML-01, WLT-01, VASP ownership;
- C-07 — fields;
- C-08 — thresholds and rules;
- C-09 — VASPs and providers;
- C-16 — tests.

Interface design does not resolve any of these gaps.


### P.R1 Travel Rule and §16 parameter tensions (R1, RV-04a)

ARC-00 states the same controls conditionally in §10.4 and unconditionally in the §16 developer parameters. The original extraction recorded only the conditional form; NR-022 claimed that distinct parameter values were recorded separately, but two were not.

| Control | §10.4 (conditional) | §16 parameter (unqualified) | Records | Status |
|---|---|---|---|---|
| Counterparty VASP due diligence | item 13, L1160: "must be required where applicable" | L1963 `counterparty_vasp_dd_required = true` | LIC-0301 (flagged); LIC-0573 (new) | Unresolved; C03A-F10 extended; OD-UXM-26 |
| Blocking a transfer on missing data | item 15, L1162: "must block transfer where required"; item 6, L1153: "must not proceed if required Travel Rule data is missing" | L1964 `travel_rule_block_on_missing_data = true` | LIC-0303 (flagged), LIC-0294; LIC-0574 (new, P42) | Unresolved; C03A-F10 extended; OD-UXM-26 |
| Source of funds | §10.2 item 9, L1101: "where required" | L1925 `source_of_funds_required = true` | LIC-0265 (split, RV-07), LIC-0506 | C03A-F10 (original finding) |
| Source of wealth | §10.2 item 10, L1102: "where required" | L1926 `source_of_wealth_required = conditional` | LIC-0575 (new, split from LIC-0265), LIC-0506 | Consistent (no tension) |

R1 searched every parameter in L1902–1999 for a prose counterpart in ARC-00 (method: remediation evidence §I). No other parameter lacked one. Nothing here supplies a Travel Rule threshold, a mandatory field set, a retention period or an exception permission, and nothing interprets the regulation (C-02a). The VASP directory owner remains unstated (OD-UXM-11).

---

## Q. Financial and operational requirements

| Domain | Source requirements |
|---|---|
| Client asset ownership | Legal entity owns the relationship and never holds balances (LIC-0075); subaccounts inherit ownership (LIC-0076); balances live in the ledger (CHT-0112) |
| Account / ledger separation | Client account, ledger account and user account separate (LIC-0443); client and company funds separate (LIC-0334, LIC-0444); bank-level segregation reflected in the ledger (CHT-0053) |
| Fiat and digital-asset balances | Digital-asset balances are ledger records backed by custodian records (CHT-0047) |
| Available / reserved / restricted funds | ARC-00: pending, available and frozen balances separated (LIC-0342). ARC-01: posting states pending, held, cleared, settled, failed, reversed, disputed (CHT-0065); pre-funded holds (CHT-0063). "Reserved" and "restricted" are **mandate terms, not stated in the masters** |
| Safeguarding | Safeguarding account required; no use of client money for AIX costs (CHT-0053, CHT-0055); A2-Q1/A2-Q2 before subaccounts carry client money (LIC-0080) |
| Settlement | Sequencing must create no AIX exposure (CHT-0059); DvP where available; evidence for completion (CHT-0066); failed settlement escalated (LIC-0330) |
| Fees and charges | Disclosed brokerage fee only for MB (LIC-0091); recorded separately (LIC-0094); Pay and RWA fee models unresolved (LIC-0483, R5-Q2) |
| Reconciliation | Payment and settlement reconciled (LIC-0333); client-money daily (LIC-0335); three-way where LP execution is involved (LIC-0336), parties defined by ARC-01 (CHT-0067); custodian daily (CHT-0049); ledger, bank statement and settlement records (CHT-0054) |
| External liquidity | Firm/secured LP leg before an executable quote (LIC-0097); no fallback pricing (LIC-0146) |
| Financial reporting | Ledger reports exportable (LIC-0344); ledger, transaction, settlement and management reports (CHT-0082); statement generation (CHT-0024, CHT-0081) |
| Approval of financial transactions | Withdrawal reviewed (LIC-0327); settlement completion requires permission (LIC-0331); high-risk settlement maker-checker (LIC-0332 context); ledger reversal needs a checker (LIC-0363) |
| Financial corrections | Reversal entries only, never deletion (LIC-0154, LIC-0341); linked to trade, LP reference and reason (LIC-0351) |
| Auditability | Immutable postings (LIC-0343); evidence ≥ 6 years for order/trade records (LIC-0149, CHT-0110) |
| Numerical precision | "Asset precision and rounding policy must be defined" (LIC-0345); FX rounding to be defined (CHT-0070) |
| Financial finality | Final credit only after confirmed receipt where otherwise exposure arises (CHT-0061); on-chain confirmation threshold to be configured (LIC-0349) |

**Calculations actually stated.** No operational formula is provided by either source.

| Calculation | Source | Inputs → output | Precision / rate | Unresolved | Owner |
|---|---|---|---|---|---|
| Disclosed brokerage fee | LIC-0091, LIC-0103 (§5.1 item 10) | Trade → fee | Not stated | Fee rate and basis | C-08 |
| Double-entry balance (debits = credits) | LIC-0339 | Postings → zero difference | — | — | C-08 |
| System trial balance nets to zero | LIC-0347 | All postings → 0 | — | — | C-08 |
| Slippage recording | LIC-0141, LIC-0156 | Quote vs fill → difference recorded, not carried by AIX | Not stated | Tolerance (`to_be_defined`) | C-08 |
| Price deviation limit check | LIC-0368, LIC-0161 | Snapshot vs execution → within or outside limit | — | Limit value | C-08 |
| FX conversion | CHT-0070…0075, LIC-0346 | Rate source, timestamp (server UTC), validity window, fee → converted amount | Rounding to be defined | Source, window, rounding, tolerance | C-08 |
| Sufficient funds | LIC-0147 | Available balance vs order → allow or block | — | — | C-08 |
| Three-way reconciliation difference | CHT-0067 | LP execution, custodian/bank movement, ledger → breaks | — | Tolerances | C-08 |
| Transaction limits | LIC-0268 | Per-trade and daily totals → allow or block | — | Values `to_be_defined` | C-08 |

No numerical threshold, limit, fee rate or settlement schedule is invented. Full specifications remain with C-08.

---

## R. Document, data and operational lifecycle implications

| Topic | Source-level implication |
|---|---|
| Documents and evidence | Trade confirmation (LIC-0318); statements (CHT-0024); settlement proof (LIC-0329); compliance decision evidence (LIC-0280); client agreement / consent module required (CHT-0104, CHT-0193); documentation deliverables incl. Client Agreement/Terms of Business, Risk Disclosure Statement, Best Execution Policy, Data Protection and Retention Policy, DPIA, Incident Response Runbook, Regulatory Reporting SOP, Vendor DD Pack (CHT-0169). Existence of these documents is **UNVERIFIED** |
| Client and financial records | No deletion of financial records or audit logs (LIC-0441); soft delete where required (LIC-0440); unique references and timestamps (LIC-0442) |
| Internal approvals | Approval decisions stored (LIC-0445); checker decisions logged (LIC-0365) |
| Data classification / privacy | PII/KYC/Travel Rule encrypted at rest (LIC-0446); sensitive PII read access logged (LIC-0358); PDPA risk named (CHT-0165, not sourced); data residency confirmed before production (LIC-0457) |
| Retention and deletion | Execution evidence ≥ 6 years (LIC-0149); audit retention years to be configured (LIC-0357); AML retention to be defined (LIC-0507); records retention/archival module required (CHT-0193) |
| Reporting | Compliance, ledger, transaction, settlement and management reports (CHT-0082); regulatory reporting module (CHT-0101) |
| Audit logs | Append-only, tamper-evident, searchable by authorised staff (LIC-0355, LIC-0356) |
| Historical reconstruction | Every routing decision reconstructable (LIC-0131); historical records not silently rewritten (LIC-0066) |
| Change management | Charter change control (CHT-0141); flag changes audited and maker-checker (LIC-0231, LIC-0232); production changes by migration (LIC-0449) |
| Operational resilience | RPO ≤ 15 min, RTO ≤ 1 h, 99.9% (planning targets, CHT-0144); BCP/DR module (CHT-0104); DR/backup restore test before go-live (CHT-0181) |
| Incident management | Incident log (CHT-0082); incident response process (CHT-0145); custody incident handling (CHT-0058) |
| Recovery | Reversal paths (LIC-0351); failed settlement → void, re-quote, reversal or exception (CHT-0064) |
| Suspension | Suspended client cannot trade, deposit or withdraw (LIC-0261); compliance freeze/suspend (LIC-0279 context) |
| Offboarding / wind-down | **NOT_STATED_IN_SOURCE** as a lifecycle in either master. Custody exit plan required (CHT-0058); vendor exit plans (CHT-0148). Account closure, controlled asset return and product discontinuation come from the mandate (§44, §64A.F), not these masters |

**Mandate §64A applicability (source-level only; RV-05 preserved).** The masters support these §64A.F terms with these anchors:
- **imports and exports:** ledger reports exportable (LIC-0344); settlement report export (CHT-0094); bank statement import (CHT-0058);
- **business days:** "daily" reconciliation (LIC-0335); "seven days prior" notification (LIC-0168), where calendar vs business days is NOT_STATED_IN_SOURCE; "normal trading hours" undefined (LIC-0119);
- **contractual fees:** admin manages fee rules (CHT-0097); fee engine (LIC-0481); fee configuration change may need a checker (LIC-0362);
- **interrupted sessions:** session timeout (CHT-0145); WebSocket reconnect < 5 s (CHT-0144);
- **cut-offs, calendars and public holidays:** NOT_STATED_IN_SOURCE;
- **controlled asset return:** custody exit plan (CHT-0058) only.

These terms keep their full mandate meaning across all applicable contexts (RV-05; 06-acceptance §8). Verification stays with C-07/C-08 and C-17. C-03a does not produce the document-lifecycle, external-stakeholder or operational specifications.

---

## S. Build, demonstration and production classification

**Source terminology is preserved** (ARC-00 §20 legend: BUILD / NO BUILD; AVAILABLE / DISABLED; APPROVED SCOPE / PENDING / UNRESOLVED / PROHIBITED; ENABLED / DISABLED / NOT BUILT / PROHIBITED_PERMANENT). Its mapping to the programme stages is **INFERRED**:

| Programme stage | ARC-00 / ARC-01 basis | What the source establishes |
|---|---|---|
| Requirements discovery | ARC-00 §1.A (LIC-0008) | Permitted for every capability, including gated ones |
| Architecture design | LIC-0008, CHT-0014 | Permitted except NO BUILD items (P1–P19, P37) |
| Development / build | §20 "BUILD" (LIC-0513…0528); ARC-01 §6.4 (CHT-0036) | Authorised for BUILD items; but "No database design, API design or implementation … until … downstream masters … are accepted" (LIC-0510); "no coding before reviewed blueprint" (CHT-0133) |
| Internal synthetic demonstration | §1.E DEMO (LIC-0043, LIC-0044); "AVAILABLE (mock/synthetic non-live only)" | Permitted for BUILD items with synthetic data; never real execution (LIC-0045…0049) |
| External demonstration | LIC-0053 | Exchange/RWA **fail closed** (R6-Q1). Other capabilities: NOT_STATED_IN_SOURCE beyond the exposure gates (LIC-0564 gate 10) |
| Integration testing | TEST (LIC-0043) | Mock/synthetic; sandbox integrations only (LIC-0049, LIC-0454) |
| UAT | UAT (LIC-0043) | Mock/synthetic only |
| Production readiness | §24 go-live gates (LIC-0564); ARC-01 §26.5 (CHT-0181), §24 (CHT-0166…0168) | Twelve gates plus eight technical gates; none met by this programme |
| Production activation | §21 (LIC-0530…0538) | 14 conditions; affirmative; maker-checker |
| Live operation | Stage F/G (STATE-006 §7) | Outside the repository's authority |

**Record counts by readiness profile:**

| Register | R-PERM | R-OOS | R-GATED | R-APPR | R-CTRL | R-UI | R-GOV | R-INFO | C-PROG |
|---|---|---|---|---|---|---|---|---|---|
| ARC-00 (572) | 72 | 12 | 32 | 17 | 329 | 49 | 43 | 18 | — |
| ARC-01 (197) | 13 | 4 | 18 | 23 | 66 | 1 | 18 | 9 | 45 |

The counts are recomputed in the evidence record (`03-evidence.md`).

The distinctions are kept:
- authorised build ≠ accepted architecture (e.g. EXO-01 has no blueprint);
- accepted architecture ≠ accepted implementation;
- none of these ≠ regulatory approval ≠ operational readiness ≠ production activation.

No runtime guard, licence lock, capability gate or production setting was changed.


**R1 environment correction (RV-03).** The original registers applied the R-CTRL default "Every environment (controls are never environment-relaxed, §21A rule 7)" to records whose source wording is scoped to production readiness, production activation, PRODUCTION operations, non-production or DEMO. §21A rule 7 forbids relaxing or bypassing a control; it does not make every production gate apply in every environment. R1 inspected 87 records (84 keyword candidates, 64 ARC-00 and 20 ARC-01, plus 3 found by a broader follow-up search; method in the remediation evidence §H) against their source wording: 47 environment fields were corrected, 38 were retained, and 2 (LIC-0128, LIC-0135) left unchanged because the F08 tension is unresolved (OD-UXM-18). The disposition matrix is in [05-remediation-evidence.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md) §H. *R1, RV-10: LIC-0510 (ARC-00 §17) says "should" and is now RECOMMENDED, so the "Development / build" row above quotes a recommendation, not a prohibition.*

**R2 environment assessment (R2-F01, R2-F02, R2-F03).** R2 assessed every one of the 775 records individually against its cited source lines and recorded the result in [C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](../registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md) (one row per record). Result: 691 VERIFIED_RETAIN, 72 CORRECTED, 12 UNRESOLVED_SOURCE_CONFLICT, 0 NOT_STATED_IN_SOURCE as a whole-record disposition (partial NOT_STATED_IN_SOURCE elements are stated inside corrected values). Three rules were applied throughout: a production-activation requirement does not by itself prohibit non-production work; a non-production allowance never relaxes a universal control; and a gated capability is not described as a control "operational before production activation" unless the source says so. LIC-0216 (§8A F3) is restored to every environment (§12A L1510, L1516; §21A rules 2 and 5), with the synthetic-instrument classification (L1518, LIC-0465) recorded as a separate carve-out. The F08 records carry one uniform marker (§T).

---

## T. Cross-document and intra-document conflicts (recorded, not resolved)

**Authority applies by domain:** ARC-00 owns licence scope (Charter §6 "must follow" ARC-00, CHT-0028; ARC-00 §17 "Charter must use this v1.6 licence scope as its accepted base", LIC-0508). The two are jointly authoritative (LIC-0001). This report chooses neither: every item needs a controlled master revision or an owner decision (OD-UXM-26). Blocker codes: **P** planning, **A** architecture acceptance, **I** implementation, **E** external demonstration, **C** public copy.

| ID | Sev. (proposed) | Conflict (exact references) | Confirmed? | Affected | UX / architecture | Regulatory / financial | Blocks | Options | Recommendation (PROPOSED) | Authority | Resolution task |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | MEDIUM | ARC-01 §13 L1073 "Binance / Approved LP"; §20.1 L1370 "Binance or approved LP to be confirmed"; §21 item 5 L1410; §23 L1468, L1479 (CHT-0121, 0147, 0151, 0165) **vs** ARC-00 §7 L610, §7.5 L737, §7A L803 "No named provider appears … none is approved" (LIC-0117, 0158, 0166) | Confirmed (cross-document) | Spot, OTC; LQD-01, VND; Ops; external LPs | Demo must use generic providers | Naming a provider makes "a commercial selection into a governance fact" (LIC-0166) | C, A (venue screens) | (a) Charter wording revision; (b) treat ARC-00 as governing licence scope | (b) now for planning; (a) via OD-UXM-26 | Owner (joint master change control) | Controlled master clarification |
| F02 | MEDIUM | ARC-01 §21 item 9 L1414 "not operate internal matching engine **in MVP**"; §22 item 5 L1439 "not allowed **in MVP**" (CHT-0153, 0157) **vs** ARC-00 §7.7, §1.D.4 permanent, every environment (LIC-0035, 0162) and ARC-01 §6.3, §10.2A (CHT-0033, 0083) | Confirmed (cross and intra) | Spot, OTC | None if the permanent reading is applied | A weaker phrase could be misread as time-limited | A (if misread) | Revise ARC-01 §21/§22 | Apply the permanent prohibition; revise via OD-UXM-26 | Owner | Same |
| F03 | LOW | ARC-01 §22 items 6, 8 "MYR trading pairs are disabled", "Algorithmic stablecoins are disabled" (CHT-0158) **vs** ARC-00 §8.1 items 10, 13, §20.6 "where currently prohibited" (LIC-0184, 0187, 0529) and ARC-01 §6.5/§10.2B | Confirmed | Spot, OTC; AST-01 | Asset and pair registries must use the ARC-00 wording | Root `CLAUDE.md` §3: keep the qualifiers exactly; do not widen or narrow | P (registry wording) | Revise §22 wording | Use ARC-00 wording; revise via OD-UXM-26 | Owner | Same |
| F04 | LOW | ARC-01 §22 item 10 "Self-custody wallet is disabled unless separately approved" (CHT-0160) **vs** ARC-00 §20.6 NO BUILD, no path (LIC-0529), PRODUCT-SCOPE class (LIC-0107) | Confirmed (conditionality differs) | Custody | — | — | None now | Align wording | Treat as PRODUCT-SCOPE (needs a new owner scope decision and licence-scope revision) | Owner | Same |
| F05 | LOW | ARC-01 §10.2C item 21 "Executable price target request — remains disabled" under "Production-gated … build authorised" (CHT-0087) **vs** ARC-00 §9.2 STANDING / PROHIBITED_PERMANENT (LIC-0224), §8.1 item 17 (LIC-0191); ARC-00 §10.6 item 18 permits an alert-only PTR (LIC-0324) | Confirmed (classification differs) | Spot | Alert-only PTR permitted; executable PTR never | — | P | Align classification | Treat executable PTR as STANDING per ARC-00 | Owner | Same |
| F06 | LOW | ARC-01 §6.1 item 3 "Brokered quote-and-confirm flow" and §14 flow, not marked superseded (CHT-0030, 0122) **vs** ARC-00 §7.3, §10.1 item 6, §10.6 item 1 (Model A) and ARC-00 §15 "Superseded by §7.3" (LIC-0129, 0253, 0314) | Confirmed (stale) | Spot | Spot journeys follow Model A; quote-and-confirm for OTC | — | P (C-05, C-12) | Annotate ARC-01 §14 | Follow ARC-00 Model A | Owner | Same |
| F07 | INFO | ARC-00 §1.E DEMO "unless the applicable environment design explicitly permits otherwise" (LIC-0043) **vs** ARC-01 §26.1 DEMO "Mock / synthetic / non-live only" (CHT-0171) | Confirmed (difference) | All | Programme follows the stricter ARC-01 reading (INFERRED) | — | None | — | Apply the stricter reading | Owner | Same |
| F08 | MEDIUM | ARC-00 §7.2 L641, §7.4 item 3, §10.6 item 13, §12.3 item 13 "non-executable and non-clickable" (LIC-0128, 0135, 0321, 0438) **vs** ARC-00 §20.1 L2142 "BUILD behind a product gate / AVAILABLE" (LIC-0517); ARC-01 §10.2C item 20 (CHT-0086) | Confirmed (intra and cross; environment scope of "DISABLED" unclear) | Spot; MKD-01, OMS-01 | Whether synthetic UI may show click-to-trade | R3-Q2b open | A (C-13) | (a) non-clickable everywhere; (b) gated in non-prod only | (a) until an interpretation is recorded (appended to OD-UXM-18) | Owner plus architecture | OD-UXM-18 |
| F09 | LOW | ARC-00 §8 lead-in "must not be developed or activated unless separately approved by management and regulator" (LIC-0172) **vs** STANDING/PRODUCT-SCOPE classes with no approval path (LIC-0107, 0162) | Confirmed (intra-ARC-00) | All | — | Could be misread as an approval path for standing items | None | Wording revision | Standing classes govern | Owner | OD-UXM-26 |
| F10 | LOW | ARC-00 §10.2 item 9 "Source of funds … where required" (LIC-0265) **vs** §16 `source_of_funds_required = true` (LIC-0506); ARC-01 §8 rule 4 (CHT-0042) | Confirmed (intra) | Onboarding | Field conditionality (C-07) | — | P (C-07) | — | C-07 records both; owner clarifies | Owner/compliance | C-07, OD-UXM-26 |
| F11 | INFO | Stale references: ARC-00 §17 "Charter v1.5" (LIC-0509); §25.1 v1.5-era targets (LIC-0565); §18 Sonnet "not yet" (LIC-0511); ARC-01 §16.2 milestone statuses (CHT-0136); ARC-01 §28 model roles vs STATE-004 (CHT-0185, 0186); DEC-013 clause 3 "thirteen" conditions vs 14 in ARC-00 v1.6 §21 | Confirmed | Governance | — | — | None | — | Record only | Owner | C-18 inventory (R2-F04) |
| F12 | MEDIUM | ARC-01 approval authorities unnamed or outstanding: roles "To be named" (CHT-0134) incl. Product Owner "user journey approval"; RACI "before development starts" (CHT-0138), not located; six sign-offs outstanding (CHT-0140); "formal approval" authority not named (CHT-0141); MLRO review of AI-generated licence-gate/Travel Rule logic (CHT-0188); **vs** ARC-00 "management and regulatory approval confirmation" (LIC-0234) | Confirmed (both silent on named holders) | Programme acceptance chain; all journeys | Who approves programme journeys and licence-gate logic | — | A (C-12, C-15) | — | Decision OD-UXM-25 | Owner | OD-UXM-25 |
| F13 | INFO | Role Matrix §27 lead-in "must not exist in MVP" vs rule 1 "any environment" (supporting evidence for N-02) | Confirmed (intra Role Matrix) | Exchange permissions | — | — | A (Exchange) | — | Carry to C-03e | Owner | C-03e, OD-UXM-19 |
| F14 | INFO | ARC-01 §15.0 item 3: session handovers live in `00_project_state/` (CHT-0125) vs programme handover at `docs/04_ui/ux-master/HANDOVER.md` (GA-04R) | Confirmed (difference) | Governance | — | — | None | — | Record only | Owner | C-18 |
| F18 | LOW | ARC-01 §20.3 "confirm whether LFSA notification or approval is required" (CHT-0149) vs §29 `outsourcing_cloud_regulatory_notification = required` (CHT-0192) | Confirmed (intra-ARC-01) | Vendors | — | Regulatory | None | — | C-02a | Owner/compliance | C-02a |

**Other observations (findings with no conflict):**
- **F15 (INFO):** records written before PR #28 still say GOV-001 publication is pending (`CURRENT_STATE.md` §8; DOCUMENT_REGISTER §4c, UI README and programme README markers). Not editable by C-03a.
- **F16 (INFO):** `feature_public_market_pair_listing` appears only in the ARC-00 §9.2 value list (L1006), not in the class table (L993–999).
- **F17 (INFO):** ARC-01 §12A.6 lists SUR-01 both as extending into the Exchange domain and as an MB-domain module barred from calling EXO-01 (boundary detail for C-06).
- **F19 (LOW):** ARC-01 §15.3 (no coding before a reviewed blueprint), §16.2 (budget/timeline approved before implementation) and §28.5 (MLRO review) do not say whether they apply to frontend-only synthetic implementation waves → OD-UXM-24.

**Counts:**
- **cross-document:** F01–F08, F12 (9);
- **intra-ARC-00:** F08, F09, F10;
- **intra-ARC-01:** F18 (and F02's intra element);
- **stale references:** F11.


**R1 extensions of existing findings (RV-04; recorded, not resolved; no new finding IDs):**

| Finding | R1 extension | Records flagged | Decision |
|---|---|---|---|
| F04 | ARC-01 §9.1 L434 "AIX self-custody is blocked unless separately approved" (CHT-0044) also carries the approval-path wording (RV-04d) | CHT-0044 | OD-UXM-26 (via F04) |
| F05 | **Intra-ARC-00 tension (RV-04b).** §9.2 L996 classes `feature_executable_price_target_request` STANDING / `PROHIBITED_PERMANENT` in every environment; §11.2 L1331–1334 lists "Executable price target request" under "Disabled pending order-type activation (§11B) — not licence locks"; §8A row 17 (L915) is class B "VALID BUT REWORDED", with order-type activation governed by §11B. Consequences: trading-experience design must not present executable PTR as a future order type or as a licence lock until resolved; product gating (C-06) and acceptance-test planning (C-16) must record both readings; alert-only PTR (LIC-0324) is unaffected. Executable PTR is **not** authorised by this record | LIC-0224, LIC-0394 | OD-UXM-26 (R1 append) |
| F10 | **Travel Rule parameters (RV-04a)**: §16 L1963 and L1964 are unqualified where §10.4 items 13 and 15 are conditional (§P.R1) | LIC-0301, LIC-0303, LIC-0506, LIC-0573, LIC-0574 | OD-UXM-26 (R1 append) |
| F17 | ARC-00 also lists SUR-01 among the MB-domain modules that may not call the Exchange order book or matching engine (§12E.4 L1696) while §25 L2415 says SUR-01 "Extends to the Exchange domain" (RV-04c) | LIC-0490 | C-06 boundary detail (unchanged) |
| F08 | **R2 (R2-F03) uniform marker.** Every record asserting the depth-execution restriction now carries the same environment value ("UNRESOLVED (C03A-F08; OD-UXM-18) … no non-production exception is inferred"), the same activation value (PRODUCTION DISABLED until R3-Q2b in every reading) and `Finding: C03A-F08`. LP depth display is distinct from Exchange depth (LIC-0488, LIC-0527: securities domain, build-unlocked) and is not affected | LIC-0128, 0135, 0217, 0321, 0393, 0438, 0517, 0556; CHT-0086; depth element only: LIC-0159, 0320, 0397; CHT-0162 | OD-UXM-18 (OPEN; not resolved) |
| F05 | **R2 population sweep.** The executable-PTR tension also applies to LIC-0191 (§8.1 item 17), LIC-0394 (§11.2 item 9) and CHT-0087 (ARC-01 §10.2C) | LIC-0191, LIC-0394, CHT-0087 | OD-UXM-26 (OPEN) |
| RV-05 | **R2 (R2-F05).** CHT-0159 environment stated per part: (a) MB route disabled in every environment; (b) live trading disabled in PRODUCTION with an unresolved unlocking condition; (c) synthetic non-production build/test authorised | CHT-0159 | OD-UXM-26 scope extended (OPEN) |

**R1, RV-05:** CHT-0159 (ARC-01 §22 constraint 9) is no longer marked as restating ARC-00 §8.1 item 5. ARC-01 says production securities-token trading is disabled "unless separately approved"; ARC-00 holds it locked "pending R4-Q2, R1-Q1b and the §21 gate". The relationship is now CROSS-DOC and the difference is unresolved. No authorisation path is created.

---

## U. Prior finding reassessment

| Finding | Original claim | Current source evidence (C-03a) | Assessment | Sev. (proposed) | Affected records | Remaining gap | Proposed resolution / owner |
|---|---|---|---|---|---|---|---|
| Y-4 | R6-Q1 blocks external demo of Exchange/RWA | LIC-0053, LIC-0562; CHT-0177 | **VERIFIED** | HIGH | as cited | Regulatory view | C-02a, C-15; OD-UXM-02 |
| Y-5 | R1-Q3 public naming | LIC-0553; CHT-0005…0007 | **VERIFIED** | MED | LIC-0063, 0553 | — | OD-UXM-03 |
| Y-6 | Module Index §17.3 omits qualifiers | ARC-00 qualifiers VERIFIED (LIC-0184, 0187); Module Index not read | **PARTIALLY_VERIFIED** | LOW | LIC-0184, 0187 | Module Index §17.3 (C-03f / C-06) | Use ARC-00 wording (and F03) |
| Y-9 | DEC-015 not accepted | ARC-01 §9.3 makes custody/safeguarding a blocking dependency (CHT-0058); DECISION_LOG has no DEC-015 heading | **VERIFIED** | HIGH | CHT-0043…0075 | Accepted architecture | OD-UXM-08 |
| Y-11 | Travel Rule not implemented; no VASP owner; threshold undefined | Threshold `to_be_defined` (LIC-0299, 0507); VASP owner not stated; implementation not assessed | **PARTIALLY_VERIFIED** (source part) | HIGH | LIC-0289…0303 | Implementation (C-06) | OD-UXM-10, -11 |
| Y-12 | 35 undefined policy values | ARC-00 §16 eleven `to_be_defined` (LIC-0507); ARC-01 FX/settlement `to_be_defined` (CHT-0075); System Rules §30 not read | **PARTIALLY_VERIFIED** | HIGH | LIC-0161, 0507; CHT-0068, 0075 | System Rules §30 (C-03c) | IR-08; OD-UXM-12 |
| Y-14 | Internet exposure prohibited | ARC-00 gate 10 (LIC-0564); checkout not internet-exposed (LIC-0524); IMP-02 not read | **PARTIALLY_VERIFIED** | HIGH | as cited | IMP-02 (C-06) | OD-UXM-04 |
| Y-15 | WF-30 conversion may exceed PSO baseline | R5-Q1/R5-Q2 open (LIC-0560); conversion "where applicable" is a Pay target (LIC-0481); WF Map not read | **PARTIALLY_VERIFIED** | MED | LIC-0481, 0523 | WF-30 (C-03d) | C-02a, C-08 |
| Y-16 | Newer DMB guideline | Temporal rule VERIFIED (LIC-0547); newer version UNVERIFIED | **PARTIALLY_VERIFIED** | MED | LIC-0547…0549 | Primary source | C-02a |
| Y-18 | Masters 07–11 stale and unread | ARC-00 §25.1 "CAN WAIT" (LIC-0565); ARC-01 lists them as deliverables (CHT-0169) | **VERIFIED** (still unread) | MED | — | C-03f | C-03f |
| Y-1, Y-2, Y-3, Y-7, Y-8, Y-10, Y-13, Y-17 | — | Outside the two sources | **Not reassessed** | — | — | — | Unchanged |
| IR-01 | Mandatory sources not fully read | ARC-00 and ARC-01 now read in full (§E) | **PARTIALLY_REMEDIATED (ARC-00/ARC-01 portion)**; not closed | — | — | Masters 02–11, blueprints, UI docs | C-03b…f, C-06, C-10 |
| IR-07 | Decision register lacks attributes | C-03a supplies source positions for 13 entries (§V) | **PARTIALLY_REMEDIATED** (unchanged label) | — | — | C-18 | C-03b…f, C-18 |
| IR-08 | Placeholders never satisfy controls | Supported: "a provision establishes only what it says" (LIC-0060); `to_be_defined` values; regulatory assumptions never implicit (CHT-0126) | **VERIFIED** (supported by source) | — | — | — | C-08, C-15 |
| IR-09 | Enforced boundary needed | Supported: "fails closed" (LIC-0053); UI hiding is not a control (LIC-0536) | **VERIFIED** | — | — | — | C-15 |
| N-01 | §12.3 item 1 literal conflict; items 9 and 14 inferred design conflicts, conditional on a browser-side synthetic ledger or clock (R1, RV-06) | §N | **VERIFIED** | HIGH (proposed) | LIC-0426, 0434, 0439, 0438 | Interpretation | OD-UXM-18 |
| N-02 | Role Matrix §27 vs EXO-01 | §O.1 | **PARTIALLY_VERIFIED** | MED | LIC-0223, 0240, 0403, 0404 | C-03e, C-04 | OD-UXM-19 |
| N-03 | D-3 open despite v1.6 carve-outs | §O.2 | **VERIFIED** | MED | LIC-0177…0179, 0184, 0187, 0403, 0404 | Owner record | OD-UXM-21 |
| N-04 | D-1 open; licence position described | §O.3 | **PARTIALLY_VERIFIED** (v1.6 mitigates) | MED | LIC-0019…0024; CHT-0008, 0009 | D-1 | OD-UXM-22 |
| N-06 | `EXCHANGE_TRADER` not a defined role | ARC-00 §21A rule 3 uses "Exchange Trader" illustratively (LIC-0541) | **Consistent** with N-06 | LOW | LIC-0541 | — | C-03e |
| N-09 | Temporal rule | LIC-0547 | **VERIFIED** | — | LIC-0547 | — | Wave 02 copy |
| N-10 | STATE-004 model rule | ARC-01 §28 gives different model roles (CHT-0185, 0186); ARC-00 §18 stale (LIC-0511) | **VERIFIED and extended** (F11) | — | — | — | OD-UXM-23 |
| N-15 | Design not blocked by approval; external demo fail-closed | LIC-0008, LIC-0053 | **VERIFIED** | — | — | — | — |
| GOV-001 carry-forwards F02, F04, F05, F06, RV-05, RV-09, R2-F04 | — | Not affected by C-03a, except RV-05 (meanings preserved, §R) | **Unchanged** | — | — | — | As recorded |

**Authoritative `OPEN_FINDINGS.md` is not changed**, and no entry is closed. Programme findings stay distinct from it.

---

## V. Owner decisions and missing inputs

**Register state:** all 23 IDs (OD-UXM-01…23) retained. OD-UXM-01 resolved by evidence; 22 OPEN; 0 approved. **No status changed.** Source-backed notes are appended to the register's status log.

| Decision | Source references verified | New supporting requirements | Additional missing information / dependencies | Assumption still supported? | Next checkpoint |
|---|---|---|---|---|---|
| OD-UXM-02 | ARC-00 §1.E rule 6, §23 R6-Q1: VERIFIED | LIC-0053, 0562; CHT-0177 | "External" vs "internal" audience undefined | Yes; option (a) remains the only source-consistent option | C-02a, then owner/compliance |
| OD-UXM-03 | §23 R1-Q3: VERIFIED | LIC-0553, 0063, 0065; CHT-0006 (adds three prohibited Spot names) | — | Yes | C-02a; Wave 02 copy |
| OD-UXM-04 | Not in ARC-00/ARC-01 (IMP-02) | LIC-0043 ("named audiences"), 0524, 0564 gate 10 | IMP-02 not read | Yes | C-06 / C-15 |
| OD-UXM-08 | ARC-01 §9 is a blocking dependency: VERIFIED | CHT-0043…0075 | Custodian account model, banking partner, DvP model all to be defined before SRS | Yes; strengthened | DEC-015 Round-4 (separate) |
| OD-UXM-10 | ARC-00 §10.4 rule 11 and §16: VERIFIED | LIC-0289…0303, 0507 | Guideline text unread | Yes | C-02a |
| OD-UXM-11 | VASP data and DD in ARC-00 §10.4 | LIC-0293, 0301 | Masters silent on owner | Yes | C-06 |
| OD-UXM-12 | Undefined values VERIFIED in ARC-00 §7.5, §16; ARC-01 §9.4/§9.5/§29 | LIC-0161, 0507; CHT-0068, 0075 | System Rules §30 | Yes | C-03c, C-08 |
| OD-UXM-13 | Tied to §12.3 item 9 | LIC-0434 | — | Yes ("never server" vs item 9 still needs an interpretation) | With OD-UXM-18 |
| OD-UXM-18 | §12.3 items 1, 9, 14 VERIFIED; item 13 added (F08) | LIC-0426…0439, 0229, 0536, 0517 | Interpretation | Option (a) remains an option only | Architecture review plus owner before C-13/C-15 finalisation |
| OD-UXM-19 | Role Matrix §27 VERIFIED (supporting) | LIC-0223, 0240, 0241, 0541 | Role Matrix full read (C-03e) | Yes | C-03e, C-04 |
| OD-UXM-21 | Existing position supplied: ARC-00 v1.6 §8.1 items 5, 10, 13; §12.1 items 1–2; DOC-ALIGN-001 L27 | LIC-0177…0179, 0184, 0187, 0403, 0404 | Owner closure record | Yes | Owner decision record |
| OD-UXM-22 | ARC-00 §1.C; ARC-01 §3: VERIFIED | LIC-0019…0024; CHT-0008, 0009 | D-1 | Yes | Owner + compliance before Wave 02 |
| OD-UXM-23 | STATE-004 quoted; ARC-01 §28 and ARC-00 §18 add differing guidance (F11) | CHT-0185, 0186; LIC-0511 | — | Yes; C-03a's Sonnet use is a per-task ruling | Before Wave 01 |
| OD-UXM-05, -06, -07, -09, -14…-17, -20 | Not materially affected by ARC-00/ARC-01, except -06 (route guard; LIC-0245, LIC-0247 "/securities-market/…" backend prefix) and -09 (account hierarchy LIC-0074…0078) | — | — | Unchanged | As recorded |

**New decisions** (proposed IDs; next free number after verifying the register holds exactly 23):

| ID | Subject | Product / module / workflow | Existing position | Missing information and reason required | Options | Recommended (PROPOSED) and rationale | Impact (F / R / T / U / O) | Dependencies | Plan-blk / Impl-blk | Authority | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **OD-UXM-24** | Do ARC-01 delivery gates (§15.3 reviewed blueprint before coding; §16.2 budget and timeline approved before implementation; §16.3 RACI before development; §28.5 MLRO review of AI-generated licence-gate, Travel Rule and feature-flag logic) apply to frontend-only synthetic implementation waves? | All; PRT-01; Waves 01–13 | CHT-0133, 0135, 0137, 0138, 0188; LIC-0510 | Whether a UI-only synthetic implementation is "implementation"/"coding" in these clauses. Required because Wave 01 authorisation would otherwise rest on an unstated reading | (a) They apply in full; (b) they apply to backend modules only and a programme-specific gate replaces them for synthetic UI; (c) partial | (a) until the owner records otherwise, as the stricter reading consistent with GA-04R clause 8 | F: L; R: M (MLRO review); T: M; U: L; O: M (no named roles) | OD-UXM-25; C-06 (18 modules without blueprints) | No / **Yes for Wave 01 authorisation** | Owner | **OPEN** |
| **OD-UXM-25** | Functional approval authorities for programme deliverables: Product Owner "user journey approval", Compliance Officer/MLRO and the "formal approval" authority under ARC-01 §16.5 are unnamed | All; C-12, C-15, C-16 | CHT-0134, 0138, 0140, 0141 | Named role holders or an owner ruling on who acts for them. Required because journey and licence-gate approvals need an authority | (a) Owner acts for all roles in the programme, with a recorded limitation that this is not functional sign-off; (b) name the roles; (c) defer acceptance of affected deliverables | (a) for planning-record acceptance only, recorded as **not** satisfying ARC-01 §16.4 or §24 item 26 | F: L; R: M; T: L; U: M; O: H | OD-UXM-24 | No / Yes for acceptance of journey (C-12) and simulation (C-15) deliverables | Owner | **OPEN** |
| **OD-UXM-26** | Whether to commission a controlled joint ARC-00/ARC-01 wording revision for C-03a findings F01–F06 and F09–F10 (and record D-3 closure) | ARC-00, ARC-01; governance | §T; LIC-0568, LIC-0571 (change control); CHT-0141, 0142 | Owner choice; masters cannot be changed by the programme | (a) Commission a DOC-ALIGN-style revision now; (b) defer; programme planning applies ARC-00 where the domain is licence scope; (c) no change | (b) now, (a) before C-11/C-12 rely on the affected wording | F: L; R: M (F01, F03); T: L; U: L; O: L | OD-UXM-21; C-03b…f may find more | No / No | Owner (joint promotion; review) | **OPEN** |

No recommendation is treated as an approval.

---

## W. Downstream task dependencies

Each record names its future task(s) in field F. The counts below are records allocated per task (a record may name several tasks):

| Task | ARC-00 | ARC-01 | Main inputs from C-03a |
|---|---:|---:|---|
| C-02a regulatory primary sources | 61 | 5 | 10 cited LFSA areas (LIC-0055); LFSA-MB-2024 and LFSA-DMB-2025 paragraphs; Travel Rule and AML guidelines; 20 §23 questions; outsourcing (CHT-0149) |
| C-02b benchmarks | 1 | 0 | Third-party websites are not authority (LIC-0484) |
| C-03b SRS | 2 (+2 sequence refs) | 7 | SRS preconditions in ARC-01 §9 (custody, DvP, FX) |
| C-03c System Rules | 1 (+1) | 0 | §30 undefined values; LIC-RULE references |
| C-03d Workflow Map | (+1) | (+1) | WF-11, WF-17, WF-30…35 vs ARC-00 flows |
| C-03e Role Matrix | (+1) | (+1) | §27 (N-02, F13); user groups (CHT-0091…0098) |
| C-03f masters 07–11 | 1 | 2 | Stack (CHT-0143); Master 08 confirmation |
| C-04 roles / permissions | 30 | 11 | Negative permissions (CHT-0096); Super Admin limits (CHT-0098); self-approval (LIC-0204) |
| C-05 states / transitions | 72 | 18 | Posting states (CHT-0065); RFQ status; venue gates (LIC-0168); asset flow (LIC-0459) |
| C-06 module architecture | 95 | 50 | Module scopes; MIG register; boundary rules |
| C-07 fields / validation | 34 | 3 | RFQ fields (LIC-0305); controlled client type (LIC-0272); SoF conditionality (F10) |
| C-08 rules / calculations | 135 | 37 | §Q calculations; `to_be_defined` values; revenue and inventory rules |
| C-09 documents / stakeholders | 41 | 23 | §R documents; §K stakeholders; vendor controls |
| C-10 UI governance | 11 | 0 | §M frontend register; N-01 |
| C-11 screens | 147 | 40 | Product scopes; terminology; prohibitions |
| C-12 journeys | 33 | 25 | Product flows; success criteria (CHT-0166…0168) |
| C-13 interactions / exceptions | 87 | 13 | Error codes (LIC-0235, LIC-0244); failure handling |
| C-14 design system | 46 | 8 | Terminology; disclaimer (LIC-0395) |
| C-15 simulation | 130 | 35 | Environment rules; N-01; isolation |
| C-16 acceptance tests | 33 | 16 | Test and negative intents in every record |
| C-17 reverse audit | 12 | 15 | Verification of these registries |
| C-18 consolidation | 12 | 33 | Decisions; inventory of documents that may need updates (R2-F04) |

The approved dependency union and the §6 order are unchanged. No task is reordered. **C-03b is the next intended task**, subject to C-03a independent review, owner acceptance, publication and a separate owner authorisation.

**A-to-Z scope preservation (instruction §35):** no mandate requirement is removed.
- Every coverage category in instruction §35 remains in scope.
- Where these masters are silent (for example offboarding, account closure, controlled asset return, DSAR, complaints), the mandate still governs planning scope and later sources (SRS, Workflow Map WF-21, WF-22, WF-27) are to be read by C-03b and C-03d.
- Additional experiences discovered in the sources:
  - client statement download (CHT-0091);
  - trade confirmation download;
  - client agreement and consent capture (CHT-0104);
  - incident log (CHT-0082);
  - venue onboarding gates with the seven-day LFSA notification (LIC-0168, LIC-0169);
  - capability activation administration against 14 conditions (LIC-0531);
  - asset classification workflow (LIC-0459);
  - vendor due diligence (CHT-0148);
  - AI governance controls (CHT-0187…0190).
- The V2 shell is not the limit of the future platform.

---

## X. Forward and reverse traceability results

**Forward (per source unit):**
- Each registry ends with a ledger of every heading-delimited unit: 121 units for ARC-00 (120 headings plus front matter) and 106 for ARC-01. Each unit lists its requirement records, non-requirement units and structural lines.
- **Unclassified content lines: 0 in both.**
- Each record names its responsible future task(s). Unresolved interpretations are recorded in field F ("Open question"): 42 ARC-00 records and 22 ARC-01 records.

**Reverse (per record):**
- **source exists and wording matches:** 769/769 quotations verified inside the cited lines (R1 re-check after remediation: 775/775);
- **qualifiers preserved:** reproduced in the quotations;
- **no record exceeds its source:** extensions are labelled INFERRED (section D, profiles) or PROPOSED (tests);
- **unresolved values:** marked, never fabricated;
- **future task:** 769/769 (after R1: 775/775).

Tables, definitions, qualifications, code-block parameter lists and diagrams were included. Neither source has footnotes or appendices.

**Limitation:** the reverse audit was performed by the extracting session. It is a self-check, **not** an independent review (STATE-006 §14; master §62).

---

## Y. Coverage metrics and limitations

| Measure | ARC-00 | ARC-01 |
|---|---:|---:|
| Total source lines | 2,491 | 1,958 |
| Headings (sections and subsections) | 120 | 105 |
| Tables (separator rows) | 49 | 17 |
| Appendices | 0 | 0 |
| Heading-delimited source units (R1, RV-09) | 121 | 106 |
| Records plus non-requirement units (formerly "source units requiring assessment") | 612 | 213 |
| Records plus non-requirement units read / classified | 612 / 612 | 213 / 213 |
| Structural lines | 198 | 138 |
| Atomic requirement records (source locations, not unique obligations) | 578 | 197 |
| — primary or refining (de-duplicated within each document; not unique platform obligations) | 480 | 142 |
| — restatements | 98 | 55 |
| Explicit prohibitions (records classified PROHIBITED) | 207 | 40 |
| Conditional requirements | 85 | 35 |
| Mandatory / recommended / informational | 262 / 2 / 22 | 100 / 2 / 20 |
| Records with a regulatory reference or dependency (original values; method not reproducible, RV-11) | 75 | 12 |
| Source conflicts identified (records flagging; original values, not recomputed by R1) | 6 | 17 |
| Records with unresolved questions (original values, not recomputed by R1) | 42 | 22 |
| Non-requirement units | 34 | 16 |

**Counting method.**
- **R1 (RV-09) terms.** A *heading-delimited source unit* is a forward-ledger row (121 / 106). *Records plus non-requirement units* (612 / 213 after R1; formerly called "source units") is a different count. *Atomic requirement records* count source locations; restatements are included, so the total is not the number of unique platform obligations. *Mechanically verified quotations* are script checks; semantic verification is a reviewer judgement (§R1).
- "Restatements" are records marked `RESTATES:`.
- The material-obligation count is the primary-or-refining count. It is a de-duplication **within** each document; cross-document duplicates are counted in §I.
- Historical C-01 counts were not used as denominators.
- Values are recomputed by script from the registries (see `03-evidence.md`).

The ARC-00 class counts changed slightly when §12.3 items 11 and 12 and the two §11.1 permitted terms were split into separate records. All figures above are after the split.

**Distinguished coverage types:**
- **Source-reading coverage:** 100% of lines of both documents.
- **Requirement-extraction coverage:** every material obligation in both documents has a record (self-assessed).
- **Traceability coverage:** forward 100% of units; reverse 100% of records.
- **Source verification:** quotations verified, but the regulations the sources cite are **not** verified.
- **Requirement acceptance:** 0 (nothing accepted).
- **Implementation coverage:** not assessed (0 claimed).

No overall platform completeness is reported.

**Limitations:**
1. The self-check is not independent.
2. Governance reads were partly sectioned (§E.2).
3. List-grouping in some records (§F item 1).
4. INFERRED experience implications are discovery aids, not specifications.
5. Hosted GitHub facts are relayed, not reproduced.
6. Effort is UNVERIFIED.
7. The registries are generated documents; their generator is not stored in the repository (§F item 6).

---

## Z. Validation, final status and handover

**Validation:** reproduced results are recorded in [`03-evidence.md`](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/03-evidence.md) (repository identity, baseline, branch, GA-10, GA-11, source hashes, coverage ledger, ID uniqueness, quote verification, OD-UXM IDs, manifest, mandate structure, preserved sources, links, task metadata, whitespace, path scope, sensitive data, repository integrity). Application tests and the conductor validator were **not run** (not authorised; documentation only).

**Final status:** **REPORTED_COMPLETE within the C-03a source scope / REVIEW_REQUIRED / NOT_ACCEPTED.**
- Wave 00: IN_PROGRESS / NOT_ACCEPTED.
- Programme architecture: NOT_ACCEPTED.
- UXM-01…08: not accepted (none exists).
- Application implementation: NOT_AUTHORISED.

**Handover:** [HANDOVER.md](../HANDOVER.md) is updated so that a fresh session can continue from repository records alone.

**Next steps:**
1. Independent fresh-context review of C-03a. Recommended scope:
   - re-derive the denominators;
   - sample-verify quotations and attributes;
   - verify §N, §O and §T against the sources;
   - check the profile classifications;
   - check the list-grouping choices;
   - confirm that no requirement exceeds its source.
2. Owner acceptance.
3. Separately authorised publication.
4. **C-03b** (SRS), under a separate owner instruction.

This task does not start C-03b, C-02a/b or C-04…C-18.

---

## R1. Remediation round R1 (2026-12-01) — summary

- **Basis:** independent review of `6e77106` (REMEDIATE; [04-review.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md)); owner-authorised bounded remediation ([05-remediation-instruction.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-instruction.md)).
- **What changed:** §L (P41–P55, group index, denominators, filled group test intents), §M rows 9 and 14, §P.R1, §S note, §T extensions, §U N-01 row, §A and §X/§Y wording and counts; both registers (record-level edits marked `R1 (RV-nn)` and six new records LIC-0573…0578). Details: [05-remediation.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation.md); change ledger and validation: [05-remediation-evidence.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-evidence.md).
- **What did not change:** no master, decision, owner approval, regulatory interpretation or source conflict was resolved; the original task records 01–03 are unchanged.
- **Review status:** the corrections are the remediating session's own work and are **not independently reviewed**. The first review checked 527 records semantically in full and 242 long records partially; that coverage is not extended by R1. A fresh-context delta review must inspect every changed and new record, the remaining long records, attributes D–F and the outstanding governance reading (remediation evidence §V).
- **Status:** REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.

---

## R2. Remediation round R2 (2026-12-02) — summary

- **Basis:** independent review R2 of `0828473` (REMEDIATE; 0 BLOCKER, 0 HIGH, 2 MEDIUM, 4 LOW, 5 INFO; [04-review-r2.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review-r2.md)); owner-authorised bounded remediation ([05-remediation-r2-instruction.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-instruction.md)), including the owner's bounded adjudication of R2-F11 for C-03a only.
- **Environment assessment (R2-F01, R2-F02):** all 775 records assessed individually against source; ledger in [C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](../registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md). 691 VERIFIED_RETAIN, 72 CORRECTED, 12 UNRESOLVED_SOURCE_CONFLICT. Register edits are field-level and marked `R2 (R2-Fnn) corrected:`.
- **Other corrections:** F08 uniform marker (R2-F03); LIC-0224, LIC-0205 and LIC-0226 test intents and group mapping (R2-F04, R2-F07); CHT-0159 per-part environment and OD-UXM-26 scope extension (R2-F05); LIC-0169 supporting references L816, L934 and LIC-0168 (R2-F06); CHT-0167/CHT-0168 boundary at ARC-01 L1525 (R2-F08); LIC-0488 normalised text (R2-F09); stale HANDOVER statements (R2-F10).
- **What did not change:** no master, decision, owner approval, regulatory interpretation or source conflict was resolved; OD-UXM-18 and OD-UXM-26 remain OPEN; task records 01–05 of rounds 0 and R1 are unchanged.
- **Review status:** the R2 corrections are the remediating session's own work and are **not independently reviewed**. Details, change ledger, validations and the continuation ledger for the next review: [05-remediation-r2.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2.md), [05-remediation-r2-evidence.md](../../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/05-remediation-r2-evidence.md).
- **Status:** REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.
