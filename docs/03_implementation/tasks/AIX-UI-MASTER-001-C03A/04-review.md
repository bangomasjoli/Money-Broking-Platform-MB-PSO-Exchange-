# 04 Review — AIX-UI-MASTER-001-C03A (independent review of `6e77106`)

> **Provenance header (added at preservation by remediation round R1, 2026-12-01; not part of the review).** Preservation does not constitute owner acceptance of the review, of C-03a or of anything the review recommends.

| Item | Value |
|---|---|
| Reviewed implementation | `6e77106ed6f3a60a37243376d303beda509acb55` (branch `docs/AIX-UI-MASTER-001-C03A`; parent `2b582da67798fe21d6ae80b03fd29c6b7323101a`) |
| Reviewer model and effort (as declared in the review, §A) | Claude Opus 5.5 (`claude-opus-5-5`); High requested; actual effort **UNVERIFIED** |
| Independence (as declared in §A) | New conversation; no C-03a session context or scratchpad accessed. Different model from the implementer (Sonnet 5.5) but the same model family and vendor: **not** model-family or organisational independence |
| Verdict | **REMEDIATE** — findings C03A-RV-01…RV-12: 0 BLOCKER, 0 HIGH, 4 MEDIUM, 4 LOW, 4 INFO (programme IDs `AIX-UI-MASTER-001-C03A-RV-01…RV-12`) |
| Review **instruction** SHA-256 (owner-stated; not the review output) | `35834c104849dc33d4128651e1bbc11136e9659dab8e27996fb3ea649875b1ee` (39,619 bytes, 1,423 lines, per review §B) |
| Review **output** as received, SHA-256 | `c86397e65b63d6cb1e9fe77ce0350c6f084146ec68b277ce37747d2256933d87` — 44,161 bytes, 573 newline characters (574 lines; no trailing newline); matches the owner-stated checksum and size |
| Owner-supplied source | A local file supplied by the owner on 2026-12-01 and read with the owner's authorisation; copied byte-for-byte into the R1 session scratchpad (`cmp` identical) |
| Source fidelity limitation | The owner-stated checksum matches the file received. Whether that file is byte-identical to the reviewer session's original output is **UNVERIFIED**; it was not independently established |
| Completeness (VERIFIED by R1) | Sections A–Z and AA–AH present, each once and in order (34); findings C03A-RV-01…RV-12 present |
| Preservation method | The review text is reproduced below between the two HTML comment markers, unchanged except the two redactions listed. Line endings LF; no trailing newline was added to the review text itself |
| Redactions (tasks README: no machine-specific absolute paths) | **REDACTED-1** (review §B, first bullet) and **REDACTED-2** (review §AH, last bullet): each replaced a machine-specific absolute session-scratchpad path of the reviewer's session. The removed paths are not reproduced here. No other change |
| Preserved-block SHA-256 | `4dcc96b65f107e426cb2e896e57bd3220bcd58cb11a231690b88a2fdfdb86989` — SHA-256 of the exact bytes between the line after `<!-- BEGIN PRESERVED REVIEW -->` and the newline before `<!-- END PRESERVED REVIEW -->` (that newline excluded). Because of the redactions it differs from the as-received checksum; it is **not** an independently verified checksum of the original review |
| Discrepancies noticed in the historical review | Not corrected here; recorded in [05-remediation-evidence.md](05-remediation-evidence.md) §C |

<!-- BEGIN PRESERVED REVIEW -->
Written for: the project owner, and as the governance record to be preserved verbatim at `docs/03_implementation/tasks/AIX-UI-MASTER-001-C03A/04-review.md` at a separately authorised checkpoint.

# AIX-UI-MASTER-001-C03A — Independent Requirements and Source-Coverage Review

**Reviewed commit:** `6e77106ed6f3a60a37243376d303beda509acb55`
**Verdict:** **REMEDIATE** (see §AE)
**Evidence labels:** VERIFIED (inspected or reproduced in this session) · REPORTED (stated by the C-03a records, not reproduced) · INFERRED · PROPOSED · UNVERIFIED

---

## A. Model, effort and independence declaration

| Item | Declaration |
|---|---|
| Model | Claude Opus 5.5 (`claude-opus-5-5`), as stated by the session environment |
| Effort | High was requested. The actual effort is **UNVERIFIED** (not observable). |
| Session | A new conversation. No earlier turns and no C-03a session context are present. |
| Context independence | Yes. The C-03a scratchpad, data files and generator were not accessed. |
| Model independence | Different model from the implementer (Sonnet 5.5). It is the same model family and vendor, so this is **not** model-family or organisational independence. |
| Governance interpretation | STATE-004 assigns architecture, security and compliance review to Opus, so this selection is consistent. It is a per-task selection and does not amend STATE-004 or resolve OD-UXM-23. |
| Automatically loaded instructions and memory | The user-level `~/.claude/CLAUDE.md` (accuracy protocol), the repository root `CLAUDE.md`, and the user's auto-memory index. The index includes AIX project summaries, one of them about the DOC-001 review. **Memory was not used as a source. No memory was created or changed.** |
| Execution limits | Read-only. No network, fetch, sub-agents or parallel writers. Scripts were written to the session scratchpad only. |

## B. GA-11 review instruction provenance

- The instruction as received is saved at `[REDACTED-1: machine-specific session scratchpad path]`.
- SHA-256 `35834c104849dc33d4128651e1bbc11136e9659dab8e27996fb3ea649875b1ee`; 39,619 bytes; 1,423 lines; 45 numbered sections; 34 report headings (A–AH).
- **Owner-confirmed in session.** Byte-level fidelity to the original is **UNVERIFIED**. No repository file was created for the instruction.
- **The original C-03a execution instruction was not supplied.** Its checksum (`f1884209…a49d`, 47,514 bytes, 1,663 lines, 45 sections) is REPORTED in `02-implementation-report.md` §2, `03-evidence.md` §1 and the commit message.
- **Consequence:** instruction-conformance can be checked only against the task plan, the repository records and this mandate. **Complete instruction-conformance verification is not claimed.**

## C. Repository preflight (VERIFIED locally; remote not contacted)

| Check | Result |
|---|---|
| Toplevel | `~/AIX-Full-Compliance` |
| Origin (fetch and push) | `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git` |
| Branch / HEAD | `docs/AIX-UI-MASTER-001-C03A` / `6e77106…` |
| Parent | `2b582da67798…` (single parent) |
| Commits beyond baseline | 1 (`rev-list --count` = 1); the baseline is an ancestor |
| Working tree / stash | clean / 0 |
| Local `main` = cached `origin/main` | `2b582da…` = `2b582da…` |
| `origin/HEAD` | symbolic → `refs/remotes/origin/main` |
| Branch upstream | none (not pushed; consistent with the "Not pushed" statement in the commit) |

All of this is local Git state. Whether the remote matches was not checked.

## D. Exact reviewed commit and changed-path scope (VERIFIED)

`git diff --name-status 2b582da 6e77106` gives 12 paths: 8 added and 4 modified (PROGRAMME_STATUS, HANDOVER, OWNER_DECISION_REGISTER, FINDINGS_REGISTER and CONTINUATION_ROADMAP are the five living records). The paths are exactly the twelve authorised in mandate §9. Diff size: **12 files, +10,628 / −49**, which matches the report.

| Record | Removed lines | Assessment |
|---|---|---|
| OWNER_DECISION_REGISTER, FINDINGS_REGISTER, CONTINUATION_ROADMAP | Only `baseline_commit: 9ac9bd9` → `2b582da` in front matter; otherwise one appended block each | Otherwise append-only. The front-matter edit is assessed under GA-04R in RV-08. |
| PROGRAMME_STATUS, HANDOVER | Status rows and next-step text superseded by the GOV-001 merge and C-03a | Permitted: clause 2 allows these files to be updated. No accepted status was misrepresented. |

## E. Governance and primary source authority

**Primary sources (VERIFIED):**

| | ARC-00 | ARC-01 |
|---|---|---|
| Path | `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` | `docs/01_masters/01_Project_Charter_v1.6.md` |
| SHA-256 | `a82ee5a4…f0b32a` | `15ad9db1…46778f` |
| Blob at 2b582da = at 6e77106 = `hash-object` | `5eccca7e…2f38` | `f5da635e…010d` |
| Lines / bytes | 2,491 / 164,449 | 1,958 / 84,318 |
| Front-matter status | v1.6 APPROVED | v1.6 APPROVED |
| History | single commit `def108b` (DOC-ALIGN-001) | same |

- **Authority.** DOCUMENT_REGISTER rows ARC-00 and ARC-01, with the note "promoted jointly to v1.6 (DOC-ALIGN-001). Neither is authoritative alone" (VERIFIED by targeted read).
- **D-3 status.** DOC-ALIGN-001 `06-acceptance.md` L27 leaves "recording D-3 as closed … to the owner's own decision record" (VERIFIED).
- **Footnotes and appendices.** Neither source has any (VERIFIED by search).
- **What approval means.** Architecture approval is not implementation approval or regulatory approval: ARC-00 §26 L2478–2489 and ARC-01 §16.4 note L1255.

**Governance applied:** root `CLAUDE.md` §1–§7; STATE-004 (model rule); STATE-006 C-5 and D-1/D-3 (targeted); GA-04R clauses 1–8 read in full from DOC-001 `06-acceptance.md` §6; GA-05 and GA-08…GA-11 dispositions (§5); the GOV-001 merge chain.

**Checkpoint chain (VERIFIED from Git):**

| Commit | Parents |
|---|---|
| `98f7bc5` | `dc79de1` |
| `be6dd2f` | `98f7bc5` |
| `9ac9bd9` (PR #27) | `561f76f`, `be6dd2f` |
| `edebc64` | `9ac9bd9` |
| `39babc0` | `edebc64` |
| `2b582da` (PR #28) | `9ac9bd9`, `39babc0` |

- GA-01…GA-03 changes in `edebc64` are reachable from `2b582da`, so they are effective on local `main` (VERIFIED locally).
- Hosted CI run `46385499249` and ruleset `26356065` are **relayed, not reproduced**. C-03a labelled them correctly as relayed (report §C.3; `03-evidence.md` §2).

**Governing-instruction conflicts:**
1. Root `CLAUDE.md` §2 ("never load very large files whole") against the full-reading requirement. Both C-03a and this review resolved it by sequential reads.
2. GA-04R clause 2's "append" against the front-matter edit (RV-08).

**Unresolved summary discrepancy (F15):** `CURRENT_STATE.md` §8 still says GOV-001 publication is pending. C-03a was not authorised to edit it, and this review confirms that.

## F. Independently derived source denominators

Method: my own parser read all 769 records (`### C03A-…` blocks) and all 23 attributes in each, then derived source units from the headings myself.

| Metric | ARC-00 | ARC-01 | Result |
|---|---:|---:|---|
| Source lines | 2,491 | 1,958 | reproduced |
| Heading-delimited units (headings outside code fences, plus front matter) | 121 | 106 | reproduced; equals the ledger rows |
| Requirement records / unique IDs | 572 / 572 | 197 / 197 | reproduced |
| Primary or refining (PRIMARY + RESTATED-BY + REFINED-BY + REFINES + CROSS-DOC) | 475 | 141 | reproduced |
| Restatements (`RESTATES:`) | 97 | 56 | reproduced |
| M / P / C / I / R | 256 / 207 / 83 / 25 / 1 | 100 / 40 / 35 / 20 / 2 | reproduced |
| Non-requirement units | 34 | 16 | reproduced |
| Uncovered non-blank lines | 198 | 138 | reproduced; all structural (headings, rules, table headers and separators, fences, lead-ins) |
| Lines covered **only** by non-requirement units | 384 | 174 | derived here; assessed in §J |

- **Hidden counting assumption.** "Source unit" has two meanings. Report §X and the ledgers use 121/106 heading units; report §Y, registry §3 and `03-evidence.md` §5 use 606/213 (records plus non-requirement units). Both reproduce, but the term is ambiguous (RV-09).
- **769 is not the number of unique platform requirements.** It counts records within two documents, includes 153 restatements, and some records group several obligations (§I). This review does not endorse any count of unique obligations.

**Coverage types, kept distinct:**
- Source reading: 100% of lines (VERIFIED by line assignment).
- Extraction coverage: high, with the gaps in §J and RV-04.
- Traceability: forward 100% of units and reverse 769/769 quotations (VERIFIED).
- Semantic coverage: partial (§AB).
- Acceptance: none. Implementation: not assessed.

## G. ARC-00 extraction coverage

I read ARC-00 in full in nine consecutive ranges (L1–300, 300–644, 645–943, 944–1192, 1193–1457, 1458–1831, 1832–2130, 2131–2491). Each range was compared with every record whose cited lines start in it.

- **Strong points (VERIFIED):**
  - The §1.D.4 permanent prohibitions are extracted individually (LIC-0034…0042).
  - The §1.E environment rules and DEMO rule 1 are split into four records (LIC-0044…0048).
  - §8.1–§8.3 are itemised (LIC-0173…0212). The §8.1 item 5 split into MB-route, production-lock and build carve-out records is accurate (LIC-0177…0179).
  - The "where currently prohibited" qualifiers are reproduced exactly (LIC-0184, LIC-0187, LIC-0529).
  - §12.3 items 1–14 each have their own record (LIC-0426…0439).
  - §21A rules 1–8 are individual records. The §23 questions are individual, except R4 (grouped) and R5/A2 (pairs).
- **Gaps (details in §J and §AC):**
  - The distinct §16 parameter values are swallowed by NR-022 (RV-04a).
  - §9.2 and §11.2 item 9 contradict each other on executable PTR, and neither record flags it (RV-04b).
  - Production-scoped rules are mis-tagged "every environment" (RV-03).
  - Several groupings combine conditions that differ (RV-07).

## H. ARC-01 extraction coverage

I read ARC-01 in full (L1–420, 420–709, 710–1109, 1109–1498, 1498–1958) against all 197 records.

- **Strong points (VERIFIED):**
  - Custody, safeguarding, DvP and FX rules (§9.1–§9.5) are itemised (CHT-0043…0075).
  - Each user group has a record, and the Customer Support negative permissions are separate (CHT-0096).
  - The §16 governance roles, the six sign-offs and the change-control items are extracted (CHT-0134…0142).
  - Additions relative to ARC-00 are marked `REFINES`, not `RESTATES` (CHT-0006, 0040, 0042, 0067, 0181, 0192).
- **Defects:**
  - CHT-0159 is marked `RESTATES` although its approval condition differs from the master it restates (RV-05).
  - Self-custody "blocked unless separately approved" also appears at §9.1 L434 (CHT-0044), which F04 does not cite (RV-04d).

## I. Atomicity and restatement assessment

**Atomicity.**
- **Acceptable:** grouping elements that together satisfy one obligation at one enforcement point:
  - audit-log fields (LIC-0354);
  - allowed-module lists (LIC-0103…0106);
  - architectural scope lists (LIC-0467, 0481, 0488).
- **Problematic:** grouping elements whose conditions, approvals or tests differ (RV-07):

| Record | Distinction lost | Impact | Remediation |
|---|---|---|---|
| LIC-0265 | §10.2 SoF and SoW both "where required", but §16 sets SoF `= true` and SoW `= conditional` (F10 records the SoF part only) | C-07 field conditionality | Split into SoF and SoW records |
| LIC-0416 | Unconditional client-status validation grouped with conditional "AML where required" | C-16 test design | Split |
| LIC-0454 | §12.5 item 11 "real LP keys only after approval" (a production approval gate) is inside a `RESTATES` record | The approval gate is hidden as a restatement | Split item 11 as PRIMARY |
| LIC-0531, LIC-0564, LIC-0168 | 14 activation conditions, 12 go-live gates and 9 venue gates, each with different owners | Per-condition traceability for C-05/C-16 | Not required now; atomise at C-05/C-16 or add sub-IDs |
| LIC-0109, LIC-0526, LIC-0559 | Different gating questions (R1-Q1b, R4-Q1…Q7, R5) | Mitigated: each question is named in the text | None required |

No grouping conceals a permanent prohibition.

**Restatements.**
- 616 primary or refining records and 153 restatements reproduce (§F).
- Restatements are not double-counted as unique obligations (VERIFIED by relationship tag).
- Cross-document differences are mostly flagged: CHT-0153, 0157 (F02); CHT-0158 (F03); CHT-0160 (F04); CHT-0171 (F07).
- **Exception:** CHT-0159 (RV-05).

## J. Forward source coverage audit

All 121 ARC-00 and 106 ARC-01 units were assessed.

**Units with no requirement record**, each with a defensible reason (VERIFIED):

| Source | Units | Reason |
|---|---|---|
| ARC-00 | front matter; H1; Document Control; §1 Purpose; §4 lead-in; §8A sub-tables (NR-014); §10 and §12 headings; §14–§15 superseded diagrams; §18.2/18.3 (covered by LIC-0511's range); §19 historical prompt; §25 lead-in | metadata, headings, superseded or historical material, or covered by an adjacent record's range |
| ARC-01 | 16 analogous units, plus §28.3/28.4 (covered by CHT-0186's range) | same |

**Coverage matrix (summary):**

| Status | Units |
|---|---|
| Confirmed coverage | All remaining units except those below |
| Partial | ARC-00 §16 (NR-022: Travel Rule parameter values not extracted, RV-04a); §9.2/§11.2 (PTR conflict not recorded, RV-04b); §12.5 and §21/§24 (environment attribute wrong, RV-03) |
| Missing | None. No source unit lacks a record or a non-requirement classification. |
| Unresolved interpretation | §12.3 items 1, 9, 13, 14 (OD-UXM-18); Role Matrix §27 (OD-UXM-19); D-3 closure (OD-UXM-21) |

**Zero unclassified lines is not complete coverage:** NR-022 claims "distinct values recorded separately", but `counterparty_vasp_dd_required = true` and `travel_rule_block_on_missing_data = true` (L1963–1964) are not (RV-04a).

## K. Reverse traceability and semantic fidelity audit

**Mechanical (VERIFIED, all 769 records):**
- IDs are unique and contiguous.
- Every record has a source, section and line range within the end of file.
- **769/769 quotations match within the cited lines** after my own normalisation (blockquote, emphasis, backtick and whitespace removed; curly quotes folded). 80 quotations differ only by Markdown markup if markup is preserved.
- All 23 attributes are present in every record, and every record names a future task.
- 189 relative links and anchors resolve, 0 broken (my own checker).

**Semantic:**
- The normalised meaning of all 769 records was compared with the source in section order.
- 499 records with normalised text of 170 characters or less were verified in full.
- 28 long records were inspected in full: LIC-0004, 0109, 0167, 0168, 0320, 0325, 0501–0503, 0507, 0513, 0516, 0523, 0526, 0531, 0559, 0564, 0567; CHT-0011, 0029, 0058, 0068, 0075, 0080, 0147, 0155, 0159, 0171.
- The other 242 long records were verified only in their first 170 characters, plus the trigger and the quotation.

**Findings:**
- No record was found to weaken a binding control, remove a prohibition qualifier or invent a value.
- Inferred implications are labelled (section D says INFERRED; test intents say PROPOSED).
- Defects: RV-03 (environment attribute), RV-04 (missed conflicts), RV-05 (CHT-0159 equivalence), RV-10 (classification inconsistencies).

## L. Registry schema and usability

**Schema.** All mandate §17 attributes exist as fields (VERIFIED). Many hold placeholders:

| Field | Placeholder | ARC-00 | ARC-01 |
|---|---|---:|---:|
| Acceptance intent | "UNRESOLVED — C-16" | 455/572 | 190/197 |
| Negative intent | "UNRESOLVED — C-16", including **149/207** and **37/40** prohibited records | — | — |
| Module | `NOT_STATED_IN_SOURCE` | 271 | 163 |
| Actor | "UNRESOLVED — C-04" | 359 | 128 |
| Confidence | "H" | 566 | 194 |

- The module and actor placeholders are honest deferrals. The deferred negative-test intents for prohibitions are material (RV-02).
- **Environment field.** A profile default tags 46 ARC-00 and 17 ARC-01 records "Every environment (controls are never environment-relaxed, §21A rule 7)" even though the source scopes them to production (RV-03).

**Usability:** navigable by section, ID-searchable, consumable, independently validatable (as this review shows) and extendable. The ~1.7 MB size is not a material defect and no reformatting is recommended.

**Maintainability.** The generator and data files are not in the repository. Byte-identical regeneration cannot be reproduced (RV-11). The registries remain verifiable against the sources.

## M. Prohibitions and product perimeter

**Inventory.** I reconstructed it from the records: 207 + 40 PROHIBITED records, 110 of them non-restatement.

**P1–P40 versus the source:**
- The classes are accurate. STANDING, PRODUCT-SCOPE and GATED are kept separate.
- Qualifiers are exact: "where currently prohibited" (P17, P18), "for digital assets" (P13), "of client assets" (P14). DeFi is limited to "DeFi yield", which is correct to the source.
- The MB and Exchange boundary is correct (P2, P21, P37).

**Omissions that P1–P40 does not cite (RV-01):**
- §8A F2 venue activation before due diligence and the seven-day notification (LIC-0169, LIC-0215);
- the Travel Rule missing-data transfer block (LIC-0294);
- settlement and FX prohibitions (CHT-0061, CHT-0062, CHT-0072);
- market-data redistribution without rights (LIC-0126);
- the rejected, suspended and frozen client prohibitions (LIC-0260…0262);
- LP partial-fill and slippage absorption (LIC-0151, 0152, 0156);
- cross-client data access (LIC-0409);
- Customer Support negative permissions (CHT-0096);
- the continuous executable depth stream (CHT-0162).

In total, 71 ARC-00 and 14 ARC-01 non-restatement prohibited records are not cross-referenced to any P-group. The records exist, so this is an inventory defect, not an extraction loss.

**Negative-test intent:** P14, P15, P20, P27, P33 and P34 have none (RV-02).

**Products.** The four pillars and the securities-market capability are kept separate (report §J; VERIFIED against ARC-00 §2A, §2B, §12B–§12E and §20.1–§20.5). No product is expanded beyond its source.

## N. Actor and stakeholder coverage

Report §K is accurate (VERIFIED against ARC-01 §11 and §16.1 and ARC-00):

| Category | Actors |
|---|---|
| Defined user groups | 7 |
| Governance roles | 9, all "To be named", or "Optional / To be confirmed" for the External Legal/Regulatory Advisor |
| External stakeholders | Labuan FSA, LFSA/MOF, LPs and venues, custodian, bank, vendors, VASPs |
| Not role-defined | issuers, investors, merchants, participants, auditors |

- No permission is granted, and no login is assumed for external stakeholders ("not stated in these sources").
- System actors are deferred to C-03e (correct).

## O. Frontend requirements and N-01

**§12.3 items 1–14** each have their own record (LIC-0426…0439). §11.1–§11.3 are individually extracted (LIC-0372…0395) and the server-authority rules are mapped.

**N-01:**

| Item | My assessment |
|---|---|
| Item 1 ("must hide disabled features") against mandate §42 ("explain the actual governing reason") | **CONFIRMED literal conflict.** ARC-00 §11.2 partly mitigates it by listing "Disabled UI Concepts". |
| Items 9 and 14 | **Inferred design conflicts.** They conflict only if the synthetic ledger or clock runs in browser code. Report §N.2/§N.3 says this correctly, but §A ("conflict literally") and the OD-UXM-18 note ("VERIFIED as literal conflicts") overstate it (RV-06). |

- The separate synthetic service boundary is presented only as an option. OD-UXM-18 is not resolved and no capability gate is weakened (VERIFIED).
- Dependencies on C-10, C-13, C-14 and C-15 are correctly recorded.

**F08 (item 13).**
- §12.3 item 13 is unconditional for any frontend.
- §7.4 item 3 and §10.6 item 13 say "disabled while R3-Q2b unresolved".
- §20.1 says "BUILD behind a product gate / AVAILABLE" outside production (L2142).

So there is a genuine intra-ARC-00 tension. It applies to **LP depth on AIX Spot**. Exchange depth is not "LP depth" (INFERRED). No explicit non-production exception exists for the frontend rule. MEDIUM is justified, and adding it to OD-UXM-18 is adequate.

## P. N-02, N-03 and N-04

**N-02: PARTIALLY_VERIFIED is justified.**
- Role Matrix L1112 says "must not exist in MVP"; L1171 says "must not exist in any environment, including local development". `ENABLE_MATCHING_ENGINE` is at L1116 and `ENABLE_PUBLIC_EXCHANGE_TRADING` at L1118 (VERIFIED).
- ARC-00 gives the MB-boundary meaning to the flags and `exchange.*` identifiers only (L995, L1053, L1055).
- Full extraction is deferred to C-03e and C-04. No permission was created.
- The report cites L1110 for a quote that is at L1112 (immaterial).

**N-03: VERIFIED.**
- The v1.6 carve-outs are present: §8.1 item 5 (L841), §12.1 items 1–2 (L1402–1403), and the L833 note.
- STATE-006 C-5(a) cites item 5 "under the §8.1 lead-in", but D-3's own scope is item 5, §12.1 items 1–2 and items 10 and 13. The lead-in (F09) is therefore correctly described as not named by D-3.
- No closure record exists. A source amendment is not governance closure.

**N-04: PARTIALLY_VERIFIED is justified.**
- ARC-00 L159–163 and ARC-01 L165–173 state that the software is independent and holds no licence.
- Wording that could still be read as a licence claim remains in the reference-operator framing: ARC-01 §1 "AIX Money Broking Platform", §5 item 1, §21 items 1–3; ARC-00 §2.1 and §3. `CURRENT_STATE.md` §1 also remains.
- The wording principles are PROPOSED. No public copy is approved. D-1 and OD-UXM-22 stay OPEN.

## Q. F01, F02, F08 and F12 assessment

**F01 — confirmed; MEDIUM is reasonable.**
- ARC-01 has **five** occurrences across four records: L1073, L1370, L1410, L1468, L1479. The report says "four times" (RV-06).
- The ARC-00 restriction is scoped to "this document" and "the licence-scope baseline" (L610, L737, L803). It is a context-specific restriction meeting a superseded v1.3 assumption.
- This is a material inconsistency that needs controlled clarification. It is not a C-03a defect.
- Provider neutrality is preserved in the planning recommendations.
- ARC-00 itself names the provider at L2080, inside the historical §19 prompt.

**F02 — confirmed.**
- L1414 is an *assumption*; L1439 is a constraint. Both concern MB Spot and OTC client-to-client matching (Model C).
- Materiality is limited: ARC-00 §1.D.4 and §7.7, and ARC-01 §6.3, §10.2A and §16.5 item 13, are unambiguous. MEDIUM is conservative; LOW would be defensible.

**F08 — see §O. MEDIUM is justified.**

**F12 — confirmed.**
- The six §16.4 sign-offs are Project Sponsor, Compliance Officer/MLRO, Principal Officer, Technical Lead, Operations Lead and Finance Lead. All are unnamed.
- The sign-offs apply to "Charter approval before SRS finalisation".
- Whether they apply to source discovery, planning acceptance or synthetic UI is NOT_STATED_IN_SOURCE and is correctly left unresolved.
- MEDIUM is appropriate as a decision gap. It is not an extraction defect.
- OD-UXM-25 option (a) records that owner acceptance is not functional sign-off. Adopting it should not be read as the owner holding Product Owner or MLRO authority.

## R. Complete F01–F19 finding matrix

Type codes: **SC** = authoritative source conflict · **MD** = missing decision · **XD** = extraction defect · **PD** = process deviation.

| ID | Claim (short) | Independent evidence | My assessment | Proposed → assessed | Type | Blocks C-03a acceptance? | Disposition |
|---|---|---|---|---|---|---|---|
| F01 | Charter names a provider | 5 occurrences (§Q) | Confirmed; count wrong | MEDIUM → MEDIUM | SC | No | OD-UXM-26 |
| F02 | "in MVP" on permanent matching prohibitions | L1414, L1439 | Confirmed | MEDIUM → LOW–MEDIUM | SC | No | OD-UXM-26 |
| F03 | MYR and algo-stablecoin qualifiers omitted | L1440, L1442 | Confirmed | LOW → LOW | SC | No | Use ARC-00 wording |
| F04 | Self-custody "unless separately approved" | L1444; also L434 (CHT-0044) not cited | Confirmed; incomplete | LOW → LOW | SC | No | Add L434 |
| F05 | Executable PTR classification | L707 vs ARC-00 §9.2; **ARC-00 §11.2 item 9 also says "not licence locks"** | Confirmed, but also intra-ARC-00 (RV-04b) | LOW → LOW | SC | No (see RV-04) | Extend |
| F06 | Stale quote-and-confirm flow | L278, L1078–1103 | Confirmed | LOW → LOW | SC | No | OD-UXM-26 |
| F07 | DEMO "unless" qualifier | L244 vs L1611 | Confirmed | INFO → INFO | SC | No | Stricter reading |
| F08 | Clickable depth | §O | Confirmed | MEDIUM → MEDIUM | SC | No | OD-UXM-18 |
| F09 | §8 lead-in implies an approval path | L831 (L833 mitigates) | Confirmed | LOW → LOW | SC | No | OD-UXM-26 |
| F10 | SoF "where required" vs `true` | L1101 vs L1925 | Confirmed; incomplete (RV-04a) | LOW → LOW | SC | No | Extend |
| F11 | Stale references | ARC-00 L2041, L2055; DEC-013 "thirteen" at DECISION_LOG L1122 | Confirmed | INFO → INFO | SC | No | C-18 |
| F12 | Unnamed authorities | §Q | Confirmed | MEDIUM → MEDIUM | MD | No | OD-UXM-25 |
| F13 | Role Matrix internal tension | L1112 / L1171 | Confirmed | INFO → INFO | SC | No | C-03e |
| F14 | Handover location | ARC-01 L1124 | Confirmed | INFO → INFO | SC | No | C-18 |
| F15 | Stale "publication pending" markers | `CURRENT_STATE.md` §8 | Confirmed | INFO → INFO | PD (records) | No | Next authorised update |
| F16 | Flag missing from class table | L1006 vs L993–999 | Confirmed | INFO → INFO | SC | No | C-06 |
| F17 | SUR-01 dual position | ARC-01 L1020/L1036; **also ARC-00 L1696/L2415** | Confirmed; incomplete | INFO → INFO | SC | No | Extend |
| F18 | Outsourcing notification | L1398 vs L1839 | Confirmed | LOW → LOW | SC | No | C-02a |
| F19 | Delivery gates vs synthetic UI | L1177, L1201, L1227, L1790 | Confirmed | LOW → LOW | MD | No | OD-UXM-24 |

The reported distribution (0 BLOCKER, 0 HIGH, 4 MEDIUM, 8 LOW, 7 INFO) is **reproduced**. Apart from F02, I agree with the severities.

## S. Travel Rule and regulatory requirements

- §10.4 items 1–15 have their own records (LIC-0289…0303), and §10.3 AML/KYC items 1–16 are covered (LIC-0274…0288) (VERIFIED).
- There is **no numeric Travel Rule threshold and no retention period** in either source. `travel_rule_threshold`, `aml_record_retention_years` and `audit_retention_years` are `to_be_defined` (L1961, L1971, L1983). The only numeric retention is "at least six years" for order and trade records (L720, L2315), and it is captured (LIC-0149).
- The VASP directory owner is unstated (OD-UXM-11 preserved). The cited guidelines are labelled "cited, not verified" (C-02a).
- **Defect:** §16 sets `counterparty_vasp_dd_required = true` and `travel_rule_block_on_missing_data = true` (L1963–1964). §10.4 items 13 and 15 qualify the same controls "where applicable" and "where required". LIC-0301 and LIC-0303 record only the conditional form, with "Open question: None", and report §P does not mention the difference (RV-04a).

## T. Financial requirements

- The claim that **no operational formula** is given is VERIFIED. The sources give principles (double entry, trial balance nets to zero, sufficient funds, no absorption) and `to_be_defined` parameters (price deviation, exposure limits, FX rounding and source, transaction limits).
- C-03a invented no threshold, fee, rate, rounding rule or schedule (VERIFIED in §Q and the records).
- Balance states and posting states are correctly kept separate (LIC-0342 vs CHT-0065).
- **Gap:** the settlement and FX prohibitions (CHT-0061, 0062, 0072) are absent from the P-register (RV-01).
- The `fx_movement_bearer = client_or_void_requote_no_aix_absorption` value is captured (CHT-0075).

## U. Owner decision integrity and OD-UXM-24/25/26 (VERIFIED)

- 26 `### OD-UXM-` headings, no duplicates.
- No existing line changed except front matter, so the 23 previous IDs keep their substantive status: OD-UXM-01 resolved by evidence; 02–23 OPEN.
- 13 source notes are appended (02, 03, 04, 08, 10, 11, 12, 13, 18, 19, 21, 22, 23).

| Decision | Assessment |
|---|---|
| OD-UXM-24 | Source-supported and distinct. The stricter recommendation is PROPOSED. Correctly a blocker for Wave 01 implementation; owner authority. |
| OD-UXM-25 | Supported. The limitation that owner acceptance is not functional sign-off is recorded. Correctly an implementation blocker for C-12 and C-15 acceptance. |
| OD-UXM-26 | Supported; owner and joint-promotion authority; non-blocking. **It should also cover RV-04a and RV-04b.** |

Totals: 26 IDs; 1 resolved by evidence; 25 OPEN; 0 approved (VERIFIED). The register is append-only apart from the `baseline_commit` line (RV-08).

## V. Historical finding reconciliation

| Item | Status |
|---|---|
| FINDINGS_REGISTER §11 | Appended only; §2–§4 untouched (VERIFIED by diff) |
| IR-01 | "PARTIALLY_REMEDIATED (ARC-00/ARC-01 portion) … not closed", which is accurate; masters 02–11 remain |
| N-, Y- and IR- reassessments | Consistent with my source reads, except the N-01 wording (RV-06) |
| `OPEN_FINDINGS.md` | Unchanged (VERIFIED). Programme findings are kept distinct from it. |
| GOV-001 carry-forwards | Reported unchanged. Not re-verified against GOV-001 `06-acceptance.md` in full (§AB). |

## W. Downstream task traceability

- All 769 records name at least one future task (VERIFIED).
- The roadmap diff is the front-matter line plus an appended §11. The dependency union (§4.1) and the order (§6) are unchanged (VERIFIED).
- New decision dependencies: OD-UXM-24/25 gate Wave 01 and C-12/C-15 acceptance. RV-02 adds an input to C-16.

## X. Full A-to-Z scope preservation

- No mandate scope is removed (report §W and roadmap §11).
- Offboarding, account closure and controlled asset return are correctly NOT_STATED_IN_SOURCE in these masters and kept in the mandate's scope (report §R).
- RV-05 meanings are preserved (report §R).
- Requirements without a screen are retained (governance, CFG-01 and migration records).

## Y. Mandatory-reading and process deviations

- **C-03a's sectioned reads** (report §E.2): GOV-001 `04-review.md` §A–§J, PROPOSED_GOVERNANCE_AMENDMENTS, DOCUMENT_REGISTER, DECISION_LOG, OPEN_FINDINGS, MODULE_STATUS, UI README; the Wave 00 report was not re-read.
  - They are consistent with root `CLAUDE.md` §2's size guard.
  - Without the execution instruction, I cannot say whether they were permitted targeted reads or incomplete mandatory reads.
  - I found **no** resulting authority, scope or decision error.
  - Classification: **evidence limitation** (RV-12). No remediation is required beyond disclosure.
- **The GA-04R front-matter edit**: a governance deviation (RV-08).

## Z. GA-10 and GA-11 assessment

**GA-10 (verified locally; not reproduced):**
- The reflogs show exactly one `fetch origin` at 17:39:13 moving `origin/main` from `9ac9bd9` to `2b582da`, the `main` fast-forward at 17:39:20, and the branch created at 17:39:23.
- The current `FETCH_HEAD` SHA-256 `8dcdc0ed…` equals the reported "after" value, and its timestamp is 17:39. No later fetch is evident.
- There are 50 refs (49 reported, plus the new branch).
- `origin/HEAD` stays symbolic to `origin/main`. Only its resolved value moved, and C-03a described this correctly.
- The `osxkeychain` key name was disclosed. Whether a stored credential was presented is UNVERIFIED. No credential was inspected here.

**GA-11:**
- A durable checksum record exists: SHA-256, size, line count, section count, owner confirmation and the fidelity limitation (`02` §2, `03` §1, commit message).
- No prompt copy was added to the repository. The manifest passes 4/4.
- **Evidence gap:** the instruction text itself is not durably preserved (scratchpad only). That is why instruction conformance cannot be independently verified (RV-11).

## AA. Independently reproduced validation

| Check | Method | Result |
|---|---|---|
| Identity, commit, parent, ancestry | `rev-parse`, `log`, `merge-base` | PASS |
| Changed-path scope and diff stats | `diff --name-status`, `--numstat` | PASS (12 paths; +10,628/−49) |
| Source hashes and blobs | `shasum`, `hash-object`, `rev-parse <commit>:<path>` | PASS |
| Lines, units, records, classes, relationships | My own parser and unit derivation | PASS (all reproduced) |
| Unique IDs | parser | PASS (769) |
| Quotations | My own normalisation and matching | PASS 769/769 |
| Forward line coverage | My own line-assignment script | PASS (0 unassigned content lines); semantic gaps in §J |
| Schema presence | parser | PASS; placeholder issues in §L |
| Prohibition inventory | reconstruction vs P1–P40 | **Gaps** (RV-01) |
| Decision-register integrity and append-only | `grep` and `diff -U0` | PASS, with RV-08 |
| Manifest | `shasum -c` | PASS 4/4 |
| Mandate structure | `grep -c` | PASS: 66 sections, 13 Parts, §64A present |
| Protected paths | `diff --name-only` over 22 protected paths | PASS (0) |
| Links and anchors | My own checker | PASS (189, 0 broken) |
| JSON | `json.load` | PASS (IDLE, NOT_ACCEPTED, no `acceptance` object) |
| Whitespace | `diff --check` | PASS |
| Sensitive data | Scan of added lines for paths, emails and key or token patterns | PASS (none) |
| Repository integrity | `fsck --connectivity-only` | PASS |
| Not run | Application tests, conductor validator, hosted CI, remote state, generator regeneration (generator unavailable) | NOT RUN |

## AB. Review coverage and evidence limitations

**Fully covered:**
- ARC-00 L1–2491 and ARC-01 L1–1958, read in full.
- All 121 + 106 units forward-assessed.
- All 769 records mechanically checked.

**Semantic coverage:**
- Full for 527 records: the 499 with normalised text of 170 characters or less, plus the 28 long records listed in §K.
- Partial for 242 long records (first 170 characters, the trigger and the quotation): 142 ARC-00 and 100 ARC-01.
- Attributes D, E and F were assessed by their distribution across all 769 records, plus full inspection of about 12 records.

**Governance reading by this review was targeted, not full:**
- Read: root `CLAUDE.md`, `CURRENT_STATE.md`; DOC-001 `06-acceptance.md` §5–§9; STATE-006 C-5 and D-1…D-6; DOC-ALIGN-001 L20–32; Role Matrix §27; mandate §42/§50/§64A anchors; the C-03a diffs and appended sections of all five living records.
- **Not read in full:** STATE-004, DOCUMENT_REGISTER, DECISION_LOG, OPEN_FINDINGS, MODULE_STATUS, the tasks and UI READMEs, the programme README, PROPOSED_GOVERNANCE_AMENDMENTS, GOV-001 `04-review` and `06-acceptance`, the full mandate, the C-01 and Wave 00 reports, and the unchanged parts of the living records.
- §5 and §7 of the review mandate are therefore **not fully satisfied**. The GOV-001 carry-forward verification and the Y-series reconciliation rely partly on C-03a's statements.
- These gaps do not affect the verdict basis (§AE). They must be completed in the post-remediation review.

**Continuation checkpoint:** a delta review of the remediation, plus:
1. full semantic review of the 242 long records;
2. full reads of the governance records listed above.

## AC. Independent review findings

| ID | Sev. | Category | Evidence | Blocks acceptance? | Required correction |
|---|---|---|---|---|---|
| C03A-RV-01 | MEDIUM | Extraction (inventory) | P1–P40 omits the §8A F2 venue lock (LIC-0169, LIC-0215), the Travel Rule block (LIC-0294), settlement and FX prohibitions (CHT-0061, 0062, 0072), market-data rights (LIC-0126), client-status prohibitions (LIC-0260…0262), partial-fill and slippage absorption (LIC-0151, 0152, 0156), cross-client data access (LIC-0409), Customer Support negative permissions (CHT-0096) and the continuous depth stream (CHT-0162). 85 non-restatement prohibited records are not cross-referenced. The roadmap presents P1–P40 as *the* register. | **Yes** | Add the missing groups and cross-reference every prohibited record to a P-group, or state that the register is selective and point to the record list. |
| C03A-RV-02 | MEDIUM | Extraction (schema) | Negative intent is "UNRESOLVED — C-16" for 149/207 ARC-00 and 37/40 ARC-01 prohibited records, including the §1.D.4 records LIC-0036…0040. P14, P15, P20, P27, P33 and P34 have none. "All attributes present" is true only mechanically. | **Yes** | Give a negative-test intent for every non-restatement prohibited record (110), or a P-group reference that carries one. |
| C03A-RV-03 | MEDIUM | Extraction (attribute accuracy) | The R-CTRL default "Every environment (… §21A rule 7)" is applied to production-scoped rules: §21 conditions (LIC-0531), §24 gates (LIC-0564), §12.5 (LIC-0447…0453), before-production items (LIC-0266, 0299, 0457), CHT-0173, 0181, 0194 and others; 46 ARC-00 and 17 ARC-01 candidates. §21A rule 7 concerns bypass of controls, not production gates. | **Yes** | Correct the section E environment field of production-scoped records; review the 63 candidates. |
| C03A-RV-04 | MEDIUM | Extraction (missed conflicts) | (a) §10.4 items 13 and 15 conditional vs §16 L1963–1964 unconditional; LIC-0301/0303 have no flag and NR-022's rationale is inaccurate. (b) Executable PTR is STANDING in §9.2 (LIC-0224) but "not licence locks" in §11.2 item 9 (LIC-0394, unflagged). F05 is cross-document only. (c) F17's SUR-01 tension also exists in ARC-00 L1696/L2415. (d) F04 omits ARC-01 L434 (CHT-0044). | **Yes** (a, b) | Record (a) and (b) as findings, or extend F10 and F05; flag the records; add them to OD-UXM-26. (c) and (d) are notes. |
| C03A-RV-05 | LOW | Restatement equivalence | CHT-0159 is marked `RESTATES` ARC-00 §8.1 item 5 although ARC-01 says "unless separately approved". The normalised text is ambiguous about the MB route. | No (fix with RV-04) | Change the relationship to REFINES or CROSS-DOC, flag the approval-condition difference, and clarify the wording. |
| C03A-RV-06 | LOW | Accuracy of summaries | §A and the OD-UXM-18 note call items 9 and 14 "literal" conflicts; §N says they are conditional. §A says "Binance" appears "four times"; there are five occurrences. | No | Correct the wording (report §A, ODR note by append). |
| C03A-RV-07 | LOW | Atomicity | LIC-0265, LIC-0416 and LIC-0454 group elements whose conditions differ (§I). | No (LIC-0265 is folded into RV-04) | Split the three records; leave the activation, go-live and venue gate groupings to C-05/C-16. |
| C03A-RV-08 | LOW | Governance deviation | The `baseline_commit` front-matter edit to three registers is outside GA-04R clause 2's literal "append". It was disclosed and relies on GOV-001 precedent, but GOV-001 was not a GA-04R task, and a reviewer's interpretation is not authorisation. | No | Owner ratification or a clarified rule; otherwise revert at remediation. |
| C03A-RV-09 | INFO | Terminology | "Source unit" means both 121/106 and 606/213. | No | Define one term. |
| C03A-RV-10 | INFO | Classification | LIC-0004 is INFORMATIONAL but contains a binding fail-closed statement (restated by LIC-0534). LIC-0510 ("should") is PROHIBITED. MVP success criteria are INFORMATIONAL in ARC-00 (LIC-0501–0503) but MANDATORY in ARC-01 (CHT-0166–0168). | No | Align at remediation. |
| C03A-RV-11 | INFO | Evidence limitation | The generator and data files are not preserved, so registries cannot be regenerated. The execution instruction text is not durable (checksum only). | No | Owner decision on preservation (GA-07); otherwise retain as a limitation. |
| C03A-RV-12 | INFO | Process | C-03a's sectioned governance reads; conformance cannot be verified without the instruction. No resulting error was found. | No | Disclosure only. |

The findings fall into these groups:
1. Extraction defects: RV-01–RV-05, RV-07, RV-10.
2. Source conflicts correctly discovered by C-03a: F01–F19 (not repeated here).
3. Governance deviation: RV-08.
4. Evidence limitations: RV-11, RV-12.
5. Future decisions: none new; OD-UXM-26 is extended.
6. Non-blocking improvements: RV-06, RV-09.

## AD. Final severity totals (independent review findings)

**0 BLOCKER · 0 HIGH · 4 MEDIUM · 4 LOW · 4 INFO** (12 findings). These are separate from C-03a's own F01–F19 (0 / 0 / 4 / 8 / 7, reproduced).

## AE. Final verdict and acceptance implications

**REMEDIATE.**
- **The core work is reliable.** Both sources were read in full, every unit is classified, all 769 quotations are verified, the counts reproduce, prohibition qualifiers are preserved exactly, no value was invented, no binding control was weakened, and the F01–F19 conflicts are real and correctly handled as source conflicts.
- **Four bounded MEDIUM defects** (RV-01 to RV-04) affect exactly what downstream tasks will rely on: the prohibition inventory, negative-test intent, environment applicability, and two missed intra-ARC-00 conflicts, one of them in the Travel Rule.
- **None requires re-extraction**, so REJECT is not warranted.
- **REVIEW_INCOMPLETE is not used.** The verified defects alone justify REMEDIATE, whatever the outcome of the open coverage items in §AB.

This review does not accept C-03a. It approves no owner decision, Wave 00, architecture, UXM specification, regulatory interpretation or implementation.

## AF. Required owner decisions

1. Authorise a bounded C-03a remediation (RV-01 to RV-07, RV-10), with exact output paths under GA-04R.
2. RV-08: ratify front-matter metadata updates to append-only registers, or direct a revert.
3. Whether OD-UXM-26 should cover RV-04a and RV-04b.
4. RV-11: whether to preserve task instructions and generators durably (GA-07 implementation), or keep the limitation.
5. The existing OPEN decisions are unchanged: OD-UXM-18, 19, 21, 22, 24, 25, 26 (and D-1, D-3).

## AG. Recommended remediation or next action (PROPOSED)

1. A remediation commit on the C-03a branch (owner-authorised), with exact outputs: both registries, the report, FINDINGS_REGISTER (append), OWNER_DECISION_REGISTER (append), and the C-03a task records (`05-remediation.md`). Content:
   - complete the P-register (RV-01);
   - negative-test intents for the 110 non-restatement prohibited records (RV-02);
   - production-scoped environment overrides (RV-03);
   - new or extended findings and record flags for RV-04a and RV-04b;
   - the CHT-0159 relationship (RV-05);
   - wording corrections (RV-06);
   - splits of LIC-0265, LIC-0416 and LIC-0454 (RV-07);
   - classification alignment (RV-10).
2. A fresh-context delta review of the remediation. It should also complete the §AB items: the remaining 242 long records and the full governance reads.
3. Then owner acceptance, publication, and C-03b under a separate instruction.

## AH. Final repository integrity (VERIFIED, read-only)

| Check | State |
|---|---|
| Branch / HEAD | `docs/AIX-UI-MASTER-001-C03A` @ `6e77106…` |
| Working tree / stash | clean / 0 |
| `main` = `origin/main` | `2b582da…` |
| FETCH_HEAD SHA-256 | `8dcdc0ed…` (unchanged) |
| Refs | 50 (unchanged) |
| `fsck` connectivity | PASS |

- No repository file was created or modified. No fetch, pull, push, PR, merge, rebase, stash or commit. No memory written. No C-task started.
- Scratchpad artefacts only: the instruction copy, and parser and validation scripts and extracts under `[REDACTED-2: machine-specific session scratchpad path]`.

---

**Completion summary**
- **Verified:** everything marked VERIFIED above.
- **Unverified:** the hosted and remote facts; byte-level fidelity of both instructions; semantic review of 242 long records beyond their first 170 characters; the full governance reads listed in §AB.
- **Changed:** nothing in the repository.
- **Checks:** repository and record checks in §AA, run with my own scripts and all passed except the prohibition-inventory gap. Application tests and the conductor validator were not run.
- **Scope:** the review is complete apart from the coverage gaps declared in §AB.
- **Next:** your decision on §AF.

I'm stopping here for your instructions.
<!-- END PRESERVED REVIEW -->
