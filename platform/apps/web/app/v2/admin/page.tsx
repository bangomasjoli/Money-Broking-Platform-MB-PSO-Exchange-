import type { Metadata } from "next";
import { AdminDashboard } from "@/components/v2/admin/admin-dashboard";

export const metadata: Metadata = { title: "Administration workspace" };

export default function V2AdminPage() {
  return <AdminDashboard />;
}
