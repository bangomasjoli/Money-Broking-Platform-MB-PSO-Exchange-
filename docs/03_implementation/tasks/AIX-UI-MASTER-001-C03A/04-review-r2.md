# 04 Review R2 — AIX-UI-MASTER-001-C03A (independent review of R1 result `0828473`)

> **Provenance header (added at preservation by remediation round R2, 2026-12-02; not part of the review).** Preservation does not constitute owner acceptance of the review, of C-03a or of anything the review recommends.

| Item | Value |
|---|---|
| Reviewed commit | `0828473eeab0bf7c669129c276a1f73e0c11e71f` (R1 remediation; branch `docs/AIX-UI-MASTER-001-C03A`; parent `6e77106ed6f3a60a37243376d303beda509acb55`) |
| Reviewer model and effort (as declared in the review, §A) | Claude Opus 5.5 (`claude-opus-5-5`); effort level not visible to the reviewer: **UNVERIFIED** |
| Independence (as declared in §A) | Separate session from the C-03a implementation, the first review and R1; no sub-agents; no memory writes. Limits declared by the reviewer: same model family as the work under review; the review session was compacted once and relied on a summary for earlier results (re-checked against source where relied on). Not model-family or organisational independence |
| Verdict | **REMEDIATE** — findings C03A-R2-F01…R2-F11: 0 BLOCKER, 0 HIGH, 2 MEDIUM, 4 LOW, 5 INFO |
| Review **instruction** SHA-256 (owner-stated; not the review output) | `3267264b8e19ce316404cfcc57aa2b0ce2c82def75fde903e85ebeb389727bb6` (27,757 bytes, 933 lines, per review §B) |
| Review **output** as received, SHA-256 | `670732f7dbe958aa969f427c9629b7e24b7d52c60a2309e7b27daa81f88a01a3` — 19,936 bytes, 294 newline characters (295 lines; no trailing newline); matches the owner-stated checksum, size and line count |
| Owner-supplied source | A local file supplied by the owner on 2026-12-02 and read with the owner's authorisation; copied byte-for-byte into the R2 session scratchpad (`cmp` identical). The owner stated that the file had been independently verified against the uploaded source |
| Source fidelity limitation | The owner-stated checksum matches the file received. Whether that file is byte-identical to the reviewer session's original output is **UNVERIFIED** by this session |
| Completeness (VERIFIED by R2) | Sections A–I, J–S (combined heading), T–Z and AA–AH present; findings C03A-R2-F01…R2-F11 present; read in full (295 of 295 lines) |
| Preservation method | The review text is reproduced below between the two HTML comment markers, unchanged except the one redaction listed. Line endings LF; no trailing newline was added to the review text itself |
| Redactions (tasks README: no machine-specific absolute paths) | **REDACTED-1** (review §AH, last bullet): replaced a machine-specific absolute session-scratchpad path of the reviewer's session. The removed path is not reproduced here and was not accessed. `~/AIX-Full-Compliance` (review §C) is retained: it is the repository's home-relative name, already used in committed C-03a records (R1 precedent). No other change |
| Preserved-block SHA-256 | `287e32231b3d82da5086e70837e5f064e683f67486a4d70b626653684377233e` — SHA-256 of the exact bytes between the line after `<!-- BEGIN PRESERVED REVIEW -->` and the newline before `<!-- END PRESERVED REVIEW -->` (that newline excluded). Because of the redaction it differs from the as-received checksum; it is **not** an independently verified checksum of the original review |
| Discrepancies noticed in the review | Not corrected here; recorded in [05-remediation-r2-evidence.md](05-remediation-r2-evidence.md) §C (including the review's statement that 775 records exist at both `6e77106` and `0828473`; `6e77106` holds 769) |

<!-- BEGIN PRESERVED REVIEW -->
Written for: the programme owner. This is the independent R2 review record, kept in the conversation for later preservation. Nothing was written to the repository or to memory.

# AIX-UI-MASTER-001-C03A-R2: Independent remediation and coverage review

**Verdict: REMEDIATE.** Two MEDIUM defects are confirmed: one left over from RV-03 and one introduced by R1. Under §22 this verdict stands even though one part of the coverage is incomplete (disclosed in AB).

## A. Model, effort and independence
- **Model:** Claude Opus 5.5 (`claude-opus-5-5`). VERIFIED from the session environment. The effort level isn't visible to me (UNVERIFIED).
- **Independence:** this session is separate from the C-03a implementation (6e77106), the first review and R1 (0828473). It used no sub-agents and wrote no memory. Memory was used only as a lead, never as proof.
- **Limits on independence:**
  - The same model family produced the work under review.
  - This session was compacted once. My earlier results were carried over in a summary, and I re-checked the key ones against source where this report relies on them.

## B. GA-11 provenance
- **Instruction as received:** SHA-256 `3267264b8e19ce316404cfcc57aa2b0ce2c82def75fde903e85ebeb389727bb6`, 27,757 bytes, 933 lines, ending in a final line break. The owner confirmed this hash.
- **Fidelity to the original source:** UNVERIFIED, as the owner acknowledged.

## C. Preflight (VERIFIED)
- **Repository:** `~/AIX-Full-Compliance`, branch `docs/AIX-UI-MASTER-001-C03A`, HEAD `0828473`.
- **Working state:** clean tree, stash 0.
- **Branch refs:** `main` = `origin/main` = `origin/HEAD` = `2b582da`. There is no remote ref for the C-03a branch.
- **Network:** `FETCH_HEAD` mtime is 30 Nov 17:39, unchanged during the review. I made no network operation.

## D. Commit, ancestry and scope (VERIFIED)
- **Ancestry:** `2b582da` → `6e77106` → `0828473`, as stated. The commits are unsigned.
- **R1 diff:** 13 files (4 added, 9 modified), +2,893/−365. This matches the R1 report.
- **Whole C-03a diff:** 16 files, +13,153/−46.
- **Unchanged by R1:**
  - task records 01–03;
  - the protected paths (`mandate/`, the masters, `prompts/` and the existing `planning/` sources outside C-03a's own report).
- **Other checks:** all file modes are 100644, and `fsck` exits 0.

## E. Reading ledger
**Read in full (COMPLETE):**
- CLAUDE.md, STATE-004, CURRENT_STATE, STATE-006, DOCUMENT_REGISTER, DECISION_LOG (1,275 lines), OPEN_FINDINGS, MODULE_STATUS.
- The tasks README and `docs/04_ui/README.md`.
- DOC-001 06-acceptance.
- GOV-001 04-review and 06-acceptance.
- The ux-master records: README, PROGRAMME_STATUS, HANDOVER, CONTINUATION_ROADMAP, ODR, FR, PROPOSED_GOVERNANCE_AMENDMENTS.
- The mandate (2,834 lines).
- The C-01 report and the Wave 00 report.
- All C-03a task records 01–05, including the remediation instruction (984 lines) and the remediation evidence (576 lines).
- C-03a report §L (lines 353–548).

**Primary sources (ARC-00, ARC-01):**
- Every cited span of all 775 records was compared mechanically: 775 of 775 quotations reproduce.
- I read the full source spans of all 248 long and new records alongside their normalised text.
- I also read targeted ranges: §1.B, §1.E, §7A, §8A, §9, §10.4, §11, §12A, §16, §20–§23, ARC-01 §22–§29, and others.

**Not done:** a cover-to-cover sequential read of both masters, and a full read of C-03a report sections other than §L. Both are disclosed in AB.

## F. GA-04R and reading deviations
- **R1's authority (INFERRED, defensible):**
  - The owner instruction named the 13 exact paths (§23) and authorised one more commit (§28).
  - The outputs are unaccepted task outputs, not preserved historical sources.
  - The tasks README rule that "the task names the exact file" was met.
- **Remaining literal ambiguity:**
  - GA-04R cl.3 excludes "`planning/` (existing files)", yet R1 modified the C-03a report under `planning/`.
  - Cl.2 says "create", while R1 modified files.
  - This should be settled by an owner adjudication record, not a governance amendment (R2-F11).
- **Reading deviations by the implementation, the first review and R1:** all three were disclosed (RV-12). My complete governance reading found no classification or scope error caused by those gaps. The defects found are attribute-accuracy defects.

## G. Provenance
- **Review block preserved in 04-review:** SHA-256 `4dcc96b6…`, 44,046 bytes, 2 REDACTED markers, sections A–AH. Reproduced.
- **R1 instruction block:** SHA-256 `ded8f892…`, 28,579 bytes, 966 lines, §1–30. Reproduced.
- **Manifest:** 4 of 4 entries verified. Mandate SHA-256 `b94d11d1…` verified. JSON valid.

## H. Discrepancies C-D1 to C-D5
- **C-D1:** confirmed. There are 162 non-restatement PROHIBITED records (143 + 19). The review's figure of 110 is the subset with no intent.
- **C-D2:** confirmed as stated. The 46 + 17 selection method is undocumented, and R1's 87 records are a superset of the review's 63 candidates.
  - However, the population carrying the R-CTRL environment default at 6e77106 is **394** (328 LIC + 66 CHT), so 351 records were never individually assessed. See R2-F01.
  - I did not re-run R1's exact keyword sets (UNVERIFIED).
- **C-D3:** confirmed. The figure 149 counts LIC-0169.
- **C-D4:** confirmed. The 242 long records are identical to R1 §V (142 LIC + 100 CHT).
- **C-D5:** confirmed. The original diff was 7 added and 5 modified paths.

## I. Source integrity (VERIFIED)
- **ARC-00:** SHA-256 `a82ee5a4…f0b32a`, 2,491 lines.
- **ARC-01:** SHA-256 `15ad9db1…46778f`, 1,958 lines.
- Both are identical at all three commits and were last changed in `def108b`.
- **Heading units:** 121 and 106. NR units: 34 and 16. No content line is unassigned.

## J–S. RV-01 to RV-10
- **RV-01 and RV-02 (prohibited-record coverage) (VERIFIED):**
  - Before R1 (at 6e77106), all five reported figures reproduce: 247 prohibited records; 186 missing intents; 85 + 25 unmapped.
  - After R1 (at 0828473): 247 of 247 records are mapped and 247 of 247 carry intents. The P1–P55 index matches the group rows in both directions.
  - Intent sources: 60 pre-existing, 111 group or record-specific, 76 inherited from restatements.
  - Residuals: LIC-0224, LIC-0226 and LIC-0205 (R2-F04, R2-F07).
- **RV-03 (environment attribute):** partially remediated.
  - The 47 corrections I spot-checked match their sources.
  - Residual defects remain (R2-F01), R1 introduced a narrowing (R2-F02), and F08 handling is inconsistent (R2-F03).
- **RV-04a to RV-04d (VERIFIED):**
  - LIC-0573 and LIC-0574 now say REFINES, cite F10, link OD-UXM-26 and invent no threshold.
  - The L996 conflict against L1331–1334 and L915 is verified.
  - The L1696, L2415 and ARC-01 L434 citations are verified.
  - OD-UXM-26 was appended with a scope extension limited to RV-04a and RV-04b, as the owner directed.
- **RV-05 (CHT-0159):** the record now separates items (a), (b) and (c), but a residual remains (R2-F05).
- **RV-06 (VERIFIED):** "Binance" appears 5 times on 5 lines across 4 records (CHT-0165 covers L1468 and L1479). The N-01 wording is corrected, and the ODR §9 superseding note is present.
- **RV-07 (VERIFIED):** the record splits are correct:
  - LIC-0265 / LIC-0575 (L1101 / L1102);
  - LIC-0416 / LIC-0576;
  - LIC-0454 (item 12) / LIC-0577 (item 11).
- **RV-08 (VERIFIED):**
  - The 2b582da content of the ODR, FR and continuation roadmap (CR) is an exact byte prefix of the 0828473 content. Since 6e77106, each file's only removed line is the `baseline_commit` line.
  - That line is restored to `9ac9bd9`, as the owner directed.
  - F01–F19 are present.
  - There are 26 OD IDs: 1 resolved by repository evidence, 25 OPEN, 0 approved.
- **RV-09 (VERIFIED):** the figure relations hold (612 = 578 + 34; 213 = 197 + 16), and the terms used are defined.
- **RV-10 (VERIFIED):** the three classification decisions are justified:
  - LIC-0510 "should" → RECOMMENDED;
  - LIC-0501 to LIC-0503 → MANDATORY;
  - LIC-0578 is the binding L95–96 sentence.

## T. RV-11 and RV-12
Both are retained as disclosed limitations: the generator was not reproduced, GA-07 is deferred, and the earlier reading was incomplete. Neither is represented as closed.

## U. O-1 (the seven-day qualification in LIC-0169)
- **The meaning is accurate (VERIFIED).** The seven-day qualification comes from §7A gate 6 at **L816** and §8A F2 at L934.
- **The citation is incomplete.** LIC-0169 cites only L821, which contains no "seven-day" wording (R2-F06).
- **Its environment value is also defective** (R2-F01).

## V. Counts
All counts in §18 reproduce at both 6e77106 and 0828473: 775 records, unique and contiguous IDs, and 775 of 775 quotations (VERIFIED).

## W. Semantic population and results
- **Queue:** 235 changed + 6 new + 242 long − 51 overlap = **432** records.
- **Long and new records:** all 248 were read one by one, source text against normalised text, classification, environment and relationship. Apart from the findings below, their meaning is faithful and qualifiers are preserved.
- **Changed records that are not long (184):** their R1-changed fields were verified mechanically (intent presence, P-group mapping, correction markers), with targeted spot-checks. They were not each read semantically (AB).
- **Qualifier scan of all 775 records:** 10 flagged, of which 9 are benign. The remaining one is R2-F09.

## X. Attributes D, E and F
- **E (environment):** assessed by population — the 394 records on the R-CTRL default, plus targeted contradiction searches. Results are R2-F01 to R2-F03.
- **F (test intents):** 247 of 247 prohibited intents present. Group intents for P7, P14, P15, P18, P20, P27, P33, P34 and P40 are adequate.
- **D (experience implications):** not systematically adjudicated across all 775 records (UNVERIFIED; AB).

## Y. Findings and owner-decision integrity (VERIFIED)
- F01–F19 are preserved, and FR §12 was appended.
- OD-UXM-01 is resolved by evidence, not by owner approval. OD-UXM-02…26 are OPEN, and none is approved.
- The ODR records that the CHT-0159 (RV-05) question is left to the owner.

## Z. Scope and dependencies
- **Full-platform scope is preserved:** Spot, OTC, Pay, RWA and Exchange, including Travel Rule controls and the out-of-scope products (VERIFIED in the long-record read).
- **No regulatory approval, activation or UXM specification is asserted.** The carry-forwards to C-05, C-06, C-07, C-15 and C-16 are present.
- **R2-F01 and R2-F02 directly affect the environment applicability that C-05, C-06 and C-15 will take from these records.**

## AA. Validation
| Check | Result |
|---|---|
| Counts (§18 expected values) | reproduced at 6e77106 and 0828473 |
| Quotations | 775/775 |
| IDs | unique and contiguous |
| Manifest | 4/4 |
| JSON | valid |
| Whitespace | clean in both ranges |
| Links | 227 checked, 0 problems |
| Sensitive-data scan | 0 hits in 10,652 added lines |
| Register prefix proof | passed |
| Preserved-block hashes (review, R1 instruction) | reproduced |
| `fsck` | exit 0 |
| R1's 31 checks | the ones I re-ran reproduce |

R1's §W environment check says "PASS — 87 records". That is accurate for the 87 records, but not for the population (R2-F01).

## AB. Limitations (§22)
1. I didn't read ARC-00 or ARC-01 cover to cover. Coverage was through all cited spans, the 248 full-span reads and targeted ranges. If the instruction requires a sequential read, this is a reading deviation by this review.
2. The 184 changed records that are not long were not each read semantically.
3. Of the 351 remaining R-CTRL-default records, only the ones my searches surfaced were adjudicated. More instances of R2-F01 may exist.
4. Attribute D was not systematically adjudicated.
5. C-03a report sections other than §L, apart from the parts checked mechanically, were not read in full.

The two confirmed MEDIUM defects justify REMEDIATE regardless of these gaps.

## AC. New findings
**C03A-R2-F01 — MEDIUM. Extraction: environment attribute. Blocks acceptance.**
- **Defect:** R1 picked its RV-03 candidates by keyword search, so some records still carry the default environment value "Every environment (controls are never environment-relaxed, §21A rule 7)". For these records, the source scopes the rule to production activation, or the capability is available outside production. Each contradicts records R1 already corrected.
- **Confirmed records:**

| Records | What the source says | Contradicts |
|---|---|---|
| LIC-0169, LIC-0215 | venue activation (§7A gate 6 / §21 condition 10) | LIC-0168, LIC-0531, P41 |
| LIC-0112, LIC-0400, LIC-0218, CHT-0035 | order types are AVAILABLE outside production, DISABLED in production (§20.1 L2132–2133) | LIC-0514, LIC-0515 |
| LIC-0234 | activation of locked exchange features | LIC-0205 |
| LIC-0557, LIC-0558, LIC-0561 | §23 questions hold *production* activation (L2326, L2257) | LIC-0534, LIC-0578, LIC-0551, LIC-0559, LIC-0560, LIC-0562 |
| CHT-0025 | the securities Exchange is gated to production; internal matching is prohibited in every environment | CHT-0036, LIC-0250 |
| LIC-0080 | PLAUSIBLE only | — |

- **A second error in the same records:** the order-type records' production-activation value, "Must be operational before production activation", describes a gated capability as if it were a control.
- **Governing source:** ARC-00 §1.D, §1.E, §20, §21, §21A rules 4 and 7, and the instruction's RV-03.
- **Downstream impact:** C-05, C-06 and C-15 would inherit environment rules that block non-production builds the masters authorise. They would also misstate the activation gates.
- **Minimum correction:**
  - Inspect each of the 351 remaining R-CTRL-default records against its source.
  - Correct the records listed above.
  - Record a disposition for every record in the population.
- **Owner decision:** none required.

**C03A-R2-F02 — MEDIUM. Narrowing introduced by R1. Blocks acceptance.**
- **Defect:** R1 corrected LIC-0216 (§8A lock F3, "product activation on unresolved classification must fail closed") to "PRODUCTION activation", with only a pointer to LIC-0465 for synthetic instruments.
- **Why that is wrong:**
  - §21A rule 2 treats product activation as separate from the production-only regulatory gate.
  - Rule 5 says "Missing classification → DENY" in every dimension.
  - §12A L1516 says the gate operates in every environment.
- **Consequence:** the correction implies that a real but unclassified asset could be activated in a non-production environment. It also conflicts with LIC-0462 and LIC-0464.
- **Minimum correction:** state that the rule applies in every environment. Keep the synthetic-instrument carve-out (L1518) as a separate qualifier.
- **Owner decision:** none required.

**C03A-R2-F03 — LOW. F08 handling is inconsistent. Does not block on its own.**
- LIC-0128 and LIC-0135 keep the default value while still citing rule 7.
- LIC-0217 and LIC-0556 carry no F08 flag.
- LIC-0517 carries "AVAILABLE non-prod" plus a tension note.
- CHT-0086 carries the R-GATED value with no flag.
- The F08 member records say "Finding: None".
- **Minimum correction:** apply one uniform F08 marker to these records and link OD-UXM-18.

**C03A-R2-F04 — LOW. RV-02 residual: test intents.**
- LIC-0224 covers five STANDING flags (market making, proprietary trading, spread markup, internal fallback pricing and executable price-target request). Its intent and its mapping (P24) cover only the price-target request.
- LIC-0205's intent fits only loosely.
- **Minimum correction:** widen the intent and mapping of LIC-0224, and tighten LIC-0205.

**C03A-R2-F05 — LOW. RV-05 residual.**
- CHT-0159's classification stays CONDITIONAL, and its E field is one-sided.
- **Owner decision:** whether OD-UXM-26 should also cover RV-05. I recommend that it should; this is only a recommendation.

**C03A-R2-F06 — LOW. Traceability (O-1).**
- LIC-0169 needs source references to L816 (§7A gate 6) and LIC-0168 for the seven-day qualifier it states.

**C03A-R2-F07 — INFO.**
- LIC-0226 is mapped only to P12. The record also covers margin, staking, self-custody, privacy coin, algorithmic stablecoin and MYR-pair flags.

**C03A-R2-F08 — INFO. Record boundary.**
- ARC-01 L1525 (success criterion 30) sits inside CHT-0167's cited range (L1510–1525).
- It is normalised in CHT-0168, whose cited range (L1526–1529) excludes it.

**C03A-R2-F09 — INFO.**
- LIC-0488's normalised text leaves out the sentence "No capability in this table is activated in production by this document". Its E fields carry the same meaning.

**C03A-R2-F10 — INFO. Statements left stale after R1.**
- HANDOVER §16 item 5 still says "OD-UXM-02…23 (22 OPEN)", but the correct position is 25 OPEN (OD-UXM-02…26).
- HANDOVER L235 still says "one local commit", but there are now two.
- CURRENT_STATE L99 is stale too. That predates C-03a and is already tracked as F15.

**C03A-R2-F11 — INFO. Governance adjudication.**
- The GA-04R wording is ambiguous on two points: cl.3 "`planning/` (existing files)" and cl.2 "create" versus modify.
- R1 also added two task files the tasks README layout doesn't list: `05-remediation-evidence.md` and `05-remediation-instruction.md`.
- **Owner decision required:** record an adjudication of both points. A governance amendment is not needed.

## AD. Severity totals
BLOCKER 0 · HIGH 0 · **MEDIUM 2** · LOW 4 · INFO 5. Total: 11.

## AE. RV-01 to RV-12 disposition matrix
| Finding | Disposition |
|---|---|
| RV-01 | VERIFIED_REMEDIATED |
| RV-02 | VERIFIED_REMEDIATED, with LOW residual (R2-F04) |
| RV-03 | **PARTIALLY_REMEDIATED** (R2-F01, R2-F02, R2-F03) |
| RV-04 | VERIFIED_REMEDIATED |
| RV-05 | REMEDIATED_WITH_RESIDUAL (R2-F05) |
| RV-06 | VERIFIED_REMEDIATED |
| RV-07 | VERIFIED_REMEDIATED |
| RV-08 | VERIFIED_REMEDIATED |
| RV-09 | VERIFIED_REMEDIATED |
| RV-10 | VERIFIED_REMEDIATED |
| RV-11 | RETAINED_LIMITATION |
| RV-12 | RETAINED_LIMITATION |

## AF. Verdict
**REMEDIATE (§22).** R2-F01 and R2-F02 are confirmed MEDIUM attribute defects that would carry into C-05, C-06 and C-15. ACCEPT is not available.

## AG. Owner decisions and next action
**Decisions required:**
1. Authorise a remediation round R2 covering R2-F01 to R2-F10. R2-F01 needs a disposition for every one of the 351 records still on the R-CTRL default.
2. Decide whether OD-UXM-26 should cover RV-05 (R2-F05).
3. Adjudicate GA-04R and the task-file naming (R2-F11).

**After remediation:** a fresh-context review is needed, including a full sequential read of both masters, to close this review's own limitations.

**Nothing has been accepted, approved or resolved by this review.**

## AH. Final repository integrity (VERIFIED)
- HEAD `0828473`. Parents `6e77106` and `2b582da`. Branch unchanged.
- Clean tree, including untracked files. Stash 0.
- `main` = `origin/main` = `2b582da`. `FETCH_HEAD` unchanged (30 Nov 17:39).
- `fsck` exit 0.
- I made no repository writes, commits, network operations or memory writes. Helper scripts and extracts exist only in the session scratchpad, at `[REDACTED-1: machine-specific session scratchpad path]`.

---

**Completion summary**
- **Verified:** sections C, D, G, H, I, V, Y, AA, AH, and the RV-01, RV-02 and RV-04 to RV-10 dispositions. The two MEDIUM defects are confirmed against source lines.
- **Unverified:** the items listed in AB, the effort level, and fidelity of the instruction to its original source.
- **Changed:** nothing in the repository or memory.
- **Tests and checks:** the read-only checks listed in AA all pass. No application tests were run, because none are in scope.
- **Risks:** the remaining R-CTRL-default population may hold more R2-F01 instances.
- **Scope:** the review is complete under §22 with the disclosed limitations. The next step is the owner's instruction on AG.

Stopped. Awaiting your instructions.
<!-- END PRESERVED REVIEW -->
