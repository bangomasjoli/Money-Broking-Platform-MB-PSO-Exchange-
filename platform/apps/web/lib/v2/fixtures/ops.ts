import { status, type StatusValue } from "../types";

/**
 * Operations workspace fixtures — SYNTHETIC. Deterministic; no clock, no randomness.
 *
 * Queue counts shown on the Operations dashboard are DERIVED from {@link OPS_ITEMS}; nothing is hard-typed.
 * Subjects are visibly synthetic. Assignees are roles, never people. No approval, settlement or financial mutation is
 * simulated: the maker-checker items below are request RECORDS that cannot be completed, because no approved checker
 * roster exists (`IAM2-FIND-005`, HIGH / OPEN in `docs/OPEN_FINDINGS.md` at baseline `df18bb2`).
 */

export type OpsQueueId = "client_requests" | "wallet_destination_review" | "maker_checker" | "kyc_kyb";

export interface OpsQueueDefinition {
  readonly id: OpsQueueId;
  readonly name: string;
  /** What the queue holds, in one line. */
  readonly scope: string;
}

export const OPS_QUEUES: readonly OpsQueueDefinition[] = [
  { id: "client_requests", name: "Client requests", scope: "Onboarding and amendment applications" },
  { id: "wallet_destination_review", name: "Wallet destination review", scope: "Payout destination submissions" },
  { id: "maker_checker", name: "Maker-checker queue", scope: "Requests awaiting a second, independent approver" },
  { id: "kyc_kyb", name: "KYC / KYB work", scope: "Verification cases and rescreening" },
];

export type OpsItemStateId = "new" | "in_review" | "awaiting_client" | "blocked" | "decided";

export const OPS_ITEM_STATES: Readonly<Record<OpsItemStateId, StatusValue>> = {
  new: status("info", "New"),
  in_review: status("info", "In review"),
  awaiting_client: status("warning", "Awaiting client"),
  blocked: status("danger", "Blocked"),
  decided: status("neutral", "Decided"),
};

export interface OpsItem {
  readonly id: string;
  readonly queue: OpsQueueId;
  readonly subject: string;
  readonly state: OpsItemStateId;
  /** Whole days since the item entered the queue. Fixed, not computed from a clock. */
  readonly ageDays: number;
  /** Role responsible; never a named person. */
  readonly assigneeRole: string;
  /** Present when the item needs operational attention, with the reason. */
  readonly attention?: string;
}

const NO_CHECKER = "No approved checker roster exists, so this request cannot be approved or rejected.";

export const OPS_ITEMS: readonly OpsItem[] = [
  // Client requests
  {
    id: "DEMO-CR-001",
    queue: "client_requests",
    subject: "Onboarding application — Synthetic Holdings Ltd",
    state: "new",
    ageDays: 1,
    assigneeRole: "Onboarding analyst",
  },
  {
    id: "DEMO-CR-002",
    queue: "client_requests",
    subject: "Profile amendment — Example Trading Co",
    state: "in_review",
    ageDays: 3,
    assigneeRole: "Onboarding analyst",
  },
  {
    id: "DEMO-CR-003",
    queue: "client_requests",
    subject: "Authorised party change — Sample Capital Pte",
    state: "awaiting_client",
    ageDays: 6,
    assigneeRole: "Onboarding analyst",
    attention: "Waiting on the client for 6 days.",
  },
  {
    id: "DEMO-CR-004",
    queue: "client_requests",
    subject: "Onboarding application — Placeholder Funds Ltd",
    state: "decided",
    ageDays: 9,
    assigneeRole: "Onboarding analyst",
  },

  // Wallet destination review
  {
    id: "DEMO-WD-001",
    queue: "wallet_destination_review",
    subject: "New payout destination — Synthetic Holdings Ltd",
    state: "new",
    ageDays: 2,
    assigneeRole: "Payments reviewer",
  },
  {
    id: "DEMO-WD-002",
    queue: "wallet_destination_review",
    subject: "Destination change — Sample Capital Pte",
    state: "in_review",
    ageDays: 4,
    assigneeRole: "Payments reviewer",
  },
  {
    id: "DEMO-WD-003",
    queue: "wallet_destination_review",
    subject: "New payout destination — Example Trading Co",
    state: "decided",
    ageDays: 8,
    assigneeRole: "Payments reviewer",
  },

  // Maker-checker queue — request records only; nothing here can be executed.
  {
    id: "DEMO-MC-001",
    queue: "maker_checker",
    subject: "Payout destination approval — Synthetic Holdings Ltd",
    state: "blocked",
    ageDays: 2,
    assigneeRole: "Checker (none provisioned)",
    attention: NO_CHECKER,
  },
  {
    id: "DEMO-MC-002",
    queue: "maker_checker",
    subject: "Client onboarding decision — Placeholder Funds Ltd",
    state: "blocked",
    ageDays: 5,
    assigneeRole: "Checker (none provisioned)",
    attention: NO_CHECKER,
  },

  // KYC / KYB work
  {
    id: "DEMO-KYC-001",
    queue: "kyc_kyb",
    subject: "KYB case — Synthetic Holdings Ltd",
    state: "in_review",
    ageDays: 4,
    assigneeRole: "Compliance analyst",
  },
  {
    id: "DEMO-KYC-002",
    queue: "kyc_kyb",
    subject: "Rescreening due — Example Trading Co",
    state: "new",
    ageDays: 0,
    assigneeRole: "Compliance analyst",
  },
  {
    id: "DEMO-KYC-003",
    queue: "kyc_kyb",
    subject: "KYB case — Placeholder Funds Ltd",
    state: "awaiting_client",
    ageDays: 8,
    assigneeRole: "Compliance analyst",
    attention: "Waiting on the client for 8 days.",
  },
  {
    id: "DEMO-KYC-004",
    queue: "kyc_kyb",
    subject: "KYB case — Sample Capital Pte",
    state: "decided",
    ageDays: 12,
    assigneeRole: "Compliance analyst",
  },
];

/** An item is open until a decision has been recorded. */
export function isOpenItem(item: OpsItem): boolean {
  return item.state !== "decided";
}

// ---------------------------------------------------------------------------
// Illustrative recent activity
// ---------------------------------------------------------------------------

export interface OpsActivity {
  readonly id: string;
  readonly date: string;
  readonly event: string;
  readonly queue: OpsQueueId;
  /** Role, never a person. */
  readonly actorRole: string;
}

export const OPS_ACTIVITY: readonly OpsActivity[] = [
  {
    id: "DEMO-OPA-001",
    date: "2026-11-27",
    event: "Onboarding application received",
    queue: "client_requests",
    actorRole: "System intake",
  },
  {
    id: "DEMO-OPA-002",
    date: "2026-11-26",
    event: "Approval request recorded; no checker available",
    queue: "maker_checker",
    actorRole: "Payments reviewer",
  },
  {
    id: "DEMO-OPA-003",
    date: "2026-11-26",
    event: "Additional document requested from client",
    queue: "kyc_kyb",
    actorRole: "Compliance analyst",
  },
  {
    id: "DEMO-OPA-004",
    date: "2026-11-24",
    event: "Payout destination submitted for review",
    queue: "wallet_destination_review",
    actorRole: "System intake",
  },
  {
    id: "DEMO-OPA-005",
    date: "2026-11-21",
    event: "Authorised party change requested from client",
    queue: "client_requests",
    actorRole: "Onboarding analyst",
  },
];
