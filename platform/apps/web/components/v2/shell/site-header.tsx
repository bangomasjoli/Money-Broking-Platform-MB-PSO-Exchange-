"use client";

import { ThemeToggle } from "@/components/v2/shell/theme-toggle";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/v2/ui/breadcrumb";
import { Separator } from "@/components/v2/ui/separator";
import { SidebarTrigger } from "@/components/v2/ui/sidebar";
import type { WorkspaceDefinition } from "@/lib/v2/navigation";

/**
 * Adapted from the `site-header` of the official `dashboard-01` block (shadcn/ui, MIT, © 2023 shadcn): a fixed-height
 * bar with the sidebar trigger, a vertical separator and the page identity. The shell wraps this bar and the
 * demonstration disclosure in ONE `<header>` (banner landmark), so the disclosure is inside a landmark too.
 *
 * AIX V2: height is the governed 56px token (`--header-height`); the block's static "Documents" `<h1>` is replaced by a
 * breadcrumb that doubles as the CURRENT WORKSPACE indicator (the page's single `<h1>` lives in the page content, so
 * there is exactly one per page); a scoped theme toggle is added.
 */
export function SiteHeader({ workspace, pageLabel }: { workspace: WorkspaceDefinition; pageLabel: string }) {
  return (
    <div
      data-slot="site-header"
      className="flex h-(--header-height) shrink-0 items-center gap-2 border-b border-border bg-card px-4 md:px-6 xl:px-8"
    >
      <SidebarTrigger className="-ml-2" />
      <Separator orientation="vertical" className="mx-1 data-vertical:h-4 data-vertical:self-center" />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          <BreadcrumbItem className="min-w-0">
            <span className="truncate" data-slot="current-workspace">
              <span className="sm:hidden">{workspace.shortLabel}</span>
              <span className="hidden sm:inline">{workspace.label}</span>
            </span>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">{pageLabel}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <ThemeToggle />
    </div>
  );
}
