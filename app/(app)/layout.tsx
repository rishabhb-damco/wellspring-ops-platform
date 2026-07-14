import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";

// All routes in this group are client-interactive dashboards backed by mock data —
// rendered per request rather than statically prerendered.
export const dynamic = "force-dynamic";

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
