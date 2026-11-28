"use client";

import Link from "next/link";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/v2/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/v2/ui/sidebar";
import { WORKSPACE_ICONS } from "@/components/v2/shell/nav-icons";
import { WORKSPACES, WORKSPACE_ORDER } from "@/lib/v2/navigation";
import type { WorkspaceId } from "@/lib/v2/types";

/**
 * Workspace switcher — a DEMONSTRATION navigation control.
 *
 * It links between the three V2 landing routes. It is NOT authentication, NOT authorisation and NOT a role selector:
 * choosing a workspace signs nobody in and grants nothing. The menu says so in its own text. Items are real Next.js
 * links (`/v2/client`, `/v2/ops`, `/v2/admin`), so the menu works as ordinary navigation, with the current workspace
 * marked by `aria-current="page"`.
 */
export function WorkspaceSwitcher({ current }: { current: WorkspaceId }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const active = WORKSPACES[current];
  const ActiveIcon = WORKSPACE_ICONS[current];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              tooltip="Switch workspace"
              aria-label={`Current workspace: ${active.label}. Switch workspace`}
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ActiveIcon aria-hidden="true" />
              </span>
              <span className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{active.shortLabel}</span>
                <span className="truncate text-xs text-muted-foreground">{active.audience}</span>
              </span>
              <ChevronsUpDown aria-hidden="true" className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="start">
            <DropdownMenuLabel>Demonstration workspaces</DropdownMenuLabel>
            <DropdownMenuGroup>
              {WORKSPACE_ORDER.map((id) => {
                const ws = WORKSPACES[id];
                const isCurrent = id === current;
                return (
                  <DropdownMenuItem key={id} asChild>
                    <Link
                      href={ws.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                    >
                      <span className="grid flex-1 leading-tight">
                        <span className="font-medium">{ws.label}</span>
                        <span className="text-xs text-muted-foreground">{ws.audience}</span>
                      </span>
                      {isCurrent ? <Check aria-hidden="true" /> : null}
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="font-normal">
              Navigation only. Switching does not sign in or change any permission.
            </DropdownMenuLabel>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
