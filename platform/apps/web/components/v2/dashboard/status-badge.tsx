import { CircleCheck, CircleDashed, Info, Minus, OctagonAlert, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatusTone, StatusValue } from "@/lib/v2/types";

/**
 * Shared status component. Colour is never the only signal: every tone has its own icon AND the label is always visible
 * text (WCAG 1.4.1). Shape is a 6px-radius rectangle, not a pill (the design foundation rejects pill-everywhere).
 * Tone colours come from the scoped V2 tokens (`--v2-<tone>-fg|bg|border`), so they follow the V2 light/dark theme.
 */
const TONE_STYLES: Record<StatusTone, string> = {
  success: "border-(--v2-success-border) bg-(--v2-success-bg) text-(--v2-success-fg)",
  warning: "border-(--v2-warning-border) bg-(--v2-warning-bg) text-(--v2-warning-fg)",
  danger: "border-(--v2-danger-border) bg-(--v2-danger-bg) text-(--v2-danger-fg)",
  info: "border-(--v2-info-border) bg-(--v2-info-bg) text-(--v2-info-fg)",
  neutral: "border-(--v2-neutral-border) bg-(--v2-neutral-bg) text-(--v2-neutral-fg)",
  planned: "border-(--v2-planned-border) bg-(--v2-planned-bg) text-(--v2-planned-fg)",
};

const TONE_ICONS: Record<StatusTone, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: OctagonAlert,
  info: Info,
  neutral: Minus,
  planned: CircleDashed,
};

export function StatusBadge({ status, className }: { status: StatusValue; className?: string }) {
  const Icon = TONE_ICONS[status.tone];
  return (
    <span
      data-slot="status-badge"
      data-tone={status.tone}
      className={cn(
        "inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-md border px-2 text-xs font-medium whitespace-nowrap [&>svg]:size-3.5 [&>svg]:shrink-0",
        TONE_STYLES[status.tone],
        className,
      )}
    >
      <Icon aria-hidden="true" />
      {status.label}
    </span>
  );
}
