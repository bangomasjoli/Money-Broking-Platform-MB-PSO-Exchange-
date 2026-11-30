---
document_id: AIX-UI-MASTER-001-GOV
title: AIX-UI-MASTER-001 — Proposed Task Documentation Procedure and Governance Amendments
version: 0.1
document_status: DRAFT
implementation_status: N/A
module: N/A (programme record; PRT-01 UI planning track)
control: Proposed programme procedure and proposed amendments to governed files (GA-01…GA-03 implemented by AIX-UI-MASTER-001-GOV-001 and owner-accepted 2026-11-30, effective on protected main only after merge; no other amendment applied)
owner: Unassigned
effective_date: N/A
last_reviewed: 2026-11-30
supersedes: none
baseline_commit: 9ac9bd9
---

# AIX-UI-MASTER-001 — Proposed Task Documentation Procedure and Governance Amendments

> **Update at DOC-001 acceptance (2026-11-30).** The owner has now dispositioned GA-01…GA-11, including GA-04R. The dispositions are in **Part 3** below and in [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5–§6, which is the authoritative record. Parts 1 and 2 keep their original proposal wording. No governed file has been amended: the approved-in-principle items need separately authorised tasks.
>
> **Update at GOV-001 acceptance (2026-11-30).** The owner accepted the `AIX-UI-MASTER-001-GOV-001` implementation of GA-01, GA-02 and GA-03 at `edebc649b0f877de0ac20a5627749cec831a1e30`, after an independent review (ACCEPT): [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md). **Acceptance is not effectiveness:** the three governed-index amendments take effect on protected `main` only from the separately authorised publication and merge, which were pending at acceptance. Parts 1 and 2 keep their original proposal wording; GA-04R, GA-05, GA-09, GA-10 and GA-11 are unchanged; GA-06 stays DEFERRED; GA-07 stays APPROVED IN PRINCIPLE with its implementation pending; STATE-004 is unchanged (GA-08) and no standing model-use exception exists.
>
> **Update at GOV-001 (2026-11-30; written at implementation as "IMPLEMENTED / REVIEW_REQUIRED, not accepted", superseded by the acceptance update above).** Task `AIX-UI-MASTER-001-GOV-001` implemented **GA-01, GA-02 and GA-03** under its own owner instruction ([prompts/AIX-UI-MASTER-001-GOV-001.md](prompts/AIX-UI-MASTER-001-GOV-001.md)). It edited `DOCUMENT_REGISTER.md` §4c, `docs/04_ui/README.md` and `CURRENT_STATE.md`. No other governed file was amended. GA-07 still needs a separate governance amendment; GA-06 stays deferred; STATE-004 is unchanged; GA-04R, GA-10 and GA-11 remain applicable. **GA-04R is the operative write authorisation; GA-04 is superseded** (R2-F05).
>
> **Original note (DOC-001):** Everything in this file is PROPOSED. Nothing here amends a master, `DECISION_LOG.md`, `DOCUMENT_REGISTER.md`, `OPEN_FINDINGS.md`, `MODULE_STATUS.md`, `CURRENT_STATE.md`, root `CLAUDE.md`, `STATE-004` or the tasks README. Each amendment names the approval it needs. The procedure in Part 1 applies to AIX-UI-MASTER-001 tasks only, and only once the owner accepts `AIX-UI-MASTER-001-DOC-001`.

## Part 1 — Proposed programme task procedure (DOC-001 §10)

**Applies to:** every AIX-UI-MASTER-001 task (C-02a…C-18, later canonical-documentation, review and implementation tasks). **Relationship to existing rules:** it adds programme-specific steps to root `CLAUDE.md`, `STATE-004`, the tasks README and the user-level accuracy protocol. It relaxes none of them; where any of those is stricter, it wins.

| # | Step | How, in this repository |
|---|---|---|
| 1 | **Read the current programme state** | Run the root `CLAUDE.md` §6 preflight. Read root `CLAUDE.md`, `CURRENT_STATE.md`, then [HANDOVER.md](HANDOVER.md), [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) and [CONTINUATION_ROADMAP.md](CONTINUATION_ROADMAP.md). Confirm the baseline named in the handover still matches `main`; report any difference. |
| 2 | **Read the applicable canonical specifications** | Use the authority order of root `CLAUDE.md` §2. Search and list first; never load the very large files whole. Record per-file read coverage (full / sectioned / not read) (IR-01). |
| 3 | **Identify outstanding decisions and dependencies** | Read [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md) and [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md) and the task's dependency row in the roadmap. If a needed decision is OPEN and affects security, identity, funds, ledger, custody, settlement, compliance or regulatory scope, do not guess: record the competing interpretations and stop that part. |
| 4 | **Execute only the authorised task** | One task (or sub-slice) per session, serial. The task instruction names its scope, output path and branch. No unrelated changes. |
| 5 | **Record research, findings and material decisions** | Write the task report directly to `docs/04_ui/ux-master/planning/` under the name the instruction gives. New planning findings use `<TASK-ID>-F01…` and are added to [FINDINGS_REGISTER.md](FINDINGS_REGISTER.md); new or changed decisions are appended to [OWNER_DECISION_REGISTER.md](OWNER_DECISION_REGISTER.md). Promotion to `OPEN_FINDINGS.md` or `DECISION_LOG.md` is a separate human decision. |
| 6 | **Preserve evidence and source references** | Cite path, section or line and the counting method for every material claim; classify claims VERIFIED / INFERRED / PROPOSED / UNVERIFIED. Machine-readable registries are created under a `registries/` directory only when a task actually produces them. No credentials, client data or machine-specific absolute paths. |
| 7 | **Update task status** | Update [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §1 and the task's record under `docs/03_implementation/tasks/<TASK-ID>/` (`02-implementation-report.md`, `task.json`, using existing vocabulary values only). |
| 8 | **Update relevant coverage metrics** | Update [PROGRAMME_STATUS.md](PROGRAMME_STATUS.md) §3 with explicit denominators and separate analysed / designed / implemented / independently tested / owner-accepted counts. No combined percentage. |
| 9 | **Record unresolved issues** | Unexamined scope, blockers and limitations go in the task report and in the handover. |
| 10 | **Produce the next-session handover** | Replace the current-state sections of [HANDOVER.md](HANDOVER.md) so that a fresh session can continue without any conversation. Earlier handover content is preserved by Git history (DEC-003). |
| 11 | **Identify the next authorised task** | State the recommended next task, its preconditions, model and effort. Never start it in the same session. |
| 12 | **Observe independent review and owner acceptance** | Critical or architecture-bearing outputs need a fresh-context independent review with declared model and effort, then explicit owner acceptance. An implementing session never accepts its own work. Push, PR and merge need explicit owner authorisation. |

**Durability rule.** Downloads folders and session scratchpads are never the sole location of a permanent project record. If a task cannot write to the repository, it stops and reports rather than leaving the only copy outside it.

## Part 2 — Proposed amendments to governed files (not applied)

| ID | Target | Proposed change | Why | Approval required |
|---|---|---|---|---|
| **GA-01** | [`DOCUMENT_REGISTER.md`](../../DOCUMENT_REGISTER.md) §4c | Add a §4c note or rows for the programme records under `docs/04_ui/ux-master/` (index `AIX-UI-MASTER-001-IDX` index-only per the §4c convention; the other records DRAFT). Record the three preserved sources as historical programme records, not controlled specifications. | The register is the sole version authority. This checkpoint did not edit it because the task did not name it (tasks README; `STATE-004` says register updates follow documented human acceptance). Related: `GOV-FIND-003`. | Owner, after acceptance of DOC-001 |
| **GA-02** | [`docs/04_ui/README.md`](../README.md) §Contents | Add one entry pointing to [`ux-master/README.md`](README.md), stating the programme status (IN_PROGRESS / NOT_ACCEPTED) and that it carries no authority over the masters. | Discoverability from the UI governance index. | Owner |
| **GA-03** | [`CURRENT_STATE.md`](../../00_project_state/CURRENT_STATE.md) §3 / §8 | Add a pointer to the programme and its handover. Best combined with the separate V2-SHELL-01 / `CI-FIND-001` reconciliation (OD-UXM-20, N-07). | CURRENT_STATE is the first file a session reads. Not updated now: it is updated at accepted tasks or checkpoints. | Owner (separate governance task) |
| **GA-04** *(SUPERSEDED by GA-04R — see Part 3; historical proposal wording preserved; not operative)* | Programme write authorisation (master mandate §1 and §63 versus the DOC-001 directive) | Record that, from owner acceptance of DOC-001, each AIX-UI-MASTER-001 planning task may write its report and register updates to `docs/04_ui/ux-master/` on its own `docs/` branch when its task instruction says so. Application code, masters, guards, CI and dependencies stay out of scope. The preserved mandate is historical and is not edited. | Master §63 ("do not create or modify repository documents") was written for read-only Wave 00 sessions; the owner now directs that planning reports live in the repository (DOC-001-F02). | Owner, recorded in each task instruction or once in the DOC-001 acceptance record |
| **GA-05** | Status vocabulary | No repository-wide change proposed. The programme labels (PROPOSED, DRAFT, INCOMPLETE, REVIEW_REQUIRED, REPORTED_COMPLETE, NOT_ACCEPTED, ACCEPTED, DEFERRED, REJECTED, SUPERSEDED, plus IN_PROGRESS and INDEPENDENT_VERIFICATION_PENDING as directed for Wave 00 and C-01) are used in programme body text only; front matter and `task.json` use existing values. | Root `CLAUDE.md` §5: status-vocabulary changes need human approval. | Owner, only if repository-wide adoption is wanted |
| **GA-06** | Root `CLAUDE.md` §5 or §6, `STATE-004` working discipline, the tasks README, or a `DECISION_LOG.md` entry | Adopt the owner directive "GitHub is the comprehensive canonical source of truth; material work, including chat-originated planning, research, proposals, decisions, reviews and handovers, is recorded in version-controlled documentation" repository-wide, with a short form of the Part 1 procedure. | Consistent with `DEC-001` (repository as single authoritative source for documentation and code) but broader in scope. Programme-scoped adoption needs only Part 1; repository-wide adoption amends governing instructions. | Owner; a `DECISION_LOG.md` entry needs separate human approval |
| **GA-07** | [`tasks/README.md`](../../03_implementation/tasks/README.md) "What must NOT be stored" | Clarify that the exclusion of prompts and chat transcripts applies to task records, and that an owner-directed programme mandate or task prompt may be preserved under a programme documentation directory, with absolute paths redacted. | DOC-001-F04. | Owner |
| **GA-08** | [`STATE-004`](../../00_project_state/CLAUDE_CODE_USAGE_RULES.md) model selection | Decide the model for governance-documentation and planning-record tasks (STATE-004 lists doc editing under Sonnet; the owner requested Opus 5.5 for DOC-001). Linked to OD-UXM-23. | DOC-001-F03; N-10. | Owner (STATE-004 is an APPROVED project-state document) |
| **GA-09** | Masters and UI governance already identified in Wave 00 §V and C-01 | References only, each tracked elsewhere: UI-04 (Role Matrix v1.2 references; workspace model; A/B/C vs §53 classes — Y-7, Y-8); Role Matrix action rows for the 17 roles (Y-1, OD-UXM-07); Role Matrix §27 (OD-UXM-19); Doc 00 §12.3 interpretation (OD-UXM-18); System Rules §30 values (OD-UXM-12); Module Index §17.3 qualifiers (Y-6). | Not amended by DOC-001. | Per item: owner + architecture review; master changes follow promotion-review governance |

## Part 3 — Owner dispositions (DOC-001 acceptance, 2026-11-30)

Recorded by the DOC-001 owner-acceptance checkpoint. The authoritative record is [06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/06-acceptance.md) §5 (dispositions) and §6 (the complete GA-04R wording). GA-04R, GA-10 and GA-11 were proposed by the first independent review ([04-review.md](../../03_implementation/tasks/AIX-UI-MASTER-001-DOC-001/04-review.md) §I). **This Part changes no governed file.** STATE-004, the tasks README, `DOCUMENT_REGISTER.md`, `CURRENT_STATE.md`, `docs/04_ui/README.md`, root `CLAUDE.md` and `DECISION_LOG.md` are unchanged.

| GA | Owner disposition | Next step |
|---|---|---|
| GA-01 | **APPROVED IN PRINCIPLE** | Separately authorised governance task. `DOCUMENT_REGISTER.md` was not modified at acceptance. **Implemented by `AIX-UI-MASTER-001-GOV-001` (2026-11-30): §4c note, living-record rows, preserved-record table. IMPLEMENTATION ACCEPTED (owner, 2026-11-30, at `edebc649`); merge pending.** |
| GA-02 | **APPROVED IN PRINCIPLE** | Separately authorised governance task. **Implemented by `AIX-UI-MASTER-001-GOV-001`: pointer and Contents entry. IMPLEMENTATION ACCEPTED (owner, 2026-11-30, at `edebc649`); merge pending.** |
| GA-03 | **APPROVED IN PRINCIPLE** | Separately authorised governance task. **Implemented by `AIX-UI-MASTER-001-GOV-001`: §3, §4, §8, §10 pointers and V2-SHELL-01 / `CI-FIND-001` reconciliation. IMPLEMENTATION ACCEPTED (owner, 2026-11-30, at `edebc649`); merge pending.** |
| GA-04 | **SUPERSEDED by GA-04R** | — |
| GA-04R | **OWNER APPROVED**: all eight clauses as worded in 04-review §I | Effective through the DOC-001 acceptance record, subject to stricter repository governance. Every future Wave 00 task still needs an owner instruction naming the task ID, a branch created from verified `main`, and the exact output files. Outputs stay NOT_ACCEPTED until independently reviewed and accepted. No application code, tests, dependencies, migrations, CI, runtime-guard or configuration change, deployment, production activation, unauthorised Git operation, final canonical UXM specification or Wave 01 work is authorised. |
| GA-05 | **APPROVED**: programme-specific status terminology may be used in programme records | No repository-wide status-vocabulary amendment is authorised |
| GA-06 | **DEFERRED** | The owner's comprehensive GitHub documentation directive remains applicable. A broader formal amendment needs a separate task, review and acceptance. |
| GA-07 | **APPROVED IN PRINCIPLE** | Any tasks-README amendment is a separate task |
| GA-08 | **STATE-004 retained without amendment**; no permanent model-use exception | Governance-compliant model selection per task. C-03a: Sonnet, High effort if available. |
| GA-09 | **APPROVED**: maintain references to existing authoritative findings; no conflicting duplicates | No master document change is authorised |
| GA-10 | **APPROVED**: no automatic fetch or stored-credential use without explicit owner authorisation; an authorised fetch discloses its effects, including FETCH_HEAD and remote-tracking-ref changes | Applies to programme sessions |
| GA-11 | **APPROVED**: future task instructions have a durable provenance record and a SHA-256 established at handoff, subject to repository rules | Prospective only. No historical prompt fidelity is claimed, and no missing historical checksum is fabricated. |

`DOC-001-F09` (stale text, including the README §6 start path) and `R2-F05` (stale "GA-04" references in the roadmap and register) remain **open carry-forwards** for the governance index update. **GOV-001 (2026-11-30): both addressed** (README §1 and §6; roadmap §2 and §7; the GA-04 supersession notice in Part 2). **Both CLOSED by owner disposition at GOV-001 acceptance (2026-11-30)**, after independent verification ([06-acceptance.md](../../03_implementation/tasks/AIX-UI-MASTER-001-GOV-001/06-acceptance.md)). *(Previously: "Open pending independent review".)*
