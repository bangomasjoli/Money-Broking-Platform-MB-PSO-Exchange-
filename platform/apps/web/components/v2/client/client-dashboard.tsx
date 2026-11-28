import { CapabilityKey, CapabilityList } from "@/components/v2/dashboard/capability-list";
import { DashboardSection } from "@/components/v2/dashboard/dashboard-section";
import { DefinitionList } from "@/components/v2/dashboard/definition-list";
import { PageHeader } from "@/components/v2/dashboard/page-header";
import { StatusBadge } from "@/components/v2/dashboard/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/v2/ui/table";
import { countWhere, pluralise } from "@/lib/v2/derive";
import {
  CLIENT_ACTIVITY,
  CLIENT_NOT_OFFERED,
  CLIENT_ORGANISATION,
  CLIENT_SERVICES,
  DESTINATION_STATES,
  isOutstandingRequirement,
  PAYOUT_DESTINATIONS,
  VERIFICATION_CASE_REFERENCE,
  VERIFICATION_STATES,
  VERIFICATION_STEPS,
} from "@/lib/v2/fixtures/client";
import { status } from "@/lib/v2/types";

const SYNTHETIC = "Synthetic data";

/**
 * Client workspace overview (`/v2/client`). A Server Component: no state, no effect, no network. Every count below is
 * derived from the typed fixtures in `lib/v2/fixtures/client.ts`.
 *
 * Information hierarchy for an institutional client: who the account is, what the client still owes (action first),
 * where payouts may go, what services exist and their limits, recent activity, and the product boundaries. No balance,
 * P&L, return, funding or transaction history is shown or implied.
 */
export function ClientDashboard() {
  const verified = countWhere(VERIFICATION_STEPS, (s) => s.state === "verified");
  const actionRequired = countWhere(VERIFICATION_STEPS, (s) => s.state === "requested");
  const notRequested = countWhere(VERIFICATION_STEPS, (s) => s.state === "not_started");
  const outstanding = countWhere(VERIFICATION_STEPS, isOutstandingRequirement);

  const approved = countWhere(PAYOUT_DESTINATIONS, (d) => d.state === "approved");
  const pendingApproval = PAYOUT_DESTINATIONS.length - approved;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Client workspace overview"
        description="Organisation context, verification progress and product boundaries for a synthetic institutional client."
      />

      <DashboardSection title="Organisation and account" provenance={SYNTHETIC}>
        <DefinitionList
          items={[
            { term: "Organisation", definition: CLIENT_ORGANISATION.name },
            { term: "Organisation reference", definition: CLIENT_ORGANISATION.reference },
            { term: "Client type", definition: CLIENT_ORGANISATION.clientType },
            { term: "Account reference", definition: CLIENT_ORGANISATION.accountReference },
            { term: "Account state", definition: <StatusBadge status={CLIENT_ORGANISATION.accountState} /> },
            { term: "Funding", definition: CLIENT_ORGANISATION.fundingStatement },
          ]}
        />
      </DashboardSection>

      <div className="grid gap-6 xl:grid-cols-2">
        <DashboardSection
          title="Verification and outstanding requirements"
          description={`Case ${VERIFICATION_CASE_REFERENCE}. ${verified} of ${VERIFICATION_STEPS.length} steps verified; ${pluralise(outstanding, "requirement")} outstanding.`}
          provenance={SYNTHETIC}
        >
          <ol aria-label="Verification steps" className="divide-y divide-border">
            {VERIFICATION_STEPS.map((step) => (
              <li
                key={step.id}
                className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{step.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{step.detail}</p>
                </div>
                <StatusBadge status={VERIFICATION_STATES[step.state]} className="sm:mt-0.5" />
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted-foreground">
            {pluralise(actionRequired, "step")} need action from the client; {pluralise(notRequested, "step")} not yet requested.
          </p>
        </DashboardSection>

        <DashboardSection
          title="Wallet and payout destinations"
          description={`${approved} of ${PAYOUT_DESTINATIONS.length} destinations approved; ${pendingApproval} awaiting review or approval. Approval does not enable any payout.`}
          provenance={SYNTHETIC}
        >
          <Table label="Payout destinations">
            <TableHeader>
              <TableRow>
                <TableHead>Destination</TableHead>
                <TableHead>State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PAYOUT_DESTINATIONS.map((d) => (
                <TableRow key={d.id}>
                  <TableCell>
                    <span className="block font-medium text-foreground">{d.label}</span>
                    <span className="block text-xs text-muted-foreground">
                      {d.network} · <span className="font-mono">{d.reference}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={DESTINATION_STATES[d.state]} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="mt-4 text-xs text-muted-foreground">
            Destinations are shown for review status only. No payout is enabled and no destination is usable in this
            demonstration.
          </p>
        </DashboardSection>
      </div>

      <DashboardSection
        title="Services and availability"
        description="What this account can and cannot use. No service is operating in this demonstration."
      >
        <CapabilityList entries={CLIENT_SERVICES} label="Services and their availability" />
        <CapabilityKey entries={CLIENT_SERVICES} />
      </DashboardSection>

      <DashboardSection title="Illustrative activity" description="Account events for the demonstration. No amounts are shown." provenance={SYNTHETIC}>
        <Table label="Illustrative account activity">
          <TableHeader>
            <TableRow>
              <TableHead className="hidden lg:table-cell">Date</TableHead>
              <TableHead>Event</TableHead>
              <TableHead className="hidden xl:table-cell">Area</TableHead>
              <TableHead>State</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CLIENT_ACTIVITY.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="hidden whitespace-nowrap text-muted-foreground tabular-nums lg:table-cell">{a.date}</TableCell>
                <TableCell className="font-medium text-foreground">
                  {a.event}
                  {/* Narrow screens: the date sits under the event instead of taking a column of its own. */}
                  <span className="block text-xs font-normal text-muted-foreground tabular-nums lg:hidden">{a.date}</span>
                </TableCell>
                <TableCell className="hidden text-muted-foreground xl:table-cell">{a.area}</TableCell>
                <TableCell>
                  <StatusBadge status={a.state} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DashboardSection>

      <DashboardSection
        title="Product capability boundaries"
        description="Capabilities outside the approved product scope. They are not built and not offered."
      >
        <ul aria-label="Capabilities not offered" className="grid gap-x-6 gap-y-2 text-sm xl:grid-cols-2">
          {CLIENT_NOT_OFFERED.map((item) => (
            <li key={item} className="flex items-start justify-between gap-3 border-b border-border pb-2">
              <span className="text-foreground">{item}</span>
              <StatusBadge status={status("neutral", "Not offered")} />
            </li>
          ))}
        </ul>
      </DashboardSection>
    </div>
  );
}
