import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";

// Forced dynamic (not statically prerendered) for two concrete reasons, not a blanket
// default: (1) /leads reads useSearchParams() to seed its search box from the topbar's
// ?q= deep link, which Next requires either this or a per-page Suspense boundary for;
// (2) every route here is 100% mock-client-data with nothing cacheable to prerender
// anyway, so there's no static-optimization upside being given up.
export const dynamic = "force-dynamic";

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
