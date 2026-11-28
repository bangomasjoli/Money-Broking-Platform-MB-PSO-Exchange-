"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AppSidebar } from "@/components/v2/shell/app-sidebar";
import { DemoDisclosure } from "@/components/v2/shell/demo-disclosure";
import { SiteHeader } from "@/components/v2/shell/site-header";
import { SidebarInset, SidebarProvider } from "@/components/v2/ui/sidebar";
import { WORKSPACES, workspaceFromPathname } from "@/lib/v2/navigation";

/**
 * The single reusable V2 application shell. All three workspaces render through this one component: the sidebar
 * mechanics, header, disclosure and main region are identical; only the typed navigation data differs.
 *
 * Mounted ONCE, by `app/v2/layout.tsx`, so switching workspace keeps the shell mounted (sidebar collapse state and the
 * scoped theme survive a switch). The active workspace is derived from the pathname; the pages themselves are Server
 * Components passed in as `children`, so only this shell and its interactive parts ship client JavaScript.
 *
 * Structure follows the official `dashboard-01` composition (SidebarProvider > AppSidebar + SidebarInset > SiteHeader +
 * content), with the V2 additions: a persistent demonstration disclosure, a skip link, and the header/`<main>` split
 * so landmarks are `banner` and `main`, not nested.
 */
export function V2Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const workspace = WORKSPACES[workspaceFromPathname(pathname) ?? "client"];
  const overview = workspace.groups.flatMap((g) => g.entries).find((e) => e.kind === "link" && e.href === workspace.href);

  return (
    <SidebarProvider>
      <a
        href="#v2-main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Skip to main content
      </a>
      <AppSidebar workspace={workspace} pathname={pathname} />
      <SidebarInset>
        <header className="sticky top-0 z-20">
          <DemoDisclosure />
          <SiteHeader workspace={workspace} pageLabel={overview?.label ?? "Overview"} />
        </header>
        <main id="v2-main" tabIndex={-1} className="flex-1 px-4 py-6 outline-none md:px-6 xl:px-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
