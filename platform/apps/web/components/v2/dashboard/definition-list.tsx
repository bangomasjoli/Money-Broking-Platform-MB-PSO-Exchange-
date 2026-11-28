import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DefinitionItem {
  readonly term: string;
  readonly definition: ReactNode;
}

/** Term/definition pairs as a real `<dl>`: the right element for context facts such as organisation and account. */
export function DefinitionList({ items, className }: { items: readonly DefinitionItem[]; className?: string }) {
  return (
    <dl data-slot="definition-list" className={cn("grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {items.map((item) => (
        <div key={item.term} className="min-w-0">
          <dt className="text-xs font-medium text-muted-foreground">{item.term}</dt>
          <dd className="mt-1 text-sm break-words text-foreground">{item.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
