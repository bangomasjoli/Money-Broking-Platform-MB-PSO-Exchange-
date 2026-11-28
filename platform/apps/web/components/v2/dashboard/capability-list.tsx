import { StatusBadge } from "@/components/v2/dashboard/status-badge";
import { CAPABILITY_KEY_ORDER, CAPABILITY_STATES, type CapabilityEntry, type CapabilityStateId } from "@/lib/v2/capabilities";

/**
 * Capability / availability rows: name, boundary statement, state. A list (not a grid of cards), because the
 * information is a set of statements about limits rather than a set of metrics.
 */
export function CapabilityList({ entries, label }: { entries: readonly CapabilityEntry[]; label: string }) {
  return (
    <ul aria-label={label} data-slot="capability-list" className="divide-y divide-border">
      {entries.map((entry) => (
        <li key={entry.id} className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">{entry.name}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{entry.boundary}</p>
          </div>
          <StatusBadge status={CAPABILITY_STATES[entry.state]} className="sm:mt-0.5" />
        </li>
      ))}
    </ul>
  );
}

/** Explains the state labels actually used on the page. Only states present in `entries` are listed. */
export function CapabilityKey({ entries }: { entries: readonly CapabilityEntry[] }) {
  const used = new Set<CapabilityStateId>(entries.map((e) => e.state));
  const ordered = CAPABILITY_KEY_ORDER.filter((id) => used.has(id));
  return (
    <details data-slot="capability-key" className="mt-4 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm">
      <summary className="cursor-pointer rounded-sm text-xs font-medium text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
        What these labels mean
      </summary>
      <dl className="mt-2 grid gap-2">
        {ordered.map((id) => (
          <div key={id} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-3">
            <dt>
              <StatusBadge status={CAPABILITY_STATES[id]} />
            </dt>
            <dd className="text-muted-foreground">{CAPABILITY_STATES[id].meaning}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
