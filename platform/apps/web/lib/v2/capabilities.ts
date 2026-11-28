import { status, type StatusValue } from "./types";

/**
 * Capability and status metadata — one vocabulary for "can this be used?" across all three V2 workspaces.
 *
 * Source of the distinctions: `docs/01_masters/00_Licence_Scope_And_Feature_Lock_v1.6.md` §1.D (a capability's status
 * is several independent facts, never one boolean) and root `CLAUDE.md` §3 (three different classes of "locked":
 * permanently prohibited, build-authorised but production-gated, and out of scope / not built). The labels below keep
 * those classes apart and never describe every locked item as production-gated.
 *
 * Nothing here activates, enables or implies availability of any capability. "Demonstration only" means the V2 UI
 * renders synthetic data for it; it does not mean the capability operates.
 */
export type CapabilityStateId =
  | "demo_only"
  | "not_operating"
  | "production_gated"
  | "prohibited"
  | "out_of_scope"
  | "not_implemented"
  | "not_established"
  | "planned";

export interface CapabilityState extends StatusValue {
  /** What the label means, in one sentence. Shown on the capability key and used as the accessible description. */
  readonly meaning: string;
}

export const CAPABILITY_STATES: Readonly<Record<CapabilityStateId, CapabilityState>> = {
  demo_only: {
    ...status("info", "Demonstration only"),
    meaning: "Rendered with synthetic data in this demonstration. It is not an operating service.",
  },
  not_operating: {
    ...status("neutral", "Not operating"),
    meaning: "No live service is operating for this capability in this demonstration.",
  },
  production_gated: {
    ...status("warning", "Production-gated"),
    meaning:
      "Design, implementation and controlled testing are authorised. Production activation fails closed until separately approved.",
  },
  prohibited: {
    ...status("danger", "Prohibited"),
    meaning: "Permanently prohibited in every environment. No flag, permission or approval lifts it.",
  },
  out_of_scope: {
    ...status("neutral", "Out of scope"),
    meaning: "Outside the approved product scope. Not built and not offered.",
  },
  not_implemented: {
    ...status("neutral", "Not implemented"),
    meaning: "The capability does not exist in the current backend. No state or workflow is shown for it.",
  },
  not_established: {
    ...status("warning", "Not established"),
    meaning: "A prerequisite has not been put in place. The dependent flow fails closed.",
  },
  planned: {
    ...status("planned", "Planned"),
    meaning: "A planned page or capability that does not exist yet.",
  },
};

/** The order in which capability states are explained in the on-page key. */
export const CAPABILITY_KEY_ORDER: readonly CapabilityStateId[] = [
  "demo_only",
  "not_operating",
  "production_gated",
  "prohibited",
  "out_of_scope",
  "not_implemented",
  "not_established",
];

/** One row of a capability / availability list. */
export interface CapabilityEntry {
  readonly id: string;
  readonly name: string;
  /** What the capability is allowed to be, stated as its boundary. */
  readonly boundary: string;
  readonly state: CapabilityStateId;
}
