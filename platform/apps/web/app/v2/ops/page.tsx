import type { Metadata } from "next";
import { OpsDashboard } from "@/components/v2/ops/ops-dashboard";

export const metadata: Metadata = { title: "Operations workspace" };

export default function V2OpsPage() {
  return <OpsDashboard />;
}
