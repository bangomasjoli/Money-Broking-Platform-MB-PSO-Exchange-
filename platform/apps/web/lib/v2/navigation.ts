import type { NavIconName, WorkspaceId } from "./types";

/**
 * V2 workspace and navigation data (typed, plain module — no React).
 *
 * Information architecture: every label is taken verbatim from the approved UI-04 IA that the legacy shell already
 * carries (`components/shell/nav-data.ts`, `docs/04_ui/AIX_AUTHENTICATED_PLATFORM_UI_ARCHITECTURE_v0.1.md`). V2 does not
 * rename governed labels. (The label "AML / Transaction Monitoring" is governed and kept; the capability behind it is
 * AML screening, and transaction monitoring is NOT implemented — the Administration dashboard says so.)
 *
 * Only each workspace's Overview exists in V2-SHELL-01, so it is the only entry with an `href`. Every other entry is
 * `planned`: rendered as a clearly non-interactive row, never as a link, never as a button, and no placeholder page is
 * created to make it clickable. Visible navigation is not a permission grant (UI-04 §10).
 *
 * The workspace switcher built from {@link WORKSPACES} is a DEMONSTRATION navigation control. It is not an
 * authentication or permission mechanism and it grants nothing.
 */

export interface NavLink {
  readonly kind: "link";
  readonly label: string;
  readonly href: string;
  readonly icon: NavIconName;
}

export interface NavPlanned {
  readonly kind: "planned";
  readonly label: string;
  readonly icon: NavIconName;
}

export type NavEntry = NavLink | NavPlanned;

export interface NavGroup {
  readonly label: string;
  readonly entries: readonly NavEntry[];
}

export interface WorkspaceDefinition {
  readonly id: WorkspaceId;
  /** Full name, as used in the switcher and header. */
  readonly label: string;
  /** Compact name for narrow headers. */
  readonly shortLabel: string;
  /** Who the workspace is for. */
  readonly audience: string;
  /** The workspace landing route. */
  readonly href: `/v2/${WorkspaceId}`;
  readonly groups: readonly NavGroup[];
  /** The existing (legacy) portal for the same audience, offered as an explicit link. V2 is not a cutover. */
  readonly existingPortal: { readonly label: string; readonly href: "/app" | "/ops" | "/admin" };
}

const link = (label: string, href: NavLink["href"], icon: NavIconName): NavLink => ({ kind: "link", label, href, icon });
const planned = (label: string, icon: NavIconName): NavPlanned => ({ kind: "planned", label, icon });

export const WORKSPACES: Readonly<Record<WorkspaceId, WorkspaceDefinition>> = {
  client: {
    id: "client",
    label: "Client workspace",
    shortLabel: "Client",
    audience: "Institutional client",
    href: "/v2/client",
    groups: [
      {
        label: "Workspace",
        entries: [
          link("Overview", "/v2/client", "overview"),
          planned("Wallet & Payout Destinations", "wallet"),
          planned("Profile / Organisation", "organisation"),
          planned("KYC / KYB Compliance Status", "verification"),
        ],
      },
    ],
    existingPortal: { label: "Existing client portal", href: "/app" },
  },
  ops: {
    id: "ops",
    label: "Operations workspace",
    shortLabel: "Operations",
    audience: "Operations staff",
    href: "/v2/ops",
    groups: [
      {
        label: "Workspace",
        entries: [link("Operational Overview", "/v2/ops", "overview")],
      },
      {
        label: "Queues",
        entries: [
          planned("Client Requests", "requests"),
          planned("Wallet Destination Review", "review"),
          planned("Maker-Checker Queue", "approvals"),
          planned("Audit / Activity", "audit"),
        ],
      },
    ],
    existingPortal: { label: "Existing operations portal", href: "/ops" },
  },
  admin: {
    id: "admin",
    label: "Administration workspace",
    shortLabel: "Administration",
    audience: "Compliance and controls",
    href: "/v2/admin",
    groups: [
      {
        label: "Workspace",
        entries: [link("Compliance Overview", "/v2/admin", "overview")],
      },
      {
        label: "Compliance",
        entries: [
          planned("Client Risk / KYC-KYB", "risk"),
          planned("AML / Transaction Monitoring", "monitoring"),
          planned("EDD / Review", "edd"),
        ],
      },
      {
        label: "Controls",
        entries: [
          planned("Approval Queue", "approvals"),
          planned("Users / Roles / Permissions", "roles"),
          planned("Feature Flags / Configuration", "configuration"),
          planned("Audit / Sensitive Access", "audit"),
        ],
      },
    ],
    existingPortal: { label: "Existing admin portal", href: "/admin" },
  },
};

/** Display order of the workspace switcher. */
export const WORKSPACE_ORDER: readonly WorkspaceId[] = ["client", "ops", "admin"];

/** Resolve the workspace for a pathname such as `/v2/ops` or `/v2/ops/anything`. Returns undefined outside V2. */
export function workspaceFromPathname(pathname: string | null | undefined): WorkspaceId | undefined {
  if (!pathname) return undefined;
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] !== "v2") return undefined;
  const candidate = segments[1];
  return candidate === "client" || candidate === "ops" || candidate === "admin" ? candidate : undefined;
}

/** Strip a trailing slash (other than the root) so `/v2/ops/` and `/v2/ops` compare equal. */
export function normalisePathname(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

/** `true` when `href` is the page currently shown. Exact match only — no prefix matching, so nothing is falsely "current". */
export function isCurrentPage(pathname: string | null | undefined, href: string): boolean {
  return !!pathname && normalisePathname(pathname) === normalisePathname(href);
}

/** Every `href` that V2 navigation (links and the existing-portal links) points to. Used by route tests. */
export function allNavigationHrefs(): string[] {
  const hrefs = new Set<string>();
  for (const id of WORKSPACE_ORDER) {
    const ws = WORKSPACES[id];
    hrefs.add(ws.href);
    hrefs.add(ws.existingPortal.href);
    for (const group of ws.groups) {
      for (const entry of group.entries) {
        if (entry.kind === "link") hrefs.add(entry.href);
      }
    }
  }
  return [...hrefs];
}
