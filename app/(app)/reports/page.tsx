"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FunnelBars } from "@/components/charts/funnel-bars";
import { LeaderboardBars } from "@/components/charts/leaderboard-bars";
import { DonutChart } from "@/components/charts/donut-chart";
import { TrendChart } from "@/components/charts/trend-chart";
import { useReportsOverview } from "@/features/dashboard/hooks/use-dashboard";
import { cn } from "@/lib/utils";

const REPORT_CHIPS = ["Conversion", "Referral Sources", "Insurance", "Provider Performance", "Weekly Trends"];

export default function ReportsPage() {
  const [active, setActive] = React.useState(REPORT_CHIPS[0]);
  const { data, isLoading } = useReportsOverview();

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Jun 14 – Jul 13, 2026"
        actions={
          <Button variant="secondary" size="sm">
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        }
      />

      <div className="flex flex-wrap gap-1.5 mb-4">
        {REPORT_CHIPS.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-xs font-semibold",
              active === c
                ? "border-brand bg-brand-soft text-brand-600"
                : "border-border-strong bg-surface text-ink-soft hover:bg-surface-2"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {isLoading || !data ? (
        <Skeleton className="h-96 w-full" />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
              </CardHeader>
              <div className="p-4">
                <FunnelBars data={data.funnel} />
              </div>
            </Card>
            <Card>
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
            <Card>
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
            <Card>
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
          <Card>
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
