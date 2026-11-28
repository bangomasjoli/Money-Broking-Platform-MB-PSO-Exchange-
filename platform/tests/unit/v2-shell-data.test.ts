/**
 * V2-SHELL-01 unit tests: navigation integrity, recorded finding states, fixture determinism, derived totals and the
 * CSS-scoping invariant that keeps V2 tokens from reaching legacy routes.
 *
 * LOCATION AND EXECUTION: this file lives under `platform/tests/unit/` so the standard `npx vitest run tests/unit` run
 * (and therefore CI job B and its report verifier) discovers it. It needs no database, no network and no extra
 * dependency. It imports the V2 modules by relative path because the root Vitest config defines no `@` alias; the
 * `lib/v2` modules it loads therefore use relative imports between themselves.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { CAPABILITY_STATES, type CapabilityEntry } from "../../apps/web/lib/v2/capabilities";
import { countBy, countWhere, formatAgeDays, maxOf, pluralise } from "../../apps/web/lib/v2/derive";
import {
  CHECKER_ROSTER_DEPENDENCIES,
  COMPLIANCE_AREAS,
  CONTROL_DEPENDENCIES,
  CONTROL_FINDINGS,
  FEATURE_AVAILABILITY,
  RISK_AUDIT_BOUNDARIES,
} from "../../apps/web/lib/v2/fixtures/admin";
import {
  CLIENT_ACTIVITY,
  CLIENT_NOT_OFFERED,
  CLIENT_SERVICES,
  isOutstandingRequirement,
  PAYOUT_DESTINATIONS,
  VERIFICATION_STEPS,
} from "../../apps/web/lib/v2/fixtures/client";
import { isOpenItem, OPS_ACTIVITY, OPS_ITEM_STATES, OPS_ITEMS, OPS_QUEUES } from "../../apps/web/lib/v2/fixtures/ops";
import {
  allNavigationHrefs,
  isCurrentPage,
  normalisePathname,
  WORKSPACE_ORDER,
  WORKSPACES,
  workspaceFromPathname,
} from "../../apps/web/lib/v2/navigation";
import { WORKSPACE_IDS } from "../../apps/web/lib/v2/types";

// The approved UI-04 IA labels the legacy shell carries (components/shell/nav-data.ts). V2 must not rename them.
import { ADMIN_NAV, CLIENT_NAV, OPS_NAV } from "../../apps/web/components/shell/nav-data";

const here = dirname(fileURLToPath(import.meta.url));
const webRoot = resolve(here, "../../apps/web");

describe("navigation", () => {
  it("defines exactly the three workspaces, in switcher order", () => {
    expect([...WORKSPACE_IDS]).toEqual(["client", "ops", "admin"]);
    expect([...WORKSPACE_ORDER]).toEqual(["client", "ops", "admin"]);
  });

  it("each workspace has exactly one live link: its own overview route", () => {
    for (const id of WORKSPACE_ORDER) {
      const ws = WORKSPACES[id];
      const links = ws.groups.flatMap((g) => g.entries).filter((e) => e.kind === "link");
      expect(links).toHaveLength(1);
      expect(links[0]).toMatchObject({ href: ws.href });
      expect(ws.href).toBe(`/v2/${id}`);
    }
  });

  it("has no dead links: every href is an absolute internal path, never '#' or empty", () => {
    for (const href of allNavigationHrefs()) {
      expect(href.startsWith("/")).toBe(true);
      expect(href).not.toBe("#");
      expect(href.includes("#")).toBe(false);
    }
  });

  it("only links to routes that exist (V2 landings and the three legacy portal roots)", () => {
    expect(new Set(allNavigationHrefs())).toEqual(new Set(["/v2/client", "/v2/ops", "/v2/admin", "/app", "/ops", "/admin"]));
  });

  it("keeps the governed UI-04 labels verbatim (V2 does not rename IA)", () => {
    const labels = (id: (typeof WORKSPACE_ORDER)[number]) =>
      WORKSPACES[id].groups.flatMap((g) => g.entries.map((e) => e.label));
    expect(labels("client")).toEqual(CLIENT_NAV.map((i) => i.label));
    expect(labels("ops")).toEqual(OPS_NAV.map((i) => i.label));
    expect(labels("admin")).toEqual(ADMIN_NAV.map((i) => i.label));
  });

  it("matches the current page by exact path only", () => {
    expect(isCurrentPage("/v2/ops", "/v2/ops")).toBe(true);
    expect(isCurrentPage("/v2/ops/", "/v2/ops")).toBe(true);
    expect(isCurrentPage("/v2/ops/anything", "/v2/ops")).toBe(false);
    expect(isCurrentPage("/v2/client", "/v2/ops")).toBe(false);
    expect(isCurrentPage(null, "/v2/ops")).toBe(false);
    expect(normalisePathname("/")).toBe("/");
  });

  it("resolves the workspace from a pathname, and nothing outside V2", () => {
    expect(workspaceFromPathname("/v2/client")).toBe("client");
    expect(workspaceFromPathname("/v2/ops/x")).toBe("ops");
    expect(workspaceFromPathname("/v2/admin")).toBe("admin");
    expect(workspaceFromPathname("/v2")).toBeUndefined();
    expect(workspaceFromPathname("/ops")).toBeUndefined();
    expect(workspaceFromPathname("/app")).toBeUndefined();
    expect(workspaceFromPathname(undefined)).toBeUndefined();
  });
});

describe("recorded finding states (docs/OPEN_FINDINGS.md at baseline df18bb2)", () => {
  const byId = Object.fromEntries(CONTROL_FINDINGS.map((f) => [f.id, f]));

  it("tracks exactly the five required findings", () => {
    expect(Object.keys(byId).sort()).toEqual(["CI-FIND-001", "FND-FIND-001", "IAM2-FIND-002", "IAM2-FIND-003", "IAM2-FIND-005"]);
  });

  it("records the verified severity and state of each", () => {
    expect(byId["IAM2-FIND-002"]).toMatchObject({ severity: "HIGH", state: "closed" });
    expect(byId["IAM2-FIND-003"]).toMatchObject({ severity: "MEDIUM", state: "open" });
    expect(byId["IAM2-FIND-005"]).toMatchObject({ severity: "HIGH", state: "open" });
    expect(byId["FND-FIND-001"]).toMatchObject({ severity: "HIGH", state: "open" });
    expect(byId["CI-FIND-001"]).toMatchObject({ state: "closed" });
  });

  it("scopes the IAM2-FIND-002 closure to the historical source-code defect only", () => {
    expect(byId["IAM2-FIND-002"].scope).toMatch(/historical approval-permission source-code defect only/);
    expect(byId["IAM2-FIND-002"].scope).toMatch(/IAM2-FIND-005/);
  });

  it("never describes an open finding as closed, and never claims a closure is broader than recorded", () => {
    expect(byId["FND-FIND-001"].scope.startsWith("Not closed")).toBe(true);
    expect(byId["CI-FIND-001"].scope).toMatch(/does not establish/);
  });

  it("shows approval policies, role provisioning and the checker roster as NOT established", () => {
    expect(CONTROL_DEPENDENCIES.map((d) => d.name)).toEqual(["Approval policies", "IAM role-permission provisioning", "Checker roster"]);
    for (const d of CONTROL_DEPENDENCIES) {
      expect(d.state).toMatchObject({ tone: "warning", label: "Not established" });
    }
    expect(CHECKER_ROSTER_DEPENDENCIES.length).toBeGreaterThan(0);
  });

  it("describes AML as screening with a test stub, never as implemented transaction monitoring", () => {
    const aml = COMPLIANCE_AREAS.find((a) => a.name === "AML screening");
    expect(aml?.boundary).toMatch(/deterministic test stub/);
    expect(aml?.boundary).toMatch(/not transaction monitoring/);
    const tm = RISK_AUDIT_BOUNDARIES.find((a) => a.name === "Transaction monitoring");
    expect(tm?.state).toBe("not_implemented");
  });

  it("invents no compliance score, approval or audit evidence", () => {
    const text = JSON.stringify([COMPLIANCE_AREAS, RISK_AUDIT_BOUNDARIES, CONTROL_FINDINGS]);
    expect(text).not.toMatch(/\b\d{1,3}\s?%/);
    expect(text).not.toMatch(/approved by|regulator(y)? approval granted|licen[cs]ed/i);
  });
});

describe("licence-scope and product boundaries", () => {
  const entries: CapabilityEntry[] = [...CLIENT_SERVICES, ...FEATURE_AVAILABILITY];

  it("keeps the two 'where currently prohibited' qualifications exactly", () => {
    expect(CLIENT_NOT_OFFERED).toContain("Algorithmic stablecoins where currently prohibited");
    expect(CLIENT_NOT_OFFERED).toContain("MYR trading pairs where currently prohibited");
  });

  it("states Money Broking Spot as external LP agency / back-to-back only, and not operating", () => {
    const spot = CLIENT_SERVICES.find((s) => s.name.startsWith("AIX Spot"));
    expect(spot?.boundary).toMatch(/External liquidity-provider routing/);
    expect(spot?.boundary).toMatch(/agency \/ back-to-back/);
    expect(spot?.state).toBe("not_operating");
  });

  it("keeps permanently-prohibited, production-gated and out-of-scope as three different classes", () => {
    const state = (frag: string) => FEATURE_AVAILABILITY.find((f) => f.name.includes(frag))?.state;
    expect(state("client-to-client matching")).toBe("prohibited");
    expect(state("Principal dealing")).toBe("prohibited");
    expect(state("AIX Exchange")).toBe("production_gated");
    expect(state("AIX RWA")).toBe("production_gated");
    expect(state("Derivatives")).toBe("out_of_scope");
  });

  it("never presents any service or feature as an operating capability", () => {
    for (const e of entries) {
      expect(["demo_only", "not_operating", "production_gated", "prohibited", "out_of_scope", "not_implemented", "not_established", "planned"]).toContain(e.state);
    }
    expect(CLIENT_SERVICES.some((s) => s.state === ("active" as never))).toBe(false);
  });

  it("never uses venue vocabulary that Doc 00 §11.2 disables", () => {
    const text = JSON.stringify([CLIENT_SERVICES, FEATURE_AVAILABILITY, CLIENT_NOT_OFFERED]);
    expect(text).not.toMatch(/maker\/taker|market maker panel|matching engine status/i);
    // "AIX order book" may appear only as a stated prohibition ("No AIX order book"), never as a described feature.
    for (const m of text.matchAll(/AIX order book/gi)) {
      expect(text.slice(Math.max(0, m.index! - 3), m.index!)).toBe("No ");
    }
  });

  it("only uses capability states that have metadata", () => {
    for (const e of [...entries, ...COMPLIANCE_AREAS, ...RISK_AUDIT_BOUNDARIES]) {
      expect(CAPABILITY_STATES[e.state]).toBeDefined();
    }
  });
});

describe("fixtures are synthetic, deterministic and amount-free", () => {
  const sources = ["client", "ops", "admin"].map((n) => readFileSync(resolve(webRoot, `lib/v2/fixtures/${n}.ts`), "utf8"));

  it("uses no clock, randomness or network in fixture or derive modules", () => {
    const all = [...sources, readFileSync(resolve(webRoot, "lib/v2/derive.ts"), "utf8")].join("\n");
    expect(all).not.toMatch(/Math\.random|new Date|Date\.now|performance\.now|fetch\(|XMLHttpRequest|process\.env/);
  });

  it("has no duplicate ids within any fixture set", () => {
    const sets: { id: string }[][] = [
      [...VERIFICATION_STEPS], [...PAYOUT_DESTINATIONS], [...CLIENT_ACTIVITY], [...OPS_ITEMS], [...OPS_ACTIVITY],
      [...CONTROL_DEPENDENCIES], [...CONTROL_FINDINGS], [...COMPLIANCE_AREAS], [...FEATURE_AVAILABILITY], [...RISK_AUDIT_BOUNDARIES],
    ];
    for (const set of sets) {
      const ids = set.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("marks every synthetic record as DEMO-* (findings use their register identifiers)", () => {
    const synthetic = [...VERIFICATION_STEPS, ...PAYOUT_DESTINATIONS, ...CLIENT_ACTIVITY, ...OPS_ITEMS, ...OPS_ACTIVITY, ...CONTROL_DEPENDENCIES, ...COMPLIANCE_AREAS, ...FEATURE_AVAILABILITY, ...RISK_AUDIT_BOUNDARIES, ...CLIENT_SERVICES];
    for (const r of synthetic) expect(r.id.startsWith("DEMO-")).toBe(true);
  });

  it("contains no monetary amount, balance, return, e-mail address, URL or secret-shaped value", () => {
    const text = JSON.stringify([
      VERIFICATION_STEPS, PAYOUT_DESTINATIONS, CLIENT_ACTIVITY, CLIENT_SERVICES, OPS_ITEMS, OPS_ACTIVITY,
    ]);
    expect(text).not.toMatch(/[$€£¥]\s?\d|\b\d[\d,]*\.\d{2}\b|\b(USD|EUR|GBP|SGD|BTC|ETH|USDT)\b/);
    expect(text).not.toMatch(/@[a-z0-9-]+\.[a-z]{2,}|https?:\/\/|0x[0-9a-fA-F]{8,}|sk_|api[_-]?key|password|secret/i);
    expect(text).not.toMatch(/\b(profit|loss|return|yield|P&L|PnL)\b/i);
  });

  it("uses roles, never named people, as actors and assignees", () => {
    for (const i of OPS_ITEMS) expect(i.assigneeRole).toMatch(/analyst|reviewer|Checker/);
    for (const a of OPS_ACTIVITY) expect(a.actorRole).toMatch(/analyst|reviewer|intake/i);
  });
});

describe("derived totals come from the fixtures", () => {
  it("derives the client verification counts", () => {
    expect(countWhere(VERIFICATION_STEPS, (s) => s.state === "verified")).toBe(1);
    expect(countWhere(VERIFICATION_STEPS, isOutstandingRequirement)).toBe(3);
    expect(countBy(VERIFICATION_STEPS, (s) => s.state)).toEqual({ verified: 1, in_review: 1, requested: 2, not_started: 1 });
  });

  it("derives destination counts without implying a destination is usable", () => {
    expect(countWhere(PAYOUT_DESTINATIONS, (d) => d.state === "approved")).toBe(1);
    expect(PAYOUT_DESTINATIONS).toHaveLength(3);
  });

  it("derives open items per queue and in total", () => {
    const open = OPS_ITEMS.filter(isOpenItem);
    expect(open).toHaveLength(10);
    const perQueue = Object.fromEntries(OPS_QUEUES.map((q) => [q.id, open.filter((i) => i.queue === q.id).length]));
    expect(perQueue).toEqual({ client_requests: 3, wallet_destination_review: 2, maker_checker: 2, kyc_kyb: 3 });
    expect(maxOf(open.filter((i) => i.queue === "kyc_kyb"), (i) => i.ageDays)).toBe(8);
    expect(maxOf([], () => 0)).toBeUndefined();
  });

  it("only gives an item attention when it is open, and every attention item states a reason", () => {
    const attention = OPS_ITEMS.filter((i) => isOpenItem(i) && i.attention !== undefined);
    expect(attention).toHaveLength(4);
    for (const i of attention) expect(i.attention!.length).toBeGreaterThan(10);
    expect(OPS_ITEMS.filter((i) => i.state === "decided").every((i) => i.attention === undefined)).toBe(true);
  });

  it("simulates no approval, settlement or execution: every maker-checker item is blocked", () => {
    const mc = OPS_ITEMS.filter((i) => i.queue === "maker_checker");
    expect(mc.length).toBeGreaterThan(0);
    for (const i of mc) expect(i.state).toBe("blocked");
    expect(Object.keys(OPS_ITEM_STATES).some((s) => /approv|execut|settl/.test(s))).toBe(false);
  });

  it("formats ages and plurals deterministically", () => {
    expect(formatAgeDays(0)).toBe("Today");
    expect(formatAgeDays(1)).toBe("1 day");
    expect(formatAgeDays(6)).toBe("6 days");
    expect(formatAgeDays(undefined)).toBe("—");
    expect(pluralise(1, "item")).toBe("1 item");
    expect(pluralise(2, "capability class", "capability classes")).toBe("2 capability classes");
  });
});

describe("CSS scoping — V2 tokens must not reach legacy routes", () => {
  const css = readFileSync(resolve(webRoot, "app/v2/v2-theme.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

  // Every rule selector (ignoring at-rule preludes like `@media ...`) must be rooted at `.v2-root`.
  const selectors: string[] = [];
  for (const m of css.matchAll(/([^{}]+)\{/g)) {
    const prelude = m[1].trim();
    if (prelude.startsWith("@")) continue;
    for (const part of prelude.split(",")) selectors.push(part.trim());
  }

  it("has rules", () => {
    expect(selectors.length).toBeGreaterThan(2);
  });

  it("roots every selector at .v2-root", () => {
    for (const s of selectors) expect(s.startsWith(".v2-root")).toBe(true);
  });

  it("never re-declares :root, html, body or a bare .dark", () => {
    expect(css).not.toMatch(/(^|[\s,}])(:root|html|body)\b/);
    expect(selectors.some((s) => s === ".dark")).toBe(false);
  });

  it("overrides the radius scale explicitly (the global --radius-* are computed at :root)", () => {
    for (const t of ["--radius-sm", "--radius-md", "--radius-lg", "--radius-xl"]) expect(css).toContain(`${t}:`);
  });

  it("re-declares every token the global .dark block defines, so dark V2 is complete", () => {
    const globals = readFileSync(resolve(webRoot, "app/globals.css"), "utf8");
    const dark = globals.match(/\.dark\s*\{([\s\S]*?)\n\}/)![1];
    const tokens = [...dark.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]);
    const v2dark = css.slice(css.indexOf(".v2-root.dark"));
    for (const t of tokens) expect(v2dark, `missing ${t} in .v2-root.dark`).toContain(`${t}:`);
  });
});

// Added at the V2-SHELL-01 completion checkpoint (the original 36 cases above are unchanged). Static guards for the
// collapsed-sidebar accessibility correction; the rendered behaviour is checked in a real browser (see the report).
describe("planned navigation entries are non-interactive (collapsed-sidebar correction)", () => {
  const sidebar = readFileSync(resolve(webRoot, "components/v2/shell/app-sidebar.tsx"), "utf8");
  const planned = sidebar.slice(sidebar.indexOf("function PlannedRow"));

  it("planned entries carry no route, so they can never be linked", () => {
    for (const id of WORKSPACE_ORDER) {
      for (const e of WORKSPACES[id].groups.flatMap((g) => g.entries)) {
        if (e.kind === "planned") expect(e).not.toHaveProperty("href");
      }
    }
  });

  it("the planned row has no link, button, tab stop, handler or placeholder href", () => {
    expect(planned).not.toMatch(/<Link|<a[\s>]|<button|SidebarMenuButton|tabIndex|onClick|role="(link|button)"|href=/);
  });

  it("the planned row exposes the unavailable state as text, and keeps a non-colour collapsed cue", () => {
    expect(planned).toContain("not yet available");
    expect(planned).toContain("sr-only");
    expect(planned).toContain("outline-dashed");
    expect(planned).toContain("group-data-[collapsible=icon]:sr-only");
    expect(planned).toContain('aria-hidden="true"');
  });

  it("the planned tooltip is controlled and only opens in the collapsed desktop rail", () => {
    expect(planned).toMatch(/open=\{tooltipEnabled && tooltipOpen\}/);
    expect(planned).toMatch(/state === "collapsed" && !isMobile/);
  });

  it("the collapsed rail's invisible group labels cannot intercept the pointer over the rows above them", () => {
    const primitive = readFileSync(resolve(webRoot, "components/v2/ui/sidebar.tsx"), "utf8");
    const label = primitive.slice(primitive.indexOf("function SidebarGroupLabel"), primitive.indexOf("function SidebarGroupContent"));
    expect(label).toContain("group-data-[collapsible=icon]:-mt-8");
    expect(label).toContain("group-data-[collapsible=icon]:pointer-events-none");
  });
});
