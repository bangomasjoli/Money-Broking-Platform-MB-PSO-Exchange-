import type { CapabilityEntry } from "../capabilities";
import { status, type StatusValue } from "../types";

/**
 * Client workspace fixtures — SYNTHETIC. Deterministic, hand-authored, no clock and no randomness.
 *
 * Nothing here is a real client, account, destination, balance or event. All names and references are visibly
 * synthetic (`DEMO-*`, "Synthetic Holdings Ltd"). By design this fixture holds NO monetary amount, NO balance, NO
 * P&L and NO transaction history: the demonstration must not imply an account has been funded or has traded.
 */

export const CLIENT_ORGANISATION = {
  name: "Synthetic Holdings Ltd",
  reference: "DEMO-ORG-001",
  clientType: "Institutional — corporate (illustrative)",
  accountReference: "DEMO-ACC-001",
  accountState: status("info", "Demonstration account"),
  fundingStatement: "No funding recorded. No balances are shown or implied.",
} as const;

// ---------------------------------------------------------------------------
// Verification and outstanding requirements
// ---------------------------------------------------------------------------

export type VerificationStateId = "verified" | "in_review" | "requested" | "not_started";

export const VERIFICATION_STATES: Readonly<Record<VerificationStateId, StatusValue>> = {
  verified: status("success", "Verified"),
  in_review: status("info", "In review"),
  requested: status("warning", "Action required"),
  not_started: status("planned", "Not yet requested"),
};

export interface VerificationStep {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
  readonly state: VerificationStateId;
}

export const VERIFICATION_CASE_REFERENCE = "DEMO-KYB-001";

export const VERIFICATION_STEPS: readonly VerificationStep[] = [
  {
    id: "DEMO-VER-001",
    name: "Organisation registration details",
    detail: "Company name, registration number and registered office.",
    state: "verified",
  },
  {
    id: "DEMO-VER-002",
    name: "Authorised parties",
    detail: "Directors and authorised signatories named on the application.",
    state: "in_review",
  },
  {
    id: "DEMO-VER-003",
    name: "Beneficial ownership declaration",
    detail: "A signed declaration of the ultimate beneficial owners.",
    state: "requested",
  },
  {
    id: "DEMO-VER-004",
    name: "Proof of registered address",
    detail: "A recent document confirming the registered address.",
    state: "requested",
  },
  {
    id: "DEMO-VER-005",
    name: "Source of funds statement",
    detail: "Requested after the earlier steps are complete.",
    state: "not_started",
  },
];

/** A step is an outstanding requirement while the client still owes (or will owe) something. */
export function isOutstandingRequirement(step: VerificationStep): boolean {
  return step.state === "requested" || step.state === "not_started";
}

// ---------------------------------------------------------------------------
// Service availability and product boundaries
// ---------------------------------------------------------------------------

/** Account / service availability. Every entry states a boundary; none implies an operating service. */
export const CLIENT_SERVICES: readonly CapabilityEntry[] = [
  {
    id: "DEMO-SVC-SPOT",
    name: "AIX Spot (Money Broking)",
    boundary:
      "External liquidity-provider routing on an agency / back-to-back basis only. No AIX order book, no client-to-client matching, no AIX principal liquidity.",
    state: "not_operating",
  },
  {
    id: "DEMO-SVC-PAY",
    name: "AIX Pay — wallet and payout destinations",
    boundary:
      "Destination management is shown with synthetic data. Approval of a destination does not enable any payout.",
    state: "demo_only",
  },
  {
    id: "DEMO-SVC-EXCHANGE",
    name: "AIX Exchange (securities) and AIX RWA",
    boundary: "Separate securities capability. Not available; production activation fails closed.",
    state: "production_gated",
  },
];

/**
 * Capabilities outside the approved product scope. The two "where currently prohibited" qualifications are kept
 * exactly as the licence-scope master states them (Doc 00 v1.6 §8.1, items 10 and 13) — they are not widened into
 * unconditional prohibitions.
 */
export const CLIENT_NOT_OFFERED: readonly string[] = [
  "Derivatives, perpetual futures and futures",
  "Margin and leveraged trading",
  "Lending or borrowing of client assets",
  "Staking, yield and earn products",
  "Privacy coins",
  "Algorithmic stablecoins where currently prohibited",
  "MYR trading pairs where currently prohibited",
  "Self-custody wallet service",
];

// ---------------------------------------------------------------------------
// Wallet and payout destinations
// ---------------------------------------------------------------------------

export type DestinationStateId = "approved" | "under_review" | "awaiting_second_approval" | "rejected";

export const DESTINATION_STATES: Readonly<Record<DestinationStateId, StatusValue>> = {
  approved: status("success", "Approved"),
  under_review: status("info", "Under review"),
  awaiting_second_approval: status("warning", "Awaiting second approval"),
  rejected: status("danger", "Rejected"),
};

export interface PayoutDestination {
  readonly id: string;
  readonly label: string;
  /** Deliberately generic; no real network or address format is implied. */
  readonly network: string;
  /** A visibly synthetic reference, never an address. */
  readonly reference: string;
  readonly state: DestinationStateId;
}

export const PAYOUT_DESTINATIONS: readonly PayoutDestination[] = [
  {
    id: "DEMO-DST-001",
    label: "Treasury destination",
    network: "Illustrative network A",
    reference: "DEMO-ADDR-0001",
    state: "approved",
  },
  {
    id: "DEMO-DST-002",
    label: "Operations destination",
    network: "Illustrative network B",
    reference: "DEMO-ADDR-0002",
    state: "under_review",
  },
  {
    id: "DEMO-DST-003",
    label: "Reserve destination",
    network: "Illustrative network A",
    reference: "DEMO-ADDR-0003",
    state: "awaiting_second_approval",
  },
];

// ---------------------------------------------------------------------------
// Illustrative activity
// ---------------------------------------------------------------------------

export interface ClientActivity {
  readonly id: string;
  /** Fixed ISO date. Synthetic. */
  readonly date: string;
  readonly event: string;
  readonly area: string;
  readonly state: StatusValue;
}

export const CLIENT_ACTIVITY: readonly ClientActivity[] = [
  {
    id: "DEMO-ACT-001",
    date: "2026-11-26",
    event: "Beneficial ownership declaration requested",
    area: "Verification",
    state: status("warning", "Action required"),
  },
  {
    id: "DEMO-ACT-002",
    date: "2026-11-25",
    event: "Payout destination submitted for second approval",
    area: "Payout destinations",
    state: status("warning", "Awaiting second approval"),
  },
  {
    id: "DEMO-ACT-003",
    date: "2026-11-24",
    event: "Authorised party details received",
    area: "Verification",
    state: status("info", "In review"),
  },
  {
    id: "DEMO-ACT-004",
    date: "2026-11-21",
    event: "Payout destination submitted for review",
    area: "Payout destinations",
    state: status("info", "Under review"),
  },
  {
    id: "DEMO-ACT-005",
    date: "2026-11-18",
    event: "Organisation registration details verified",
    area: "Verification",
    state: status("success", "Verified"),
  },
];
