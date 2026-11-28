import type { Metadata } from "next";
import { ClientDashboard } from "@/components/v2/client/client-dashboard";

export const metadata: Metadata = { title: "Client workspace" };

export default function V2ClientPage() {
  return <ClientDashboard />;
}
