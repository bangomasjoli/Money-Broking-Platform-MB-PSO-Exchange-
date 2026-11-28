import type { ReactNode } from "react";

/**
 * Consistent page header for every V2 page: ONE `<h1>`, a one-sentence purpose, and an optional meta row.
 * The shell's header bar carries the breadcrumb/workspace indicator and deliberately has no heading, so each page has
 * exactly one level-1 heading.
 */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  /** Optional meta row (e.g. organisation context chips). */
  children?: ReactNode;
}) {
  return (
    <div data-slot="page-header" className="flex flex-col gap-1.5">
      <h1 className="text-2xl leading-8 font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
      {children ? <div className="mt-1 flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  );
}
