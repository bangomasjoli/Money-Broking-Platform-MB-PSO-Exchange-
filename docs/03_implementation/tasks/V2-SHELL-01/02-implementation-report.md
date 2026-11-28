# 02 Implementation Report — V2-SHELL-01

> **This is the implementer's own account. It does not prove correctness, is not an independent review, and does not accept, certify or close anything.** Independent evidence (`03-evidence.md`), review (`04-review*.md`) and acceptance (`06-acceptance.md`) do not exist yet and are not created by this record. **Status: implemented, uncommitted, unpushed, no pull request, NOT_ACCEPTED.** *Updated 2026-11-29: a targeted remediation round (R1/R2/R3, §20) followed an independent review; it corrects errors in this record (marked `[CORRECTED 2026-11-29]` below, historical text kept) and does not change the status.*

- **Implementation model / effort:** Claude Sonnet 5.5 / medium (as configured by the owner prompts for both the initial implementation and the completion checkpoint described in §14–§16). Independent reviewer required: a fresh-context session. *(Update: one independent review ran 2026-11-28 and returned REMEDIATE; see §20. A focused independent delta review of the remediation is still required.)*
- **Remediation model / effort (2026-11-29):** Claude Sonnet 5.5 / low, as configured by the owner's remediation prompt. The effort level is not independently verifiable from inside the session.
- **Round:** 1 (initial implementation) plus one targeted completion checkpoint (owner-authorised, same branch, same day). Round 2 (2026-11-29): targeted remediation R1/R2/R3 (§20).
- **Baseline commit:** `df18bb2ac5a0b1aaf9787babecc38317ba25a22e`. Branch `task/V2-SHELL-01`. VERIFIED at the start of the completion checkpoint: `HEAD` equals the baseline, no tracked file modified, 40 intent-to-add files, digest equal to the historical value in §13.
- **Resulting commit:** none. Nothing is committed, pushed, merged or deployed.
- **Provenance labels used below:** **VERIFIED** (observed in this record's checks, with the command or script named), **HISTORICAL** (observed in the initial implementation turn and not re-run at the completion checkpoint; kept as recorded, not independently verified), **INFERRED**, **UNVERIFIED**.

## 1. Task identity, baseline, risk and authorised scope

- Parent programme `AIX-UI-V2-001`, GitHub Issue #12, task `V2-SHELL-01`. Risk MODERATE. Serial development (one controlled writer, one task per session).
- Objective: a reusable V2 shell adapted from the official shadcn `dashboard-01` block, plus three connected synthetic-data demonstration dashboards `/v2/client`, `/v2/ops`, `/v2/admin`, in the existing Next.js app `platform/apps/web`.
- Owner-authorised write paths: `platform/apps/web/app/v2/**`, `components/v2/**`, `lib/v2/**`, `hooks/v2/**`; and, at the completion checkpoint, exactly two more paths: `platform/tests/unit/v2-shell-data.test.ts` and this file. Anything else (package files, lockfile, shared shadcn primitives, Vitest configuration, CI workflows, other task-record files, `docs/04_ui`) was not authorised and was not touched.
- Source of the authorisation: the owner's written prompts supplied in the working session ("V2-SHELL-01 controlled implementation" and "V2-SHELL-01 targeted implementation completion"). UNVERIFIED against any GitHub issue comment; this record did not read one.

## 2. Actual implementation model and effort

Claude Sonnet 5.5, effort medium. No conductor execution records exist for this task.

## 3. Template source, registry style, licence, attribution

- Source: the official shadcn/ui block `dashboard-01`, `radix-nova` style (Radix primitives), at shadcn CLI 4.21.0. The registry was inspected read-only and its sources extracted outside the repository. The CLI's `init` and `add` commands were never run, so the CLI wrote nothing into the repository.
- Licence: MIT, © 2023 shadcn. Each adapted file carries an attribution header naming the source component, the licence and the copyright line.
- Used with the repository's existing `radix-ui` 1.6.7, `lucide-react` 1.46.0, Tailwind CSS 4.3.3 and the existing `cn` helper. No dependency was added.

## 4. Adopted, adapted and omitted template components

| Class | Components |
|---|---|
| **Adopted and adapted** (V2 copies under `components/v2/ui/`) | `sidebar` (provider, sidebar, inset, header/content/footer, groups, menu, trigger, rail), `sheet`, `tooltip`, `dropdown-menu`, `card`, `separator`, `breadcrumb`, `table` |
| **Adaptations** | `IconPlaceholder` replaced by direct Lucide imports; the `sidebar_state` cookie removed (collapse state is in memory); `SidebarMenuSkeleton` and its `Math.random()` width dropped; mobile detection rewritten on `useSyncExternalStore` (the official effect-with-`setState` form violates this repository's lint rule); Sheet, Tooltip and DropdownMenu portals mounted inside `.v2-root` so they inherit scoped tokens; `SidebarInset` renders a `div` so the header is a banner landmark outside `<main>`; trigger exposes `aria-expanded`; tooltips are always controlled and open only in the collapsed desktop rail; the collapsed rail's invisible group labels no longer intercept the pointer (§15) |
| **Omitted** | `nav-main`, `nav-documents`, `nav-secondary`, `nav-user` (they imply quick-create, documents and a signed-in user menu that V2 neither has nor implies); `section-cards` content; `chart-area-interactive`; `data-table`; the block's `href="#"` links and demo data |
| **Not reused from the repository** | the shared `components/ui/table` (it hard-codes one scroll-region label on every instance); the shared Sheet (it portals to `<body>`, outside the V2 theme scope). Neither was modified. |

## 5. Owner approval of partial template adoption

At the completion checkpoint the owner expressly approved the partial adoption of `dashboard-01` as sufficient for V2-SHELL-01: the official sidebar primitive, provider, inset, header, breadcrumb, card and table composition satisfy the template-foundation requirement. Source: the owner's completion prompt (see §1 for the provenance caveat).

## 6. Deferred dependency decisions

Deferred by the owner, not installed, and no package manifest, lockfile or dependency configuration was modified: `recharts`, `@tanstack/react-table`, the `@dnd-kit` packages, `zod`, `vaul`, `sonner`, `next-themes`. The omitted `chart-area-interactive` and `data-table` blocks depend on them. VERIFIED: `git status` shows no change to any `package.json` or `package-lock.json`.

## 7. Route inventory

| Route | Source | Notes |
|---|---|---|
| `/v2` | `app/v2/page.tsx` | server redirect to `/v2/client` |
| `/v2/client` | `app/v2/client/page.tsx` → `ClientDashboard` | institutional-client view |
| `/v2/ops` | `app/v2/ops/page.tsx` → `OpsDashboard` | operations view; no approve, reject or execute control |
| `/v2/admin` | `app/v2/admin/page.tsx` → `AdminDashboard` | compliance and controls view; finding states shown as "Recorded state" with the source and baseline cited |

`app/v2/layout.tsx` mounts one shell for all four, sets `robots: noindex, nofollow`, and imports `v2-theme.css`. All four prerender as static content in the production build. Navigation: each workspace's Overview is its only live link; every other governed IA label (client 3, operations 4, administration 7: 14 in all) is a non-interactive "Planned" row with no route and no placeholder page. IA labels are taken verbatim from the approved UI-04 labels the legacy shell carries; a unit test asserts equality with `components/shell/nav-data.ts`. Each workspace also offers an explicit labelled link to its existing legacy portal.

## 8. V2 design-token specification (provisional; lives in `app/v2/v2-theme.css`)

All rules are rooted at `.v2-root`. Light: canvas `#F5F7FA`, surface `#FFFFFF`, text `#172033`, primary `#2459CE`, border `#E2E8F0`, muted text `#566176`, input border `#8392A8`. Dark (`.v2-root.dark`): `#0B1220` / `#121B2D` / `#E6EBF5` / `#7AA2F7`, and every token the global `.dark` block defines is re-declared (a unit test enforces completeness). Status tones `--v2-{success|warning|danger|info|neutral|planned}-{fg|bg|border}`. Header 56px; sidebar 256px (48px icon rail); radii 6/8/10px (the global `--radius-*` scale is overridden explicitly because it is computed at `:root`); 4px spacing base; gutters 16/24/32px. A scoped `prefers-reduced-motion` block. The contrast ratios were computed by the implementer (INFERRED); axe-core reported no colour-contrast violation on the rendered pages (§16).

## 9. Responsive layout and navigation behaviour

- Desktop (≥768px): 256px sidebar, collapsible to a 48px icon rail by the header trigger. Mobile (<768px): the sidebar is a modal drawer opened by the header trigger.
- Breakpoints for secondary columns are sidebar-aware (`lg:` and `xl:`), because the 256px sidebar consumes viewport width.
- Workspace switcher: a dropdown of Next `Link`s with `aria-current`; navigation only, not authentication or permission. A persistent demonstration disclosure sits above the header. A skip link targets `#v2-main`.
- Planned versus available navigation (corrected at this checkpoint, §15).

## 10. Theme isolation and portal handling

Next documents that layout-imported CSS is not unloaded on client navigation, so V2 CSS cannot be loaded "only for V2" by import alone; it is therefore scoped by selector. The theme (light/dark) is held in memory on `.v2-root`, with no storage and no cookie; it resets on reload (a retained, owner-accepted limitation). Radix portals take `container` = the V2 root element (context in `hooks/v2/use-v2-root.ts`), so drawers, menus and tooltips inherit the scoped tokens. The legacy `<html>` never receives a theme class.

## 11. Typed synthetic-data architecture

`lib/v2/types.ts` (status value and tones), `capabilities.ts` (capability states: demo_only, not_operating, production_gated, prohibited, out_of_scope, not_implemented, not_established, planned), `navigation.ts`, `derive.ts` (pure helpers), and `fixtures/{client,ops,admin}.ts`. Fixtures are deterministic, use `DEMO-*` identifiers, roles instead of people, and contain no amount, balance, P&L, return or real data. Displayed totals are derived from the fixtures. No fetch, server action, environment access, storage, clock or randomness exists in V2 code (source scan, HISTORICAL; the fixture/derive part is also enforced by a unit test). `lib/v2` modules import each other by relative path (see §14).

## 12. Product, permission and regulatory boundaries

- Nothing on any V2 page is presented as live, approved or operating. The three pages state that data is synthetic and that no real sign-in, account or transaction exists.
- The permanently prohibited class (MB Spot internal matching, an AIX order book or matching engine for MB Spot, principal dealing and the rest, CLAUDE.md §3) is shown only as "not offered"/"prohibited", never as a roadmap item. "AIX Spot (Money Broking)" is described as external LP agency/back-to-back only. The two "where currently prohibited" qualifiers are kept as the master states them.
- The Operations view has no approve, reject, assign or settle control. The Administration view shows approval-flow prerequisites as not established and AML as screening by a deterministic test stub, never as transaction monitoring; the governed label "AML / Transaction Monitoring" is retained verbatim.
- Finding states shown (`docs/OPEN_FINDINGS.md` at `df18bb2`; HISTORICAL, re-read from source in the initial turn): `IAM2-FIND-002` HIGH closed (historical source defect only), `IAM2-FIND-003` MEDIUM open, `IAM2-FIND-005` HIGH open, `FND-FIND-001` HIGH open, `CI-FIND-001` LOW closed (scoped). No finding is closed, waived or re-scoped by this task, and no capability, guard, flag or hash was touched.
- Two source claims shown on the Administration page were checked against code in the initial turn (HISTORICAL): a missing approval policy fails closed (`routes/approvals.ts:275-292`), and the AML provider registry registers only the deterministic stub.

## 13. Legacy UI preservation evidence

Legacy source files changed: none (VERIFIED, `git diff HEAD` lists no tracked file; every changed path is a new file under the authorised paths).

Rendered-output comparison against an exact export of `df18bb2` served on a separate loopback port, both builds production:

| Check | Initial turn (HISTORICAL) | Re-run at completion (VERIFIED) |
|---|---|---|
| Static renders, 17 routes × 4 widths (430/768/1024/1440), pixel comparison at threshold 0 | 68/68 identical (dev and production) | 68/68 identical |
| Interactive legacy states (mobile drawer, Add Destination dialog) | 2/2 identical | 2/2 identical |
| Client-side navigation from V2 into each legacy route, light and dark V2, 1440 and 430 | 68/68 identical after a stale-hover artefact was removed (`mouse.move(0,0)`) | 68/68 identical |
| No stylesheet rule defining V2 tokens outside `.v2-root`; legacy `<html>` never gets a theme class | verified | verified by the unit test and by an in-browser check after navigating from a collapsed V2 sidebar to the legacy portal |
| Reduced motion effective in V2 and scoped | verified | verified (V2 sidebar transition 1e-05s; legacy button still 0.15s) |

Original implementation digest, HISTORICAL: `f8df2eb36a9267f3e637ed0485820445117c49bb5cbf81fd6e31d80fb10ec991` (40 new files, +3,654 lines, computed with the intent-to-add procedure). It is retained as the starting state of the completion checkpoint. The final cumulative digest is not recorded in this file, because this file is part of it; it is returned in the completion hand-over message.

## 14. Test relocation and standard CI discovery

- The test moved from `platform/apps/web/lib/v2/__tests__/v2-data.test.ts` (which `npm test` and CI never ran) to `platform/tests/unit/v2-shell-data.test.ts`; the original was removed. Vitest configuration, CI workflows and the CI floor (`UNIT_MIN_PASSED` 2705) are unchanged.
- All 36 original cases are preserved, and their assertions were not weakened. Edits to the moved file: the header comment, the import paths (relative to `tests/unit/`), and the `webRoot` constant. Five cases were **added** (4 for the planned-row guards, 1 for the pointer-overlay guard), so the file now has 41 cases. The 36 can be identified as every case outside the final `describe("planned navigation entries are non-interactive …")` block.
- One source change was necessary for discovery: the root Vitest configuration defines no `@` alias, and `lib/v2/capabilities.ts`, `lib/v2/navigation.ts` and `lib/v2/fixtures/{admin,client,ops}.ts` imported `@/lib/v2/…`. Those five imports were changed to equivalent relative paths (all inside the authorised `lib/v2` namespace; type-only and value semantics unchanged). The alternative, editing the Vitest configuration, was not authorised.
- No database and no network are needed (the test reads source and CSS files and imports pure modules).
- Results, VERIFIED at completion (repository Vitest 2.1.9, no package download):
  - `npx vitest run tests/unit/v2-shell-data.test.ts`: 1 file, 41/41 passed.
  - `npx vitest run tests/unit --reporter=default --reporter=json` with `TEST_DATABASE_URL` unset: 138 files, 2,746 tests, 2,746 passed, 0 failed, 0 skipped (2,705 baseline tests plus this file's 41).
  - `node ci/verify-vitest-report.mjs --report <json> --only-under tests/unit --min-passed 2705`: exit 0 ("VERIFIED … files=138 tests=2746 passed=2746 failed=0 skipped=0").
  - Mutation control: inserting `href="#"` into the planned row made exactly the planned-row guard fail; the file was restored byte-for-byte (SHA-1 compared) and the suite passed again.
- Not run: the hosted CI workflow itself; the pre-existing PostgreSQL migration job; backend integration tests. Earlier (HISTORICAL): the 36 cases passed 36/36 under an out-of-tree configuration, and a mutation of a recorded finding state made them fail.

## 15. Collapsed-sidebar accessibility correction

**Reported limitation:** in the collapsed icon rail, planned navigation icons looked like functional links.

**Changes** (`components/v2/shell/app-sidebar.tsx`, `components/v2/ui/sidebar.tsx`):
- Planned rows remain a plain non-focusable `div` (no link, no button, no `href`, no `tabindex`, no handler, no route).
- Expanded rail and mobile drawer: unchanged visually (full governed label with a visible "Planned" tag), plus one visually hidden phrase so the text run reads "<label> Planned, not yet available" in every state.
- Collapsed rail: the icon is drawn with a **dashed outline** (an outline, so the icon stays aligned with the live links; live links are solid), plus a small **clock badge** (`aria-hidden`). The cue does not rely on colour or opacity alone and does not rely on hover, so touch users see it. The visible label text is hidden with `sr-only` rather than clipped, so it stays in the accessibility tree.
- Pointer users also get a tooltip: "<label> (planned, not yet available)". It follows the sidebar's existing safeguard (always controlled, open only in the collapsed desktop rail), so no invisible dismissable layer can sit above the mobile drawer. Nothing is focusable, so the tooltip is pointer-only; keyboard and assistive-technology users have the text above and no spurious tab stop.
- No fake route, placeholder page or `href="#"` was created. The full sidebar was not redesigned.

**Defect found and fixed during this verification (not previously reported):** in the collapsed rail, the invisible group labels (`opacity-0`, pulled up by `-mt-8`) overlapped the last row of the preceding group and **intercepted the pointer**. Measured with `elementFromPoint` before the fix: on `/v2/ops` the live "Operational Overview" link was covered by the "Queues" label; on `/v2/admin` the live "Compliance Overview" link and the planned "EDD / Review" row were covered. Fix: `pointer-events-none` on the group label in the collapsed state. After the fix all 20 rail rows (5 + 6 + 9 across the three workspaces) hit-test as themselves at the centre and two corners (312-check suite below). This is a pre-existing defect of the initial implementation, not of the template's visual design, and the earlier verification did not catch it.

**Not changed:** workspace switching, the expanded desktop sidebar, the mobile drawer and Escape handling.

## 16. Actual verification results

### Re-run at the completion checkpoint (VERIFIED, final code, 2026-11-28)

Run from `platform/` on the final working tree:

| Check | Result |
|---|---|
| `npm run typecheck:web` | exit 0 |
| `npm run lint:web` | exit 0 |
| `npm run build:web` | exit 0; `/v2`, `/v2/admin`, `/v2/client`, `/v2/ops` and all legacy routes prerendered static |
| Relocated V2 unit tests | 41/41 passed (§14) |
| Standard `tests/unit` suite | 2,746/2,746 passed, 0 failed, 0 skipped (§14) |
| CI report verifier | exit 0 |
| Focused browser suite `sidebar-a11y.mjs` (Chrome 158 headless, production build on loopback) | **312 checks, 312 passed, 0 failed** **[CORRECTED 2026-11-29: not valid in full. Six of the 312 passes (the drawer focus-return assertion, once per workspace/theme) were invalid; 306 checks demonstrated behaviour. §20.2]** |
| Earlier functional suite re-run | **59/60**; the one failure is `GET /favicon.ico` → 404 (pre-existing; the app has no favicon; legacy routes behave identically). Not hidden and not converted to a pass **[CORRECTED 2026-11-29: the 59 passes include one invalid assertion, "mobile: focus returns to the trigger after close"; valid passes were 58. The same assertion is in the initial-turn 59/60 below. §20.2]** |
| axe-core (wcag2a/aa, 2.1, 2.2 AA, best-practice), 3 routes × 430/1440 × light/dark | 0 violations in all 12 combinations |
| Table-region overflow, 430/768/1024/1280/1440 | 30 regions, 0 problems |
| Legacy comparisons (§13) | 68/68, 2/2, 68/68 identical |

What the 312-check browser suite covers, for each workspace in light and dark unless noted: planned-row inventory equals the source (derived by parsing `navigation.ts`); full governed label plus "Planned, not yet available" text; visible "Planned" tag when expanded; no focusable descendant, no link or button role, no `href`; Tab through 25 stops never lands on a planned row while it does reach the live link (control); click on a planned row leaves the URL unchanged; expanded hover opens no tooltip; collapsed state: dashed outline on every planned row and none on the live link (control), visible badge, 32×32 size aligned with the live icon column, label visually hidden but present, accessibility-tree snapshot exposes every label with "not yet available", Tab never lands on a planned row, hover opens the planned tooltip and it closes when the pointer leaves, the live-link tooltip still opens (control), pointer hit-test of every rail row, no horizontal overflow, axe 0 violations; workspace switching while collapsed (state survives, new workspace cues correct); navigation to the legacy portal from the collapsed V2 sidebar (no `.v2-root`, no theme class); widths 768 and 1024, expanded and collapsed (overflow, dashed cue, axe at collapsed); 430 mobile drawer: planned rows with visible tags and no collapsed styling, hover opens no tooltip, tapping a planned row neither navigates nor closes the drawer, **one** Escape closes the drawer afterwards, focus returns to "Open navigation" **[CORRECTED 2026-11-29: this assertion was invalid and the behaviour it named was false for the code as shipped then. It passed with focus on `<body>`. See §20.1–§20.2]**, focus stays trapped in the dialog and never on a planned row, axe 0 violations with the drawer open, no console or page errors, no overflow; touch context at 768 (tap on a planned row does nothing, cues visible without hover, expanding by tap shows full labels and tags).

Harness issues found and corrected during the run (test defects, not product defects): a single-event mouse jump defeats Radix's tooltip grace-area tracking (the tooltip appeared stuck open); gradual pointer movement showed correct behaviour, so the suite moves the pointer in steps. Keyboard-traversal left the skip link focused over the switcher and in one screenshot; focus is now blurred first.

axe reported "incomplete" (needs manual review, not a violation) for `aria-hidden-focus` in the six drawer-open states (3 routes × 2 themes); this is the expected Radix modal behaviour of hiding the page behind the dialog. Not manually reviewed.

### Initial implementation turn (HISTORICAL, not re-run at completion unless §13/§16 says so)

`typecheck`, `lint`, `build` exit 0; unit tests 36/36; functional suite 59/60 (same favicon 404; **[CORRECTED 2026-11-29]** this count also includes the invalid focus-return pass, §20.2); axe 0 violations over 12 combinations; table overflow 30/30; no hydration errors, no off-origin or application network request, no horizontal overflow, one `h1` per page; legacy 68/68, 2/2, 68/68. Defects found and fixed in that turn: Escape did not close the mobile drawer because an invisible tooltip layer sat above it; governed labels truncated by the Planned tag; 768px table overflow from viewport-keyed breakpoints; duplicate landmark names. These are recorded as the implementer's account and were not independently verified.

## 17. Screenshot and evidence archive inventory

Outside the repository (not committed, no content uploaded; screenshots contain synthetic data only), root `~/aix-evidence-archive/V2-SHELL-01/`:
- Historical, untouched: `screenshots/` (29 images: three workspaces at 430/768/1024/1440 in light and dark, plus drawer, switcher and collapsed states), `scripts/` (initial-turn browser scripts and the out-of-tree Vitest configuration), `typecheck.log`, `lint.log`, `build.log`.
- New, `completion-2026-11-28/`: `screenshots/` (33 images: collapsed rail, collapsed 1440 full view, collapsed tooltip, expanded 1440 and mobile drawer 430 for the workspaces in both themes **[CORRECTED 2026-11-29: the drawer images are 6 (3 workspaces × 2 themes) but the expanded-1440 images are 4, not 6. `expanded-1440-ops-light.png` and `expanded-1440-admin-light.png` were never captured: the script's condition at `sidebar-a11y.mjs` line 66 is `route === "client" || theme === "dark"`. The total of 33 images is correct. The two missing views were captured as new evidence on 2026-11-29, §20.7]**; collapsed 768 and 1024 for the client workspace in both themes; one touch-768 expanded view), `scripts/` (`sidebar-a11y.mjs`, the pointer probe, the re-run legacy and motion scripts), `logs/` (suite log, pre/post-fix pointer probes, functional and axe re-runs, typecheck, lint, build, the unit-suite log and its JSON report).
- Test tooling (playwright-core 1.49.1, axe-core 4.10.2, pngjs, pixelmatch) is kept outside the repository and is not a repository dependency. The completion screenshots come from the production build; the earlier dev-only "N" indicator therefore does not appear in them.
- The pre-fix pointer probe output is preserved only in this report's §15 numbers and the post-fix probe log; the exact pre-fix log was a console print and was not archived (stated for honesty).

## 18. Remaining limitations

- Browsers: Chrome 158 only. Safari and Firefox untested; the dashed outline relies on `outline` following `border-radius` in the browser.
- No screen-reader test (VoiceOver, NVDA, JAWS). Accessibility conclusions rest on the accessibility-tree snapshot, axe and keyboard simulation.
- Touch behaviour was exercised with Playwright's touch emulation, not on a real device. In the collapsed rail, a touch user cannot get the tooltip; they rely on the dashed/clock cue and on expanding the rail, where the full label and "Planned" tag are shown. The meaning of the glyph is not self-explanatory until the rail is expanded or hovered (INFERRED design limitation).
- No width below 430px and no browser-zoom testing.
- Planned-row tooltip and the collapsed cue are not announced as a state by anything other than the hidden text; no `aria-disabled` is used (it has little support on a non-interactive `div`).
- The sidebar unit guards are static source assertions; the rendered behaviour is checked only by the out-of-tree browser suite, which is not part of CI.
- Theme choice and sidebar collapse are not persisted (owner-accepted). `/favicon.ico` returns 404 on every route (pre-existing, owner-accepted).
- Hosted CI has not run for this branch. The `lib/v2` import-style change (§14) is a source change to implement test discovery; a reviewer should confirm it is acceptable.
- Visual quality is not self-accepted. Basic styling only; no further visual polish pass was in scope.
- The unit file's relocation raises the CI-counted unit tests by 41 while the floor stays at 2,705, as instructed.

## 19. Readiness for independent implementation and visual review

Ready for the next checkpoint: a focused independent implementation and visual review in a fresh context, against the evidence in §13–§17, followed by explicit owner acceptance. Not claimed: acceptance, production readiness, regulatory approval, or closure of any finding. No `task.json`, `06-acceptance.md` or other governance record was created. Commit, push and pull request each need separate owner authorisation.

*Update 2026-11-29:* the 2026-11-28 independent review ran and returned REMEDIATE (§20). After the remediation the next checkpoint is a focused independent delta review of R1/R2 and the R3 evidence-preservation action only, then owner acceptance. Still not claimed: acceptance, production readiness, regulatory approval, closure of any finding.

## 20. Remediation R1 / R2 / R3 (2026-11-29)

Provenance labels as in the header. All figures below were observed in this remediation session unless marked otherwise.

### 20.0 Trigger, authority and starting state

- Trigger: an independent fresh-context review (Claude Opus 5.5, 2026-11-28) returned **REMEDIATE** with R1 MEDIUM, R2 LOW, R3 LOW, and R4/R5 INFORMATIONAL. The review exists only as a chat report; its text is not preserved in the repository, so it is cited here as the source of the findings and not as evidence. The owner authorised R1, R2 and R3 only, and accepted R4 and R5 as informational carry-forwards without remediation (the owner's remediation prompt and authorisation; the §1 provenance caveat applies: no issue comment was read).
- Starting state, VERIFIED before any edit: repository `~/AIX-Full-Compliance` (origin `bangomasjoli/Money-Broking-Platform-MB-PSO-Exchange-`), branch `task/V2-SHELL-01`, HEAD `df18bb2ac5a0b1aaf9787babecc38317ba25a22e`, 41 intent-to-add entries, nothing staged, no other untracked files, `git diff HEAD` SHA-256 `60a2c8c5246b80a5d371f728044f27f094f2a618f75c2533f7c20eb9bf99bfb9`, 41 files, +3,935. All equal to the approved starting values.

### 20.1 R1: mobile drawer focus restoration (the defect and the correction)

- **Defect (reproduced before the fix).** After the mobile navigation drawer closed by any route (Escape, overlay click, a link, a workspace switch, or a nested menu-then-drawer dismissal), keyboard focus fell to `<body>`; the next Tab began again at the skip link. Cause: the header's `SidebarTrigger` is a plain `Button`, not a Radix `Dialog.Trigger`, so the dialog's `triggerRef` is empty. In the installed `@radix-ui/react-dialog` 1.1.23 the modal content's close handler calls `preventDefault()` and then focuses `context.triggerRef.current`, which is `null`; Radix `FocusScope`'s own fallback focuses the previously focused element or `<body>`. Net effect: nothing useful is focused.
- **Radix behaviour verified in source.** `onCloseAutoFocus` is composed with `composeEventHandlers(props.onCloseAutoFocus, default)`, which runs the consumer handler first and skips the default when the consumer calls `preventDefault()` (`@radix-ui/primitive`, `composeEventHandlers`). Therefore the consumer handler must itself both `preventDefault()` and focus the intended element.
- **Correction (one source file, `platform/apps/web/components/v2/ui/sidebar.tsx`):** the sidebar context gains `triggerRef: React.RefObject<HTMLButtonElement | null>`, created in `SidebarProvider` and included in the context value; `SidebarTrigger` attaches it with `ref={triggerRef}` (`Button` accepts `ref` as a normal prop in React 19); the mobile `SheetContent` receives `onCloseAutoFocus={(event) => { event.preventDefault(); triggerRef.current?.focus(); }}`; the file header comment documents the change. If the trigger is gone (viewport widened to desktop while open) nothing is focused and nothing throws (tested).
- **Not changed:** no shared legacy primitive, no other V2 file (VERIFIED: a directory comparison of the pre-fix and fixed V2 trees differs in `sidebar.tsx` only), no test file, no CSS, no dependency, no workspace-switcher, tooltip, theme or portal code.

### 20.2 R2: the false-positive mechanism and what it invalidates

- **Mechanism.** Both harnesses asserted focus restoration with `document.activeElement?.textContent` containing "Open navigation" (`sidebar-a11y.mjs` line 155, `functional.mjs` lines 241–242). When focus is on `<body>`, `<body>.textContent` is the concatenated text of the whole page, which includes the trigger's visually hidden `sr-only` label "Open navigation". The test is therefore true with focus on `<body>`. Observed directly on the pre-fix build: `activeElement` was `BODY` while the old predicate returned `true`.
- **What it invalidates in the historical results (the historical logs are preserved unchanged and are NOT valid in full):**
  - `sidebar-a11y.mjs` 312/312: **six** assertions were invalid (the drawer focus-return check, once for each of 3 workspaces × 2 themes). 306 checks demonstrated behaviour; 6 passes meant nothing.
  - `functional.mjs` 59/60: **one** assertion was invalid ("mobile: focus returns to the trigger after close", `functional.rerun.log` line 55). Valid passes were 58; the single failure is still `GET /favicon.ico` → 404. The same assertion is also in the initial-turn 59/60 (HISTORICAL).
  - The §16 statement that focus returns to "Open navigation" was false for the code as shipped then.
- **Screenshot-coverage claim (incorrect).** §17 said the expanded-1440 images cover the workspaces in both themes. Four of the six exist (client light and dark, ops dark, admin dark). Cause: `sidebar-a11y.mjs` line 66 captures only when `route === "client" || theme === "dark"`. The count of 33 completion images was correct. The two missing views are captured below as new evidence (§20.7); the historical script is not edited.
- **Other assertions checked.** `functional.mjs` "Escape closes workspace menu and returns focus to trigger" tests the focused element's `aria-label` (`startsWith("Current workspace")`), which `<body>` cannot satisfy; it is not affected.

### 20.3 Corrected harnesses (new files; originals untouched)

- Stored in `~/aix-evidence-archive/V2-SHELL-01/remediation-2026-11-29/scripts/`: `sidebar-a11y.corrected.mjs`, `functional.corrected.mjs`, a new targeted `focus-return.mjs`, a parameterised copy of the reviewer's regression script (`regression-legacy-theme-drawer.mjs`), `new-screenshots.mjs`, and `changes-vs-historical.diff` (the exact differences to the two historical scripts: the focus assertion, plus env overrides for `BASE`/`OUT`).
- Strict predicate used everywhere: `activeElement !== document.body`, `activeElement` **is** the single `[data-slot="sidebar-trigger"]` element, and its text reads "Open navigation" (the new `focus-return.mjs` also requires `aria-expanded="false"`). The old predicate is evaluated only as an informational line, to show the false positive.
- `focus-return.mjs` covers, for all six workspace/theme combinations: Escape (mouse-opened and keyboard-opened), overlay click, the live in-drawer navigation link, navigation to the legacy portal (shell unmounts: lands, no dialog, no `.v2-root`, no stale focus), workspace switching from the drawer (theme scope preserved), the nested case (first Escape closes the menu only and focus returns to the switcher inside the dialog; second Escape closes the drawer), the restored trigger being usable (Enter reopens), plus preserved behaviour (40 Tab/Shift+Tab never leave the dialog or land on a planned row, accessible dialog name, no tooltip layer over the drawer, one Escape after hover/tap on a planned row, `<html>` has no theme class), a desktop collapse/expand check, and a drawer-open-then-widen-viewport check.

### 20.4 Verification results (VERIFIED, final tree, 2026-11-29)

| Check | Result |
|---|---|
| `npm run typecheck:web` / `npm run lint:web` / `npm run build:web` | exit 0 / 0 / 0 (22 routes prerendered static, 4 of them under `/v2`; no warnings or errors in the build log) |
| `npx vitest run tests/unit/v2-shell-data.test.ts` | 1 file, 41/41 passed (the test file is unchanged) |
| `npx vitest run tests/unit` (`TEST_DATABASE_URL` unset) | 138 files, 2,746 passed, 0 failed, 0 skipped |
| `node ci/verify-vitest-report.mjs --only-under tests/unit --min-passed 2705` | VERIFIED, exit 0 (files=138 tests=2746 passed=2746 failed=0 skipped=0) |
| `focus-return.mjs`, fixed build | **154 passed, 0 failed**; 0 informational false-positive markers |
| `sidebar-a11y.corrected.mjs`, fixed build | **312 passed, 0 failed** (the six focus assertions are now valid, so 312 behaviours are demonstrated) |
| `functional.corrected.mjs`, fixed build | 60 checks, 59 passed, 1 failed: `/favicon.ico` 404 only (pre-existing, owner-accepted) |
| Legacy / theme-isolation / drawer regression, fixed build | **157 passed, 0 failed**: legacy static renders 68/68 identical to an exact `git archive` export of `df18bb2` (both production builds, threshold 0); V2-dark client-side navigation into `/app`, `/ops`, `/admin` at 1440 (collapsed) and 430 (drawer) 6/6 identical; V2-dark into `/ops` has the same `html` class, `body` background and `--background` as the baseline; reduced motion applied in V2 with the legacy transition unchanged; collapsed-rail pointer hit-test 6/6; drawer axe 0 violations 6/6; Escape focus-return 6/6; focus trap 6/6 |

Skipped: 0 in every suite above.
Axe "incomplete" `aria-hidden-focus` (three nodes: two Radix focus-guard spans and the hidden page wrapper) is unchanged by this remediation. Keyboard reachability of the hidden page was checked in the browser (50 Tab/Shift+Tab never left the dialog); screen readers were not used.
Defects in my own verification scripts found and corrected while running them (not product defects): (1) the first pre-fix run of `focus-return.mjs` aborted on the first failure because its follow-up "press Enter to reopen" step threw when focus was on `<body>`; it now records a failure instead, so the negative control runs to completion; (2) in the reused regression script the deliberate `/v2/client/wallet` 404 probe and the `/favicon.ico` console error were being counted as page errors; the probe is now excluded and favicon console errors are excluded by source URL only (headless Chrome fetches the favicon outside `page.route`, so it cannot be stubbed). Neither changed the product.

### 20.5 Negative control

- **Setup (isolated, outside the repository):** the `df18bb2` export plus the V2 source exactly as it stood before this remediation (all four V2 directories copied before the first edit; `sidebar.tsx` sha256 `13c027ed…9ad9`), built with the repository's own `next build` and served as a production build on a separate loopback port. The only V2 file that differs from the fixed tree is `components/v2/ui/sidebar.tsx`. The original working tree, index and branch were not used or modified for this. The pre-fix file and its diff to the fixed file are preserved in `negative-control/`.
- **Result, identical scripts run against the pre-fix build:**
  - `focus-return.mjs`: **106 passed, 48 failed.** Every failure is a focus-restoration check, or the "Enter on the restored trigger reopens" check that depends on it, in all six combinations: Escape (mouse- and keyboard-opened) 12, overlay click 6, live link 6, workspace switch 6, nested menu-then-drawer 6, after hover/tap on a planned row 6, plus 6 dependent reopen checks. All preserved-behaviour checks passed. The historical predicate would have reported "true" in 42 of those 42 focus-restoration failures: the false positive observed 42 times (0 on the fixed build).
  - `sidebar-a11y.corrected.mjs`: **306 passed, 6 failed**, exactly the six corrected drawer focus-return assertions.
  - `functional.corrected.mjs`: 58 passed, 2 failed: favicon 404 and "mobile: focus returns to the trigger after close".
- **Conclusion:** the corrected assertions fail when focus restoration is absent and pass after remediation; the historical assertions could not distinguish the two.

### 20.6 R3: preserved browser tooling

- `~/aix-evidence-archive/V2-SHELL-01/remediation-2026-11-29/tooling/package.json` and `package-lock.json` are byte copies of the two files present in the scratch environment that held the implementer's scripts (sha256 `30c21d28…8b59` and `e45cf4d8…957e`). **They were available; nothing was reconstructed.** That the implementer's session created them is INFERRED from location and timestamp. The lockfile pins playwright-core 1.49.1, axe-core 4.10.2, pngjs 7.0.0, pixelmatch 5.3.0. `node_modules` was not copied and nothing was installed.
- `REPRODUCE.md` in the same directory records Node (v24.18.0 used; the implementer's version UNVERIFIED), Chrome 158.0.8127.88, tooling versions, the required working directory, how to build and serve the reviewed tree, the baseline export and the negative control, the port conventions (3200 reviewed, 3100 baseline, 3300 control, 3000 historical functional default), the commands with expected pass/fail counts, prerequisites and output locations.
- **UNVERIFIED:** a fresh `npm ci` from the preserved lockfile. The remediation reused the already-installed `node_modules` of the original scratch directory through a symlink.

### 20.7 Evidence archive inventory (outside the repository, not committed)

- Historical, **unchanged** (VERIFIED: a SHA-256 fingerprint over all 89 files outside the remediation directory, computed before and after this work, is identical: `51dcc26922e4bbb4dd392455478d9ad6c5b119eb52a8dd85d379242c727ce439`): `V2-SHELL-01/screenshots/`, `scripts/`, the three top-level logs, and `completion-2026-11-28/`.
- New: `V2-SHELL-01/remediation-2026-11-29/` containing `scripts/` (§20.3), `tooling/` (§20.6), `negative-control/` (pre-fix `sidebar.tsx` and its diff to the fixed file), `logs/fixed/` (typecheck, lint, build, V2 and full unit logs, the unit JSON report, verifier log, focus-return, corrected sidebar and functional logs, regression log), `logs/prefix-control/` (the three negative-control logs), `screenshots/`, `REPRODUCE.md` and `SHA256SUMS`.
- New screenshots (new evidence captured 2026-11-29 from the fixed production build, **not** historical screenshots; filenames start `NEW-`): `NEW-expanded-1440-ops-light.png` and `NEW-expanded-1440-admin-light.png` (the two views §17 wrongly claimed, same 700×600 clip as the historical set) and `NEW-drawer-closed-focus-on-trigger-430-ops-{light,dark}.png` (the focus ring on "Open navigation" after Escape). The light image was inspected visually.

### 20.8 Remaining limitations and carry-forwards

- R4 and R5 of the independent review remain INFORMATIONAL carry-forwards, not remediated (owner decision): no unit assertion for CI-FIND-001's severity; the unit tests cannot detect a CSS-only change that hides the collapsed clock badge; `tests/unit` is not covered by any typecheck; an unnecessary `"use client"` in `components/v2/ui/table.tsx`; a fallback click in the legacy comparison script that could compare the wrong state without noticing.
- **The focus restoration is guarded only by out-of-tree browser tests, which are not part of CI.** No unit assertion was added (the test file was not in the authorised remediation paths). A source-text guard like the existing ones could be added under a separate authorisation.
- Retained unchanged: Chrome only; no screen-reader test; touch emulated, not a real device; no width below 430px and no zoom testing; theme and collapse state not persisted; `/favicon.ico` 404 on every route; hosted CI not run for this branch; visual quality not self-accepted; the ChatGPT-inspired direction and the five-product-pillar experience are separate future work (`AIX-UI-MASTER-001`) and are not part of this task.

### 20.9 What this remediation did not do

No commit, push, pull request, merge, deployment, acceptance record or `task.json`; no dependency, lockfile, CI, Vitest, legacy, backend or runtime-control change; no installation; no screenshot or script in the historical archive was edited or deleted. Findings are not closed by this record. Next checkpoint: a focused independent delta review of R1/R2 and the R3 preservation action, then owner acceptance.

## Changed files (summary)

Excluding this report, **as at 2026-11-29 after remediation**: 40 files, +3,749 lines, all new, no tracked file modified (VERIFIED with `git diff HEAD --numstat` on the intent-to-add inventory). The remediation changed exactly one of these files, `components/v2/ui/sidebar.tsx` (388 → 402 lines, +14), and this report. *(At the completion checkpoint the same figure was 40 files, +3,735.)*

| Directory | Files | Lines |
|---|---|---|
| `platform/apps/web/app/v2` | 6 | 246 |
| `platform/apps/web/components/v2` (`ui` 8, `shell` 8, `dashboard` 5, workspace dashboards 3) | 24 | 2,036 |
| `platform/apps/web/hooks/v2` | 2 | 69 |
| `platform/apps/web/lib/v2` (types, capabilities, navigation, derive, three fixtures) | 7 | 1,039 |
| `platform/tests/unit/v2-shell-data.test.ts` | 1 | 359 |

The initial-turn inventory was 40 files, +3,654 (the 36-case test then lived in `lib/v2/__tests__`). The per-file listing and the final digest, which includes this report, are returned in the hand-over message of each checkpoint (the completion checkpoint's digest was `60a2c8c5246b80a5d371f728044f27f094f2a618f75c2533f7c20eb9bf99bfb9`, 41 files, +3,935; the post-remediation digest is returned with the remediation hand-over, because this file is part of it).

## Known issues / deviations

- The test relocation required converting five `@/lib/v2/…` imports to relative paths (§14).
- One pre-existing defect of the initial implementation (collapsed-rail pointer overlay) was found and fixed at this checkpoint (§15).
- Template adoption is partial by owner decision (§5, §6).
- **Remediation (2026-11-29, §20):** the mobile drawer did not return focus to its trigger (R1, corrected in `components/v2/ui/sidebar.tsx`); six assertions in the historical 312/312 and one in the 59/60 browser results were invalid (R2); the claim of six expanded-1440 screenshots was wrong, four exist (R2); the browser-tooling manifest was preserved (R3). The historical results and logs are retained unchanged and are not valid in full.
- R4 and R5 of the independent review remain INFORMATIONAL carry-forwards, not remediated (§20.8).
