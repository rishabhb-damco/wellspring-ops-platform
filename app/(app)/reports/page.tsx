"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { FunnelBars } from "@/components/charts/funnel-bars";
import { LeaderboardBars } from "@/components/charts/leaderboard-bars";
import { useReportsOverview } from "@/features/dashboard/hooks/use-dashboard";
import { cn } from "@/lib/utils";

// Recharts is the single heaviest dependency any of these pages pull in — deferring
// it to its own chunk (loaded only once these components are actually about to
// render) keeps it off this route's initial JS payload.
const DonutChart = dynamic(() => import("@/components/charts/donut-chart").then((m) => m.DonutChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[110px] w-full" />,
});
const TrendChart = dynamic(() => import("@/components/charts/trend-chart").then((m) => m.TrendChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[200px] w-full" />,
});

const REPORT_SECTIONS = [
  { id: "conversion", label: "Conversion" },
  { id: "referral", label: "Referral Sources" },
  { id: "insurance", label: "Insurance" },
  { id: "provider", label: "Provider Performance" },
  { id: "trend", label: "Weekly Trends" },
];

export default function ReportsPage() {
  const [active, setActive] = React.useState(REPORT_SECTIONS[0].id);
  const { data, isLoading, isError, refetch } = useReportsOverview();

  const jumpTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Jun 14 – Jul 13, 2026"
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast.info("PDF export isn't wired to a backend in this MVP build.")}
          >
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        }
      />

      <div className="flex flex-wrap gap-1.5 mb-4">
        {REPORT_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => jumpTo(s.id)}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-xs font-semibold",
              active === s.id
                ? "border-brand bg-brand-soft text-brand-600"
                : "border-border-strong bg-surface text-ink-soft hover:bg-surface-2"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {isError && <ErrorState onRetry={() => refetch()} />}

      {isLoading && !isError && <Skeleton className="h-96 w-full" />}

      {data && (
        <div className="flex flex-col gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card id="conversion" className="scroll-mt-4">
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
              </CardHeader>
              <div className="p-4">
                <FunnelBars data={data.funnel} />
              </div>
            </Card>
            <Card id="referral" className="scroll-mt-4">
              <CardHeader>
                <CardTitle>Referral Source Performance</CardTitle>
              </CardHeader>
              <div className="p-4">
                <LeaderboardBars
                  max={100}
                  rows={data.referralPerformance.map((r) => ({
                    label: r.label,
                    value: r.schedulingRate,
                    suffix: "%",
                  }))}
                />
              </div>
            </Card>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Card id="insurance" className="scroll-mt-4">
              <CardHeader>
                <CardTitle>Insurance Mix</CardTitle>
              </CardHeader>
              <div className="p-4">
                <DonutChart
                  data={data.insuranceMix.map((m, i) => ({
                    label: m.label,
                    pct: m.pct,
                    color: i === 0 ? "var(--success)" : "var(--danger)",
                  }))}
                />
              </div>
            </Card>
            <Card id="provider" className="scroll-mt-4">
              <CardHeader>
                <CardTitle>Provider Performance</CardTitle>
              </CardHeader>
              <div className="p-4">
                <LeaderboardBars
                  max={100}
                  rows={[
                    { label: "Dr. Ahuja NP", value: 96, avatarName: "Dr. Lena Ahuja NP", avatarColor: "#059669" },
                    { label: "Dr. Reyes NP", value: 78, avatarName: "Dr. Miguel Reyes NP", avatarColor: "#7c3aed" },
                    { label: "K. Simmons LMFT", value: 68, avatarName: "Kelly Simmons LMFT", avatarColor: "#ca8a04" },
                  ]}
                />
              </div>
            </Card>
          </div>
          <Card id="trend" className="scroll-mt-4">
            <CardHeader>
              <CardTitle>Weekly Trend — Leads vs. Scheduling</CardTitle>
            </CardHeader>
            <div className="p-4">
              <TrendChart data={data.trend} />
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
