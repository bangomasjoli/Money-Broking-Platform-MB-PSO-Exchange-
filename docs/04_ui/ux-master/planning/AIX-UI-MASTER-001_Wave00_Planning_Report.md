# AIX-UI-MASTER-001 — Wave 00 Comprehensive Master Planning Report

**Status: PROPOSED — planning output only. NOT ACCEPTED. Not canonical. Not a repository record.**
Prepared 2026-11-29 in a read-only session. No repository file, branch, ref, configuration, dependency or CI changed. No commit, push, pull request, fetch or deployment.

**Overall completeness: INCOMPLETE — Partial Wave 00 coverage (see §W, §X and the continuation plan in §Z.4).** This is the §61 first-session report, with an explicit incomplete-coverage statement as §61 and §65 require. It is the first planning pass. It is not the master architecture, and it must not be treated as complete coverage.

Evidence labels: **VERIFIED** (inspected in source this session) · **INFERRED** (reasoned from evidence) · **PROPOSED** (a recommendation, not accepted) · **UNVERIFIED** (not established).

---

## A. Actual model and effort declaration

| Item | Declaration |
|---|---|
| Model | **Claude Opus 5.5 (`claude-opus-5-5`)**. VERIFIED from the session's system configuration. This matches the requested model (§1), and no substitution occurred. |
| Effort | **UNVERIFIED, and probably below "High".** The requested effort is High. The session's reasoning-effort setting is not observable as a named level. What is observable points to a lower-than-High setting, so I am declaring the discrepancy rather than claiming High. |
| Session | Fresh conversation context. It is not independent of the implementer of earlier AIX work in other sessions only if the owner treats model identity as non-independence (§62). |
| Mode | Serial, read-only Wave 00 planning. No sub-agents were used. |

---

## B. Repository preflight (§5)

| Check | Result | Label |
|---|---|---|
| Toplevel | `<OWNER_HOME>/AIX-Full-Compliance` | VERIFIED |
| Origin | `https://github.com/bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-.git`, the authorised repository | VERIFIED |
| Current branch | `task/V2-SHELL-01` | VERIFIED |
| HEAD | `18abf613f6b7b754a8f8849ef56973cf64cd95ad` (V2-SHELL-01 acceptance binding). Parent `d4103ec` (V2 shell implementation). Grandparent `df18bb2`. | VERIFIED |
| Working tree | Clean (`## task/V2-SHELL-01`, nothing modified or untracked). No stashes. | VERIFIED |
| Local `origin/main` | `df18bb2ac5a0b1aaf9787babecc38317ba25a22e` (PR #25 merge, 2026-11-28 17:41 +0800). HEAD is 2 ahead and 0 behind. | VERIFIED |
| Local `main` | `effcdf3` (PR #3, October 2026). This is very stale, and I did not use it. | VERIFIED |
| Last fetch | `.git/FETCH_HEAD` mtime is 2026-11-28 18:13 | VERIFIED |
| **Required baseline `561f76fcc804dd84a7a22c7309246a4987b4632b`** | **NOT PRESENT** in the local object store (`git cat-file` fails) | **VERIFIED** |
| PR #26 merge / V2-SHELL-01 on main | Cannot be confirmed locally. The prompt says it is merged, the memory record says it was local-only at the time it was written, and the local `CURRENT_STATE.md` still says "V2-SHELL-01 … not started, not authorised". | UNVERIFIED |
| Instructions read | Root `CLAUDE.md`; `platform/apps/web/CLAUDE.md` → `AGENTS.md` (Next.js 16 "read node_modules/next/dist/docs before writing code"). No other nested CLAUDE.md or AGENTS.md exists outside `node_modules`. | VERIFIED |
| Excluded repository | Not accessed | VERIFIED |
| Credentials | None retrieved or used. No network Git operation. | VERIFIED |

**Discovery baseline actually used:** the clean working tree at `18abf61` (local `origin/main` `df18bb2` plus the two V2-SHELL-01 commits), with unmerged ACC-01 and AST-01 branch content read through `git show`. **This is a provisional, possibly stale baseline.** Every count and status in this report must be re-confirmed at `561f76f`. Any difference between `18abf61` and `561f76f` is unknown: at least the PR #26 merge commit, and possibly post-merge governance records.

**Bounded owner synchronisation instructions** (for you to run yourself; I have not run them):

```sh
cd ~/AIX-Full-Compliance
git status --porcelain=v1 -b              # confirm still clean
git fetch origin                           # owner-run; uses your own credentials
git cat-file -t 561f76fcc804dd84a7a22c7309246a4987b4632b   # expect: commit
git rev-parse origin/main                  # expect: 561f76f… (or later; report if later)
git log --oneline df18bb2..origin/main     # the delta this report did NOT see
git diff --stat 18abf61 origin/main        # files changed vs this report's baseline
```

Do not switch branches, pull or reset for this check. A read-only re-verification session can then diff the delta against this report.

**Governance restrictions identified (preserved):** serial development, with one writer and one implementation task per session; the AIX-PAR-001 pilot WITHDRAWN (2026-11-28) and never to be activated; human approval for acceptance, merge, push, migrations, guards, architecture decisions and `DECISION_LOG.md` edits; `assertNoExchangeRuntime` active; `MIG-001` specified but not authorised; DEC-015 NOT_ACCEPTED; internet exposure prohibited under IMP-02; the conductor validator has 4 known defects, so run it read-only and do not distort documents to satisfy it (CURRENT_STATE §8).

---

## C. Authoritative source register (as read at `18abf61`)

| Record | Path | Version / status (DOCUMENT_REGISTER) | Read depth this session |
|---|---|---|---|
| ARC-00 Licence Scope & Feature Lock | `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` | v1.6 APPROVED (jointly with Charter, DOC-ALIGN-001) | §1.E, §5.2, §8, §10.4, §11, §20.6, §23, plus headings |
| ARC-01 Project Charter | `01_Project_Charter_v1.6.md` | v1.6 APPROVED | **Not read** (UNVERIFIED) |
| ARC-02 SRS | `02_Software_Requirement_Specification_v1.3.md` | v1.3 APPROVED | Heading map; 185 distinct `*-SRS-*` IDs counted |
| ARC-03 Module Index | `03_Master_Module_Index_v1.4.md` | v1.4 APPROVED | §5–§17 read |
| ARC-04 Role & Permission Matrix | `04_Role_And_Permission_Matrix_v1.3.md` | v1.3 APPROVED | §3.7–§6, §10, §19A, §23, §24; row counts for §7–§25 |
| ARC-05 Master Workflow Map | `05_Master_Workflow_Map_v1.3.md` | v1.3 APPROVED | §4, all state blocks, WF-17 in full, §36, §37 |
| ARC-06 Master System Rules | `06_Master_System_Rules_v1.3.md` | v1.3 APPROVED | 86 rule IDs counted; TR-RULE-001/002; §30 open items |
| ARC-07…11 (Data Flow, Technical, Security, Testing, Deployment) | `07…11_*_v1.2.md` | v1.2 APPROVED, **knowingly stale (CAN WAIT, Doc 00 §25.1)** | **Not read** (UNVERIFIED) |
| STATE-005 Current State | `docs/00_project_state/CURRENT_STATE.md` | APPROVED (navigation record only) | Read in full |
| GOV-001 Document Register | `docs/DOCUMENT_REGISTER.md` | v1.0 APPROVED (sole version authority) | §1–§6 read |
| Module Status | `docs/00_project_state/MODULE_STATUS.md` | No register row (GOV-FIND-003) | Table rows summarised |
| Open Findings | `docs/OPEN_FINDINGS.md` | Authority for findings | Counts only (about 83 rows, about 55 OPEN; grep-derived, INFERRED). IDs as cited in CURRENT_STATE §6. |
| Decision Log | `docs/DECISION_LOG.md` | DEC-001…DEC-014 | **Not read directly.** DEC content taken from CURRENT_STATE §7 (a summary). UNVERIFIED against the source. |
| STATE-006 Product Vision & Mandate | `00_project_state/PRODUCT_VISION_AND_DEVELOPMENT_MANDATE_v0.1.md` | APPROVED (2026-10-21) | Via the root CLAUDE.md §1A summary only |
| UI-01/02/03 (Design Foundation, Measurement Spec, Frontend Foundation) | `docs/04_ui/*_v0.1.md` | DRAFT / controlled foundation | **Not read** beyond the register |
| UI-04 Authenticated Platform UI Architecture | `docs/04_ui/AIX_AUTHENTICATED_PLATFORM_UI_ARCHITECTURE_v0.1.md` | v0.1 **DRAFT** | Headings; §5, §10–§12 read |
| 04_ui README (UI governance index) | `docs/04_ui/README.md` | Index | **Not read** (about 1,000 lines) |
| V2-SHELL-01 records | `docs/03_implementation/tasks/V2-SHELL-01/{02,06,task.json}` | **ACCEPTED** (owner technical acceptance, provisional visual acceptance; commit-bound by `18abf61`) | 06 and task.json read; 02 §20.8 read |
| STR-04 / 04A/B/C (DEC-015 draft) | `docs/05_strategy/*_v0.4.md` | **NOT_ACCEPTED** (awaiting Round-4) | **Not read** |
| STR-03 Capability Lock Review | `docs/05_strategy/AIX_Capability_Lock_Review_v0.1.md` | DRAFT (analysis) | Not read |
| ACC-01 blueprint v0.10 | `origin/module/ACC-01` @ `3f23c3d` (**not on main**) | Blueprint review ACCEPT (round 10); **not human-accepted; PLAN_READY not set** | State machine §1 read |
| AST-01 blueprint v1.8 | `origin/module/AST-01` @ `1978f2e` (**not on main**) | Blueprint review ACCEPT (round 9); **not human-accepted** | File list only |
| AML-01 blueprint v1.1 + implementation notes | `docs/02_modules/AML-01/` | v1.1 APPROVED; implementation ACCEPTED through Phase 3E | §5.10 Travel Rule scope; implementation-note scope exclusions |
| WLT-01 blueprint v1.1 | `docs/02_modules/WLT-01/` | v1.1 APPROVED; implementation PARTIAL. **v1.2 is REVIEW_REQUIRED — CONFLICT.** | Status only |
| E2E-01 blueprint v1.1 | `docs/02_modules/E2E-01/` | v1.1 APPROVED; NOT_STARTED | **Not read** |
| IAM-01 / IAM-02 / FND-01 | `docs/02_modules/...` | Blueprints v1.2 APPROVED; implementations ACCEPTED (IAM-02 operational gates OPEN) | Status only |
| Existing frontend | `platform/apps/web/` | See §E | Route inventory, V2 library, tokens |

**Unresolved findings that bear on this programme (IDs from CURRENT_STATE §6, a summary; re-verify in OPEN_FINDINGS.md):** `FND-FIND-001` (HIGH, pre-auth abuse control before any internet exposure); `IAM2-FIND-005` (HIGH, no provisioning or checker roster, so real-actor approvals fail closed); `IAM2-FIND-003` (MEDIUM, no approval-policy rows); `CFG-FIND-002` (MEDIUM, **a prerequisite before UAT/DEMO use of any environment-gated capability**); `WDR-FIND-001` (BLOCKED on KMS); `GOV-FIND-003` (missing register rows for STATE-001/002/003/005).

---

## D. Current accepted and unaccepted architecture

| Class | Items (at `18abf61`) |
|---|---|
| **Accepted architecture (decisions)** | DEC-008 (session introspection), DEC-009 (rate limit), **DEC-010** (four-layer public perimeter), **DEC-011** (Legal Entity → Master Account → Subaccount → Ledger Account), **DEC-012** (Model A external routing accepted; Model B production-gated; **Model C BLOCKED**), **DEC-013** (build-unlocked / production-gated; four states × five environments), DEC-014. *Source: CURRENT_STATE §7 summary. DECISION_LOG not read: UNVERIFIED wording.* |
| **Accepted masters** | Doc 00 v1.6, Charter v1.6, SRS / Role Matrix / Workflow Map / System Rules v1.3, Module Index v1.4, masters 07–11 v1.2 (stale) |
| **Accepted implementation** | FND-01, IAM-01, IAM-02 (source; operational gates open), SEC-01, CFG-01 (through 3B + MIG-004/005), CLT-01 (core + slices), KYC-01 (through 4B), AML-01 (through 3E; **no Travel Rule, KYT, wallet or transaction scope**), WLT-01 (PARTIAL), IMP-02 turns A/B/C/M-A (UAT proofs only), **V2-SHELL-01** (UI shell, synthetic) |
| **Blueprint only (approved, not implemented)** | TRD-01 (v1.2), LED-01, DEP-01, WDR-01 (blocked), REC-01, INC-01, PRT-01, E2E-01 (all v1.1; the v1.2 copies are REVIEW_REQUIRED) |
| **Blueprint review ACCEPT, not human-accepted, not on main** | **ACC-01** v0.10, **AST-01** v1.8. Both must be treated as PROVISIONAL for UI purposes. |
| **Proposed / NOT_ACCEPTED** | **DEC-015** (`STR-04` v0.4: banking, virtual accounts, custody, settlement). Round-4 review is pending. |
| **NEW modules with no blueprint** | TRE-01, FEE-01, PAY-01, OMS-01, MKD-01, LQD-01, EXE-01, SUR-01, RWA-01…04, API-01, RPT-01, EXM-01, EXO-01, EXC-01, EXP-01 (17 modules) |
| **Implemented but not accepted / remediation-pending** | None identified at this baseline beyond the IAM-02 operational gates, which are OPEN. AIX-PAR-002 was merged but **NOT_ACCEPTED and never operative**. |
| **Prohibited (no workflow, no module)** | Doc 00 §8.1/§8.2/§20.6; Module Index §17.1/§17.3; WF-29 |

Practical consequence: **the UI programme rests on accepted architecture only for identity, onboarding, KYC/KYB, sanctions screening, audit, configuration and partial destination control.** Accounts (ACC-01) and classification (AST-01) are provisional, banking and custody (DEC-015) is proposed, and every product pillar (Spot/OTC execution beyond the TRD-01 blueprint, Pay, RWA, Exchange) is blueprint-absent. Most product screens will therefore be classified *Synthetic-only demonstration* over *Unresolved architecture dependency* or *Accepted architecture without callable backend* (§53).

---

## E. Existing UI and implementation inventory (VERIFIED)

| Surface | Routes | Status |
|---|---|---|
| Public homepage | `/` | VISUALLY ACCEPTED / CLOSED (UI Phase 1R) |
| Legacy client portal | `/app`, `/app/profile`, `/app/compliance-status`, `/app/wallet-destinations` | Implemented; visual QA deferred; no API/auth (CURRENT_STATE §3) |
| Legacy ops portal | `/ops`, `/ops/client-requests`, `/ops/wallet-destination-review`, `/ops/maker-checker-queue`, `/ops/audit-activity` | As above |
| Legacy admin portal | `/admin`, `/admin/client-risk-kyc-kyb`, `/admin/aml-transaction-monitoring`, `/admin/edd-review`, `/admin/approval-queue`, `/admin/users-roles-permissions`, `/admin/feature-flags-configuration` | As above. Phase 2U (Audit / Sensitive Access) is not started. |
| V2 (V2-SHELL-01) | `/v2`, `/v2/client`, `/v2/ops`, `/v2/admin` | ACCEPTED (provisional visual); typed synthetic fixtures; no auth, session, API or server action |

- **Stack:** Next.js **16.3.5**, React 19.2.8, Tailwind v4, `radix-ui` ^1.6.7, `shadcn` ^4.21.0, `lucide-react`, `class-variance-authority`, `tw-animate-css` (versions from `package.json`; the installed Next version is 16.3.5).
- **V2 library** (`lib/v2`): `types.ts` (WorkspaceId = client|ops|admin; a workspace "is a navigation context, NOT an authentication or permission boundary"), `capabilities.ts` (8 capability-display states: demo_only, not_operating, production_gated, prohibited, out_of_scope, not_implemented, not_established, planned), `navigation.ts` (UI-04 IA labels; only the Overview entries have `href`), `derive.ts`, three fixtures. This is a sound seed for the §53 readiness vocabulary and should be extended, not replaced (PROPOSED).
- **V2 tokens** (`app/v2/v2-theme.css`): a blue-accent palette (`--primary #2459ce`, canvas `#f5f7fa`) with a full dark set. It differs from the owner's preferred neutral palette, which is expected because the V2 visual acceptance is provisional.
- **Carry-forwards to honour (§59):** V2-SHELL-01 R4/R5 (test-coverage and minor harness observations), focus restoration guarded only by out-of-tree browser tests, Chrome-only testing, no screen-reader or real-device testing, no width below 430 px or zoom testing, theme and collapse state not persisted, `/favicon.ico` 404, `SidebarTrigger` ref-override observation.
- **Observation (UNVERIFIED, separate review recommended):** the legacy `components/ui/*` and `lib/utils.ts` import `cn` from a third-party npm package named `cn` (^0.3.0, added in `997528e`). It is not the usual local clsx + tailwind-merge helper. I could not establish its provenance offline. I recommend a separate dependency-provenance check before Wave 01 (no change now).

---

## F. Institutional research findings (§8) — PARTIAL

**Method and limitation:** 10 public web searches with generic queries, and no AIX content sent externally. **Every finding below comes from search-result summaries. No primary page was fetched or read in full.** Treat each as "source located; content UNVERIFIED pending primary-page reading". Access date for all: 2026-11-29. No screenshots, authenticated dashboards or interface observations are claimed: all items are *documentation-derived*, and none is *directly observed*.

| # | Platform / authority | Source URL (located) | Located content (unverified) | Applicable AIX area | Recommended adaptation (PROPOSED) | Limitation |
|---|---|---|---|---|---|---|
| R-01 | **Labuan FSA — Guidelines on Travel Rule for Labuan Digital Financial Services (15 Dec 2023)** | labuanfsa.gov.my (PDF: `.../2023/Guidelines on Travel Rule for Labuan Digital Financial Services_15122023.pdf`) | Applies when a digital asset transfer involves a Labuan reporting institution undertaking digital financial services; cross-refers to AML/CFT/TFS guidelines | WF-17, AML-01, WLT-01, Doc 00 §10.4 | **Binding-candidate source.** Compliance must read it in full before any threshold, data field or exemption is specified. The UI must not hard-code values from search snippets. | Content not read; applicability to AIX is a regulatory question, not a UI one |
| R-02 | Labuan FSA — Guidelines on the Management of Digital Money Broking Platform (FAQ page references "new, effective 1 January 2027"); press release dated 1 Sep 2026 ("strengthens … digital money broking") | labuanfsa.gov.my (guidelines PDF, FAQ page, press release) | A newer DMB framework version may exist after Doc 00 v1.6's sources | Doc 00 §22 effective-date treatment; Spot/OTC | **Flag to governance:** check whether Doc 00 §2.2 / §22 cite the current version. No UI action until reviewed. | Not read; possible regulatory-baseline drift (UNVERIFIED) |
| R-03 | Labuan FSA — Admissibility Framework for Digital Currencies (30 Dec 2024); red-flag indicators guidance (24 Jun 2024) | labuanfsa.gov.my | Admissible-currency restriction; red-flag indicators for DFS | AST-01, WF-18, KYT/TM (WF-16) | Asset-eligibility UI shows admissibility as a governed outcome; TM alert typologies reference red-flag indicators (once reviewed) | Not read |
| R-04 | FATF — Recommendation 16 update (June 2025) and VA/VASP guidance (2021) | fatf-gafi.org (`update-Recommendation-16-payment-transparency-june-2025`; RBA VA/VASP materials) | R.16 revised June 2025, with effect by end-2030; long-standing VA threshold of USD/EUR 1,000 per FATF guidance (snippet); unhosted-wallet treatment | WF-17 | International benchmark only. **Do not assume it applies to AIX** (§8). The threshold stays a configurable, governed parameter (System Rules §30 item 3). | Secondary commentary in the results; primary text not read |
| R-05 | Notabene (Travel Rule provider) | notabene.id; intercom.help/helpnotabene (transfer status; SafeConnect ownership proof) | Originator-side statuses (e.g. NEW "ready to send", SENT, SAVED for exempt transfers); self-hosted wallet ownership proof (signature-based); EU €1,000 ownership-verification rule (EU-specific) | WF-17 states, self-hosted wallet journey (J-011), VASP DD (J-012) | Model the provider-message lifecycle as a **separate synthetic provider state** mapped onto the nine WF-17 states, not as a replacement for them | Provider docs; EU rule not applicable by default |
| R-06 | Coinbase Prime | docs.cdp.coinbase.com/prime (order types, RFQ); help.coinbase.com/en/prime (consensus settings) | RFQ sent to LPs on the client's behalf; consensus (majority / all approvers) across entity, portfolio and transfer policies; transfer rules by destination, currency and size | Spot (WF-11), OTC (WF-10), client-side dual authorisation (Role Matrix §3.5) | Client approval-policy UI pattern (quorum, scope, time window), adapted to the AIX maker-checker and client-approver rules | Documentation-derived; AIX is agency-only and has no AIX order book |
| R-07 | Fireblocks | developers.fireblocks.com (TAP, approval quorums); support.fireblocks.io | TAP rules: who, how much, approval groups with thresholds and AND/OR logic; admin quorum for whitelisting and policy changes; approval expiry windows | Custody orchestration (WLT-01 ext.), destination whitelisting, policy-change governance | An "approval policy" visual grammar (groups, thresholds, expiry) for withdrawals, destinations and configuration changes | Product docs; AIX uses third-party custody under DEC-015 (proposed) |
| R-08 | Stripe | docs.stripe.com/payments/paymentintents/lifecycle; /api/payment_intents | PaymentIntent statuses (requires_payment_method / confirmation / action / capture, processing, succeeded, canceled); webhook events | WF-30 checkout and payment, merchant webhooks | Hosted-checkout state explanations and webhook delivery-history patterns, **mapped to the WF-30 states only** | Card-acquiring semantics differ from the PSO baseline (R5-Q1 open) |
| R-09 | ERC-3643 (T-REX), Tokeny | eips.ethereum.org/EIPS/eip-3643; tokeny.com whitepaper v4 | Permissioned token: identity registry, compliance contract, trusted issuers, claim topics; transfer requires verified recipient; frozen-token handling | RWA-02/RWA-04, transfer restrictions, holder registry | Demonstrates the separation of *token ledger state* from *eligibility/identity* and *legal ownership*. The UI shows these as distinct records. **No real deployment.** | Standard text, not AIX architecture; R4-Q4/R4-Q5 open |
| R-10 | W3C WCAG 2.2 | w3.org/WAI/standards-guidelines/wcag/new-in-22/ | Recommendation 5 Oct 2023; adds 2.4.11 Focus Not Obscured (AA), 2.5.8 Target Size Minimum 24×24 (AA), 3.3.8 Accessible Authentication (AA), among others; 4.1.1 removed | §48/§49 accessibility targets | Use as the AA design target with testable criteria (§W) | Normative text not read in full |
| R-11 | shadcn/ui | ui.shadcn.com/docs/changelog (2026-02 blocks, 2026-03 CLI v4) | Blocks (sidebar, dashboard, login) in Radix and Base UI variants; Data Table built with TanStack Table (third-party claim) | Design system foundation | Keep the existing Radix basis. TanStack Table would be a **new dependency**: an owner decision, and not installed now. | Official accessibility statements not located |
| R-12 | Bursa Malaysia / SC Malaysia | sc.com.my media releases | Static ±30% and dynamic ±8% price limits; KLCI circuit-breaker levels (current schedule unconfirmed) | WF-32/WF-33 market controls (halt/resume, price bands) | Market-control UI patterns: halt reasons, session states, price-band rejection explanations. **AIX parameters are undefined (System Rules §30 item 30) and must not be copied.** | News and media releases; rulebook not read |

**Not researched this session (UNVERIFIED, carried to continuation task C-02):** Kraken Institutional/OTC, Binance institutional/OTC, Taurus, Modern Treasury, virtual-account providers, Adyen, Airwallex, Wise Business, Securitize, ADDX, SIX Digital Exchange, Nasdaq, SGX, SIX, clearing and depository platforms, Sumsub, KYC/KYB providers, TM/investigation platforms, enterprise IAM, ChatGPT interface principles, Radix UI primary docs, Linear, BitGo, Copper, Elliptic, Chainalysis, TRM Labs, VerifyVASP, CSDs, transfer agents and registries, FMI principles (CPMI-IOSCO PFMI), and Malaysian authorities beyond Labuan FSA. **Research coverage: 12 of about 40 named benchmarks located at snippet level (about 30%); 0 read at primary-page level.**

---

## G. Product experience taxonomy

Five pillars (VERIFIED: Doc 00 §2B, Module Index §5.2) plus the shared core and the surfaces around them:

| Pillar | Regulatory route (Doc 00 §20) | Build / production | Core modules | Governing WF |
|---|---|---|---|---|
| **AIX Spot** (externally routed, agency) | Money Broking | BUILD; production per venue (§7A), order types gated (R3-Q3) | OMS-01, MKD-01, LQD-01, EXE-01, TRD-01, SUR-01, LED-01, FEE-01 | WF-11, WF-12 |
| **AIX OTC** (RFQ / block, agency) | Money Broking | BUILD; production gated per venue | TRD-01 (shared), LQD-01, LED-01, REC-01, FEE-01 | WF-10, WF-12 |
| **AIX Pay** | PSO (baseline §5.2); beyond-baseline **PENDING / FEATURE-LOCKED** (R5-Q1/Q2) | BUILD | PAY-01, DEP-01, WDR-01, LED-01, REC-01, FEE-01, API-01 | WF-30 |
| **AIX RWA** | Depends on classification | BUILD (synthetic assets); production DISABLED (R4-Q1…Q7) | RWA-01…04, AST-01, LED-01, WLT-01 | WF-31, WF-35 |
| **AIX Exchange — Securities** | Securities / financial-instrument Exchange | BUILD (synthetic instruments, non-live); production DISABLED (R1-Q1b); **external DEMO fails closed (R6-Q1)**; public naming held (R1-Q3) | EXM-01, EXO-01, EXC-01, EXP-01 (+ SUR-01, RPT-01, API-01 ext.) | WF-32, WF-33 |

**Shared core experiences:** public site; registration and authentication (IAM-01); onboarding (CLT-01, KYC-01, AML-01; WF-01…04); product access (WF-05); organisation and accounts (CLT-01, ACC-01; DEC-011); destinations (WLT-01; WF-06); deposits and withdrawals (DEP-01, WDR-01; WF-07…09); ledger, treasury and fees (LED-01, TRE-01, FEE-01; WF-13, WF-15); reconciliation (REC-01; WF-14); financial crime (AML-01, KYC-01, SUR-01; WF-16, 17, 28); vendors (LQD-01 / VND; WF-19); reporting (RPT-01; WF-20); complaints and privacy (WF-21, 22); administration (IAM-02, CFG-01; WF-23…25, WF-34); freeze and offboarding (INC-01, ACC-01; WF-26, 27); incidents and security (SEC-01, INC-01); API (API-01); assurance (E2E-01, SEC-01); and the **simulation control plane** (PROPOSED, demonstration-only, not a product).

**Permanent product-boundary rules the UI must embody (VERIFIED):** no AIX order book or matching for MB Spot; Exchange matching is never reachable from Spot/OTC paths; the §11.1 terminology (e.g. "Brokered Trade", not "Matched Trade"; "External / Aggregated Market Depth", not "AIX Order Book") and the §11.3 Spot disclaimer are mandatory; the §11.2 disabled concepts are never rendered as functional (no maker/taker fees, no market-maker panel, no internal matching status, no click-to-trade ladder while R3-Q2b is open, no Stop/IOC/FOK/GTC while R3-Q3 is open); instrument classification derives route eligibility, and no editable eligibility field may contradict it.

---

## H. Actor taxonomy

**Authoritative roles (VERIFIED, Role Matrix v1.3 §5): 14 client + 22 staff + 4 system = 40.**

| Group | Roles | Proposed V2 workspace / default landing (PROPOSED) |
|---|---|---|
| Client institutional | CLIENT_OWNER, CLIENT_USER, CLIENT_APPROVER, CLIENT_READONLY, CLIENT_TRADER, CLIENT_FINANCE, CLIENT_COMPLIANCE, CLIENT_API_OPERATOR | Client workspace `/v2/client`. Landing: overview (Owner/User/Read-only), approvals (Approver), trading (Trader), funds (Finance), compliance requests (Compliance), developer (API Operator) |
| Merchant | MERCHANT_OWNER, MERCHANT_USER, MERCHANT_APPROVER | Merchant workspace `/v2/merchant` (or a client-workspace product area: **OD-UXM-05**) |
| Issuer | ISSUER_OWNER, ISSUER_USER | Issuer workspace `/v2/issuer` |
| Investor / participant | INVESTOR_PARTICIPANT | Investor area `/v2/investor`; Exchange participation gated by EXP-01 |
| Compliance | COMPLIANCE_ANALYST, COMPLIANCE_OFFICER, MLRO, DPO | Compliance workspace (Role Matrix §6 "Compliance Workspace"); DPO landing: privacy queue |
| Operations | SUPPORT_AGENT, OPS_OFFICER, OPS_MANAGER, PAY_OPERATIONS_OFFICER, RWA_OPERATIONS_OFFICER | Operations workspace (Support: restricted support view) |
| Finance | FINANCE_OFFICER, FINANCE_MANAGER | Finance workspace |
| Markets | SURVEILLANCE_ANALYST, MARKET_OPERATIONS_OFFICER, LISTING_OFFICER, INSTRUMENT_CLASSIFIER | Market operations and surveillance workspace (Exchange data domain-separated from Spot/OTC data, Role Matrix §5.4) |
| Administration and security | ADMIN, SUPER_ADMIN, SECURITY_ADMIN, TECH_ADMIN, CAPABILITY_ACTIVATION_APPROVER | Admin workspace; Security console; capability-governance area (simulated only) |
| Oversight | MANAGEMENT, AUDITOR | Management dashboard; audit workspace (read-only) |
| System (no human login) | SYSTEM_JOB, INTEGRATION_SERVICE, AUDIT_SERVICE, LEDGER_SERVICE | **No workspace and no login.** Represented only as event actors in timelines and in the operations "jobs and events" monitor. They must never appear in a role switcher (UI-04 §10). |

**Non-role actors (no authoritative role; must not be given invented security roles):** public visitor; prospective applicant (pre-account); invited user (pre-activation); payer / hosted-checkout user (WF-30; no institutional account unless architecture requires it); **demonstration presenter / scenario operator** (PROPOSED as a *simulation-control* persona, explicitly not an authentication role); external stakeholders (§64A.E): banks, virtual-account providers, custodians, LPs and venues, counterparty VASPs, payment, identity, screening and Travel Rule providers, regulators, external auditors (also via the AUDITOR role), legal advisers, valuation providers, transfer agents, and clearing/settlement institutions. **Proposed default for every external stakeholder: no direct UI.** They are represented through synthetic provider events, controlled document exchange and staff-side records. This is subject to §64A.E analysis per stakeholder (NOT_YET_ANALYSED).

**Per-role 14-attribute specification (§9): NOT_YET_ANALYSED for all 40.** It is blocked in part by the gap in §Y-1. **Per-actor lifecycle (discovery → termination): taxonomy only** (§L lists the lifecycle journeys); no actor-level lifecycle has been specified.

---

## I. Preliminary requirements and workflow coverage matrix

### I.1 Denominators (reconfirmed at `18abf61`; must be re-confirmed at `561f76f`)

| Dimension | §7 stated | Reconfirmed | Label |
|---|---|---|---|
| Modules | 37 incl. E2E-01 | **37** (Module Index v1.4 §6–§16A) | VERIFIED |
| Workflow groups | 35 | **35** (WF-01…WF-35) | VERIFIED |
| Applicable workflows | 34 + WF-29 exclusion | **34 + WF-29** ("no workflow exists") | VERIFIED |
| Workflow states | — | **370** distinct state entries across the 34 workflows (parsed; WF-30…35 use arrow notation) | VERIFIED (parse), transitions NOT extracted |
| Client / staff / system roles | 14 / 22 / 4 | **14 / 22 / 4** | VERIFIED |
| Product pillars | 5 | **5** | VERIFIED |
| SRS requirement IDs | — | **185** distinct `*-SRS-*` IDs in 19 families (EXG 29, RWA 24, PAY 22, SPT 18, CMP 11, MON 11, ENV 8, PRD 8, STATE 7, CLT 6, FND 6, NFR 6, OPS 6, PRT 5, VND 5, AST 4, IAM 4, RPT 4, GATE 1) | VERIFIED count; some IDs may be cross-references (INFERRED) |
| System rules | — | **86** `*-RULE-*` IDs | VERIFIED count |
| Permission action rows (Role Matrix §7–§21) | — | **about 177** (+ 39 maker-checker, 20 SoD, 29 sensitive-action, 23 prohibited/gated) | INFERRED (table-row count) |
| Minimum audit events / error codes | — | **47 / 56** (WF Map §36/§37) | VERIFIED |
| Undefined policy values | — | **35** (System Rules §30) | VERIFIED |
| Regulatory open questions | — | **20 + R-MODEL-C** (Doc 00 §23) | VERIFIED |

**Conflict noted:** the WF-11 group-table name is "MB Spot Broking Terminal", while its section heading is "AIX Spot — Client Order and Execution". This is cosmetic, but the quote-based state set (WF-11 §15.2) and the §15.6 "Model A Client Order Lifecycle" must be reconciled before Spot screens are specified (§15.6 not read: UNVERIFIED).

### I.2 Workflow → UI coverage (preliminary classification)

| WF | Name | States | Classification (§54) | Primary interfaces (PROPOSED) | Architecture status |
|---|---|---:|---|---|---|
| WF-01 | Registration & onboarding | 9 | DIRECT_UI | Applicant wizard; compliance onboarding queue | Accepted (CLT-01) |
| WF-02 | Professional/accredited | 8 | DIRECT_UI | Eligibility evidence step; review workbench | Accepted (CLT-01/KYC-01) |
| WF-03 | KYC/KYB & approval | 9 | DIRECT_UI | Case workbench; EDD; maker-checker | Accepted (KYC-01, AML-01) |
| WF-04 | Agreements & consent | 6 | DIRECT_UI | Agreement acceptance; version publishing | Partially accepted (INFERRED) |
| WF-05 | Product access | 6 | DIRECT_UI | Access request; staff review | Governed; per-product rules incomplete |
| WF-06 | Destination whitelist | 10 | DIRECT_UI | Destination wizard; review; cooling-off | Accepted PARTIAL (WLT-01); cooling-off value undefined |
| WF-07 | Fiat deposit | 11 | DIRECT_UI | Deposit instructions; matching; suspense | Blueprint (DEP-01) + **DEC-015 proposed** |
| WF-08 | Digital asset deposit | 14 | DIRECT_UI | Address; confirmations; screening hold | Blueprint (DEP-01) + DEC-015 proposed |
| WF-09 | Withdrawal | 15 | DIRECT_UI | Withdrawal wizard; client approval; ops/finance/compliance review | Blueprint (WDR-01, **BLOCKED on KMS**) |
| WF-10 | OTC/RFQ | 14 | DIRECT_UI | RFQ ticket; quote board; dealing workbench | Blueprint (TRD-01 v1.2) |
| WF-11 | Spot order & execution | 15 | DIRECT_UI | Terminal; open orders; execution evidence | NEW modules, no blueprint (OMS/MKD/LQD/EXE) |
| WF-12 | LP execution & settlement | 14 | SHARED_UI | Ops execution monitor; LP payment approval | Blueprint (TRD-01) |
| WF-13 | Ledger posting & reversal | 8 | DIRECT_UI (staff) / INDIRECT (client statements) | Ledger explorer; reversal maker-checker | Blueprint (LED-01; **gated on DEC-011 consumption**) |
| WF-14 | Reconciliation & breaks | 10 | DIRECT_UI | Recon dashboard; break workbench | Blueprint (REC-01) |
| WF-15 | Safeguarding | 9 | DIRECT_UI | Safeguarding calc; shortfall escalation | Blueprint (LED-01); **formula undefined (§30 item 9)** |
| WF-16 | TM & AML case | 10 | DIRECT_UI | Alert triage; case; STR restricted area | **KYT/TM not implemented** (AML-01 extension, no blueprint) |
| WF-17 | Travel Rule & wallet screening | 9 | DIRECT_UI | See §N | Partially governed; **Travel Rule not implemented**; threshold undefined |
| WF-18 | Asset & pair approval | 8 | DIRECT_UI | Asset registry; pair approval | AST-01 provisional (not on main) |
| WF-19 | Vendor/LP/custodian/bank | 10 | DIRECT_UI | Provider DD; multi-domain approval | Governed; LQD-01 NEW |
| WF-20 | Reporting & filing | 8 | DIRECT_UI | Report calendar; preparation; synthetic submission | RPT-01 NEW |
| WF-21 | Complaints & disputes | 9 | DIRECT_UI | Client complaint; support/compliance workbench | Governed; no implementation |
| WF-22 | DSAR / privacy | 9 | DIRECT_UI | DSAR request; DPO workbench; retention conflict | Governed; no implementation |
| WF-23 | Config & feature flags | 7 | DIRECT_UI | Config change request; review; **simulated** apply | CFG-01 accepted (backend); UI simulated only |
| WF-24 | User/role/permission | 7 | DIRECT_UI | Access request; security review | IAM-02 accepted; **provisioning absent (IAM2-FIND-005)** |
| WF-25 | Break-glass | 7 | DIRECT_UI | Emergency access request; expiry; review | Governed |
| WF-26 | Freeze/suspension | 11 | DIRECT_UI | Restriction request; scope; lift | Governed; ACC-01 provisional |
| WF-27 | Offboarding & closure | 9 | DIRECT_UI | Closure request; readiness; balance return | ACC-01 provisional (closure seal model) |
| WF-28 | Periodic KYC & re-screening | 11 | DIRECT_UI + SYSTEM_ONLY (scheduler) | Due list; refresh case | AML-01 periodic rescreening accepted (INFERRED); schedule undefined (§30 item 13) |
| WF-29 | Prohibited capabilities | 0 | **PROHIBITED** | **None.** At most, a static "not offered" explanation in public scope and eligibility content. | Standing prohibition |
| WF-30 | AIX Pay merchant lifecycle | 19 | DIRECT_UI | Merchant onboarding; checkout; payout; refund | PAY-01 NEW; beyond-baseline PENDING (R5-Q1); **`conversion_*` states need R5 review** |
| WF-31 | AIX RWA asset lifecycle | 28 | DIRECT_UI | Issuer, asset, offering, subscription, registry, servicing | RWA-01…04 NEW; R4 questions open; `contract_deployed` is **synthetic only** |
| WF-32 | Exchange admission & listing | 11 | DIRECT_UI | Listing application; admission review; halts | EXM-01 NEW; R1-Q1b |
| WF-33 | Exchange trading | 17 | DIRECT_UI | Securities terminal; book; clearing; DvP | EXO/EXC/EXP NEW; **MIG-001 not authorised, so the backend EXO-01 cannot boot.** The UI is synthetic only. |
| WF-34 | Capability production activation | 12 | GOVERNANCE_ONLY + simulated UI | Activation evidence pack; **simulated** multi-checker | Simulation never changes runtime state |
| WF-35 | Instrument classification | 10 | DIRECT_UI | Classification case; derived eligibility (read-only) | AST-01 provisional; R4-Q3 open |

**Workflow analysis coverage:** 35/35 classified (100% at *classification* level); **0/34 specified at state-transition / actor / field level (0%)**.

### I.3 Module coverage classification (37)

DIRECT_UI: CLT-01, KYC-01, AML-01, ACC-01, AST-01, WLT-01, LED-01 (staff), DEP-01, WDR-01, REC-01, PAY-01, OMS-01, TRD-01, SUR-01, RWA-01…04, API-01, RPT-01, PRT-01 (as the portal container), INC-01, EXM-01, EXO-01, EXP-01 (**26**) · SHARED_UI / INDIRECT_UI: IAM-01 (auth screens), IAM-02 (permissions admin, denial states), SEC-01 (audit views), CFG-01 (capability display and config requests), MKD-01 (market data in terminals), LQD-01 (provider admin), EXE-01 (routing evidence), TRE-01, FEE-01 (fee schedules, previews), EXC-01 (clearing views), E2E-01 (assurance reconstruction) (**11**) · SYSTEM_ONLY: FND-01 (scheduler, outbox, idempotency surfaced only as job/event monitors), counted within the shared group as INDIRECT · PROHIBITED: none as a module (prohibitions are not modules) · ARCHITECTURE_UNRESOLVED overlay: ACC-01, AST-01 (not on main), the DEC-015-dependent parts of DEP/WDR/WLT/LED/TRE, and all 17 NEW modules without blueprints. **Module analysis coverage: 37/37 classified (100% classification); 0/37 specified at screen or field level.**

---

## J. Preliminary screen inventory (top-down; NOT reverse-audited)

**Status of this inventory:** names, proposed routes, type, primary modules and workflows, roles and readiness class only. The other 25+ attributes §45 requires (states, fields, rules, acceptance criteria and so on) are **NOT_YET_ANALYSED for every entry.** Routes are PROPOSED under the existing `/v2` namespace. The current accepted homepage `/` and legacy `/app`, `/ops`, `/admin` stay unchanged (§10).

Readiness classes (§53): **ACB** accepted callable backend · **IBA** implemented awaiting acceptance · **AAN** accepted architecture, no callable backend · **GMW** governed manual workflow · **SYN** synthetic-only demonstration · **PFC** proposed future capability · **UAD** unresolved architecture dependency · **PRO** prohibited. *Every V2 entry is SYN at the UI layer (no backend wiring is in scope). The class shown is the governing backend status.* Type: **P** routable page · **T** detail template (one route pattern, many record instances) · **W** wizard · **D** dialog · **R** drawer.

### J.1 Public experience — `/v2/site/*` (PROPOSED namespace)

| ID | Screen | Route | Type | Ready | Notes |
|---|---|---|---|---|---|
| PUB-001 | Home (V2 alternative) | `/v2/site` | P | SYN | Does not replace `/` |
| PUB-002 | About the platform | `/v2/site/about` | P | SYN | Independent-software disclosure (CLAUDE.md §1) |
| PUB-003 | Institutional solutions | `/v2/site/institutions` | P | SYN | |
| PUB-004…008 | Product pages: Spot, OTC, Pay, RWA, **Securities market** | `/v2/site/products/{spot,otc,pay,rwa,securities}` | P×5 | SYN | **Securities and RWA pages are internal-demo only until R6-Q1 and R1-Q3 are resolved (OD-UXM-02/03)** |
| PUB-009 | Eligibility (client types, professional/accredited) | `/v2/site/eligibility` | P | AAN | No retail onboarding |
| PUB-010 | Supported assets, instruments and jurisdictions | `/v2/site/coverage` | P | UAD | Derived from AST-01 (provisional) |
| PUB-011 | Onboarding information | `/v2/site/onboarding` | P | SYN | |
| PUB-012 | Fees and pricing | `/v2/site/fees` | P | UAD | Disclosed brokerage fee only; Pay/RWA fee models open (R5-Q2) |
| PUB-013 | Risk disclosures | `/v2/site/risk` | P | GMW | Text needs a compliance owner |
| PUB-014 | Security | `/v2/site/security` | P | SYN | |
| PUB-015 | Custody and safeguarding explained | `/v2/site/safeguarding` | P | UAD | DEC-015 proposed |
| PUB-016 | FAQ | `/v2/site/faq` | P | SYN | |
| PUB-017 | Knowledge centre (index + article) | `/v2/site/learn`, `/v2/site/learn/[slug]` | P + T | SYN | |
| PUB-018 | Platform status | `/v2/site/status` | P | SYN | Synthetic incidents only |
| PUB-019 | Contact and support | `/v2/site/contact` | P | SYN | No real submission |
| PUB-020 | Legal agreements (index + document) | `/v2/site/legal`, `/v2/site/legal/[doc]` | P + T | GMW | |
| PUB-021 | Privacy notice | `/v2/site/privacy` | P | GMW | |
| PUB-022 | Cookie and consent preferences | `/v2/site/cookies` + consent banner (D) | P + D | SYN | |
| PUB-023 | Complaints channel | `/v2/site/complaints` | P | AAN (WF-21) | |
| PUB-024 | Accessibility statement | `/v2/site/accessibility` | P | SYN | Must not claim WCAG conformance without evidence |
| PUB-025 | Demo-status disclosure | Persistent banner on every V2 route + `/v2/site/demo-disclosure` | P + component | SYN | §52 mandatory |

### J.2 Identity and authentication — `/v2/auth/*` (simulated; never real authentication)

AUTH-001 Sign in · AUTH-002 First-time sign-in / password set · AUTH-003 MFA enrolment (W) · AUTH-004 MFA challenge · AUTH-005 Step-up challenge (D, reused by every sensitive action) · AUTH-006 Forgot password / reset (W) · AUTH-007 MFA recovery / lost device / recovery codes (W) · AUTH-008 Account locked · AUTH-009 Suspicious sign-in review · AUTH-010 Session expired (P + D) · AUTH-011 Invitation acceptance (T) · AUTH-012 Invitation expired · AUTH-013 Registration start / account-type selection (W) · AUTH-014 Email and mobile verification simulation · AUTH-015 Duplicate registration · AUTH-016 Terms acceptance (D) · AUTH-017 Restricted or suspended account notice · AUTH-018 Signed out / access terminated. **Ready: AAN/ACB for the IAM-01 backend (accepted), but SYN in the UI.** The demo persona switcher (SIM-002) is visually and structurally separate from every AUTH screen (§9, §11).

### J.3 Onboarding (applicant and staff) — `/v2/onboarding/*`, `/v2/compliance/onboarding/*`

ONB-001 Application dashboard (save/resume, tracking) · ONB-002 Individual professional/accredited application (W: particulars, identity/residence/nationality, eligibility, employment, financial profile, tax residency [where applicable], expected activity, SoF/SoW, documents, declarations) · ONB-003 Corporate KYB application (W: entity, registered office, activities, incorporation documents, directors, shareholders, UBO hierarchy, representatives and signatories, mandates and board resolutions, trading/payment authorities, expected transactions, SoF/SoW, evidence) · ONB-004 Ownership hierarchy editor (R) · ONB-005 Document upload and validation (D, shared) · ONB-006 Information request response (T) · ONB-007 Application outcome (approved / rejected / conditional [where supported] / withdrawn / expired) · CMP-ONB-001 Onboarding queue · CMP-ONB-002 Application review workbench (T) · CMP-ONB-003 Screening results panel (R) · CMP-ONB-004 EDD case (T) · CMP-ONB-005 Risk assessment (T) · CMP-ONB-006 Decision and maker-checker (D) · CMP-ONB-007 Accreditation review (T, WF-02). **Ready: ACB/AAN for CLT-01, KYC-01, AML-01 (accepted); "conditional approval" is UAD (not verified as supported).**

### J.4 Client workspace — `/v2/client/*` (extends the accepted V2 shell)

CLI-001 Overview (exists) · CLI-002 Organisation profile · CLI-003 Account hierarchy (legal entity → master → subaccounts → ledger view) · CLI-004 Subaccount detail (T) · CLI-005 Create subaccount (W) · CLI-006 Team and invitations · CLI-007 User detail and scoped permissions (T) · CLI-008 Client approval policies · CLI-009 Approvals inbox (client-side dual authorisation) · CLI-010 Product access (catalogue, request W, status, history) · CLI-011 Balances and holdings (available/held/reserved/pending/restricted, with explanations) · CLI-012 Transaction history (T detail) · CLI-013 Statements and documents centre · CLI-014 Fiat deposit (W) · CLI-015 Digital asset deposit (W) · CLI-016 Deposit detail and tracking (T) · CLI-017 Destinations list · CLI-018 Destination registration (W: ownership, first/third party, VASP vs self-hosted, proof of control) · CLI-019 Destination detail (T; cooling-off, revocation) · CLI-020 Withdrawal (W: account, asset, destination, amount, fee preview, limits, Travel Rule data, step-up, client approval) · CLI-021 Withdrawal detail (T) · CLI-022 Internal transfer (W; permitted only) · CLI-023 Travel Rule information requests (T) · CLI-024 Compliance requests and periodic review (T) · CLI-025 Complaints and disputes (list, W, T) · CLI-026 Privacy requests (DSAR W, T) · CLI-027 Notifications centre · CLI-028 Secure messages (T) · CLI-029 Restrictions notice and explanation · CLI-030 Account closure (W, readiness, outstanding obligations) · CLI-031 Profile and security settings (devices, sessions, MFA) · CLI-032 Preferences (locale, time zone, number format). **Ready: mostly UAD (ACC-01, DEC-015) or AAN; destinations ACB for part (WLT-01 public surface accepted).**

### J.5 AIX Spot — `/v2/client/spot/*` and staff

SPT-001 Market overview (external / aggregated depth; §11.3 disclaimer) · SPT-002 Instrument detail (T; data freshness) · SPT-003 Watchlists · SPT-004 Trading terminal (order ticket: Market/Limit/Cancel baseline only; other order types shown disabled with the R3-Q3 reason) · SPT-005 Pre-trade validation and fee preview (D) · SPT-006 Order approval (client approver) (D) · SPT-007 Open orders · SPT-008 Order detail (partial fills, split fills, cancellation race outcome) (T) · SPT-009 Trade confirmations / brokered trades (T) · SPT-010 Execution quality and evidence (T) · OPS-SPT-001 Execution monitor (routing, venue health) · OPS-SPT-002 Spot exceptions workbench · OPS-SPT-003 LP / venue oversight · FIN-SPT-001 Trade and fee reconciliation. **Ready: PFC/UAD (OMS-01, MKD-01, LQD-01, EXE-01 NEW, no blueprint; TRD-01 blueprint only). PRO overlays: no AIX order book, no internal match, no maker/taker.**

### J.6 AIX OTC — `/v2/client/otc/*` and staff

OTC-001 OTC dashboard · OTC-002 RFQ ticket (W) · OTC-003 Quote board / comparison (live expiry) · OTC-004 Quote acceptance and client approval (D) · OTC-005 RFQ / trade detail (T) · OTC-006 Settlement instructions and tracking (T) · OTC-007 History and statements · OTC-008 Dispute (W) · OPS-OTC-001 Dealing workbench (RFQ assignment, LP selection with recorded reasoning) · OPS-OTC-002 Quote preparation and approval · OPS-OTC-003 Settlement workbench (failed settlement) · FIN-OTC-001 Three-way reconciliation. **Ready: AAN-like (TRD-01 blueprint v1.2 APPROVED, NOT_STARTED); LP eligibility UAD (LQD-01, R3-Q6).**

### J.7 AIX Pay — `/v2/merchant/*`, `/v2/pay/checkout/*` and staff

MER-001 Merchant onboarding (W; business classification, website review, UBOs, expected volumes, settlement arrangements, agreements) · MER-002 Merchant dashboard · MER-003 Payment links (list, create W, T) · MER-004 Payment requests / invoices (where supported) · MER-005 Hosted checkout configuration · MER-006 Transactions (list, T) · MER-007 Balances and fee breakdown · MER-008 Settlement accounts · MER-009 Payout (W, merchant approver) · MER-010 Refunds (where supported) · MER-011 Disputes (where applicable) · MER-012 Reports · MER-013 API credentials (synthetic) · MER-014 Webhooks and delivery history (synthetic) · MER-015 Team and roles · PAY-CHK-001 Payer landing / checkout (T; merchant info, amount, options, disclosures, instructions, expiry) · PAY-CHK-002 Pending / success / failure / expired · PAY-CHK-003 Under/overpayment and duplicate payment (where applicable) · PAY-CHK-004 Receipt (demo-marked) · OPS-PAY-001 Merchant review queue · OPS-PAY-002 Payment investigation · OPS-PAY-003 Payout and refund operations · OPS-PAY-004 Webhook monitoring · FIN-PAY-001 Merchant settlement reconciliation. **Ready: PFC/UAD (PAY-01 NEW); beyond-baseline features (checkout, acquiring, invoicing, refunds) PENDING per R5-Q1, so they are shown as production-gated.**

### J.8 AIX RWA — `/v2/issuer/*`, `/v2/investor/*` and staff

ISS-001 Issuer onboarding (W) · ISS-002 Issuer dashboard · ISS-003 Asset registration (W; evidence, legal documents, valuation) · ISS-004 Asset detail (T) · ISS-005 Classification request status (read-only; derived eligibility) · ISS-006 Structuring and token configuration (W; synthetic, **no deployment**) · ISS-007 Offering preparation (W) and offering detail (T) · ISS-008 Subscription management · ISS-009 Funding overview · ISS-010 Holder registry view (permitted fields) · ISS-011 Distributions and corporate actions · ISS-012 Redemption and maturity · ISS-013 Reporting · INV-001 Investment discovery · INV-002 Offering detail and disclosures (T; risk acknowledgement) · INV-003 Subscription (W) · INV-004 Subscription status (T) · INV-005 Portfolio and holder statements · INV-006 Transfer request (W; restrictions) · INV-007 Redemption request · RWA-OPS-001 Issuer, asset and document review · RWA-OPS-002 Valuation review · RWA-OPS-003 Offering approval (maker-checker) · RWA-OPS-004 Investor eligibility review · RWA-OPS-005 Allocation and issuance approval · RWA-OPS-006 Holder registry administration · RWA-OPS-007 Transfer review · RWA-OPS-008 Servicing, distributions and corporate actions · RWA-OPS-009 Failed issuance/redemption, suspension and wind-down. **Ready: PFC/UAD (RWA-01…04 NEW; R4-Q1…Q7 open).**

### J.9 AIX Exchange (securities) — `/v2/securities/*` (PROPOSED; avoids the frozen `exchange.` namespace — OD-UXM-06)

EXG-001 Participant application (W) · EXG-002 Participant account, permissions and limits · EXG-003 Securities market overview · EXG-004 Instrument detail (T; listing status, disclosures) · EXG-005 Order book and depth (**securities domain only**) · EXG-006 Securities trading terminal · EXG-007 Orders and executions (T) · EXG-008 Holdings and unsettled obligations · EXG-009 Participant statements · EXG-ISS-001 Listing application (W) · EXG-ISS-002 Issuer disclosures · MKT-001 Market operations console (sessions, calendar, opening/closing) · MKT-002 Halt and resumption (maker-checker) (D) · MKT-003 Price controls and erroneous-trade correction (authorised) · MKT-004 Listing and admission review (T) · MKT-005 Suspension and delisting · CLR-001 Clearing obligations · CLR-002 DvP settlement simulation · CLR-003 Settlement failure management · SUR-001 Surveillance alert queue (domain-separated: Spot, OTC, Securities) · SUR-002 Order/trade reconstruction (T) · SUR-003 Investigation case (T) · RPT-EXG-001 Market and regulatory reports (synthetic). **Ready: PFC/UAD (EXM/EXO/EXC/EXP NEW; MIG-001/007/009/010 not authorised; R1-Q1b open). Every Exchange screen carries the "securities domain only — no Spot/OTC routing" boundary statement.**

### J.10 Compliance and financial crime — `/v2/compliance/*`

CMP-001 Compliance dashboard · CMP-002 KYC/KYB verification queue · CMP-003 CDD/EDD case (T) · CMP-004 Sanctions/PEP/adverse-media match review (T) · CMP-005 SoF/SoW review (T) · CMP-006 KYT alerts (UAD: KYT not built) · CMP-007 Transaction-monitoring alerts and triage · CMP-008 AML case (T) · CMP-009 **Restricted reporting area: STR preparation, MLRO decision, synthetic submission** (anti-tipping-off; hidden from client, support and ordinary ops, and enforced in the simulation's permission model, not only in navigation) · CMP-010 Periodic review and re-screening due list (WF-28) · CMP-011 Travel Rule workbench (§N) · CMP-012 Counterparty VASP directory and DD (T) · CMP-013 Self-hosted wallet reviews · CMP-014 Wallet screening dispositions · CMP-015 Freeze/restriction requests (WF-26) · CMP-016 Compliance governance: policies, monitoring plans, control tests, findings (PFC where unsupported) · CMP-017 Rule governance and effectiveness (PFC).

### J.11 Operations — `/v2/ops/*` (extends the accepted V2 ops shell)

OPS-001 Overview (exists) · OPS-002 My work / team queues / unassigned · OPS-003 Deposit operations (matching, unidentified, returned) · OPS-004 Withdrawal operations · OPS-005 Destination reviews · OPS-006 Settlement operations · OPS-007 Provider health monitor (banks, custodians, LPs, screening, Travel Rule) · OPS-008 Jobs, events and webhook monitor (system actors) · OPS-009 Support console (client lookup, verification-before-assist, tickets) · OPS-010 Ticket / complaint (T) · OPS-011 Handover and absence coverage.

### J.12 Finance, treasury and reconciliation — `/v2/finance/*`

FIN-001 Finance dashboard · FIN-002 Ledger explorer (accounts, journals, postings) (T) · FIN-003 Pending/failed postings and suspense · FIN-004 Reversal and correction requests (maker-checker) · FIN-005 Fee accounting · FIN-006 Client liability and safeguarding (WF-15) · FIN-007 Treasury overview (bank, custody and LP balances; committed liquidity) · FIN-008 Funding requests and approvals · FIN-009 Reconciliation dashboard (bank, custody, trading, payment, ledger, securities) · FIN-010 Break workbench (T) · FIN-011 Period-end close and trial balance (PFC where unsupported) · FIN-012 Financial reports and controlled exports. **No unrestricted balance editing; no proprietary treasury activity.**

### J.13 Administration, security, configuration and capability governance — `/v2/admin/*`, `/v2/security/*`

ADM-001 Overview (exists) · ADM-002 User directory · ADM-003 Staff provisioning and termination (W) · ADM-004 Role assignment and scope (maker-checker) · ADM-005 Access requests · ADM-006 Access reviews · ADM-007 SoD conflict viewer · ADM-008 Break-glass request, approval, active session and expiry · ADM-009 Configuration change requests (product, asset, network, fee, limit, approval, provider, market, notification) · ADM-010 Feature-flag and capability-state viewer (**read-only representation of the four DEC-013 states; no runtime effect**) · ADM-011 **Simulated** production-activation governance (WF-34: evidence pack, three-checker approval, rejection, deactivation, kill-switch review) · ADM-012 Vendor/provider registry and DD (WF-19) · SEC-001 Security alerts and authentication events · SEC-002 Sessions and suspicious access · SEC-003 Credential lifecycle (synthetic rotation) · SEC-004 Incidents (WF via INC-01: detection → closure) · SEC-005 BCM/DR status (synthetic) · SEC-006 Sensitive-read log · SEC-007 Vulnerability and change/release visibility (PFC).

### J.14 Privacy, reporting, management, audit, developer

PRV-001 DPO queue · PRV-002 DSAR case (T; identity verification, retention conflict, legal hold) · PRV-003 Retention policies and legal holds · RPT-001 Reporting calendar and obligations · RPT-002 Report preparation (T; maker-checker; synthetic submission) · MGT-001 Enterprise overview (metrics derived from shared synthetic records only) · MGT-002 Outstanding approvals and risk indicators · MGT-003 Risk register (PFC where unsupported) · AUD-001 Audit workspace · AUD-002 Evidence library · AUD-003 Transaction reconstruction (E2E-01 cross-module chain) (T) · AUD-004 Audit requests and findings · DEV-001 Developer portal and documentation · DEV-002 API access application · DEV-003 Synthetic credentials (create, scope, expiry, rotation, revocation) · DEV-004 Usage and rate limits · DEV-005 Webhooks (synthetic delivery history).

### J.15 Shared and simulation control

SHR-001 Global search / command palette (D) · SHR-002 Notification centre (R) · SHR-003 Task and approval centre · SHR-004 Document viewer (R) · SHR-005 Help and guided onboarding · SHR-006 Organisation / account / workspace switcher (presentation of backend-authorised memberships only; UI-04 §11) · SIM-001 Scenario selector · SIM-002 **Demo persona switcher (not authentication)** · SIM-003 Simulated clock and time advance · SIM-004 Failure injection · SIM-005 Reset · SIM-006 Synthetic event timeline.

### J.16 Preliminary counts (top-down candidate counts, not final)

| Kind | Count | Basis |
|---|---:|---|
| Routable pages (unique patterns) incl. templates | **≈ 300** | Sum of the J.1–J.15 entries above (grouped IDs counted per route) — INFERRED, ±15% |
| Of which detail templates (T) | ≈ 45 | |
| Wizards (W) | ≈ 30 | |
| Dialogs / drawers (D/R) | ≈ 25 named (step-up, maker-checker decision, document upload, confirmation, etc.), with many more expected | |
| Interaction states | Not counted (each screen × the 22 §42 states) | NOT_YET_ANALYSED |
| Existing implemented V2 pages | 4 (`/v2`, `/v2/client`, `/v2/ops`, `/v2/admin`) | VERIFIED |

These counts come from requirements coverage, not from a target. They will change after the reverse audit (§X).

---

## K. Preliminary role and navigation architecture

**Principles (VERIFIED from source, binding):** *hidden navigation ≠ security control; visible navigation ≠ permission grant* (UI-04 §10). The selector is never the authority (UI-04 §11). The conjunctive access rule is permission ∧ environment availability ∧ product activation ∧ asset eligibility ∧ (production gate) (Role Matrix §3.7). A failed capability check must never be shown as a permission failure, and vice versa (§3.7 rule 4). The UI needs distinct *permission-denied*, *capability-not-available*, *production-gate-closed*, *prohibited* and *not-eligible* states, which map to the governed error codes PERMISSION_DENIED, CAPABILITY_NOT_AVAILABLE_IN_ENVIRONMENT, PRODUCTION_ACTIVATION_GATE_CLOSED, CAPABILITY_PERMANENTLY_PROHIBITED and INSTRUMENT_NOT_ELIGIBLE_FOR_PRODUCT.

**Proposed workspace model (PROPOSED, OD-UXM-05):** keep the three accepted V2 workspaces (client, ops, admin) as navigation contexts and add product-domain workspaces: merchant, issuer, investor, securities participant, compliance, finance, markets, security, management, audit and developer. Each workspace carries the Role Matrix §6 portal-access codes as **simulation-enforced** visibility and action rules. Simulated enforcement happens in the command layer, not only in navigation (§R).

**Permission model for the simulation (PROPOSED):** encode Role Matrix §7–§25 as a typed, machine-readable permission table (a *derived* registry pointing to the master, not a second source of truth). Every simulation command checks it (maker ≠ checker; SoD-001…020; client-side dual authorisation; sensitive-read logging). **Blocking gap:** for the 17 v1.3-added roles there are no action-level rows (§Y-1). Those cells must be marked PROPOSED, sourced to §5 and §22.2, until the master is updated.

---

## L. Journey taxonomy

All 54 mandatory journeys (§47) are accepted as the starting taxonomy, IDs **J-001…J-054** in §47 order. The 22 "at minimum, trace" scenarios map onto them as follows: 1→J-001/J-002, 2→J-004, 3→J-006, 4→J-008, 5→J-013, 6→J-014, 7→J-016, 8→J-018, 9→J-020/J-021/J-022, 10→J-023, 11→J-025/J-026, 12→J-027/J-028, 13→J-029/J-031, 14→J-032, 15→J-033, 16→J-034/J-035, 17→J-037, 18→J-044, 19→J-042/J-043, 20→J-050, 21→J-047, 22→J-053. No scenario is unmapped.

**Additional journeys required so that every workflow maps to a journey (PROPOSED):**
J-055 Accreditation expiry and refresh (WF-02) · J-056 Agreement new version and re-acceptance / consent withdrawal (WF-04) · J-057 Ledger posting failure and controlled reversal (WF-13) · J-058 Asset and trading-pair approval to configured/activated (simulated) (WF-18) · J-059 Configuration change request to simulated apply and rollback (WF-23) · J-060 Client-user role change and staff role change with SoD check (WF-24) · J-061 Simulated capability production activation, rejection and kill-switch (WF-34) · J-062 Instrument classification unresolved (fail-closed) to classified (WF-35) · J-063 LP partial fill / LP failure / requote (WF-12) · J-064 Periodic review overdue to restriction (WF-28) · J-065 Merchant FX/conversion leg (WF-30 `conversion_*`; **subject to R5-Q1 scope**) · J-066 MFA lost device and account recovery · J-067 Session expiry mid-transaction with unsaved changes · J-068 Invitation expired and re-issued · J-069 Duplicate application detection · J-070 Destination revocation affecting a pending withdrawal · J-071 Market data stale / venue outage during an open order · J-072 Payment expiry and late payment · J-073 Duplicate merchant webhook / callback · J-074 Subscription cancellation and allocation exception · J-075 Restricted securities transfer rejected · J-076 Closure blocked by residual assets or open investigation · J-077 Demo scenario reset and simulated-time advance (simulation only).

**WF → journey coverage:** 34/34 applicable workflows map to at least one journey ID (VERIFIED against the mapping above); WF-29 is an explicit exclusion. **Journey *specification* coverage: 0/77** (no journey yet has the §46 fields).

---

## M. Specialised financial-crime and compliance coverage

Each control has its own journey, queue and evidence (no single "AML dashboard"):

| Control | Governing source | Implementation status | UI classification |
|---|---|---|---|
| KYC / KYB | CMP-SRS-001, WF-03, KYC-01 | Accepted (through 4B) | DIRECT_UI (AAN; staff API layer absent: UI-04 class B) |
| CDD / EDD, risk rating | CMP-SRS-002, WF-03 | Partially accepted (INFERRED) | DIRECT_UI |
| Sanctions / PEP / adverse media | CMP-SRS-003, AML-01 | Accepted (through 3E) | DIRECT_UI |
| SoF / SoW | WF-01/03 | Data capture governed; review rules UNVERIFIED | DIRECT_UI |
| KYT (transaction / wallet risk) | CMP-SRS-004/006, AML-01 extension | **Not implemented; no blueprint** | DIRECT_UI over UAD |
| Transaction monitoring and cases | CMP-SRS-006/007, WF-16 | **Not implemented** | DIRECT_UI over UAD; rule thresholds undefined (§30 items 1–2) |
| STR / restricted reporting | CMP-SRS-008, AML-01 §5.11 (tipping-off) | Not implemented | DIRECT_UI in a **restricted area** (MLRO, Compliance Officer); no client/support/ops visibility (SOD-014) |
| Freeze / suspension | CMP-SRS-009, WF-26 | Governed; ACC-01 provisional | DIRECT_UI |
| Periodic review / re-screening | WF-28 | Periodic rescreening accepted in AML-01 (INFERRED); KYC refresh schedule undefined | DIRECT_UI + SYSTEM_ONLY |
| Compliance governance (policies, control testing, findings) | Not found in the read sections | **PFC** | Proposal only |

---

## N. Travel Rule and counterparty VASP experience (§23)

**Authoritative basis (VERIFIED):** WF-17 (9 states, 8 steps, 5 blocking conditions); Role Matrix §10 (8 permission rows, 4 rules); Doc 00 §10.4 (15 enforcement rules, including "threshold must be configured before production", "self-hosted wallet handling must be defined" and "sunrise-issue handling must be defined"); System Rules TR-RULE-001/002; CMP-SRS-005; AML-01 blueprint §5.10 (data completeness, party screening, VASP screening, outcome publication, audit); CFG-01 sealed prohibition `travel_rule.bypass` (permanent). **Implementation (VERIFIED):** AML-01's accepted phases explicitly exclude wallet and Travel Rule scope. **No Travel Rule capability is implemented.** No module explicitly owns a counterparty VASP directory: AML-01 screens VASPs, WLT-01 owns destinations, and LQD-01/VND own vendors. **This ownership gap needs an architecture decision (OD-UXM-11).**

**State → experience map (PROPOSED):**

| WF-17 state | Client (CLIENT_OWNER / FINANCE / COMPLIANCE) | Compliance (Analyst = maker; Officer/MLRO = checker) | Operations | System | Audit |
|---|---|---|---|---|---|
| data_required | "Information needed" task; originator/beneficiary form; transfer held | Visible in queue (no action yet) | Status only | Triggered by threshold/config check (step 1) | Event `workflow_created` |
| data_submitted | "Submitted, under checks" | — | Status | Validation | `workflow_submitted` |
| screening_pending | "Checks in progress" (no screening detail) | Screening in progress | Status | Wallet + party + VASP screening (synthetic provider) | screening request evidence |
| review_required | "Under review"; possible information request | Review workbench (R); disposition (M) | Limited view | — | `workflow_reviewed`, `sensitive_read_accessed` |
| exception_requested | No detail (exception rationale is restricted) | Analyst prepares exception (M) | — | — | `maker_checker_requested` |
| exception_approved | "Cleared to proceed to remaining checks" | Officer/MLRO (K/A); maker ≠ checker | — | — | `maker_checker_approved` |
| approved | "Travel Rule checks complete" (**not** "transfer approved": separate withdrawal/deposit approvals continue) | — | Proceeds to WF-08/WF-09 next state | Releases the Travel Rule gate only | `workflow_approved` |
| blocked | "Transfer cannot proceed" + permitted next step | Escalation and case conversion (WF-16) | Hold management | Backend enforcement (step 7) | `workflow_failed` / block reason |
| rejected | "Transfer rejected" (reason category only) | Final | Return/refund handling per WF-07/08/09 | — | `workflow_rejected` |

**Transitions:** not specified in WF-17 itself; they must be derived and **recorded as PROPOSED pending compliance confirmation** (continuation C-05). **Blocking rules (VERIFIED, must block in the simulation):** missing mandatory data; VASP not approved where required; unresolved high-risk wallet screening; unsatisfied self-hosted wallet rule; missing exception approval. **Sensitive data:** Travel Rule data is sensitive and reads are logged (Role Matrix §10 rule 4); Finance and Admin = **N** (Role Matrix §10). **Undefined values (owner/compliance decisions):** threshold (§30 item 3), jurisdictional data obligations, exemptions, sunrise handling, self-hosted wallet proof method (R-05 is benchmark only), VASP approval criteria. **Research:** the Labuan FSA Travel Rule Guidelines (R-01) were located but **not read**. They must be read by compliance before any field is marked mandatory.

**Dedicated artefacts proposed:** Travel Rule journeys J-009…J-012 (+ J-070); screens CLI-023, CMP-011…014, OPS-007; a provider-message synthetic sub-lifecycle (create, validate, send, acknowledge, timeout, duplicate, retry, correlate) **kept separate from and mapped onto** the nine WF-17 states; acceptance tests TR-AT-001… (one per blocking condition, one per state, one per role-visibility cell).

---

## O. Staff workbench architecture (PROPOSED)

One reusable **case/queue workbench template** (queue list → record detail → evidence panel → linked records → decision panel → history) parameterised per domain. It is not one generic page: each domain configures its permitted actions from the permission registry. Components: personal dashboard; assigned / team / unassigned queues; ownership and reassignment; priority, due date, ageing and SLA; escalation; handover and absence cover; search and saved filters; record detail with linked records; internal notes; secure attachments; evidence viewer; decision history; request-for-information; maker submission; checker review; approve / reject / return for amendment; hold and release; exception resolution; completed work; controlled export. **Rule:** each role-domain pairing lists *view / prepare / approve / reject / escalate / never*, derived from Role Matrix §7–§25 and §23–§24. No action is added that the source does not support. Per-role specification: NOT_YET_ANALYSED (C-04).

---

## P. Financial, treasury, settlement and reconciliation experience (PROPOSED)

- **Balance semantics:** available, held, reserved, pending and restricted (MON-SRS-002; prompt §15). LED-01 is the **sole source of balances**. The UI never computes a balance that the ledger simulation has not posted. "Settled vs unsettled" applies to OTC, Exchange and RWA positions.
- **Ledger:** journal and posting inspection; pending and failed postings; authorised suspense; reversals only through WF-13 maker-checker (SOD-005); no unrestricted balance editing (Doc 00 §8.2 items 5–6, §8.3 item 1).
- **Treasury:** platform-side positions and venue funding (TRE-01 NEW); **corporate vs client assets always distinguished**; no proprietary dealing.
- **Safeguarding:** WF-15 calculation and shortfall escalation. **The formula is undefined (§30 item 9)**, so the simulation uses a clearly labelled synthetic placeholder formula pending an owner and finance decision.
- **Settlement and reconciliation:** obligations, calendars, cut-offs (undefined), failures and returns; reconciliation for bank, custody, trading, payment, ledger and securities; break workbench with maker-checker closure (Role Matrix §23: Finance Officer → Finance Manager).
- **Architecture dependency:** the banking, virtual account, custody and settlement structure is **DEC-015 (NOT_ACCEPTED)**. Every such screen is UAD until Round-4 and owner acceptance, or the owner authorises provisional design against STR-04 v0.4 marked PROPOSED (OD-UXM-08).

---

## Q. Master design system proposal (PROPOSED)

**Foundation:** keep Next.js 16 / Tailwind v4 / shadcn on Radix (as installed); no dependency changes during planning. Evolve the V2 tokens from the current blue palette towards the owner's neutral direction.

**Contrast validation of the owner's provisional palette (VERIFIED by computation, WCAG 2.x relative-luminance formula):**

| Pair | Ratio | Result |
|---|---:|---|
| `#171717` text on `#FFFFFF` canvas | 17.93:1 | Pass AA/AAA |
| `#171717` text on `#F7F7F8` sidebar | 16.75:1 | Pass |
| `#FFFFFF` label on `#171717` primary button | 17.93:1 | Pass |
| **`#737373` muted text on `#FFFFFF`** | **4.74:1** | Pass AA (normal text), narrowly |
| **`#737373` muted text on `#F7F7F8` sidebar** | **4.43:1** | **FAIL AA 1.4.3 for normal text** |
| **`#E5E5E5` border on `#FFFFFF`** | **1.26:1** | **Fails 1.4.11 if the border is the only identifier of a control** (inputs, checkboxes, toggles) |
| `#F7F7F8` sidebar vs `#FFFFFF` canvas | 1.07:1 | Region separation must not rely on fill alone (add a divider or structure) |
| `#737373` on dark canvas `#212121` | 3.40:1 | **Fail** (cannot reuse the light muted colour in dark mode) |

**Proposed corrections (for owner approval):** muted text `#6B6B6B` (5.33:1 on white, 4.98:1 on `#F7F7F8`); a separate **control-boundary token** of at least `#8F8F8F` (3.23:1 on white, 3.02:1 on `#F7F7F8`), keeping `#E5E5E5` for decorative dividers only; dark mode on `#212121` with candidate text `#ECECEC` (13.63:1) and candidate muted `#A3A3A3` (6.38:1). All are to be re-verified in the browser with real rendering and states before acceptance.

**Specifications to produce in UXM-06:** colour tokens (neutral plus restrained semantic: success, warning, danger, info, neutral, planned, *never colour-only*: icon + text, as V2 already does); typography and type scale; **financial number formatting** (fixed decimal per asset precision from AST-01 [policy undefined, §30 item 21], tabular numerals, sign and direction conventions, thousand separators by locale, currency/asset code placement, never floating-point display rounding); spacing, density tiers (comfortable client / compact staff, UI-04 §18), borders, elevation; buttons, inputs, validation; sidebar (collapsible rail), workspace switcher, org/account selector, breadcrumbs, command palette, notification centre; data tables (sorting, pagination, column density, sticky headers, **accessible table semantics**, small-screen strategy); filters and date ranges; trading interfaces (ticket, depth with §11.3 disclaimer, order and fill lists; Exchange book visually distinct from Spot external depth); charts with **accessible tabular alternatives**; status badges; dialogs, drawers, wizards (step state, save/resume, unsaved-change guard); detail panels; approval workbench; case management; empty, loading, error, restricted and prohibited states; mobile navigation; dark mode; keyboard navigation and focus management (including focus restore, already a V2 carry-forward); demo-disclosure banner and watermark on every financial output.

---

## R. Connected simulation architecture (PROPOSED)

- **Placement:** a pure, typed, client-side domain simulation under `platform/apps/web/lib/v2/sim/` (or a separate workspace package, an owner decision). No network, no server action, and **no import of any `platform/services/*` or `platform/packages/*` execution code** (enforced by an import-boundary test, reusing the repository's TypeScript-compiler-API import scanner pattern if permitted).
- **Domain records:** the §50 list (organisations, legal entities, users, role assignments, accounts, subaccounts, ledger accounts, assets, networks, instruments, providers, VASPs, destinations, balances, deposits, withdrawals, transfers, orders, quotes, trades, payments, refunds, holdings, offerings, subscriptions, allocations, issuance and holder records, corporate actions, settlement obligations, fees, ledger entries, reconciliation, screening, Travel Rule, cases, approvals, notifications, synthetic events). **Identifiers are deterministic and namespaced** (e.g. `SYN-LE-0001`), and every record carries `synthetic: true`.
- **State machines:** one per workflow, generated from the WF Map state sets (370 states). Transitions are explicitly enumerated; anything not listed is rejected (mirrors `ACC1_STATUS_TRANSITION_INVALID`-style errors using WF Map §37 codes).
- **Commands vs queries:** role-scoped commands (actor, persona, idempotency key) validated against the permission registry, SoD and maker-checker; read-only queries filtered by actor scope (organisation, master account, subaccount).
- **Atomicity and money:** every financial command posts balanced double-entry journals in one atomic state update; **integer minor units / decimal strings with per-asset precision**, no floating point; idempotency and duplicate-submission handling; concurrency through record versions (CONCURRENCY_CONFLICT).
- **Time and scenarios:** a simulated clock (cooling-off periods, quote expiry, SLAs, sessions); a scenario registry (deterministic seeds); failure injection (provider outage, timeout, duplicate callback, partial fill, settlement fail); reset.
- **Persistence:** in-memory by default, with optional browser-local persistence. **Never server-side, never real PII** (OD-UXM-13).
- **Persona switching:** a simulation concept ("act as synthetic actor X"), visually and technically separate from AUTH screens and from IAM-01/IAM-02. It cannot change any real permission.

---

## S. Simulation isolation strategy (PROPOSED)

The §52 prohibitions are restated as testable controls: (1) import-boundary test, so that no V2 sim module imports services, packages, DB clients or HTTP clients; (2) a network-denial test, so that the V2 test run fails on any `fetch`, XHR or WebSocket to a non-local origin; (3) no environment variables or secrets read under `/v2`; (4) the sim exposes no route handlers or server actions (CI grep guard); (5) a `synthetic: true` invariant on every record and a "DEMONSTRATION — NOT A REAL …" watermark on every receipt, statement, report and evidence view; (6) a persistent demo banner and a demo-disclosure page; (7) simulated activation (WF-34) and configuration (WF-23) writes only to sim state, with a test proving no CFG-01/IAM-02 call path exists; (8) no wallet-library, blockchain RPC or QR payload decodable to a real address (synthetic address formats that fail real checksum validation, PROPOSED); (9) **R6-Q1 handling:** an internal-audience mode by default, with Exchange/RWA surfaces not exposed externally until the owner records the R6-Q1 decision. This is a presentation gate, not a security control. (10) `assertNoExchangeRuntime` and all guards untouched (no backend change in Waves 01–13).

---

## T. Financial consistency and assurance strategy (PROPOSED)

Invariant tests over every scenario: ledger balance (Σ debits = Σ credits per journal; LEDGER_IMBALANCE); balance derivation equals the ledger projection; holds ≤ balances; fee conservation (charged = fee-revenue postings); fill conservation (Σ fills = executed quantity; TRD-01 fill-conservation); no internalisation (no Spot order ever matched to another client order: a structural test); settlement sequence validity (SETTLEMENT_SEQUENCE_INVALID); safeguarding comparison (client liabilities vs client-money resources, using the labelled placeholder formula); reconciliation (three-way where applicable); RWA holder-registry quantity = issued − redeemed; Exchange DvP atomicity; reversals post equal-and-opposite entries and never delete; closure requires zero balances or recorded return (WF-27). **E2E-01** (v1.1 blueprint, not read: UNVERIFIED) is the authoritative cross-module fund-flow assurance pack. The audit reconstruction screen (AUD-003) must follow its chain once read (C-06).

---

## U. Implementation waves and task decomposition (PROPOSED)

The owner's waves 00–14 are retained, with vertical slices and these amendments: the Travel Rule, screening and financial controls land with the money flows in Waves 05/06 and are not deferred; Wave 12 includes cybersecurity, incidents, continuity and offboarding; Wave 14 stays out of scope.

| Wave | First bounded tasks (each: one task per session, independent review, owner acceptance) | Key dependencies / decisions |
|---|---|---|
| 01 | W01-T1 token revision + contrast proof; W01-T2 sim core (types, ids, money, clock, event log, isolation tests); W01-T3 permission registry derived from Role Matrix (legacy roles) + denial-state taxonomy; W01-T4 navigation/workspace model + demo banner + persona switcher | OD-UXM-04/05/07/12/13; dependency-provenance check (`cn`) |
| 02 | Public V2 site; auth simulation screens | OD-UXM-02/03 (naming, external exposure) |
| 03 | Onboarding (individual, corporate) + compliance onboarding workbench + accreditation | CLT/KYC/AML accepted |
| 04 | Organisation, accounts (ACC-01 provisional), teams, permissions, client approval policies | OD-UXM-09 (ACC-01 provisional use) |
| 05 | Deposits (fiat, digital), custody, balances, **WF-17 inbound**, wallet screening | OD-UXM-08 (DEC-015), OD-UXM-10/11 |
| 06 | Destinations, withdrawals, **WF-17 outbound**, self-hosted wallets, settlement, failures | WDR-01 blocked (KMS) does not block SYN UI |
| 07 | Spot + OTC (+ LP oversight, execution evidence, recon) | R3-Q2b/Q3 shown as disabled; terminology §11 |
| 08 | Pay merchant ecosystem + checkout | R5-Q1 (beyond-baseline shown gated) |
| 09 | RWA issuer and investor lifecycle + classification | AST-01 provisional; R4 |
| 10 | Securities market lifecycle + surveillance | R1-Q1b, R1-Q3, R6-Q1; route prefix (OD-UXM-06) |
| 11 | Remaining finance, risk, compliance, admin gaps | Reverse-audit output |
| 12 | API, reporting, privacy, support, assurance, security, incidents, offboarding | |
| 13 | Cross-workspace journey, visual, accessibility, regression QA | Test infrastructure decision (no CI change now) |
| 14 | Backend integration | **Not authorised** |

---

## V. Canonical planning document structure (PROPOSED; nothing created)

The repository convention is UI governance in `docs/04_ui/`, registered in DOCUMENT_REGISTER §4c as `UI-0n`. To avoid a parallel ID scheme, the recommendation is to register the eight deliverables as **UI-05…UI-12** with the UXM titles as subtitles, or to keep **UXM-01…08** as a new §4c sub-series. That is an owner decision (OD-UXM-15). Proposed location: `docs/04_ui/ux-master/`:

| Proposed | File | Supporting machine-readable artefacts (single source each) |
|---|---|---|
| UXM-01 Research Register | `UXM-01_Institutional_Research_Register_v0.1.md` | `research-register.json` |
| UXM-02 Screen Inventory | `UXM-02_Master_Screen_Inventory_v0.1.md` | `screen-registry.json`, `route-registry.json` |
| UXM-03 Journey Map | `UXM-03_Master_User_Journey_Map_v0.1.md` | `journey-registry.json`, `stakeholder-registry.json` |
| UXM-04 Role & Navigation Matrix | `UXM-04_Role_And_Navigation_Matrix_v0.1.md` | `role-permission-map.json` (derived from Role Matrix, cites rows) |
| UXM-05 State & Interaction Spec | `UXM-05_Screen_State_And_Interaction_Spec_v0.1.md` | `workflow-state-map.json`, `input-field-registry.json`, `business-rule-registry.json`, `document-registry.json` |
| UXM-06 Design System | `UXM-06_Master_Design_System_v0.1.md` | (tokens live in code in a later wave) |
| UXM-07 Simulation Architecture | `UXM-07_Connected_Simulation_Architecture_v0.1.md` | `financial-calculation-registry.json`, `scenario-registry.json` |
| UXM-08 Coverage & Roadmap | `UXM-08_Coverage_Acceptance_And_Roadmap_v0.1.md` | `traceability-matrix.csv`, `acceptance-test-matrix.csv`, `owner-decision-register.json` |

**Existing documents that may later need an approved update (do not modify now):** UI-04 (Role Matrix v1.2 references → v1.3; workspace model; A/B/C vs §53 classes); `docs/04_ui/README.md` (V2 programme section); DOCUMENT_REGISTER §4c (new rows); CURRENT_STATE §3/§8 (V2 status, once synchronised to `561f76f`); Role Matrix (action rows for 17 roles, a master change needing governance); System Rules §30 values (as decided); MODULE_STATUS (none from UI work).

---

## W. Coverage metrics and acceptance methodology

### W.1 Metrics (analysed / designed / implemented / independently tested / owner-accepted)

| Metric | Denominator | Analysed | Designed | Implemented | Indep. tested | Accepted |
|---|---:|---|---|---|---|---|
| Modules | 37 | 37 classified (100%); 0 at field level | 0 | 0 | 0 | 0 |
| Workflows | 35 (34 + WF-29) | 35 classified; 1 (WF-17) state-mapped | 0 | 0 | 0 | 0 |
| Workflow states | 370 | 370 enumerated; 9 (WF-17) mapped to experiences (2.4%) | 0 | 0 | 0 | 0 |
| Transitions | Unknown | 0 | 0 | 0 | 0 | 0 |
| Client roles | 14 | 14 assigned to workspaces; 0 fully specified | 0 | 0 | 0 | 0 |
| Staff roles | 22 | 22 assigned; 0 fully specified | 0 | 0 | 0 | 0 |
| System roles | 4 | 4 classified (no UI) | — | — | — | — |
| Non-role actors | ≥ 20 identified | Classified only | 0 | 0 | 0 | 0 |
| Permission rows | ≈ 177 (+111 control rows) | §10, §19A, §23, §24 read (≈ 72 rows, ≈ 25%) | 0 | 0 | 0 | 0 |
| SRS requirements | 185 | Family level only (0 individual) | 0 | 0 | 0 | 0 |
| System rules | 86 | 2 read (TR-RULE-001/002) | 0 | 0 | 0 | 0 |
| Journeys | 77 (54 + 23 added) | Taxonomy 77; specified 0 | 0 | 0 | 0 | 0 |
| Screens | ≈ 300 candidate | Names, routes, roles, readiness only | 0 | 4 (V2 shell overviews) | V2 shell only | 4 (provisional visual) |
| Interaction states | screens × 22 | 0 | 0 | — | — | — |
| Cross-workspace handoffs | Not yet counted | 0 | 0 | 0 | 0 | 0 |
| Exceptions | 60 listed in prompt + 56 error codes | Preliminary classification (§X.2) | 0 | 0 | 0 | 0 |
| Input fields / validations | Not yet counted | 0 | 0 | 0 | 0 | 0 |
| Business rules / calculations | Not yet counted | 0 | 0 | 0 | 0 | 0 |
| Documents / integration events / sim events | Not yet counted | 0 | 0 | 0 | 0 | 0 |
| Prohibitions | Doc 00 §8 (38 items) + §20.6 (8) + Module Index §17.1 (7) | Accounted for as exclusions at class level | — | — | — | — |
| Owner decisions / arch dependencies | 35 (§30) + 20 (§23) + 17 UXM | Identified | — | — | — | — |
| Research benchmarks | ≈ 40 named | 12 located (snippet); 0 primary | — | — | — | — |
| Acceptance-test mapping | — | 0 | 0 | 0 | 0 | 0 |

**No combined percentage is given, and 100% coverage is not claimed for any dimension beyond classification.**

### W.2 Acceptance methodology (PROPOSED, for §59)

Measurable criteria per wave: every route resolves (route registry test); every navigation link resolves or carries a governed "planned" state; every actionable control has a defined behaviour (a registry-driven test); every role × screen cell renders the correct allowed / denied / capability-unavailable / prohibited state; maker ≠ checker and SoD-001…020 negative tests; client-side dual-authorisation tests; financial invariant tests (§T) for every scenario; cross-workspace consistency tests (the same synthetic ID shows the same values in client, ops, finance and audit views); state-transition validity tests (illegal transitions rejected); demo-isolation negative tests (§S); WCAG 2.2 AA checks: automated axe plus a manual keyboard, focus, 200%/400% zoom and 320 CSS px reflow check, 24×24 targets, accessible authentication, and screen-reader spot checks on NVDA/VoiceOver; contrast proofs; dark mode; browser matrix (Chromium, Firefox, WebKit, an owner decision); performance budgets (an owner decision); legacy regression (`/`, `/app`, `/ops`, `/admin` unchanged); **in-repo browser regression in CI** (proposed infrastructure: Playwright + axe in a later, separately authorised task; no CI change now), which closes the V2-SHELL-01 out-of-tree-test carry-forward.

---

## X. Reverse coverage audit findings (PARTIAL — §55)

### X.1 Reverse pass performed this session (from source items back to the proposed UI)

| Start point | Pass done | Findings |
|---|---|---|
| Every role (40) | Yes, at workspace level | All 36 human roles map to a workspace. System roles have no UI (correct). **Orphans: none at workspace level.** Permission-level pass blocked by §Y-1. |
| Every workflow (35) | Yes, at journey and screen level | All 34 map to journeys and screens; WF-29 excluded. |
| Every WF-17 state (9) | Yes | All mapped (§N). Transitions undefined in source (gap). |
| Every module (37) | Yes, at classification level | No unexplained module. FND-01 is system-only. |
| Error codes (56) | Yes, at category level | Each maps to a UI denial/exception state family. Codes for Exchange/MB boundary (`MB_DOMAIN_MAY_NOT_CALL_EXCHANGE_DOMAIN`, `EXCHANGE_DOMAIN_MAY_NOT_EXECUTE_MB_ORDER`) are **structural**: the UI must make such a path impossible, not display it. |
| SRS (185), system rules (86), permission rows (≈177), audit events (47) | **No** | NOT_YET_ANALYSED (C-03) |
| Input fields, business rules, calculations, documents, stakeholders, external/system events | **No** | NOT_YET_ANALYSED (C-07…C-10) |

### X.2 Exception taxonomy, preliminary classification (§43)

**Governed (an authoritative state or error code exists):** insufficient funds (INSUFFICIENT_AVAILABLE_BALANCE); pending/held balances (MON-SRS-002, WF-07/08 holds); unidentified/unmatched deposits (DEPOSIT_UNMATCHED, `suspense_held`); deposit screening holds (`compliance_hold`, `wallet_screening`, `quarantined`); destination proof-of-control and cooling-off (WF-06 `verification_pending`/`cooling_off`; PAYOUT_DESTINATION_NOT_VERIFIED); revoked destinations (WF-06 `deactivated`); withdrawal rejection / failed payout / returned / reversed (WF-09); expired quotes (QUOTE_EXPIRED); partial fills, LP failure and requote (WF-12); venue outage (LP_UNAVAILABLE); suspicious order (SUSPICIOUS_ORDER_BLOCKED); settlement failure (WF-10/11/12 `failed`; SETTLEMENT_SEQUENCE_INVALID); reconciliation mismatch (RECONCILIATION_BREAK); ledger reversal (WF-13); safeguarding discrepancy (CLIENT_MONEY_SHORTFALL); frozen accounts (ACCOUNT_FROZEN, CLIENT_FROZEN); market halts (TRADING_HALTED); payment expiry (WF-30 `expired`); restricted securities transfer (TRANSFER_RESTRICTION_VIOLATED); closure with obligations (WF-27 `closure_blocked`); self-approval (SEGREGATION_OF_DUTIES_CONFLICT); missing Travel Rule data (TRAVEL_RULE_DATA_MISSING); concurrent changes (CONCURRENCY_CONFLICT); unknown environment (ENVIRONMENT_UNKNOWN_FAIL_CLOSED).
**Partially governed / needs blueprint detail:** duplicate instructions (FND idempotency; product-level duplicate semantics undefined); invalid precision (precision policy undefined, §30 item 21); delayed blockchain confirmation (`pending_confirmation`; confirmation counts undefined); stale market data (MKD-01 NEW); slippage and split fills (TRD-01 blueprint; tolerance undefined, §30 item 6); cancellation races (ORDER_NOT_CANCELLABLE; race semantics need OMS-01); fee reversal (FEE-01 NEW); suspended instruments (AST-01 provisional); duplicate merchant callbacks, refund failure (PAY-01 NEW); failed issuance, subscription cancellation, allocation exceptions, corporate-action exceptions, redemption failure (RWA NEW); provider outage and background job failure (FND scheduler + INC-01); expired documents, failed verification, incomplete UBO (KYC-01; specific behaviours to confirm).
**Architecture gaps / proposals:** "conditional approval" for onboarding (not verified as supported); third-party deposits (Doc 00 §10.7 not read; THIRD_PARTY_PAYOUT_BLOCKED exists for payouts only); under/overpayment handling (PAY-01 none); recovery of incorrectly-addressed deposits ("where supported": unknown); closure with residual digital assets to a non-whitelisted destination (WF-27 + WF-06 interplay unspecified).

---

## Y. Conflicts, gaps and unresolved dependencies

| ID | Conflict / gap | Evidence | Practical consequence | Proposed handling |
|---|---|---|---|---|
| **Y-1** | **17 v1.3-added roles have no action-level permission rows** (CLIENT_TRADER/FINANCE/COMPLIANCE/API_OPERATOR, MERCHANT_×3, ISSUER_×2, INVESTOR_PARTICIPANT, SURVEILLANCE_ANALYST, MARKET_OPERATIONS_OFFICER, LISTING_OFFICER, INSTRUMENT_CLASSIFIER, RWA_/PAY_OPERATIONS_OFFICER, CAPABILITY_ACTIVATION_APPROVER partly; CLIENT_APPROVER only in §8 and §23) | Role Matrix v1.3: those IDs appear only in §5, §5.4, §22.2 (and §19A for the activation approver) (VERIFIED by grep) | Pay, RWA, Exchange, surveillance and client functional-role workbenches cannot be traced to authoritative permissions | OD-UXM-07: provisional PROPOSED mapping labelled as such, plus a separate master-update task |
| Y-2 | Baseline `561f76f` unavailable locally | §B | All counts provisional | Owner sync and re-verification (C-01) |
| Y-3 | CURRENT_STATE says V2-SHELL-01 is "not started, not authorised" while the task is ACCEPTED and bound | CURRENT_STATE §8 vs `task.json` | Summary vs source; the source wins (CLAUDE.md §2) | Report; verify at `561f76f` |
| Y-4 | **R6-Q1**: external DEMO exposure of Exchange/RWA capabilities fails closed | Doc 00 §1.E rule 6, §23; System Rules §30 item 35 | The owner objective "production-quality … demonstration" for Exchange/RWA is limited to an internal audience | OD-UXM-02 |
| Y-5 | **R1-Q3**: public naming "AIX Exchange" before licence | Doc 00 §23 | Public product page naming and route naming | OD-UXM-03 |
| Y-6 | Module Index §17.3 omits the "where currently prohibited" qualifiers for algorithmic stablecoins and MYR pairs, which Doc 00 v1.6 §8.1/§20.6 carry | Module Index v1.4 vs Doc 00 v1.6 | Prohibition wording could be widened inadvertently in UI copy | Use Doc 00 v1.6 wording exactly (CLAUDE.md §3); flag for master alignment |
| Y-7 | UI-04 cites Role Matrix v1.2 (4 client / 15 staff roles) | UI-04 §10 | Stale navigation vocabulary | UXM-04 supersedes for V2, after approval |
| Y-8 | UI-04 A/B/C classification vs the prompt's 8 readiness classes (§53) | UI-04 §5 | Two taxonomies risk drift | Map A→ACB, B→AAN/IBA, C→PFC/UAD; one source of truth |
| Y-9 | DEC-015 NOT_ACCEPTED | CURRENT_STATE §7 | Banking, virtual account, custody, settlement and safeguarding UI has no accepted architecture | OD-UXM-08 |
| Y-10 | ACC-01 / AST-01 not on main, not human-accepted | §C | Account hierarchy and classification UI provisional | OD-UXM-09 |
| Y-11 | Travel Rule: no implementation; no owner for the VASP directory; threshold and sunrise handling undefined | §N | Wave 05/06 controls partly PROPOSED | OD-UXM-10/11 |
| Y-12 | 35 policy values undefined | System Rules §30 | Simulation must use labelled placeholders, not policy | OD-UXM-12 |
| Y-13 | `CFG-FIND-002` is a prerequisite before UAT/DEMO use of any environment-gated capability | CURRENT_STATE §6 | Any future *backend* DEMO enablement is blocked; the pure-frontend sim is unaffected if it never touches CFG-01 | Keep the sim fully frontend; record |
| Y-14 | Internet exposure prohibited (IMP-02, FND-FIND-001) | CURRENT_STATE §3/§6 | A "public website" demo cannot be internet-deployed now | OD-UXM-04 (demo hosting target) |
| Y-15 | WF-30 `conversion_pending`/`conversion_complete` states in Pay | WF Map §33A | Conversion/FX in Pay may exceed the PSO baseline (R5-Q1) and touch the disclosed-fee-only rule (R5-Q2) | Show as production-gated; owner/compliance confirmation |
| Y-16 | Possible newer Labuan DMB guidelines (effective 1 Jan 2027) and a 1 Sep 2026 framework update | R-02 | Doc 00 regulatory baseline may be stale | Governance review (outside UI scope) |
| Y-17 | `cn` npm package used as a core utility | §E | Supply-chain provenance UNVERIFIED | Separate dependency check before Wave 01 |
| Y-18 | Masters 07–11 v1.2 stale and unread | Register | Data-flow and security architecture constraints unverified for the sim design | Continuation C-03 |

---

## Z. Risk assessment, owner decisions and recommended next task

### Z.1 Material risks

1. **False-completeness risk (HIGH):** this pass is classification-level. Treating it as master architecture would violate §62 and §65.
2. **Regulatory holding-out risk (HIGH):** demonstrating Exchange/RWA externally before R6-Q1, or using "AIX Exchange" publicly before R1-Q3. Mitigation: internal-audience default.
3. **Boundary-erosion risk (HIGH):** UI patterns that imply an AIX order book or matching for Spot. Mitigation: §11 terminology tests and structural separation of the Exchange UI.
4. **Phantom-authority risk (MEDIUM):** designing on DEC-015, ACC-01 and AST-01 as if accepted. Mitigation: per-screen architecture-status labels.
5. **Permission-fabrication risk (MEDIUM):** inventing permissions for the 17 roles. Mitigation: PROPOSED labels and the master-update path.
6. **Policy-fabrication risk (MEDIUM):** placeholder thresholds mistaken for policy. Mitigation: a "SYNTHETIC PARAMETER — NOT POLICY" marker.
7. **Accessibility risk (MEDIUM):** the provisional palette fails AA in two pairs.
8. **Stale-baseline risk (MEDIUM):** §B.

### Z.2 Owner decision and missing-input register (seed: G of §64A)

| ID | Subject | Options → **recommended** | Blocks |
|---|---|---|---|
| OD-UXM-01 | Synchronise to `561f76f` and re-verify | **Owner runs the §B commands; a fresh read-only session diffs the delta** | Plan acceptance |
| OD-UXM-02 | R6-Q1 external demo exposure (Exchange/RWA) | (a) internal-only until R6-Q1 answered **(recommended)**; (b) external with legal sign-off; (c) exclude Exchange/RWA from demo | Waves 09–10 external use; public pages PUB-007/008 |
| OD-UXM-03 | R1-Q3 public naming | (a) neutral name "Securities market (proposed)" publicly **(recommended)**; (b) "AIX Exchange" internally only | Wave 02 copy, routes |
| OD-UXM-04 | Demo hosting and audience | (a) local / controlled internal only **(recommended)**; (b) a separately authorised hosted DEMO under IMP-02 | Wave 02+ |
| OD-UXM-05 | Workspace model | (a) keep client/ops/admin + add domain workspaces **(recommended)**; (b) three workspaces only, with product areas inside | Wave 01 |
| OD-UXM-06 | Securities route prefix | (a) `/v2/securities` **(recommended)**, avoiding the frozen `exchange.` namespace; (b) other | Wave 10 |
| OD-UXM-07 | Permissions for the 17 roles | (a) PROPOSED provisional mapping + separate Role Matrix update task **(recommended)**; (b) block those workbenches until the master is updated | Waves 04, 07–10 |
| OD-UXM-08 | DEC-015 dependency | (a) design against STR-04 v0.4 marked PROPOSED **(recommended for UI only)**; (b) wait for Round-4 acceptance | Waves 05–06 |
| OD-UXM-09 | ACC-01 / AST-01 provisional use | (a) use the blueprint state models marked PROVISIONAL **(recommended)**; (b) wait for merge and acceptance | Waves 04, 09 |
| OD-UXM-10 | Travel Rule parameters | Compliance reads the Labuan FSA Travel Rule Guidelines; until then a labelled placeholder threshold **(recommended)** | Waves 05–06 |
| OD-UXM-11 | VASP directory ownership | AML-01 vs WLT-01 vs LQD-01/VND: an architecture decision (no recommendation without the blueprint read) | Wave 05 |
| OD-UXM-12 | Undefined policy values (35) | Labelled synthetic placeholders, listed in the decision register **(recommended)** | All money waves |
| OD-UXM-13 | Sim persistence | In-memory + optional browser-local; never server **(recommended)** | Wave 01 |
| OD-UXM-14 | Legacy `/app`, `/ops`, `/admin` | Retain unchanged until V2 parity, then a separate decision **(recommended)** | Wave 13 |
| OD-UXM-15 | Canonical document IDs and location | UI-05…12 in `docs/04_ui/ux-master/` vs UXM-01…08 | Canonical documentation step |
| OD-UXM-16 | Palette corrections | Accept the §Q corrections or alternatives | Wave 01 |
| OD-UXM-17 | Independent reviewer | Separate session, declared model and effort, reconstructs the denominators from source (§62) | Review step |

Material regulatory questions (R1…R6, A2) remain open and **are not answerable by this programme**.

### Z.3 Recommended next task

**Do not start canonical documentation yet.** The recommended next step is **C-01: an owner-run baseline synchronisation, followed by a fresh read-only continuation session** that (i) re-verifies every §I.1 denominator at `561f76f`, and (ii) executes continuation tasks C-02…C-10 below, in order. In parallel, the owner reviews and decides OD-UXM-02, -03, -05, -07 and -08, which drive the most rework if left open.

### Z.4 Bounded continuation plan (unexamined scope listed explicitly)

| Task | Scope (unexamined this session) | Output |
|---|---|---|
| C-01 | Baseline sync + delta re-verification | Updated §B/§C/§I.1 |
| C-02 | Research: about 28 unresearched benchmarks + primary-page reading of R-01…R-12 | UXM-01 draft data |
| C-03 | Read the Charter v1.6, the SRS 185 requirements (individually), System Rules (86), DECISION_LOG DEC-008…014, masters 07–11 | Requirement-level traceability rows |
| C-04 | Role Matrix §7–§25 full extraction (≈ 288 rows) → permission registry; per-role 14-attribute spec (40 roles) | UXM-04 data |
| C-05 | Workflow transitions for all 34 workflows (WF Map §5–§33F steps and blocking conditions) | `workflow-state-map` |
| C-06 | Module blueprints: AML-01, WLT-01, KYC-01, CLT-01, DEP-01, WDR-01, LED-01, REC-01, TRD-01, INC-01, PRT-01, E2E-01 (v1.1); ACC-01 v0.10 and AST-01 v1.8 in full; STR-04 v0.4 | Field and rule sources |
| C-07 | Input-field registry from blueprints (§64A.A) | Field registry |
| C-08 | Business-rule and financial-calculation registries (§64A.B/C) | Rule and calculation registries |
| C-09 | Document lifecycle and external-stakeholder analysis (§64A.D/E) | Registries |
| C-10 | Full reverse audit (§55) + 20-dimension completeness check (§64A.H) | Gap list |
| — | UI-01, UI-02, UI-03, the 04_ui README and the remaining UI-04 sections | Design-system constraints |

Each task is read-only, one per session, serial, and ends at its own checkpoint.

---

## Completion report (user-level protocol §11)

- **VERIFIED:** preflight facts (§B); the absence of `561f76f` locally; the denominators 37 / 35 / 34+1 / 14 / 22 / 4 / 5 at `18abf61`; 370 workflow states; 185 SRS IDs; 86 rule IDs; 56 error codes; 47 audit events; 35 undefined policy values; the WF-17 nine states and §10 permissions; the 17-role permission gap; Travel Rule not implemented; V2-SHELL-01 accepted scope and carry-forwards; existing route inventory; palette contrast ratios (computed).
- **UNVERIFIED:** everything at `561f76f`; the DECISION_LOG wording; the Charter; masters 07–11; most blueprints; all research content (snippet-level only); actual effort level.
- **Changed:** nothing in the repository. One file was written outside it: this report, in the session scratchpad.
- **Tested:** none (planning only). The contrast computation is arithmetic, not a browser test.
- **Scope complete?** **No.** This is a partial Wave 00 first-session report, with the continuation plan in §Z.4. It stops here per §65 and awaits explicit owner instructions.
