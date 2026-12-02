# 05 Remediation evidence — AIX-UI-MASTER-001-C03A, round R2

Evidence labels: **VERIFIED** (inspected in source or Git, or reproduced by a command in this session) · **INFERRED** · **PROPOSED** · **UNVERIFIED**.

## A. Session declaration

| Item | Value |
|---|---|
| Model | Claude Sonnet 5.5 (`claude-sonnet-5-5`), VERIFIED from the session environment |
| Effort | **UNVERIFIED** (not visible to the session; "High if available" was requested) |
| Session | Fresh; serial; no sub-agents; no parallel writers; no memory records created or modified; no remote contact; no fetch, pull, push, branch switch, merge, reset, amend, rebase or stash |
| Compaction | The context was compacted once during execution. The reading ledger (§F) and the per-record assessment ledger were kept in the session scratchpad throughout and re-read after compaction |
| Memory | An auto-loaded memory index was present as context. It was a lead only and no statement here relies on it |
| Independence | None claimed. This is the implementing session's own work |

## B. Remediation instruction provenance (GA-11)

See [05-remediation-r2-instruction.md](05-remediation-r2-instruction.md): SHA-256 `75f295bc2ae2568640be6f8785331dbbcbba44c3ac8af40ee32bdcd27591f338`; 24,704 bytes; 814 lines; 29 sections; owner-confirmed in-session; byte fidelity to the original UNVERIFIED; one final line feed added by the session; no redactions.

## C. Independent review preservation and discrepancies

[04-review-r2.md](04-review-r2.md): review output SHA-256 `670732f7dbe958aa969f427c9629b7e24b7d52c60a2309e7b27daa81f88a01a3`, 19,936 bytes, 295 lines (VERIFIED against the owner-stated values; `cmp` against the owner's file identical). Review instruction checksum recorded as owner-stated: `3267264b8e19ce316404cfcc57aa2b0ce2c82def75fde903e85ebeb389727bb6`. Preserved-block SHA-256 `287e32231b3d82da5086e70837e5f064e683f67486a4d70b626653684377233e` (one redaction). Redaction REDACTED-1: the reviewer's machine-specific absolute scratchpad path (review §AH); not accessed.

Reviewer statements not corrected in the preserved text and recorded here:

- **D-R2-1 (record count).** Review §V states "775 records … at both 6e77106 and 0828473". **VERIFIED otherwise:** `git show` shows 572 LIC + 197 CHT = **769** at `6e77106` and 578 + 197 = **775** at `0828473` (R1 added LIC-0573…0578). The remaining statements of that section (unique contiguous IDs, quotation reproduction) were reproduced at `0828473`.
- **D-R2-2 (population of the default).** Review §H says that, because 394 records carried the default at `6e77106`, "351 records were never individually assessed". **VERIFIED:** R1 inspected 87 records, all within the 394 (47 corrected, 40 retained). The 351 remaining at `0828473` are 40 records R1 inspected and retained + 307 records R1 never inspected + 4 records R1 created with the default (LIC-0573…0576): **311 were never inspected**, not 351. The arithmetic is 394 − 47 corrected + 4 new = 351. R2 makes the point moot by assessing all 775.
- **D-R2-3 (63 first-review candidates).** The first review's 46 + 17 candidate set was never listed. R1 reproduced the 17 ARC-01 candidates but not the 46 ARC-00 candidates (R1 evidence C-D2). Whether all 63 lie inside R1's 87 is **UNVERIFIED**; it is not needed because all 775 were assessed.

## D. Repository preflight (VERIFIED at session start; read-only; remote not contacted)

| Item | Result |
|---|---|
| Toplevel / origin | `~/AIX-Full-Compliance` / origin URL matches the programme repository |
| Branch / HEAD | `docs/AIX-UI-MASTER-001-C03A` / `0828473eeab0bf7c669129c276a1f73e0c11e71f` |
| Working tree / stash | Clean (no tracked or untracked changes) / 0 |
| `main`, `origin/main`, `origin/HEAD` | all `2b582da67798fe21d6ae80b03fd29c6b7323101a` (re-verified at the end: unchanged) |
| Remote ref for the C-03a branch | none |
| `FETCH_HEAD` | mtime 2026-11-30 17:39:13, 4,072 bytes; no network operation was performed |

## E. Ancestry

`2b582da` (merge of `9ac9bd9` and `39babc0`) → `6e77106` (implementation) → `0828473` (R1) → R2 commit (this round; hash recorded in the completion report, since a commit cannot cite its own hash). Counts: `6e77106` 572 + 197 = 769; `0828473` 578 + 197 = 775 (VERIFIED by `git show` and `grep '^### C03A-'`).

## F. Reading ledger (mandatory reading, instruction §6)

| # | Path | Lines | Ranges read | Status |
|---|---|---:|---|---|
| R01 | review R2 (owner file, scratchpad copy) | 295 | 1–295 | COMPLETE |
| R02 | CLAUDE.md | 57 | 1–57 | COMPLETE |
| R03 | docs/00_project_state/CURRENT_STATE.md | 131 | 1–131 | COMPLETE |
| R04 | docs/00_project_state/CLAUDE_CODE_USAGE_RULES.md (STATE-004) | 96 | 1–96 | COMPLETE |
| R05 | docs/00_project_state/PRODUCT_VISION_AND_DEVELOPMENT_MANDATE_v0.1.md (STATE-006) | 345 | 1–345 | COMPLETE |
| R06 | docs/DOCUMENT_REGISTER.md | 291 | 1–187, 188–291 | COMPLETE |
| R07 | docs/DECISION_LOG.md | 1275 | 1–450, 451–870, 871–1275 | COMPLETE |
| R08 | docs/OPEN_FINDINGS.md | 300 | 1–100, 101–170, 171–235, 236–300 | COMPLETE |
| R09 | docs/00_project_state/MODULE_STATUS.md | 240 (very long lines) | L1–60 direct; L61–240 through a line-wrapped scratchpad copy, in sequential reads | COMPLETE |
| R10 | docs/03_implementation/tasks/README.md | 101 | 1–101 | COMPLETE |
| R11 | docs/04_ui/README.md | 1101 | 1–380, 381–750, 751–1101 | COMPLETE |
| R12 | DOC-001 06-acceptance.md | 275 | 1–276 | COMPLETE |
| R13 | GOV-001 06-acceptance.md | 236 | 1–237 | COMPLETE |
| R14 | docs/04_ui/ux-master/README.md | 111 | 1–111 | COMPLETE |
| R15 | PROGRAMME_STATUS.md | 114 | 1–114 | COMPLETE |
| R16 | HANDOVER.md | 383 | 1–383 | COMPLETE |
| R17 | CONTINUATION_ROADMAP.md | 374 | 1–375 | COMPLETE |
| R18 | OWNER_DECISION_REGISTER.md | 461 | 1–239, 240–461 | COMPLETE |
| R19 | FINDINGS_REGISTER.md | 273 | 1–140, 141–274 | COMPLETE |
| R20 | PROPOSED_GOVERNANCE_AMENDMENTS.md | 80 | 1–81 | COMPLETE |
| R21–R28 | C-03a task records: 01-plan, 02-implementation-report, 03-evidence, task.json, 05-remediation, 04-review, 05-remediation-instruction, 05-remediation-evidence | 68; 76; 119; 84; 58; 596; 984; 576 | each read to its end (the two long ones through line-wrapped scratchpad copies, in sequential ranges) | COMPLETE |
| R29 | ARC-00 `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` | 2491 | 1–560, 561–980, 981–1460, 1461–1900, 1901–2200, 2201–2491 | COMPLETE |
| R30 | ARC-01 `docs/01_masters/01_Project_Charter_v1.6.md` | 1958 | 1–560, 561–1120, 1121–1560, 1561–1958 | COMPLETE |
| R31 | C-03a discovery report (as at `0828473`) | 1207 | 1–250, 251–450, 451–650, 651–840, 841–1030, 1031–1208 | COMPLETE |
| R32 | preserved mandate, C-01 report, Wave 00 report | 2834; 441; 693 | **Not read.** Instruction §6 requires them only "where needed for the findings"; no R2 finding required a provision from them. The mandate was checked structurally only (66 sections, 13 Parts; §W) | NOT NEEDED (disclosed) |

Historical limitations preserved (instruction §8): incomplete governance reading by the original implementation and R1; incomplete source and semantic coverage in the first and second reviews; original-instruction fidelity limitation; historical generator-regeneration limitation; previous instruction-conformance limitation. **Review R2 reported that its completed governance reading found no classification or scope error caused by the earlier reading omissions** (review §F); that is recorded here as the reviewer's statement, not re-derived. No earlier session is claimed to have completed mandatory reading and no previous deviation is described as ratified.

## G. Reproduction of the R-CTRL default populations (instruction §10, §26)

| Population | Records | Method |
|---|---:|---|
| Default environment value at `6e77106` | 394 (328 LIC + 66 CHT) | exact string `Environment: Every environment (controls are never environment-relaxed, §21A rule 7) · Build:` counted in `git show 6e77106:<register>` — VERIFIED |
| Default at `0828473` | 351 (295 + 56) | same, at `0828473` — VERIFIED |
| Default after R2 | 322 | same, working tree; all individually dispositioned (§H) — VERIFIED |
| Inspected by R1 | 87 (47 corrected, 38 retained, 2 retained-unresolved) | parsed from the R1 evidence matrix at `0828473` — VERIFIED |

351 = 38 + 2 (R1 retained) + 307 (never inspected) + 4 (new); 351 records on the default at `0828473` received: 318 VERIFIED_RETAIN, 28 CORRECTED, 5 UNRESOLVED_SOURCE_CONFLICT. The 29 records that left the default population in R2 are those whose environment value was replaced (see §U). Records whose default environment was retained but whose activation, build or marker fields changed: LIC-0236, LIC-0397, CHT-0162, CHT-0164.

## H. Environment assessment (R2-F01)

- **Coverage:** 775 of 775 records, each with an individual row (condition, category, corrected values, carve-outs, conflict reference, rationale, disposition) in [C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md](../../../04_ui/ux-master/registries/C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md). Automation enumerated records, joined columns and checked completeness and order; it made no classification.
- **Dispositions:** 691 VERIFIED_RETAIN; 72 CORRECTED; 12 UNRESOLVED_SOURCE_CONFLICT; 0 NOT_STATED_IN_SOURCE as a whole-record disposition.
- **Named records (instruction §13)** — all verified against source and corrected: LIC-0169, -0215, -0112, -0400, -0218, CHT-0035, LIC-0234, -0557, -0558, -0561, CHT-0025, LIC-0080 (LIC-0080: the review called the defect PLAUSIBLE only; source L386 and A2-Q1/Q2 support a production gate before subaccounts carry real client money, so it was corrected).
- **Further inaccuracies found by the individual assessment (51 records, outside the named set):** LIC-0167, LIC-0168, LIC-0191, LIC-0205, LIC-0210, LIC-0236, LIC-0247, LIC-0377, LIC-0378, LIC-0394, LIC-0405, LIC-0447, LIC-0453, LIC-0454, LIC-0455, LIC-0457, LIC-0465, LIC-0472, LIC-0474, LIC-0478, LIC-0514, LIC-0515, LIC-0520, LIC-0524, LIC-0531, LIC-0534, LIC-0562, LIC-0564, LIC-0567, LIC-0577, LIC-0578, CHT-0008, CHT-0017, CHT-0087, CHT-0088, CHT-0111, CHT-0149, CHT-0159, CHT-0161, CHT-0163, CHT-0164, CHT-0172, CHT-0174, CHT-0177, CHT-0181, CHT-0187, CHT-0188, CHT-0189, CHT-0190, CHT-0194, CHT-0195. Categories: COND 7, EDP 1, ESP 4, ISD 1, NPC 4, PAG 15, PROG 3, PRP 6, REP 4, UC 2, UP 1, USC 3. Typical defects: a gated capability or production gate described as a control "operational before production activation"; a non-production-scoped rule described as a production prerequisite (LIC-0044…0049, -0053, -0454, -0455, CHT-0172, -0174); a mixed record given one control wording (CHT-0161, -0163, -0164, -0177, -0189, -0195); governance or delivery records given a runtime-control profile (LIC-0567, CHT-0008, -0187, -0188, -0190); build-basis templates misapplied (LIC-0520, CHT-0086).
- **Rules applied:** a production-activation requirement does not by itself prohibit non-production work; a non-production allowance never relaxes a universal control (§21A rule 7); a gated capability is not called a control "operational before production activation" unless the source says so.
- **Limits:** the dispositions are one reader's judgement of the source; semantic correctness is **UNVERIFIED** until the independent review. Scripted checks establish presence and consistency only.

## I. R2-F02 — LIC-0216 and the classification gate

VERIFIED against ARC-00: L1510 ("UNRESOLVED … FAIL CLOSED. No product activation."), L1516 ("The gate operates in every environment"), L1518 (synthetic/test instruments valid only in non-production and failing closed in PRODUCTION), §21A rule 2 (L2271–2279) and rule 5 (L2285: missing classification → DENY), §1.D rule 4 (L195). LIC-0216 now reads every environment (fail closed) with the L1518 carve-out recorded separately and pointing to LIC-0465. LIC-0462 and LIC-0464 already stated every environment and were retained. LIC-0465's R1 value stated only the non-production half; it now states both halves of L1518.

## J. R2-F03 — F08 uniform marker

Uniform value on LIC-0128, -0135, -0217, -0321, -0393, -0438, -0517, -0556 and CHT-0086: environment "UNRESOLVED (C03A-F08; OD-UXM-18) … no non-production exception is inferred"; activation "PRODUCTION: DISABLED (fail closed) until R3-Q2b is answered — common to every reading"; synthetic demo the same unresolved wording; `Finding: C03A-F08`; open question names OD-UXM-18 (OPEN). Element-level marker (record otherwise accurate): LIC-0159 (`depth_executable`), LIC-0320, LIC-0397, CHT-0162. LP depth display is not affected; only execution against displayed depth. Conflict sources: ARC-00 §7.2 L641, §10.6 item 13 L1197, §12.3 item 13 L1447 against §20.1 L2142; ARC-01 §10.2C L705–706. OD-UXM-18 is not resolved.

## K. R2-F04 and R2-F07 — test intents and mapping

LIC-0224 (ARC-00 L996) lists five STANDING flags: market making, proprietary trading, spread markup, internal fallback pricing, executable price target request. Its negative-test intent now names all five and it is indexed in P5, P7, P10, P24 and P25 (report §L, §L.3). LIC-0205's intent now states the PRODUCTION refusal, the non-production availability and the MB-boundary identifiers. LIC-0226 (L998–999) covers derivatives, margin, staking, yield, self-custody, privacy coin, algorithmic stablecoin and MYR pair; it is now indexed in P12, P13, P15, P16, P17, P18, P19. No new group was needed; P1–P55 stand. Validation establishes mapping presence only, not semantic accuracy.

## L. R2-F05 — CHT-0159 and OD-UXM-26

CHT-0159 (ARC-01 L1443): (a) MB-route trading disabled in every environment; (b) live trading disabled in production "unless separately approved" while ARC-00 L841 holds it locked pending R4-Q2, R1-Q1b and §21; (c) non-production build/test authorised. Field E now states each part; classification stays CONDITIONAL (one record bundles a prohibition, a gate and a permission); not split. The owner-approved OD-UXM-26 scope extension is appended at ODR §10; status OPEN.

## M. R2-F06 — LIC-0169

Field A now carries supporting references: L816 (§7A gate 6, Labuan FSA notification within seven days prior), L934 (§8A F2) and C03A-LIC-0168. The heading and cited range (L821) are unchanged because the quotation lies in L821.

## N. R2-F08 — record boundary

ARC-01 L1525 is "30. Client-money reconciliation balances." (success criterion 30); L1510 is criterion 15 and L1524 criterion 29. CHT-0167 now cites L1510–1524 (criteria 15–29); CHT-0168 now cites L1525–1529 (criteria 30–34) and its extract begins with criterion 30. Both extracts were regenerated from source; quotations re-validated (§W check 15).

## O. R2-F09 — LIC-0488

Normalised text now ends "… Exchange APIs. No capability in this table is activated in production by this document (L1686; R2, R2-F09)." The operative quotation is unchanged.

## P. R2-F10 — living records

HANDOVER: handover date and previous-handover note; commit history (three local commits after R2); R2 bullet added and R1 bullet relabelled; LIC register count (578 after R1; 572 at `6e77106`); next action; status row; §11 completed-since and review items; §13 gate row; §16 items 1 and 5 (decision totals). PROGRAMME_STATUS: as-of, commit history, C-03a row, completed-tasks line, owner-decision row. Counts verified by heading and status count of ODR: 26 IDs, 1 RESOLVED (OD-UXM-01), 25 OPEN. CURRENT_STATE was not modified (its stale GOV-001 marker is tracked as F15).

## Q. R2-F11 — adjudication

Recorded at ODR §10 and FINDINGS_REGISTER §13 as the owner's bounded adjudication (R2 instruction §7), C-03a only; not a permanent GA-04R or tasks-README amendment; GA-07 deferred. The R1 task filenames `05-remediation-evidence.md` and `05-remediation-instruction.md` and the five R2 task records are within it.

## R. Retained limitations

Original-instruction and review byte-level fidelity UNVERIFIED (R1 and R2 instructions, both reviews); original generator not recovered (GA-07 deferred); effort levels UNVERIFIED; the R2 corrections and the environment ledger are not independently reviewed; attribute D (experience implications) was not adjudicated for any record in R2 (§V); the mandate, C-01 and Wave 00 report were not read (§F R32).

## S. RV-01…RV-12 matrix

Preserved in FINDINGS_REGISTER §13 with the review R2 dispositions verbatim and the R2 action per finding. Distinguished there: independently verified (RV-01, -06…-10; RV-04 R1 part), previously identified residuals now corrected and awaiting verification (RV-02, -03, -05), retained limitations (RV-11, -12), owner adjudication (R2-F11).

## T. Counts after R2

| Measure | Before R2 (`0828473`) | After R2 |
|---|---:|---:|
| Requirement records | 775 (578 + 197) | 775 (578 + 197) — IDs, order and count unchanged |
| Records with a changed field | — | 89 |
| Records on the R-CTRL default environment | 351 | 322 |
| PROHIBITED records mapped to a P-group / with a negative-test intent | 247 / 247 | 247 / 247 |
| Owner decisions | 26 (1 resolved by evidence; 25 OPEN) | 26 (1; 25 OPEN) |
| Quotations passing | 775 | 775 |

## U. Requirement-level change ledger (89 records)

Each row names the register fields changed in R2 (field-level replacements only; no regeneration). "R2" marks every changed value in the register. The corrected values and their rationale are in the environment ledger (one row per record).

| ID | Source (register heading) | Fields changed | Disposition | Finding |
|---|---|---|---|---|
| C03A-LIC-0044 | §1.E, L249 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0045 | §1.E, L249 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0046 | §1.E, L249 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0047 | §1.E, L249 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0048 | §1.E, L249 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0049 | §1.E, L250 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0053 | §1.E, L254 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0080 | §2C, L386 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0112 | §6, L576–580 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0128 | §7.2, L641 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0135 | §7.4, L705 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0159 | §7.5, L739–751 | E.Environment, E.Production activation, F.Finding/Open question (F08) | CORRECTED | R2-F03 |
| C03A-LIC-0167 | §7A, L805 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0168 | §7A, L807–819 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0169 | §7A, L821 | E.Environment, E.Production activation, A.Supporting references | CORRECTED | R2-F06, R2-F01 |
| C03A-LIC-0191 | §8.1, L853 | E.Environment, E.Production activation, F.Finding/Open question (F05) | UNRESOLVED_SOURCE_CONFLICT | R2-F01, R2-F01 (F05 marker) |
| C03A-LIC-0205 | §8.3, L873 | E.Production activation, F.Negative-test intent | CORRECTED | R2-F04, R2-F01 |
| C03A-LIC-0210 | §8.3, L878 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0215 | §8A, L934 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0216 | §8A, L935 | E.Environment, E.Production activation | CORRECTED | R2-F02 |
| C03A-LIC-0217 | §8A, L936 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0218 | §8A, L937 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0224 | §9.2, L996 | F.Negative-test intent | VERIFIED_RETAIN | R2-F04 |
| C03A-LIC-0226 | §9.2, L998–999 | F.Negative-test intent | VERIFIED_RETAIN | R2-F07 |
| C03A-LIC-0234 | §9.3, L1036 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0236 | §9.3, L1038 | E.Production activation, E.Build | CORRECTED | R2-F01 |
| C03A-LIC-0247 | §9A, L1070 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0320 | §10.6, L1192–1196 | F.Finding/Open question (F08) | CORRECTED | R2-F03 |
| C03A-LIC-0321 | §10.6, L1197 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0377 | §11.1, L1304 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0378 | §11.1, L1305 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0393 | §11.2, L1327–1329 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0394 | §11.2, L1331–1334 | E.Environment, E.Production activation, F.Finding/Open question (F05) | UNRESOLVED_SOURCE_CONFLICT | R2-F01, R2-F01 (F05 marker) |
| C03A-LIC-0397 | §11A, L1360–1362 | F.Finding/Open question (F08) | CORRECTED | R2-F03 |
| C03A-LIC-0400 | §11B, L1377–1384 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0405 | §12.1, L1404 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0438 | §12.3, L1447 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0447 | §12.5, L1470 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0453 | §12.5, L1479 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0454 | §12.5, L1481 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0455 | §12.5, L1482 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0457 | §12.5, L1484 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0465 | §12A, L1518 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0472 | §12B.2, L1583–1585 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0474 | §12C, L1593–1601 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0478 | §12D, L1616–1618 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0488 | §12E.3, L1673–1686 | B.Normalised | VERIFIED_RETAIN | R2-F09 |
| C03A-LIC-0514 | §20.1, L2132 | E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0515 | §20.1, L2133 | E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0517 | §20.1, L2142 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0520 | §20.2, L2154 | E.Production activation, E.Build, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0524 | §20.3, L2168 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0531 | §21, L2234–2251 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0534 | §21, L2257 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0556 | §23, L2337 | E.Environment, E.Production activation, E.Synthetic demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-LIC-0557 | §23, L2338 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0558 | §23, L2339 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0561 | §23, L2349–2350 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0562 | §23, L2351 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0564 | §24, L2358–2373 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0567 | §25.3, L2421–2438 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-LIC-0577 | §12.5, L1480 | E.Production activation | CORRECTED | R2-F01 |
| C03A-LIC-0578 | Banner v1.5, L95–96 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0008 | §3, L165 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0017 | §4, L222 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0025 | §5, L253 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0035 | §6.3, L324–331 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0086 | §10.2C, L705–706 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo, F.Finding/Open question (F08) | UNRESOLVED_SOURCE_CONFLICT | R2-F03 |
| C03A-CHT-0087 | §10.2C, L707 | E.Environment, E.Production activation, F.Finding/Open question (F05) | UNRESOLVED_SOURCE_CONFLICT | R2-F01, R2-F01 (F05 marker) |
| C03A-CHT-0088 | §10.2C, L708–709 | E.Environment, E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0111 | §12A.1, L956 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0149 | §20.3, L1398 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0159 | §22, L1443 | E.Environment, E.Production activation, F.Finding/Open question (R2-F05) | CORRECTED | R2-F05 |
| C03A-CHT-0161 | §22, L1445–1452 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0162 | §22, L1453 | F.Finding/Open question (F08) | CORRECTED | R2-F03 |
| C03A-CHT-0163 | §22, L1454 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0164 | §22, L1455–1457 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0167 | §24, L1510–1525 | F.Open question (R2-F08), heading, A.Lines, A.Faithful extract | VERIFIED_RETAIN | R2-F08 |
| C03A-CHT-0168 | §24, L1526–1529 | F.Open question (R2-F08), heading, A.Lines, A.Faithful extract | VERIFIED_RETAIN | R2-F08 |
| C03A-CHT-0172 | §26.1, L1616–1618 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0174 | §26.1, L1621–1622 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0177 | §26.1, L1633–1634 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0181 | §26.5, L1687–1696 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0187 | §28.5, L1785–1787 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0188 | §28.5, L1788–1790 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0189 | §28.5, L1791–1793 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0190 | §28.5, L1794 | E.Environment, E.Production activation, E.Build, E.Synthetic demo, E.External demo | CORRECTED | R2-F01 |
| C03A-CHT-0194 | §29, L1871–1876 | E.Production activation | CORRECTED | R2-F01 |
| C03A-CHT-0195 | §29, L1878–1884 | E.Production activation | CORRECTED | R2-F01 |

## V. Continuation ledger for the next independent review (instruction §23)

**Populations reproduced (VERIFIED from Git and the R1 evidence list):** review queue 432 = 235 changed + 6 new + 242 long − 51 overlap; 248 long and new records read semantically by review R2; **184** changed short records not read semantically (235 − 51); the changed set was recomputed by comparing every record body at `6e77106` and `0828473` (235 changed; 6 new), and the 242 long records are the list in the R1 evidence §V (142 + 100; the 51 overlap and 184 residual recomputed from it).

**What the next review must assess:**

1. **The complete environment ledger** — all 775 dispositions (not only the 84 corrected or conflicted records).
2. The **184** changed short records from R1 (first column below).
3. **Every record modified in R2** (89; second column). R2 added no record.
4. **Attribute D** (experience implications) for all 775 records: not adjudicated in R1 or R2 (only presence checks).
5. Any further material attribute the reviewer identifies (attributes E–F outside environment; semantic accuracy of negative-test intents mapped in R2-F04/F07).
6. Mandatory reading the reviewer's own session must complete (instruction-level requirement for the reviewer).

Union of items 2 and 3, deduplicated: **233** records (184 + 89 − 40 overlap).

| ID | In the 184 | Modified in R2 | R2 environment disposition |
|---|---|---|---|
| C03A-CHT-0008 | — | R2 | CORRECTED |
| C03A-CHT-0011 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0017 | — | R2 | CORRECTED |
| C03A-CHT-0025 | — | R2 | CORRECTED |
| C03A-CHT-0034 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0035 | — | R2 | CORRECTED |
| C03A-CHT-0044 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0045 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0050 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0055 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0061 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0072 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0086 | — | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-CHT-0087 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-CHT-0088 | — | R2 | CORRECTED |
| C03A-CHT-0089 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0111 | — | R2 | CORRECTED |
| C03A-CHT-0120 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0133 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0142 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0149 | — | R2 | CORRECTED |
| C03A-CHT-0156 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0157 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0158 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0159 | 184 | R2 | CORRECTED |
| C03A-CHT-0161 | — | R2 | CORRECTED |
| C03A-CHT-0162 | 184 | R2 | CORRECTED |
| C03A-CHT-0163 | — | R2 | CORRECTED |
| C03A-CHT-0164 | — | R2 | CORRECTED |
| C03A-CHT-0167 | — | R2 | VERIFIED_RETAIN |
| C03A-CHT-0168 | — | R2 | VERIFIED_RETAIN |
| C03A-CHT-0172 | 184 | R2 | CORRECTED |
| C03A-CHT-0173 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0174 | — | R2 | CORRECTED |
| C03A-CHT-0177 | 184 | R2 | CORRECTED |
| C03A-CHT-0181 | — | R2 | CORRECTED |
| C03A-CHT-0183 | 184 | — | VERIFIED_RETAIN |
| C03A-CHT-0187 | 184 | R2 | CORRECTED |
| C03A-CHT-0188 | — | R2 | CORRECTED |
| C03A-CHT-0189 | 184 | R2 | CORRECTED |
| C03A-CHT-0190 | — | R2 | CORRECTED |
| C03A-CHT-0194 | — | R2 | CORRECTED |
| C03A-CHT-0195 | — | R2 | CORRECTED |
| C03A-LIC-0004 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0007 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0017 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0018 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0035 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0036 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0037 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0038 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0039 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0040 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0044 | 184 | R2 | CORRECTED |
| C03A-LIC-0045 | 184 | R2 | CORRECTED |
| C03A-LIC-0046 | 184 | R2 | CORRECTED |
| C03A-LIC-0047 | 184 | R2 | CORRECTED |
| C03A-LIC-0048 | 184 | R2 | CORRECTED |
| C03A-LIC-0049 | 184 | R2 | CORRECTED |
| C03A-LIC-0053 | 184 | R2 | CORRECTED |
| C03A-LIC-0057 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0059 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0065 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0067 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0071 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0080 | — | R2 | CORRECTED |
| C03A-LIC-0083 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0084 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0085 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0086 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0087 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0088 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0089 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0100 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0112 | — | R2 | CORRECTED |
| C03A-LIC-0120 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0121 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0122 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0123 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0124 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0125 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0126 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0128 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0132 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0135 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0143 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0144 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0146 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0151 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0152 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0156 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0158 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0159 | — | R2 | CORRECTED |
| C03A-LIC-0167 | — | R2 | CORRECTED |
| C03A-LIC-0168 | 184 | R2 | CORRECTED |
| C03A-LIC-0169 | — | R2 | CORRECTED |
| C03A-LIC-0173 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0174 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0175 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0181 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0182 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0183 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0185 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0186 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0188 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0189 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0190 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0191 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0194 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0195 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0196 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0198 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0199 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0200 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0201 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0203 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0205 | 184 | R2 | CORRECTED |
| C03A-LIC-0207 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0208 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0209 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0210 | 184 | R2 | CORRECTED |
| C03A-LIC-0211 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0212 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0214 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0215 | 184 | R2 | CORRECTED |
| C03A-LIC-0216 | 184 | R2 | CORRECTED |
| C03A-LIC-0217 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0218 | 184 | R2 | CORRECTED |
| C03A-LIC-0219 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0224 | — | R2 | VERIFIED_RETAIN |
| C03A-LIC-0226 | — | R2 | VERIFIED_RETAIN |
| C03A-LIC-0233 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0234 | — | R2 | CORRECTED |
| C03A-LIC-0236 | — | R2 | CORRECTED |
| C03A-LIC-0239 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0247 | — | R2 | CORRECTED |
| C03A-LIC-0260 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0262 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0265 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0266 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0269 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0295 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0299 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0301 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0303 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0312 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0315 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0320 | 184 | R2 | CORRECTED |
| C03A-LIC-0321 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0323 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0338 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0353 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0359 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0361 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0377 | — | R2 | CORRECTED |
| C03A-LIC-0378 | — | R2 | CORRECTED |
| C03A-LIC-0386 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0387 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0388 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0389 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0390 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0391 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0392 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0393 | — | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0394 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0397 | — | R2 | CORRECTED |
| C03A-LIC-0400 | — | R2 | CORRECTED |
| C03A-LIC-0405 | 184 | R2 | CORRECTED |
| C03A-LIC-0406 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0407 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0408 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0410 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0411 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0412 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0413 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0416 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0432 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0433 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0437 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0438 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0441 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0447 | 184 | R2 | CORRECTED |
| C03A-LIC-0448 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0449 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0450 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0451 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0452 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0453 | 184 | R2 | CORRECTED |
| C03A-LIC-0454 | 184 | R2 | CORRECTED |
| C03A-LIC-0455 | 184 | R2 | CORRECTED |
| C03A-LIC-0457 | 184 | R2 | CORRECTED |
| C03A-LIC-0465 | — | R2 | CORRECTED |
| C03A-LIC-0468 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0472 | 184 | R2 | CORRECTED |
| C03A-LIC-0474 | — | R2 | CORRECTED |
| C03A-LIC-0475 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0477 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0478 | — | R2 | CORRECTED |
| C03A-LIC-0484 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0488 | — | R2 | VERIFIED_RETAIN |
| C03A-LIC-0489 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0490 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0491 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0492 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0493 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0494 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0501 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0502 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0503 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0506 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0510 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0514 | 184 | R2 | CORRECTED |
| C03A-LIC-0515 | — | R2 | CORRECTED |
| C03A-LIC-0517 | 184 | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0520 | — | R2 | CORRECTED |
| C03A-LIC-0521 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0524 | — | R2 | CORRECTED |
| C03A-LIC-0528 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0531 | 184 | R2 | CORRECTED |
| C03A-LIC-0534 | — | R2 | CORRECTED |
| C03A-LIC-0539 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0544 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0556 | — | R2 | UNRESOLVED_SOURCE_CONFLICT |
| C03A-LIC-0557 | — | R2 | CORRECTED |
| C03A-LIC-0558 | — | R2 | CORRECTED |
| C03A-LIC-0561 | — | R2 | CORRECTED |
| C03A-LIC-0562 | — | R2 | CORRECTED |
| C03A-LIC-0563 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0564 | 184 | R2 | CORRECTED |
| C03A-LIC-0567 | 184 | R2 | CORRECTED |
| C03A-LIC-0572 | 184 | — | VERIFIED_RETAIN |
| C03A-LIC-0577 | — | R2 | CORRECTED |
| C03A-LIC-0578 | — | R2 | CORRECTED |

## W. Validation methods and results

Read-only commands run in the repository (application tests and the external conductor validator were not run). The suite is a session script; its output is reproduced verbatim. Checks marked "presence" establish field presence or consistency, not semantic accuracy.

```
1 repository identity/ancestry | PASS | branch docs/AIX-UI-MASTER-001-C03A; HEAD 0828473; parent 6e77106; main=origin/main=origin/HEAD 2b582da
2 original and R1 source counts | PASS | 6e77106 (572, 197) = 769; 0828473 (578, 197) = 775
3 current population; unique stable IDs | PASS | 578 + 197 = 775; unique 775; contiguous True
4 environment ledger coverage | PASS | 775 rows; unique 775; order equals register order True
5 R-CTRL default populations | PASS | 6e77106 394; 0828473 351; working tree after R2 322 (all individually dispositioned VERIFIED_RETAIN in the ledger)
6 R2-F01 corrections applied to register field E | PASS | 43 env and 81 activation values matched; mismatches []; default-env records not VERIFIED_RETAIN []
7 LIC-0216 fail-closed in every environment | PASS | R2 (R2-F02) corrected: Every environment (fail closed): the §12A gate operates in every en
8 F08 conflict-marker consistency | PASS | 9 full + 4 element records; distinct activation values 1; distinct synthetic values 1; env prefix uniform True; Finding/OD-UXM-18 present True
9 prohibition and negative-test traceability | PASS | PROHIBITED 247; mapped 247; with intent 247; LIC-0224 groups ['P5', 'P7', 'P10', 'P24', 'P25']; LIC-0226 groups ['P12', 'P13', 'P15', 'P16', 'P17', 'P18', 'P19'] (mapping presence only, not semantic accuracy)
10 CHT-0159 attributes | PASS | per-part environment; OD-UXM-26 extension noted; classification CONDITIONAL retained
11 seven-day source traceability (LIC-0169) | PASS | L816, L934, LIC-0168 present in field A and E
12 CHT-0167/0168 boundaries | PASS | CHT-0167 L1510–1524 (criteria 15–29); CHT-0168 L1525–1529 (criteria 30–34)
13 explicit production non-activation wording (LIC-0488) | PASS | normalised text
14 source hashes and Git blobs | PASS | ARC-00 a82ee5a40d6d… blob 5eccca7e 164449 B; ARC-01 15ad9db13a21… blob f5da635e 84318 B; masters unchanged since 2b582da
15 requirement quotation references | PASS | C03A_LICENCE_REQUIREMENTS_REGISTER.md: 578 pass, 0 fail; C03A_CHARTER_REQUIREMENTS_REGISTER.md: 197 pass, 0 fail
17 owner decision integrity | PASS | 26 IDs: {'RESOLVED': 1, 'OPEN': 25}
18 append-only integrity (ODR, FR, CR) | PASS | OWNER_DECISION_REGISTER: prefix-preserved True, +16/-0; FINDINGS_REGISTER: prefix-preserved True, +37/-0; CONTINUATION_ROADMAP: prefix-preserved True, +9/-0
19 historical source manifest | PASS | 4/4 OK
20 original mandate structure | PASS | 66 sections; 13 Parts; unchanged
21 preserved review and instruction checksums | PASS | instruction block 75f295bc2ae2… = as-received; review block 287e32231b3d… (one redaction); review as-received 670732f7dbe9…
22 documentation links (all relative links in the 13 Markdown files) | PASS | broken 0 []
23 task.json validity | PASS | valid JSON; review 2; remediation 2; NOT_ACCEPTED; 21 record paths exist
24 whitespace | PASS | git diff --check: clean; files with any trailing whitespace (incl. untracked new files): []
25 sensitive-data scan (14 authorised paths) | PASS | hits []
26 repository integrity | PASS | git fsck exit 0
27 authorised changed-path scope | PASS | 14 changed paths; outside authorised set []
```

Check 16 of the instruction's list (original and R1 counts) is check 2; the "complete current registry population" is check 3; "complete environment-assessment ledger coverage" is check 4; "R-CTRL populations" is check 5.

## X. Changed paths

The 14 authorised paths only: the report; the two registers; the new environment ledger; PROGRAMME_STATUS; HANDOVER; ODR, FINDINGS_REGISTER and CONTINUATION_ROADMAP (append-only); `task.json`; and the four new task records (`04-review-r2.md`, `05-remediation-r2.md`, `05-remediation-r2-evidence.md`, `05-remediation-r2-instruction.md`). Authorised-scope check: §W check 27.

## AB. Recommended scope for the independent review of R2

1. Re-derive the populations in §G and §V.
2. Assess all 775 ledger rows against source; do not sample corrected records only.
3. Verify the 12 UNRESOLVED_SOURCE_CONFLICT rows keep the strict reading and invent no exception.
4. Verify the 51 sweep corrections and the §13-named corrections against source.
5. Read the 184 changed short records and the R2-modified records; assess attribute D.
6. Verify the report §L.3 mapping and the three widened negative-test intents.
7. Confirm append-only integrity and that no protected path changed.
8. Complete any mandatory reading the reviewer's own instruction requires.
