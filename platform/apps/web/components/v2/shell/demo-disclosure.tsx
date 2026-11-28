import { FlaskConical } from "lucide-react";

/**
 * Persistent demonstration disclosure. Rendered by the shell on every V2 page, never dismissible.
 *
 * It states what the V2 UI is NOT, in plain terms: no real sign-in, no real accounts, no live financial capability.
 * A short variant is shown on narrow screens so the sticky header block stays compact; both carry the same meaning.
 * Server-renderable: no state, no hook.
 */
export function DemoDisclosure() {
  return (
    <div
      role="note"
      aria-label="Demonstration notice"
      data-slot="demo-disclosure"
      className="flex items-start gap-2 border-b border-(--v2-warning-border) bg-(--v2-warning-bg) px-4 py-1.5 text-xs leading-5 text-(--v2-warning-fg) md:px-6 xl:px-8"
    >
      <FlaskConical aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      <p>
        <strong className="font-semibold">Demonstration.</strong>{" "}
        <span className="sm:hidden">Synthetic data. No real sign-in, accounts or financial services.</span>
        <span className="hidden sm:inline">
          Synthetic data only. No real sign-in, no real accounts, and no live financial capability. Workspace switching is
          navigation, not access control.
        </span>
      </p>
    </div>
  );
}
