# 06 Acceptance — V2-SHELL-01

> **Bound 2026-11-29 (Asia/Kuching) to implementation commit `d4103ec42b11dd7767e1bfdbe2a29888b2d1c179`; `task.json` is now `ACCEPTED`.** See "Binding addendum" at the end. The pre-binding statements below are preserved as written and are superseded only where that addendum says so.

> **Owner technical acceptance and provisional visual acceptance of an uncommitted implementation, identified by its diff digest.** This record is not publication authorisation, not a merge, not hosted-CI evidence, not production readiness, not production activation, not regulatory approval and not formal institutional sign-off. It closes no finding in [OPEN_FINDINGS.md](../../../OPEN_FINDINGS.md) and changes no other governed file.
>
> **Pre-binding record.** No commit exists for this task yet, and the conductor task-manifest validator requires `acceptance.acceptedCommit` to be a commit hash. By owner decision (2026-11-29, SESSION-RELAYED), `task.json` therefore stays `state: HUMAN_DECISION_REQUIRED` / `acceptanceStatus: NOT_ACCEPTED` with no `acceptance` object and `resultingCommit: null` until a separately authorised implementation commit exists; a separate record-only follow-up commit then binds the acceptance to that commit (see "Binding to a commit"). No placeholder commit hash is recorded anywhere.

## Decision

- **Final decision:** **ACCEPTED (owner technical acceptance), with provisional visual acceptance**, at the exact implementation digest below. Commit binding pending.
- **Accepted content identifier:** SHA-256 `64bda0e400617babc72a37e4eccab4778dd601a22b4c1126f1fb2767cb1eea88` of `git diff` (equal to `git diff HEAD`) over the implementation's 41 intent-to-add files at baseline `df18bb2ac5a0b1aaf9787babecc38317ba25a22e`, branch `task/V2-SHELL-01`: **41 new files, +4,034 lines**, no tracked file modified. This file and `task.json` are **excluded** from that digest; the cumulative digest that includes them is not recorded here, because this file is part of it.
- **Accepted by (human):** Aiman, project owner, **2026-11-29 (Asia/Kuching)**. SESSION-RELAYED owner instruction to the Claude Code session; no GitHub comment, review object or other durable external record exists. The owner's words:
  > "I approve technical acceptance of V2-SHELL-01 at exact implementation digest 64bda0e400617babc72a37e4eccab4778dd601a22b4c1126f1fb2767cb1eea88. I accept the current visual design as a provisional UI foundation, all disclosed evidence limitations and informational carry-forwards. Authorise preparation of the canonical acceptance-record prompt only. No commit, push, PR, merge or production activation is authorised yet."
- **Risk:** MODERATE. **Programme:** `AIX-UI-V2-001` (GitHub Issue #12). Serial development.

## Accepted scope

Partial adoption of the official shadcn `dashboard-01` block (owner-approved partial adoption); one shared V2 application shell; Client (`/v2/client`), Operations (`/v2/ops`) and Administration (`/v2/admin`) demonstration dashboards, plus `/v2`; responsive navigation (desktop sidebar with collapsible icon rail, mobile drawer); light and dark themes scoped to `.v2-root`; typed synthetic data only (no authentication, session, API call or server action under `/v2`); standard CI discovery of the 41 V2 unit tests at `platform/tests/unit/v2-shell-data.test.ts`; the mobile-drawer focus-restoration remediation (R1); evidence preservation (R2, R3); protection of the existing legacy UI (no legacy route, shared primitive or root layout changed). **No dependency was added**; no package file, lockfile, Vitest configuration or CI workflow changed. Details: [02-implementation-report.md](02-implementation-report.md).

## Review history

| # | Step | Model / effort | Subject | Result |
|---|---|---|---|---|
| 1 | Initial implementation | Claude Sonnet 5.5 / medium (as configured; not independently observable) | 40 files, +3,654 (digest `f8df2eb3…c991`) | Implementer's account (report §1–§16) |
| 2 | Owner-approved targeted completion | Claude Sonnet 5.5 / medium | 41 files, +3,935 (digest `60a2c8c5246b80a5d371f728044f27f094f2a618f75c2533f7c20eb9bf99bfb9`) | Implementer's account |
| 3 | Comprehensive independent review, 2026-11-28 | Claude Opus 5.5 / effort **UNVERIFIED** | digest `60a2c8c5…bfb9` | **REMEDIATE**: R1 MEDIUM, R2 LOW, R3 LOW, R4 and R5 INFORMATIONAL |
| 4 | Targeted remediation R1/R2/R3, 2026-11-29 | Claude Sonnet 5.5 / low (as configured) | one source file (`components/v2/ui/sidebar.tsx`, +14) and the report | Implementer's account (report §20) |
| 5 | Focused independent delta review, 2026-11-29 | Claude Opus 5.5 / reported **Low** (self-declared by that session; not externally observable) | digest `64bda0e4…1eea88` | **ACCEPT** |
| 6 | Owner technical and provisional visual acceptance, 2026-11-29 | human | digest `64bda0e4…1eea88` | **APPROVED** |

Both independent reviews exist only as chat reports; neither text is preserved in the repository (no `04-review*.md` was authorised), and they are cited here as the source of the dispositions, not as evidence in themselves.

## Review independence and limitations

- Both reviews ran in **fresh sessions**, using a **different model (Opus 5.5) from the implementation author (Sonnet 5.5)**, but **within the same Claude model family**. That is model diversity within one vendor, not organisational independence.
- **Project memory was available to both reviewing sessions** (persistent notes summarising earlier state). The delta review states it treated memory as leads and re-verified against the repository and evidence archive.
- **This record was written by Claude Sonnet 5.5 in the same conversation as the delta review, after a model switch**, so the recording session is not independent of that review. It verified the digest and ran the validator; it does not approve, accept or certify this work. Acceptance is the owner's.
- No conductor execution exists for any step: `planner`, `implementer` and `reviewer` are `null`, `selectedEfforts` is `{}`, and the future `acceptance.reviewExecutionId` will be `null`.

## Finding dispositions (task-local)

These are dispositions of the independent reviews' task-local labels R1–R5. They are not `OPEN_FINDINGS.md` rows, and no register finding is opened, closed or changed by this record.

| Label | Severity | Subject | Disposition |
|---|---|---|---|
| R1 | MEDIUM | Mobile drawer did not restore focus to its trigger on close (focus fell to `<body>`) | **Resolved**: corrected in `components/v2/ui/sidebar.tsx`; reproduced fixed by the delta review with a negative control |
| R2 | LOW | False-positive browser assertions (`activeElement.textContent` true on `<body>`) and an incorrect screenshot-coverage claim | **Resolved**: corrected harnesses outside the repository; report corrected inline with history kept |
| R3 | LOW | Browser tooling evidence only in an ephemeral scratch directory | **Satisfactory**: manifests, reproduction note and checksums preserved |
| R4 | INFORMATIONAL | Test-coverage limitations (report §20.8) | **Accepted carry-forward** (`carryForwardIds`) |
| R5 | INFORMATIONAL | Minor technical and harness observations (report §20.8) | **Accepted carry-forward** (`carryForwardIds`) |
| — | INFORMATIONAL | Delta review: in `SidebarTrigger`, `{...props}` follows `ref`, so a caller-supplied `ref` would replace `triggerRef`; the only caller passes none | No current action required |

"Resolved" is the reviewers' and owner's disposition on the uncommitted digest; it becomes commit-bound only through "Binding to a commit".

## Verification record

**Reproduced by the focused delta review, 2026-11-29, on digest `64bda0e4…1eea88`** (production builds on loopback, Chrome 158 headless, Node v24.18.0; the pre-fix control was an isolated `df18bb2` export with the current V2 directories and the archived pre-fix `sidebar.tsx`, built and served by the reviewer):

| Check | Fixed build | Pre-fix control |
|---|---|---|
| Reviewer-authored focus probe (6 close paths × 3 workspaces × 2 themes, exact-node identity, settled focus) | 54 passed / 0 failed | 18 passed / 36 failed (all 36 with focus on `BODY`) |
| `focus-return.mjs` | 154 / 0 | 106 / 48 |
| `sidebar-a11y.corrected.mjs` | 312 / 0 | 306 / 6 |
| `functional.corrected.mjs` | 59 passed / 1 failed (`/favicon.ico` 404, accepted pre-existing) | 58 passed / 2 failed |
| Legacy, theme and drawer regression (vs a fresh `df18bb2` production build) | 157 / 0 | not run |
| V2 unit tests | 41 / 41, 0 skipped | — |
| `npm run typecheck:web` / `lint:web` / `build:web` | exit 0 / 0 / 0 | build exit 0 |

The suites overlap (several re-check the same behaviours) and are **not summed** into a combined total. The delta review also reproduced the historical-archive fingerprint `51dcc269…e439` (89 files, unchanged), verified all 28 entries of the remediation `SHA256SUMS`, and confirmed the corrected-vs-historical script diff byte-for-byte.

**Standard unit suite and CI report verifier — NOT rerun by the delta review** (one V2 file changed; no credible regression path judged). Earlier figures: the first independent review reported 2,746 passed with the verifier passing (that review's chat report; not preserved in the repository); the remediation report (§20.4) records 138 files, 2,746 passed, 0 failed, 0 skipped and verifier exit 0 on the remediated tree (implementer-reported).

**Hosted CI: NOT RUN** for this branch.

## Evidence limitations (owner-accepted for this task)

Accepted for V2-SHELL-01 only, **not as permanent exemptions from future quality requirements**:

- Byte identity of the other 39 files against the previously reviewed digest `60a2c8c5…bfb9` could not be conclusively established; it is INFERRED from the implementer's pre-fix scratch snapshot (identical except `sidebar.tsx`) and line counts.
- The earlier digest cannot be reconstructed, because the pre-remediation version of the implementation report was not preserved.
- Authorship of the preserved browser-tooling manifests is INFERRED from location and timestamp.
- No clean-environment reproduction and no fresh `npm ci` of the browser tooling.
- Chrome-only browser verification; no real-device or screen-reader testing (touch was emulated).
- axe `aria-hidden-focus` "incomplete" observations in drawer-open states (expected Radix modal behaviour; not manually reviewed).
- Pre-existing `/favicon.ico` 404 on every route.
- Theme and sidebar collapse state held in memory only (not persisted).
- Browser regression coverage lives outside the repository and outside hosted CI; no CI guard for focus restoration.
- R4 and R5 informational carry-forwards.

Evidence archive (outside the repository, not committed): `aix-evidence-archive/V2-SHELL-01/` (historical, unchanged) and `aix-evidence-archive/V2-SHELL-01/remediation-2026-11-29/` (corrected harnesses, negative control, logs, tooling manifests, `REPRODUCE.md`, `SHA256SUMS`).

## Visual acceptance boundary

The current design is accepted as a **provisional UI foundation only**. The owner prefers a ChatGPT-inspired minimalist UI; future design work should consider reduced visual density, better small-screen table presentation, refined sidebar proportions and navigation, and consistent neutral design tokens. A future `AIX-UI-MASTER-001` initiative is expected to cover the intended product ecosystem — AIX Spot, AIX OTC, AIX Pay, AIX RWA and AIX Exchange (Securities). **This is context only**: it does not widen the accepted V2-SHELL-01 scope, does not authorise or start any task, and does not alter any approved architecture boundary or product status.

## Status and publication boundary

| Item | Status |
|---|---|
| Independent technical review (delta) | ACCEPT |
| Owner technical acceptance | APPROVED (2026-11-29, digest-bound) |
| Provisional visual acceptance | APPROVED |
| `task.json` lifecycle | `HUMAN_DECISION_REQUIRED` / `NOT_ACCEPTED` until commit binding (validator constraint, owner-chosen) |
| Commit | NOT AUTHORISED; none exists |
| Hosted CI | PENDING (not run) |
| Publication (push, pull request) | NOT AUTHORISED |
| Merge | NOT PERFORMED |
| Production readiness | NOT CLAIMED |
| Production activation | NOT AUTHORISED |

[02-implementation-report.md](02-implementation-report.md) statements such as "`06-acceptance.md` … do[es] not exist yet", "NOT_ACCEPTED" and "a focused independent delta review … is still required" were accurate for the remediated state and are **superseded by this record**; that report is deliberately not edited.

## Binding to a commit (future, each step needs separate owner authorisation)

1. Owner authorises an implementation commit. Before committing, confirm the implementation-only `git diff` digest still equals `64bda0e4…1eea88`.
2. After the commit, confirm `git diff df18bb2ac5a0b1aaf9787babecc38317ba25a22e <commit>` restricted to the 41 implementation paths reproduces the same digest (expected; to be verified at that time).
3. A separate record-only commit updates `task.json`: `state` and `acceptanceStatus` to `ACCEPTED`, `resultingCommit` to the implementation commit, and `acceptance` = `{ acceptedBy: "Aiman (project owner; session-relayed owner instruction; no GitHub comment)", acceptedAt: <recording time>, acceptedCommit: <implementation commit>, reviewExecutionId: null }`; and appends a binding addendum here without rewriting the text above.
4. Hosted CI, push, pull request and merge remain further separate decisions.

## Binding addendum (record-only follow-up commit, 2026-11-29)

> Everything above this section is the pre-binding acceptance record, preserved unchanged except for the one-line pointer added under the title. Where this addendum conflicts with a statement above, this addendum supersedes it **for that statement only**.

- **Owner authorisation (SESSION-RELAYED; no GitHub record):**
  > "I approve V2-SHELL-01 acceptance binding to exact implementation commit d4103ec42b11dd7767e1bfdbe2a29888b2d1c179 and accepted implementation digest 64bda0e400617babc72a37e4eccab4778dd601a22b4c1126f1fb2767cb1eea88. Authorise updating only task.json and 06-acceptance.md, validating the final ACCEPTED manifest and creating exactly one local acceptance-binding commit. Preserve all existing implementation content, evidence limitations and governance controls. Verify the resulting commit chain and clean working tree. No push, PR, merge, deployment or production activation is authorised. Prepare the execution prompt."
- **Implementation commit:** `d4103ec42b11dd7767e1bfdbe2a29888b2d1c179` (`feat(web): establish V2 institutional workspace shell`), a single-parent commit on baseline `df18bb2ac5a0b1aaf9787babecc38317ba25a22e`, containing exactly the 41 accepted files (all added, +4,034) and neither this file nor `task.json`. It was created under a separate owner authorisation of an implementation-only commit, using the existing local Git identity, **unsigned**; no repository hooks are installed, so none ran.
- **Digest reproduced (VERIFIED by the recording session):** `git diff --no-color --no-ext-diff df18bb2ac5a0b1aaf9787babecc38317ba25a22e d4103ec42b11dd7767e1bfdbe2a29888b2d1c179 | shasum -a 256` returns `64bda0e400617babc72a37e4eccab4778dd601a22b4c1126f1fb2767cb1eea88`, equal to the accepted digest, at the implementation checkpoint and again before this binding. The digest identifies the accepted content; it is not the commit hash.
- **What this binding changes:** `task.json` `state` and `acceptanceStatus` to `ACCEPTED`, `resultingCommit` to the implementation commit (from `null`), the `acceptance` object added (`acceptedBy` as in the owner-acceptance provenance above; `acceptedAt` `2026-11-28T19:30:48Z`, the time this acceptance was first recorded, an upper bound on the owner's decision, whose own timestamp is not preserved; `acceptedCommit` the implementation commit; `reviewExecutionId` `null`, no conductor review execution exists), and `updatedAt`. Every other field is unchanged, including `taskId`, `baselineCommit`, `risk` (MODERATE), `roundCounts` (review 2, remediation 1), `findingsSummary` (carry-forwards `R4`, `R5`) and `createdAt`. In this file, this addendum and the pointer under the title. No implementation file is modified.
- **Superseded pre-binding statements:** the "Pre-binding record" note, "Commit binding pending", the status-table rows "`task.json` lifecycle: `HUMAN_DECISION_REQUIRED` / `NOT_ACCEPTED`" and "Commit: NOT AUTHORISED; none exists", and the remark that "Resolved" becomes commit-bound only later. Steps 1–3 of "Binding to a commit" are complete; step 4 is not.
- **Final status:**

| Item | Status |
|---|---|
| Independent technical review (delta) | ACCEPT (unchanged) |
| Owner technical acceptance | APPROVED, bound to `d4103ec4…` (digest `64bda0e4…`) |
| Owner provisional visual acceptance | APPROVED (provisional UI foundation only; unchanged) |
| `task.json` | `state` / `acceptanceStatus` `ACCEPTED`; `resultingCommit` = `acceptance.acceptedCommit` = `d4103ec42b11dd7767e1bfdbe2a29888b2d1c179` |
| Task-local dispositions | R1, R2 resolved; R3 satisfactory; R4, R5 accepted informational carry-forwards; `SidebarTrigger` ref-override observation retained, no current action |
| Evidence limitations | All retained as listed above, for this task only |
| Hosted CI | NOT RUN |
| Publication (push, pull request) | NOT AUTHORISED |
| Merge | NOT PERFORMED |
| Production readiness | NOT CLAIMED |
| Production activation | NOT AUTHORISED |

- **Clean-tree deviation:** the pre-binding records were prepared while the working tree held the 41 uncommitted implementation files, contrary to the record-checkpoint precondition of a clean tree ([README](../README.md)). The owner acknowledged and accepted that deviation **for that checkpoint only, without a general waiver**; it is not retrospective authorisation of any other deviation. This binding commit is made on top of the committed implementation, with only these two records outstanding.
- **Validation and its limits:** `task.json` passes the conductor task-manifest validator (`validateTaskManifest`, conductor commit `f6a6571974a6f230882602ade0176ac018a23407`). Schema validation shows only that the manifest is well formed and the `ACCEPTED` lifecycle fields are consistent; it does not prove the accuracy of the evidence recorded here.
- **Limits of the binding:** it ties the owner's acceptance to the implementation commit's content, verified against the digest. It does not accept this follow-up commit's own hash (which cannot be self-referential), and it is not publication authorisation, regulatory approval, production readiness or formal institutional sign-off.
