"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, type LucideIcon } from "lucide-react";
import { NAV_ICONS } from "@/components/v2/shell/nav-icons";
import { WorkspaceSwitcher } from "@/components/v2/shell/workspace-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/v2/ui/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/v2/ui/tooltip";
import { isCurrentPage, type NavEntry, type WorkspaceDefinition } from "@/lib/v2/navigation";

/**
 * Adapted from the `app-sidebar` of the official `dashboard-01` block (shadcn/ui, MIT, © 2023 shadcn).
 *
 * The block's hard-coded demo data (`navMain`, `navClouds`, `documents`, "Acme Inc.", user avatar) and its
 * `href="#"` links are replaced by typed workspace navigation (`lib/v2/navigation.ts`). The block's `NavMain`,
 * `NavDocuments`, `NavSecondary` and `NavUser` are not carried over: they model features (quick-create, documents,
 * a signed-in user menu with billing and log out) that V2 neither has nor implies.
 */
export function AppSidebar({ workspace, pathname }: { workspace: WorkspaceDefinition; pathname: string }) {
  return (
    <Sidebar collapsible="icon" mobileLabel={`${workspace.label} navigation`}>
      <SidebarHeader>
        <WorkspaceSwitcher current={workspace.id} />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <nav aria-label={`${workspace.label} navigation`}>
          {workspace.groups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.entries.map((entry) => (
                    <NavRow key={entry.label} entry={entry} pathname={pathname} />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <nav aria-label="Existing portal">
          <SidebarMenu>
            <ExistingPortalLink workspace={workspace} />
          </SidebarMenu>
        </nav>
      </SidebarFooter>
    </Sidebar>
  );
}

function NavRow({ entry, pathname }: { entry: NavEntry; pathname: string }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const Icon = NAV_ICONS[entry.icon];

  if (entry.kind === "planned") {
    return (
      <SidebarMenuItem>
        <PlannedRow label={entry.label} Icon={Icon} />
      </SidebarMenuItem>
    );
  }

  const active = isCurrentPage(pathname, entry.href);
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={entry.label}>
        <Link
          href={entry.href}
          aria-current={active ? "page" : undefined}
          onClick={() => {
            if (isMobile) setOpenMobile(false);
          }}
        >
          <Icon aria-hidden="true" />
          <span>{entry.label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/** An explicit, labelled link to the existing portal for the same audience. V2 is not a cutover. */
function ExistingPortalLink({ workspace }: { workspace: WorkspaceDefinition }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const { label, href } = workspace.existingPortal;
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild tooltip={label}>
        <Link
          href={href}
          onClick={() => {
            if (isMobile) setOpenMobile(false);
          }}
        >
          <ArrowUpRight aria-hidden="true" />
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/**
 * A planned (not yet built) navigation entry. Clearly non-interactive: a plain `div`, not a link or a button, not
 * focusable, no hover affordance, no route. The destination page does not exist in V2-SHELL-01 and no placeholder page
 * is created for it.
 *
 * How "planned" is communicated, none of it by colour or opacity alone:
 * - Expanded rail and mobile drawer: the full governed label with a visible "Planned" tag stacked under it.
 * - Collapsed rail: the icon is drawn with a DASHED outline (an outline, so the icon stays aligned with the live links) (live links are solid) and carries a small clock badge, so
 *   the distinction is visible without hovering, which touch users cannot do. Pointer users also get a tooltip.
 * - Assistive technology: one text run, "<governed label> Planned, not yet available", present in every state (the
 *   collapsed rail clips it visually, it is not removed from the accessibility tree). The decorative icon and badge
 *   are `aria-hidden`.
 *
 * The tooltip follows the sidebar's own rule (see `SidebarMenuButton`): always controlled, open only in the collapsed
 * desktop rail, so no invisible Radix dismissable layer can ever sit above the mobile drawer and swallow Escape.
 * Nothing here is focusable, so the tooltip is pointer-only; keyboard users have no tab stop on a non-interactive row.
 */
function PlannedRow({ label, Icon }: { label: string; Icon: LucideIcon }) {
  const { isMobile, state } = useSidebar();
  const [tooltipOpen, setTooltipOpen] = React.useState(false);
  const tooltipEnabled = state === "collapsed" && !isMobile;

  return (
    <Tooltip open={tooltipEnabled && tooltipOpen} onOpenChange={setTooltipOpen}>
      <TooltipTrigger asChild>
        <div
          data-slot="nav-planned"
          className="relative flex min-h-9 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-sm text-muted-foreground group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:min-h-8 group-data-[collapsible=icon]:outline-1 group-data-[collapsible=icon]:-outline-offset-1 group-data-[collapsible=icon]:outline-dashed group-data-[collapsible=icon]:outline-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0"
        >
          <Icon aria-hidden="true" />
          {/* Label and tag stack, so the governed label is never truncated by the tag. */}
          <span className="min-w-0 flex-1 leading-snug group-data-[collapsible=icon]:sr-only">
            <span className="block">{label}</span>
            <span className="mt-0.5 inline-block rounded-sm border border-(--v2-planned-border) bg-(--v2-planned-bg) px-1.5 text-[11px] leading-4 font-medium text-(--v2-planned-fg)">
              Planned
            </span>
            <span className="sr-only">, not yet available</span>
          </span>
          <span
            data-slot="nav-planned-badge"
            aria-hidden="true"
            className="absolute right-px bottom-px hidden size-3 items-center justify-center rounded-full bg-sidebar text-muted-foreground group-data-[collapsible=icon]:flex"
          >
            <Clock className="size-3!" strokeWidth={2.5} />
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="right" align="center">
        {label} (planned, not yet available)
      </TooltipContent>
    </Tooltip>
  );
}
