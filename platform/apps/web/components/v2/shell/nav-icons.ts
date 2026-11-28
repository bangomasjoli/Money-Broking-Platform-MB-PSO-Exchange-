import {
  Activity,
  Building2,
  ClipboardList,
  FileSearch,
  History,
  Inbox,
  LayoutDashboard,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { NavIconName, WorkspaceId } from "@/lib/v2/types";

/** One mark per workspace, used by the switcher. Generic glyphs — no AIX logo is approved or implied. */
export const WORKSPACE_ICONS: Readonly<Record<WorkspaceId, LucideIcon>> = {
  client: Building2,
  ops: ClipboardList,
  admin: ShieldCheck,
};

/** Resolves the plain-data icon names used by `lib/v2/navigation.ts` to Lucide components (client side only). */
export const NAV_ICONS: Readonly<Record<NavIconName, LucideIcon>> = {
  overview: LayoutDashboard,
  wallet: Wallet,
  organisation: Building2,
  verification: ShieldCheck,
  requests: Inbox,
  review: ClipboardList,
  approvals: ListChecks,
  audit: History,
  risk: ShieldAlert,
  monitoring: Activity,
  edd: FileSearch,
  roles: Users,
  configuration: SlidersHorizontal,
};
