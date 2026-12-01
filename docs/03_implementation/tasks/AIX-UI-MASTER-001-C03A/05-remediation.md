# 05 Remediation — AIX-UI-MASTER-001-C03A, round R1

> **Status: REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.** This is the remediating session's own account. It proves nothing by itself (tasks README); the facts and reproducible checks are in [05-remediation-evidence.md](05-remediation-evidence.md). No correction below is independently verified, and no finding is closed.

## 1. Basis and authorisation

| Item | Value |
|---|---|
| Reviewed implementation | `6e77106ed6f3a60a37243376d303beda509acb55` (unchanged; not amended) |
| Independent review | [04-review.md](04-review.md): Claude Opus 5.5, verdict **REMEDIATE**; findings `AIX-UI-MASTER-001-C03A-RV-01…RV-12` (0 BLOCKER, 0 HIGH, 4 MEDIUM, 4 LOW, 4 INFO) |
| Owner authorisation | One bounded, documentation-only remediation round (R1), one local commit, 13 named paths. Instruction preserved at [05-remediation-instruction.md](05-remediation-instruction.md); owner-confirmed SHA-256 `ded8f892a31e7cc3f57ba35e8d66b9b25e40bfab18452fd705f164f22ff1c0b1` |
| Owner decisions in the instruction | RV-01: the comprehensive inventory option. RV-08: the front-matter edit is **not** ratified; restore it exactly. OD-UXM-26: recorded scope extended to RV-04a and RV-04b only. RV-11: GA-07 stays deferred |
| What the authorisation does not approve | The source conflicts, owner decisions, programme architecture, regulatory interpretations and application implementation |

## 2. Implementing session

| Item | Declaration |
|---|---|
| Model | Claude Sonnet 5.5 (`claude-sonnet-5-5`), as stated by the session environment; the owner's per-task selection under STATE-004 (no permanent exception) |
| Effort | High requested; actual effort **UNVERIFIED** (not observable from inside the session) |
| Session | New conversation; serial; one repository writer; no sub-agents; no network access; the remote was not contacted |
| Automatically loaded context | The user-level `~/.claude/CLAUDE.md` (accuracy protocol) and the user's auto-memory index, which includes AIX project summaries. **Memory was not used as a source; no memory was created or changed.** The repository root `CLAUDE.md` was read explicitly |
| Independence | This session made the corrections and ran the checks. **They are self-checks, not independent review.** The session is independent of the original implementation session and of the review session (no access to either session's scratchpad) |

## 3. Results by finding

| Finding | Sev. | Result | Where |
|---|---|---|---|
| RV-01 Prohibition inventory | MEDIUM | 15 new groups P41–P55 (each with source, records, product, scope, class, environment, conditions, exceptions, negative-test intent and the reason a new group was needed); 110 previously unmapped PROHIBITED records mapped; 247/247 PROHIBITED records now in at least one group. P1–P40 identifiers preserved | Report §L.1–§L.4 |
| RV-02 Negative-test intent | MEDIUM | All 186 PROHIBITED records whose intent was "UNRESOLVED — C-16" or "—" now carry an R1 intent: 110 non-restatement (record-specific or group-derived), 76 restatements (group plus primary). New LIC-0574 also. Group intents filled for P7, P14, P15, P18, P20, P27, P33, P34 and P40. All PROPOSED; executable test design stays with C-16 | Registers field F; report §L |
| RV-03 Environment | MEDIUM | 87 records inspected individually; 47 environment fields corrected (production controls, production-readiness prerequisites, production-activation gates, non-production, DEMO and external-demo restrictions, mixed rows); universal rules retained; LIC-0128 and LIC-0135 left unchanged because F08 is unresolved | Evidence §H; report §S |
| RV-04a Travel Rule parameters | MEDIUM | LIC-0573 (`counterparty_vasp_dd_required = true`) and LIC-0574 (`travel_rule_block_on_missing_data = true`) extracted; LIC-0301, -0303 flagged; NR-022 rationale corrected; C03A-F10 extended; OD-UXM-26 appended. No threshold, field set, retention or exception invented | Report §P.R1; ODR §9 |
| RV-04b Executable PTR | MEDIUM | Intra-ARC-00 tension recorded (§9.2 L996 vs §11.2 L1331–1334; §8A L915); LIC-0224, -0394 flagged; C03A-F05 extended; OD-UXM-26 appended; consequences for C-06 and C-16 recorded. Executable PTR not authorised | Report §T (R1 extensions) |
| RV-04c, RV-04d | — | C03A-F17 extended (ARC-00 L1696, L2415; LIC-0490); C03A-F04 extended (ARC-01 L434; CHT-0044). No duplicate findings | Report §T |
| RV-05 CHT-0159 | LOW | RESTATES → CROSS-DOC; wording separates the MB route from the Exchange capability; approval-condition difference recorded, unresolved | CHT-0159; report §T |
| RV-06 Summaries | LOW | N-01 wording corrected (item 1 literal; items 9 and 14 inferred, conditional); "Binance": 5 occurrences, 5 lines, 4 records; OD-UXM-18 clarification appended | Report §A, §M, §U; ODR §9; FINDINGS §12 |
| RV-07 Atomicity | LOW | LIC-0265 → + LIC-0575; LIC-0416 → + LIC-0576; LIC-0454 → + LIC-0577 (approval gate, PRIMARY). Stable IDs kept; new IDs after the original range. LIC-0531, -0564, -0168 per-condition atomisation carried to C-05/C-16 | Registers; ROADMAP §12 |
| RV-08 GA-04R deviation | LOW | `baseline_commit: 9ac9bd9` restored exactly in ODR, FINDINGS_REGISTER and CONTINUATION_ROADMAP (value at `2b582da` VERIFIED); otherwise append-only; current baseline recorded by append (ODR §9) and in PROGRAMME_STATUS / HANDOVER | Evidence §O |
| RV-09 Terminology | INFO | Heading-delimited units, records plus non-requirement units, atomic records, primary/refining, restatements, non-requirement units, mechanical and semantic verification defined and applied | Report §Y; register §3 |
| RV-10 Classification | INFO | LIC-0510 → RECOMMENDED ("should"); LIC-0501…0503 → MANDATORY (same normative form as ARC-01 §24); LIC-0004's binding sentence split to LIC-0578 (MANDATORY, RESTATES §21 rule 3) | Registers |
| RV-11 Evidence limitation | INFO | Retained as a disclosed limitation: generator not recovered or reproduced; original execution-instruction fidelity limitation retained; R1 instruction and review preserved in this task record; GA-07 deferred | This record; evidence §R |
| RV-12 Process | INFO | Retained as a disclosed limitation; neither the implementation nor the first review completed full governance reading; the next review must | Evidence §R |

## 4. Governance interpretations made (disclosed for review)

1. **Editing existing C-03a outputs under GA-04R.** GA-04R clause 2 lets a task *create* its report and registries and clause 3 excludes "planning/ (existing files)". R1 modified the existing C-03a report and registries because the owner named those exact paths in the R1 instruction (§23), and root `CLAUDE.md` §6 and the tasks README allow edits to specifically named documentation files. R1 read clause 3's "existing files" as the preserved planning reports (Wave 00, C-01), which the owner's §24 also protects. INFERRED interpretation; GA-04R itself is unchanged. The reviewer should confirm it.
2. **Preserving an instruction in `tasks/`.** The tasks README forbids storing "prompts assembled with file contents". The R1 instruction is an owner instruction, not a prompt assembled with file contents, and the owner authorised this exact path. No `prompts/` file was created.
3. **Size guard vs full reading; reading deviation.** Root `CLAUDE.md` §2 forbids loading very large files whole. R1 read root `CLAUDE.md`, `CURRENT_STATE.md`, the tasks README, GA-04R and the review in full, and STATE-004, STATE-006 and the GOV-001 acceptance record only by targeted section. It did **not** read DOCUMENT_REGISTER, DECISION_LOG, OPEN_FINDINGS, MODULE_STATUS or several programme records (exact list: evidence §R). That is a disclosed deviation from instruction §6. The registers were edited record by record with scratchpad scripts, not loaded whole.

## 5. What did not change

The masters, the mandate, the Wave 00 and C-01 reports, the source manifest, `prompts/`, the programme README, PROPOSED_GOVERNANCE_AMENDMENTS, CURRENT_STATE, DOCUMENT_REGISTER, DECISION_LOG, OPEN_FINDINGS, MODULE_STATUS, root `CLAUDE.md`, STATE-004, the UI README, all previous acceptance records, the original `01-plan.md`, `02-implementation-report.md` and `03-evidence.md`, and everything under `platform/`, `.github/` and `.claude/`. No owner decision was approved or resolved; no finding was closed; no regulatory interpretation was made.

## 6. Status and next step

**C-03a: REMEDIATED / REVIEW_REQUIRED / NOT_ACCEPTED.** Wave 00 IN_PROGRESS / NOT_ACCEPTED; programme architecture NOT_ACCEPTED; UXM-01…08 not accepted; application implementation NOT_AUTHORISED; C-03b NOT_STARTED / NOT_AUTHORISED.

**Next:** a fresh-context independent delta review (scope: evidence §V and §AB), then the owner's acceptance decision. This session does not review or accept its own corrections.
