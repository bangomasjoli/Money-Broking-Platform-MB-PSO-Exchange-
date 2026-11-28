import { CapabilityKey, CapabilityList } from "@/components/v2/dashboard/capability-list";
import { DashboardSection } from "@/components/v2/dashboard/dashboard-section";
import { PageHeader } from "@/components/v2/dashboard/page-header";
import { StatusBadge } from "@/components/v2/dashboard/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/v2/ui/table";
import { countWhere, pluralise } from "@/lib/v2/derive";
import {
  CHECKER_ROSTER_DEPENDENCIES,
  COMPLIANCE_AREAS,
  CONTROL_DEPENDENCIES,
  CONTROL_FINDINGS,
  FEATURE_AVAILABILITY,
  FINDING_SEVERITIES,
  FINDING_STATES,
  FINDINGS_SOURCE,
  RISK_AUDIT_BOUNDARIES,
} from "@/lib/v2/fixtures/admin";

/**
 * Administration workspace overview (`/v2/admin`). A Server Component.
 *
 * Hierarchy for compliance and governance: the controls the approval flow depends on come first (they are what is
 * currently NOT established), then the recorded finding states, then compliance areas, risk and audit boundaries and
 * feature availability.
 *
 * Truthfulness rules this page keeps: the finding states are RECORDED values from `docs/OPEN_FINDINGS.md` at the
 * baseline, labelled as such, never presented as live; approval policies, role provisioning and the checker roster are
 * shown as not established; AML is called screening (a deterministic test stub), never transaction monitoring; no
 * compliance score, regulatory approval or audit evidence is shown, because none is established.
 */
export function AdminDashboard() {
  const open = countWhere(CONTROL_FINDINGS, (f) => f.state === "open");
  const closed = CONTROL_FINDINGS.length - open;
  const notEstablished = countWhere(CONTROL_DEPENDENCIES, (d) => d.state.tone === "warning");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Compliance and controls overview"
        description="Control status, governance dependencies and capability boundaries. Recorded governance facts are labelled as recorded; nothing here is a live reading or an approval."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <DashboardSection
          title="Control status"
          description={`${notEstablished} of ${CONTROL_DEPENDENCIES.length} approval-flow prerequisites are not established, so every approval request fails closed.`}
          provenance="Recorded state"
          className="xl:col-span-2"
        >
          <ul aria-label="Approval-flow prerequisites" className="divide-y divide-border">
            {CONTROL_DEPENDENCIES.map((dep) => (
              <li key={dep.id} className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{dep.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{dep.detail}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Tracked under <span className="font-mono">{dep.trackedUnder}</span>
                  </p>
                </div>
                <StatusBadge status={dep.state} className="sm:mt-0.5" />
              </li>
            ))}
          </ul>
        </DashboardSection>

        <DashboardSection
          title="Checker roster dependencies"
          description="What must exist, separately authorised and independently reviewed, before approvals can be operated."
          provenance="Recorded requirements"
        >
          <ol aria-label="Checker roster dependencies" className="list-decimal space-y-2 pl-5 text-sm text-foreground marker:text-muted-foreground">
            {CHECKER_ROSTER_DEPENDENCIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </DashboardSection>
      </div>

      <DashboardSection
        title="Control findings"
        description={`${CONTROL_FINDINGS.length} tracked here: ${open} open, ${closed} closed. A closure is scoped; read the scope column.`}
        provenance="Recorded state"
      >
        <Table label="Control findings">
          <TableHeader>
            <TableRow>
              <TableHead>Finding</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="hidden lg:table-cell">Recorded scope</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CONTROL_FINDINGS.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="align-top">
                  <span className="block font-mono text-xs font-medium text-foreground">{f.id}</span>
                  <span className="block text-sm text-muted-foreground">{f.area}</span>
                  <span className="mt-1 block text-sm text-foreground lg:hidden">{f.scope}</span>
                </TableCell>
                <TableCell className="align-top">
                  <StatusBadge status={FINDING_SEVERITIES[f.severity]} />
                </TableCell>
                <TableCell className="align-top">
                  <StatusBadge status={FINDING_STATES[f.state]} />
                </TableCell>
                <TableCell className="hidden max-w-xl align-top whitespace-normal text-foreground lg:table-cell">{f.scope}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-3 text-xs text-muted-foreground">
          Source: <span className="font-mono">{FINDINGS_SOURCE.document}</span> at baseline{" "}
          <span className="font-mono">{FINDINGS_SOURCE.baseline}</span>. A recorded state, not a live reading; it is not
          refreshed by this page.
        </p>
      </DashboardSection>

      <div className="grid gap-6 xl:grid-cols-2">
        <DashboardSection
          title="Compliance overview"
          description="Compliance areas and what each actually is today. No score or rating is shown."
          provenance="Synthetic data"
        >
          <CapabilityList entries={COMPLIANCE_AREAS} label="Compliance areas" />
          <CapabilityKey entries={COMPLIANCE_AREAS} />
        </DashboardSection>

        <DashboardSection
          title="Risk and audit boundaries"
          description="Capabilities this workspace cannot show yet."
        >
          <CapabilityList entries={RISK_AUDIT_BOUNDARIES} label="Risk and audit capability boundaries" />
          <CapabilityKey entries={RISK_AUDIT_BOUNDARIES} />
        </DashboardSection>
      </div>

      <DashboardSection
        title="Feature availability"
        description={`${pluralise(FEATURE_AVAILABILITY.length, "capability class", "capability classes")}. A capability listed here is not available; no flag or approval is implied.`}
      >
        <CapabilityList entries={FEATURE_AVAILABILITY} label="Feature availability by class" />
        <CapabilityKey entries={FEATURE_AVAILABILITY} />
      </DashboardSection>
    </div>
  );
}
