import { useId, type ReactNode } from "react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/v2/ui/card";
import { cn } from "@/lib/utils";

/**
 * A titled dashboard section: a `<section>` landmark-by-heading wrapping a Card. The title is an `<h2>` and names the
 * section (`aria-labelledby`). `provenance` states where the content comes from ("Synthetic data", "Recorded state"),
 * so a reader can always tell a fixture from a recorded governance fact.
 *
 * Deliberately the SAME container for every section, but not the same CONTENT treatment: sections choose lists,
 * definition lists or tables according to what the information is, rather than putting every item in an identical card.
 */
export function DashboardSection({
  title,
  description,
  provenance,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  provenance?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} data-slot="dashboard-section" className={cn("min-w-0", className)}>
      <Card className="h-full">
        <CardHeader>
          <CardTitle id={headingId}>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
          {provenance || action ? (
            <CardAction className="flex items-center gap-2">
              {provenance ? <span className="text-xs whitespace-nowrap text-muted-foreground">{provenance}</span> : null}
              {action}
            </CardAction>
          ) : null}
        </CardHeader>
        <CardContent className="min-w-0">{children}</CardContent>
      </Card>
    </section>
  );
}
