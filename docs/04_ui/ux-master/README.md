---
document_id: AIX-UI-MASTER-001-IDX
title: AIX-UI-MASTER-001 — Complete Institutional Platform Experience Programme (index)
version: N/A
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Navigation entry point and source provenance for the AIX-UI-MASTER-001 programme records
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 9ac9bd9
---

# AIX-UI-MASTER-001 — Complete Institutional Platform Experience Programme

**Programme status: Wave 00 IN_PROGRESS / NOT_ACCEPTED. Programme architecture NOT_ACCEPTED. Application implementation NOT_AUTHORISED.** `AIX-UI-MASTER-001-DOC-001` (the documentation migration that created these records) is **ACCEPTED / MERGED** (PR #27, `9ac9bd9`), as are `AIX-UI-MASTER-001-GOV-001` (PR #28, `2b582da`) and `AIX-UI-MASTER-001-C03A` (requirements discovery for ARC-00 and ARC-01 only; PR #29, `761afea`). `AIX-UI-MASTER-001-GOV-002` is **OWNER ACCEPTED / PUBLICATION PENDING** (as at 2026-12-07; owner-accepted at `caa02b8`, not published, not merged). C-03b is **NOT_STARTED / NOT_AUTHORISED**. For current status read [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) and [HANDOVER.md](HANDOVER.md). Nothing in this directory is accepted architecture, an approved requirement, an implementation or a regulatory position. **Recording a proposal here does not accept it.**

## 1. Authority

- This directory holds the programme records of AIX-UI-MASTER-001, the planning programme for the complete A-to-Z institutional platform experience (UI design and connected synthetic demonstration). It is placed under `docs/04_ui/` because its subject is UI design governance (DOCUMENT_REGISTER §4c).
- It carries **no authority over** the masters (`docs/01_masters/`), `DECISION_LOG.md`, `DOCUMENT_REGISTER.md`, `OPEN_FINDINGS.md`, module records or acceptance records. Where anything here conflicts with them, they win. A UI decision that contradicts an approved backend or regulatory position is a defect in the UI decision ([`../README.md`](../README.md), "Relationship to Backend Governance").
- The location and these records were established by task `AIX-UI-MASTER-001-DOC-001` under a session-relayed owner directive that GitHub be the comprehensive canonical source of truth for the programme. That directive authorises documentation preservation only. The owner accepted DOC-001 on 30 Nov 2026 within its bounded documentation scope (at `98f7bc5`), and PR #27 merged it into protected `main` (`9ac9bd9`), so this location is the programme's documentation baseline. That acceptance accepts no content. The living records' document IDs (`AIX-UI-MASTER-001-STS`, `-HND`, `-RDM`, `-ODR`, `-FND`, `-GOV`) are registered as DRAFT programme records in DOCUMENT_REGISTER §4c, and this index (`-IDX`) is listed there as index-only. That registration was made by `AIX-UI-MASTER-001-GOV-001` (GA-01) and was **owner-accepted on 30 Nov 2026** at `edebc649`; it has taken effect on protected `main` since PR #28 (`2b582da`). *(Previously: "it takes effect on protected `main` only from the separately authorised merge (pending at acceptance)"; and before that "REVIEW_REQUIRED, not accepted".)* The ID scheme of the eight UXM deliverables is still OPEN (OD-UXM-15). *(Previously recorded here, superseded: "The location itself is PROPOSED until the owner accepts DOC-001. Document IDs `AIX-UI-MASTER-001-*` are provisional and unregistered (GA-01)".)*
- The repository is independently developed software. Nothing here states or implies a licensed entity or a regulatory approval (root `CLAUDE.md` §1).

## 2. Layout

Living records (updated by later tasks) sit at the top level. Preserved historical records sit in subdirectories and are **not edited**; later corrections go into the living records or into later reports.

```text
docs/04_ui/ux-master/
├── README.md                          index, authority, provenance (this file)
├── HANDOVER.md                        next-session continuation record
├── PROGRAMME_STATUS.md                current status, architecture dependencies, coverage metrics
├── CONTINUATION_ROADMAP.md            C-01…C-18, dependencies, execution order, waves 00–14
├── OWNER_DECISION_REGISTER.md         26 programme decisions (OD-UXM-01…26: 01 resolved by evidence, 25 OPEN, 0 owner-approved) + related open decisions
├── FINDINGS_REGISTER.md               programme planning findings + references to OPEN_FINDINGS.md
├── PROPOSED_GOVERNANCE_AMENDMENTS.md  proposed task procedure + proposed amendments (GA-01…03 implemented by GOV-001; see its Part 3)
├── SOURCE_MANIFEST.sha256             SHA-256 of the preserved files below (shasum -c)
├── mandate/
│   └── AIX-UI-MASTER-001.md                                   master execution mandate (preserved)
├── planning/
│   ├── AIX-UI-MASTER-001_Wave00_Planning_Report.md            Wave 00 report (preserved; redacted)
│   ├── AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md C-01 report (preserved; redacted)
│   └── AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md C-03a discovery report (accepted within its discovery scope only)
├── registries/
│   ├── C03A_LICENCE_REQUIREMENTS_REGISTER.md                  C-03a ARC-00 source requirement register
│   ├── C03A_CHARTER_REQUIREMENTS_REGISTER.md                  C-03a ARC-01 source requirement register
│   └── C03A_ENVIRONMENT_APPLICABILITY_ASSESSMENT.md           C-03a environment applicability ledger
└── prompts/
    ├── AIX-UI-MASTER-001-DOC-001_Task_Prompt.md               DOC-001 task prompt (transcribed)
    └── AIX-UI-MASTER-001-GOV-001.md                           GOV-001 task instruction (as received; GA-11)
```

The provisional structure in the DOC-001 prompt also named `research/`, `registries/`, `decisions/`, `reviews/`, `acceptance/` and `handover/`. `registries/` now exists (created by C-03a, with the three files above); the other five are **not created**, because the UI governance index says not to pre-create empty structure ([`../README.md`](../README.md), "Future Structure"), and because decisions, findings and handover each have one living file here. Reviews and acceptance of programme tasks follow the existing convention under `docs/03_implementation/tasks/<TASK-ID>/`. A later task creates a subdirectory when it actually produces its content (as C-03a did for `registries/`). *(Previously recorded here, superseded: "`registries/` … not created", true before C-03a.)*

## 3. Status of each record

| Record | Programme status |
|---|---|
| [mandate/AIX-UI-MASTER-001.md](mandate/AIX-UI-MASTER-001.md) | **PROPOSED** consolidated execution mandate, v1.0. It describes itself as a "Consolidated Master Execution Prompt (file reconstruction)" and "Proposed for owner-authorised execution". It is **not** a verbatim export of the original conversation. Its content is a minimum discovery mandate, not accepted architecture. |
| [planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md](planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md) | **INCOMPLETE / NOT_ACCEPTED** (historical) |
| [planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md](planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md) | **REPORTED_COMPLETE / INDEPENDENT_VERIFICATION_PENDING / NOT_ACCEPTED** (historical) |
| [planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md](planning/AIX-UI-MASTER-001_C03A_Licence_and_Charter_Discovery_Report.md) | C-03a discovery report: **accepted within the requirements-discovery scope only** (owner, 3 Dec 2026, at `47e75ea`; merged by PR #29). Not accepted architecture; 31 C-03a findings are not closed ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-C03A/06-acceptance.md)) |
| [registries/](registries/) (three C-03a files) | **Accepted discovery outputs, same scope**: 775 atomic discovery records (not 775 unique obligations); they replace no authoritative identifier |
| [prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md](prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md) | Owner task instruction (session-relayed), transcribed |
| [prompts/AIX-UI-MASTER-001-GOV-001.md](prompts/AIX-UI-MASTER-001-GOV-001.md) | Owner task instruction of `AIX-UI-MASTER-001-GOV-001`, as received; owner-confirmed SHA-256 (§4); not edited |
| Living records (top level) | DRAFT; content PROPOSED unless a cited source says otherwise |

## 4. Source provenance and integrity

The three source files were supplied by the owner outside the repository (`~/Downloads/`) and read in full by DOC-001 on 2026-11-29. File modification times are filesystem metadata, not evidence of authorship time.

| Repository copy | Original file | Original bytes / lines | Original SHA-256 | Repository-copy SHA-256 | Change |
|---|---|---|---|---|---|
| `mandate/AIX-UI-MASTER-001.md` | `~/Downloads/AIX-UI-MASTER-001.md` (mtime 2026-11-29T20:10:10+0800) | 94,641 / 2,834 | `b94d11d191a705e0b9ccab3365b5862b77057861811cc227778e3f3a93340716` | identical | **None** (byte-identical) |
| `planning/AIX-UI-MASTER-001_Wave00_Planning_Report.md` | `~/Downloads/AIX-UI-MASTER-001_Wave00_Planning_Report.md` (mtime 2026-11-29T20:50:52+0800) | 99,726 / 693 | `87c1300a0c9505557500ea8dacb5299ef1eaa0ce6b1083d30a55f393f8542808` | `1fe9c3ecc3f5d6418e98b22af5f2cb022b7484858148543813d513a4ff46428a` | 1 line redacted (§4.1) |
| `planning/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md` | `~/Downloads/AIX-UI-MASTER-001_C01_Baseline_Reconciliation_Report.md` (mtime 2026-11-29T21:08:23+0800) | 63,950 / 441 | `02ede2a60e8879526b0998b0b2f47657329ae64df3c15422f2c31d0386f17e09` | `13a86d6a8d761ec1c109a35f2cff958f1b4ee5e2d2edf2f3b32eab1df81043cf` | 2 lines redacted (§4.1) |
| `prompts/AIX-UI-MASTER-001-DOC-001_Task_Prompt.md` | No file: the owner's session prompt for DOC-001 | — | — (no original exists) | see `SOURCE_MANIFEST.sha256` | Transcribed by the DOC-001 session; only the owner can confirm it (DOC-001-F05) |
| `prompts/AIX-UI-MASTER-001-GOV-001.md` | `~/Downloads/AIX-UI-MASTER-001-GOV-001.md`, written on 2026-11-30 by the GOV-001 session from the instruction text the owner pasted, at the owner's explicit direction, then confirmed by the owner | 13,182 / 483 | `3a265bd03fbdf190526df1e8019802d1739bfcd030d99aa7ab5d76a622785663` (**owner-confirmed**, GA-11) | identical | **None** (byte-identical). Owner-confirmed instruction-as-received; byte fidelity to the owner's original document is **UNVERIFIED**. Not listed in `SOURCE_MANIFEST.sha256`, which GOV-001 was not authorised to edit; verify with `shasum -a 256` against the hash here. |

The original SHA-256 values above match the values C-01 recorded for the first two files (C-01 §A).

**Completeness checks (DOC-001):** each original ends with a newline and has no CR characters or trailing whitespace. The mandate has 66 second-level sections (§1–§64, §64A, §65) in 13 Parts and ends with "**END OF PROMPT.**"; the Wave 00 report ends with its completion report; the C-01 report ends with "**Stop.** Awaiting explicit owner review and continuation instructions."

### 4.1 Redaction disclosure

- **What:** the absolute home-directory prefix of the owner's workstation (`/Users/<account-name>`), which appeared in 3 lines: Wave 00 report §B "Toplevel" row; C-01 report §B.1 "Toplevel" row and §M "Durable output path".
- **Replacement:** the literal placeholder `<OWNER_HOME>`, which did not occur in the originals. Nothing else changed.
- **Why:** unnecessary machine-specific information (DOC-001 §12; the tasks README also excludes machine-specific absolute paths). No credential, key, authentication datum, client record or other sensitive personal information was found in any source.
- **How to verify against the originals** (on the owner's workstation, where `$HOME` is the original prefix):

```sh
cd docs/04_ui/ux-master
shasum -a 256 -c SOURCE_MANIFEST.sha256                       # repository copies
for f in planning/*.md; do sed "s#<OWNER_HOME>#$HOME#g" "$f" | shasum -a 256; done
# expected: 87c1300a… (Wave 00) and 02ede2a6… (C-01), the original hashes above
```

## 5. Experience scope preserved (mandate)

The mandate is preserved in full, so the entire A-to-Z scope remains in force for planning: AIX Spot, AIX OTC, AIX Pay, AIX RWA and the AIX Exchange securities-market capability (Doc 00 v1.6 §2B: four strategic product pillars plus one securities-market capability); public visitors, applicants, invited users and payment checkout users; clients, merchants, issuers, investors and exchange participants; staff; system actors; external stakeholders; shared financial infrastructure; all applicable compliance and regulatory controls, including the Travel Rule (§23); and every input field, validation, business rule, financial calculation, document, workflow, state, exception and recovery journey (§41–§47, §64A). No screen-count limit applies (§3, §45). The scope is **not** reduced to the existing frontend. Permanent prohibitions are accounted for as exclusions, never as demonstration products (§46, WF-29).

## 6. Where to start

**Entry points into this programme** (added by `AIX-UI-MASTER-001-GOV-001`, GA-01…03; owner-accepted 30 Nov 2026 at `edebc649`; effective on protected `main` since PR #28, `2b582da`; previously "effective … only from the separately authorised merge, pending at acceptance" and before that "REVIEW_REQUIRED"):
- [`CURRENT_STATE.md`](../../00_project_state/CURRENT_STATE.md) §3, §4, §8 and §10;
- the UI governance index [`docs/04_ui/README.md`](../README.md) (Contents);
- [`DOCUMENT_REGISTER.md`](../../DOCUMENT_REGISTER.md) §4c.

**Reading order for a fresh session:**
1. root `CLAUDE.md`;
2. [`CURRENT_STATE.md`](../../00_project_state/CURRENT_STATE.md), which points here;
3. this README (authority, layout, provenance);
4. [HANDOVER.md](HANDOVER.md), which leads to the task records, the [roadmap](CONTINUATION_ROADMAP.md) and the registers in its own reading order (§10). For current programme status read [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) with it.

*(Previously recorded here, superseded: "A fresh session reads root `CLAUDE.md`, then `CURRENT_STATE.md`, then HANDOVER.md". At the time `CURRENT_STATE.md` did not point here — K-4, DOC-001-F09.)*
