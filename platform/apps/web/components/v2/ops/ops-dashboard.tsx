import { DashboardSection } from "@/components/v2/dashboard/dashboard-section";
import { PageHeader } from "@/components/v2/dashboard/page-header";
import { StatusBadge } from "@/components/v2/dashboard/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/v2/ui/table";
import { countWhere, formatAgeDays, maxOf, pluralise } from "@/lib/v2/derive";
import { CONTROL_DEPENDENCIES } from "@/lib/v2/fixtures/admin";
import {
  isOpenItem,
  OPS_ACTIVITY,
  OPS_ITEM_STATES,
  OPS_ITEMS,
  OPS_QUEUES,
  type OpsItem,
  type OpsQueueId,
} from "@/lib/v2/fixtures/ops";

const SYNTHETIC = "Synthetic data";

const QUEUE_NAME = Object.fromEntries(OPS_QUEUES.map((q) => [q.id, q.name])) as Record<OpsQueueId, string>;

/** Open items needing attention, oldest first. Derived: an item needs attention when its fixture carries a reason. */
function attentionItems(): OpsItem[] {
  return OPS_ITEMS.filter((i) => isOpenItem(i) && i.attention !== undefined).sort((a, b) => b.ageDays - a.ageDays);
}

/**
 * Operations workspace overview (`/v2/ops`). A Server Component; queue counts, the attention list and "oldest open"
 * are all derived from the typed fixtures in `lib/v2/fixtures/ops.ts`.
 *
 * Hierarchy for a person working queues: what needs attention first, then queue totals, then the work itself, then
 * recent activity. NOTHING here can be acted on: there is no approve, reject, assign or settle control, because no
 * approval, settlement or financial mutation is simulated and no operator access is implied.
 */
export function OpsDashboard() {
  const attention = attentionItems();
  const openItems = OPS_ITEMS.filter(isOpenItem);
  const makerChecker = OPS_ITEMS.filter((i) => i.queue === "maker_checker" && isOpenItem(i));
  const notEstablished = countWhere(CONTROL_DEPENDENCIES, (d) => d.state.tone === "warning");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Operational overview"
        description={`${pluralise(openItems.length, "open item")} across ${OPS_QUEUES.length} queues. This view reads queues; it cannot approve, reject or execute anything.`}
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <DashboardSection
          title="Needs attention"
          description={`${pluralise(attention.length, "item")} with a stated reason, oldest first.`}
          provenance={SYNTHETIC}
          className="xl:col-span-2"
        >
          <ul aria-label="Items needing attention" className="divide-y divide-border">
            {attention.map((item) => (
              <li key={item.id} className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.subject}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.attention}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {QUEUE_NAME[item.queue]} · <span className="tabular-nums">{formatAgeDays(item.ageDays)}</span> in queue
                  </p>
                </div>
                <StatusBadge status={OPS_ITEM_STATES[item.state]} className="sm:mt-0.5" />
              </li>
            ))}
          </ul>
        </DashboardSection>

        <DashboardSection
          title="Maker-checker queue"
          description={`${pluralise(makerChecker.length, "request")} recorded; none can be completed.`}
          provenance={SYNTHETIC}
        >
          <p className="text-sm text-foreground">
            Approval execution is not simulated. Requests can be recorded, but no approved checker roster exists, so no
            actor can approve or reject them.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {pluralise(notEstablished, "prerequisite")} not established — see the Administration workspace for approval
            policies, role provisioning and the checker roster.
          </p>
        </DashboardSection>
      </div>

      <DashboardSection title="Queues" description="Open work by queue, derived from the work items below." provenance={SYNTHETIC}>
        <Table label="Queue summary">
          <TableHeader>
            <TableRow>
              <TableHead>Queue</TableHead>
              <TableHead className="text-right">Open</TableHead>
              <TableHead className="hidden text-right lg:table-cell">New</TableHead>
              <TableHead className="hidden text-right lg:table-cell">In review</TableHead>
              <TableHead className="hidden text-right xl:table-cell">Awaiting client</TableHead>
              <TableHead className="hidden text-right xl:table-cell">Blocked</TableHead>
              <TableHead className="text-right">Oldest open</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {OPS_QUEUES.map((q) => {
              const items = OPS_ITEMS.filter((i) => i.queue === q.id && isOpenItem(i));
              const n = (state: OpsItem["state"]) => countWhere(items, (i) => i.state === state);
              return (
                <TableRow key={q.id}>
                  <TableCell>
                    <span className="block font-medium text-foreground">{q.name}</span>
                    <span className="block text-xs text-muted-foreground">{q.scope}</span>
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">{items.length}</TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">{n("new")}</TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">{n("in_review")}</TableCell>
                  <TableCell className="hidden text-right tabular-nums xl:table-cell">{n("awaiting_client")}</TableCell>
                  <TableCell className="hidden text-right tabular-nums xl:table-cell">{n("blocked")}</TableCell>
                  <TableCell className="text-right whitespace-nowrap tabular-nums">
                    {formatAgeDays(maxOf(items, (i) => i.ageDays))}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </DashboardSection>

      <DashboardSection title="Open work items" description="Items awaiting action, grouped by queue." provenance={SYNTHETIC}>
        <Table label="Open work items">
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead className="hidden xl:table-cell">Queue</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Age</TableHead>
              <TableHead className="hidden lg:table-cell">Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {OPS_QUEUES.flatMap((q) =>
              openItems
                .filter((i) => i.queue === q.id)
                .sort((a, b) => b.ageDays - a.ageDays)
                .map((i) => (
                  <TableRow key={i.id}>
                    <TableCell>
                      <span className="block font-medium text-foreground">{i.subject}</span>
                      <span className="block font-mono text-xs text-muted-foreground">{i.id}</span>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground xl:table-cell">{QUEUE_NAME[i.queue]}</TableCell>
                    <TableCell>
                      <StatusBadge status={OPS_ITEM_STATES[i.state]} />
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap tabular-nums">{formatAgeDays(i.ageDays)}</TableCell>
                    <TableCell className="hidden text-muted-foreground lg:table-cell">{i.assigneeRole}</TableCell>
                  </TableRow>
                )),
            )}
          </TableBody>
        </Table>
      </DashboardSection>

      <DashboardSection title="Illustrative recent activity" description="Recorded events for the demonstration." provenance={SYNTHETIC}>
        <Table label="Illustrative recent activity">
          <TableHeader>
            <TableRow>
              <TableHead className="hidden lg:table-cell">Date</TableHead>
              <TableHead>Event</TableHead>
              <TableHead className="hidden xl:table-cell">Queue</TableHead>
              <TableHead className="hidden lg:table-cell">Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {OPS_ACTIVITY.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="hidden whitespace-nowrap text-muted-foreground tabular-nums lg:table-cell">{a.date}</TableCell>
                <TableCell className="font-medium text-foreground">
                  {a.event}
                  <span className="block text-xs font-normal text-muted-foreground tabular-nums lg:hidden">{a.date}</span>
                </TableCell>
                <TableCell className="hidden text-muted-foreground xl:table-cell">{QUEUE_NAME[a.queue]}</TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">{a.actorRole}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DashboardSection>
    </div>
  );
}
