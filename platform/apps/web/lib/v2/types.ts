/**
 * AIX UI V2 — shared presentation types (V2-SHELL-01, parent programme AIX-UI-V2-001).
 *
 * This module is plain data/type definitions: no React, no browser API, no network. It is safe to import from
 * Server Components, Client Components and tests alike.
 *
 * Everything in the V2 namespace is a DEMONSTRATION. No fixture here is a production record, a live reading, a
 * client record or evidence of any regulatory approval.
 */

/** The three V2 workspaces. A workspace is a navigation context, NOT an authentication or permission boundary. */
export const WORKSPACE_IDS = ["client", "ops", "admin"] as const;
export type WorkspaceId = (typeof WORKSPACE_IDS)[number];

/**
 * Visual tone of a status. A tone is never the only carrier of meaning: every status also has a text label and a
 * distinct icon (WCAG 1.4.1, use of colour).
 */
export type StatusTone = "success" | "warning" | "danger" | "info" | "neutral" | "planned";

/** A labelled status. `label` is always rendered as visible text. */
export interface StatusValue {
  readonly tone: StatusTone;
  readonly label: string;
}

/** Build a {@link StatusValue}. Exists so fixtures read as data, not as object-literal noise. */
export function status(tone: StatusTone, label: string): StatusValue {
  return { tone, label };
}

/** Marker repeated wherever a fixture is rendered, so no synthetic value can be mistaken for a real one. */
export const SYNTHETIC_DATA_LABEL = "Synthetic demonstration data";

/**
 * Semantic icon names used by navigation data. Navigation data lives in a plain module (no React), so icons are
 * identified by name here and resolved to components inside the Client Component shell — a component reference
 * cannot cross from a Server Component into a Client Component as a prop.
 */
export type NavIconName =
  | "overview"
  | "wallet"
  | "organisation"
  | "verification"
  | "requests"
  | "review"
  | "approvals"
  | "audit"
  | "risk"
  | "monitoring"
  | "edd"
  | "roles"
  | "configuration";
