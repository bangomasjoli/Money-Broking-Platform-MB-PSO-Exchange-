import type { Metadata } from "next";
import { V2Root } from "@/components/v2/shell/v2-root";
import { V2Shell } from "@/components/v2/shell/v2-shell";
import "./v2-theme.css";

/**
 * AIX UI V2 route layout (V2-SHELL-01, parent programme AIX-UI-V2-001).
 *
 * A DEMONSTRATION. There is no authentication, session, API call or server action anywhere under /v2; every value
 * rendered is a synthetic fixture. Nothing here is production-ready, and nothing implies a licensed service or a
 * regulatory approval. This layout does not replace or redirect any legacy route (`/`, `/app/**`, `/ops/**`,
 * `/admin/**`): V2 is reached only by its own URL.
 *
 * The stylesheet imported below is scoped entirely to `.v2-root` (see v2-theme.css for why: Next does not unload a
 * layout-imported stylesheet on navigation). The root layout and `app/globals.css` are untouched.
 */
export const metadata: Metadata = {
  title: { default: "AIX V2 demonstration", template: "%s · AIX V2 demonstration" },
  description: "AIX UI V2 shell — synthetic demonstration data only. Not a live service.",
  // A demonstration preview must not be indexed.
  robots: { index: false, follow: false },
};

export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return (
    <V2Root>
      <V2Shell>{children}</V2Shell>
    </V2Root>
  );
}
