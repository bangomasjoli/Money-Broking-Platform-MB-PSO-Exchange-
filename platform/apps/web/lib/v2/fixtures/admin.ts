import type { CapabilityEntry } from "../capabilities";
import { status, type StatusValue } from "../types";

/**
 * Administration workspace fixtures.
 *
 * Two kinds of content live here and are kept apart:
 *
 *  1. {@link CONTROL_FINDINGS} — states RECORDED in `docs/OPEN_FINDINGS.md` at baseline commit `df18bb2`. These are
 *     recorded governance facts, NOT live readings. They are re-verified against the register for V2-SHELL-01 (see the
 *     task report) and must be re-verified whenever the register changes; a stale status here is a defect.
 *  2. Everything else — synthetic descriptive fixtures for the demonstration.
 *
 * Nothing here is a compliance score, a regulatory approval, an audit record or evidence of a control operating.
 * None is invented: where a thing is not established, the fixture says so.
 */

/** Where the recorded finding states come from. Shown on the page next to the table. */
export const FINDINGS_SOURCE = {
  document: "docs/OPEN_FINDINGS.md",
  baseline: "df18bb2",
} as const;

export type FindingSeverity = "HIGH" | "MEDIUM" | "LOW";
export type FindingStateId = "open" | "closed";

export interface ControlFinding {
  readonly id: string;
  readonly area: string;
  readonly severity: FindingSeverity;
  readonly state: FindingStateId;
  /** Precisely what the recorded state covers — and, for a closure, what it does NOT. */
  readonly scope: string;
  /** What depends on it, in operational terms. */
  readonly dependency: string;
}

export const FINDING_STATES: Readonly<Record<FindingStateId, StatusValue>> = {
  open: status("warning", "Open"),
  closed: status("success", "Closed"),
};

export const FINDING_SEVERITIES: Readonly<Record<FindingSeverity, StatusValue>> = {
  HIGH: status("danger", "High"),
  MEDIUM: status("warning", "Medium"),
  LOW: status("neutral", "Low"),
};

export const CONTROL_FINDINGS: readonly ControlFinding[] = [
  {
    id: "IAM2-FIND-002",
    area: "IAM-02 approval authorisation",
    severity: "HIGH",
    state: "closed",
    scope:
      "Closed for the historical approval-permission source-code defect only. Operational dependencies are not closed; they are tracked under IAM2-FIND-005.",
    dependency: "Source-code gating of create, approve and reject",
  },
  {
    id: "IAM2-FIND-003",
    area: "IAM-02 approval policy configuration",
    severity: "MEDIUM",
    state: "open",
    scope:
      "No approval-policy rows are provisioned. A missing policy fails closed, so every approval request is refused until policies exist.",
    dependency: "Approval policies for each approval-gated action",
  },
  {
    id: "IAM2-FIND-005",
    area: "IAM-02 role-permission provisioning and checker roster",
    severity: "HIGH",
    state: "open",
    scope:
      "No approved role-permission grants, role assignments or checker roster exist. The approval flow fails closed: no real actor can create, approve or reject.",
    dependency: "Owner-approved per-action matrix and checker roster",
  },
  {
    id: "FND-FIND-001",
    area: "FND-01 pre-authentication abuse control",
    severity: "HIGH",
    state: "open",
    scope:
      "Not closed. Internet exposure of public client routes remains prohibited until the control is proven at a real deployment.",
    dependency: "Trusted edge and network isolation at a production deployment",
  },
  {
    id: "CI-FIND-001",
    area: "CI disposable-database guard",
    severity: "LOW",
    state: "closed",
    scope:
      "Closed for the verified L1 defect only. It does not establish that the guard makes a reused or shared database safe.",
    dependency: "Pre-flight check for a freshly provisioned database",
  },
];

// ---------------------------------------------------------------------------
// Control status — the governance dependencies the approval flow rests on
// ---------------------------------------------------------------------------

export interface ControlDependency {
  readonly id: string;
  readonly name: string;
  readonly state: StatusValue;
  /** What is true now. */
  readonly detail: string;
  /** The finding this dependency is tracked under. */
  readonly trackedUnder: string;
}

const NOT_ESTABLISHED = status("warning", "Not established");

export const CONTROL_DEPENDENCIES: readonly ControlDependency[] = [
  {
    id: "DEMO-CTL-POLICY",
    name: "Approval policies",
    state: NOT_ESTABLISHED,
    detail: "No policy exists for any approval-gated action. Requests are refused (fail closed) rather than approved under a default.",
    trackedUnder: "IAM2-FIND-003",
  },
  {
    id: "DEMO-CTL-IAM",
    name: "IAM role-permission provisioning",
    state: NOT_ESTABLISHED,
    detail: "No approved role-permission grants or role assignments exist. Each approval permission resolves to a denial.",
    trackedUnder: "IAM2-FIND-005",
  },
  {
    id: "DEMO-CTL-CHECKER",
    name: "Checker roster",
    state: NOT_ESTABLISHED,
    detail: "No approved checker roster exists. A request can be recorded but not approved or rejected by a real actor.",
    trackedUnder: "IAM2-FIND-005",
  },
];

/** What has to exist, and be separately authorised and reviewed, before the approval flow can be operated. */
export const CHECKER_ROSTER_DEPENDENCIES: readonly string[] = [
  "An owner-approved matrix naming, for every approval-gated action, who may create, approve and reject.",
  "Maker and checker kept distinct, and checked against the separation-of-duties rules.",
  "Approve and reject restricted to the named checker roles — no wildcard or broad grants.",
  "No service-class principal granted reject, because the reject path takes no identity assertion.",
  "Approval policies provisioned for every integrated approval-gated action.",
];

// ---------------------------------------------------------------------------
// Compliance overview
// ---------------------------------------------------------------------------

/** Compliance areas with the truthful state of each. No score, no rating, no approval is implied. */
export const COMPLIANCE_AREAS: readonly CapabilityEntry[] = [
  {
    id: "DEMO-CMP-KYC",
    name: "KYC / KYB cases",
    boundary:
      "A case and checklist model exists in the backend. This demonstration shows synthetic cases only and is not connected to it.",
    state: "demo_only",
  },
  {
    id: "DEMO-CMP-AML",
    name: "AML screening",
    boundary:
      "Subject screening and rescreening using a deterministic test stub. No live screening provider is integrated. This is screening, not transaction monitoring.",
    state: "demo_only",
  },
  {
    id: "DEMO-CMP-EDD",
    name: "EDD / review",
    boundary:
      "Review attention is derived from KYC and AML states. A dedicated enhanced due diligence workflow is not implemented.",
    state: "not_implemented",
  },
];

// ---------------------------------------------------------------------------
// Feature availability
// ---------------------------------------------------------------------------

/**
 * Feature availability by class, mirroring the three distinct classes of "locked" in root `CLAUDE.md` §3 and Doc 00
 * v1.6 §1.D. A capability appearing here is not available; a flag or an approval status is never implied.
 */
export const FEATURE_AVAILABILITY: readonly CapabilityEntry[] = [
  {
    id: "DEMO-FEA-MODELC",
    name: "Money Broking Spot internal client-to-client matching",
    boundary: "No activation path in any environment. Money Broking Spot is external liquidity-provider routing only.",
    state: "prohibited",
  },
  {
    id: "DEMO-FEA-PRINCIPAL",
    name: "Principal dealing, proprietary market making, AIX principal liquidity",
    boundary: "No activation path in any environment.",
    state: "prohibited",
  },
  {
    id: "DEMO-FEA-EXCHANGE",
    name: "AIX Exchange (securities domain)",
    boundary: "Build-authorised for controlled testing. Never reachable from a Money Broking module.",
    state: "production_gated",
  },
  {
    id: "DEMO-FEA-RWA",
    name: "AIX RWA securities capabilities",
    boundary: "Build-authorised for controlled testing. Production activation fails closed.",
    state: "production_gated",
  },
  {
    id: "DEMO-FEA-PAY",
    name: "AIX Pay beyond the baseline, and Model B routing",
    boundary: "Build-authorised for controlled testing. Production activation fails closed.",
    state: "production_gated",
  },
  {
    id: "DEMO-FEA-OUT",
    name: "Derivatives, margin and leverage, lending, staking and yield, self-custody",
    boundary: "Outside the approved scope. Not built.",
    state: "out_of_scope",
  },
];

// ---------------------------------------------------------------------------
// Risk and audit capability boundaries
// ---------------------------------------------------------------------------

export const RISK_AUDIT_BOUNDARIES: readonly CapabilityEntry[] = [
  {
    id: "DEMO-RSK-TM",
    name: "Transaction monitoring",
    boundary: "Not implemented in the current backend. AML screening re-screens subjects against lists; it does not analyse transactions.",
    state: "not_implemented",
  },
  {
    id: "DEMO-RSK-SCORE",
    name: "Client risk and compliance scoring",
    boundary: "No score is displayed. None is invented for this demonstration.",
    state: "not_established",
  },
  {
    id: "DEMO-RSK-AUDIT",
    name: "Audit / Sensitive Access page",
    boundary: "The Administration page for audit and sensitive access is not built. No audit evidence is displayed here.",
    state: "not_implemented",
  },
];
