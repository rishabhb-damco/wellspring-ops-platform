"use client";

import { toast } from "sonner";
import { Download, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { LeaderboardBars } from "@/components/charts/leaderboard-bars";
import { useExecutiveOverview } from "@/features/dashboard/hooks/use-dashboard";
import { Users, Percent, CalendarCheck, Briefcase } from "lucide-react";

const BUBBLES = [
  { label: "Troy", value: 22, top: "30%", left: "18%", size: 78, tone: "brand" },
  { label: "Clinton Twp", value: 14, top: "60%", left: "45%", size: 62, tone: "brand" },
  { label: "Rochester", value: 6, top: "18%", left: "68%", size: 40, tone: "info" },
  { label: "Sterling Hts", value: 4, top: "72%", left: "12%", size: 34, tone: "info" },
];

const BOTTLENECKS = [
  { title: "Consult Scheduled wait time up", detail: "4.2 days avg, from 2.1 days last month", tone: "danger" as const },
  { title: "ADHD Testing waitlist at capacity", detail: "4 qualified leads waiting more than 2 weeks", tone: "warning" as const },
  { title: "HAP insurance status unresolved", detail: "Affecting ~26% of lost leads · 3 weeks open", tone: "warning" as const },
];

export default function ExecutivePage() {
  const { data, isLoading, isError, refetch } = useExecutiveOverview();

  if (isError) {
    return <ErrorState onRetry={() => refetch()} />;
  }

  if (isLoading || !data) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div>
      <PageHeader
        title="Executive Overview"
        subtitle="Q2 2026 · Troy & Clinton Township"
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast.info("Board export isn't wired to a backend in this MVP build.")}
          >
            <Download className="h-4 w-4" /> Board Export
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <KpiCard label="Active Pipeline" value={data.kpis.activeLeads} icon={Briefcase} tone="brand" />
        <KpiCard label="Overall Conversion" value={`${data.kpis.conversionRate}%`} icon={Percent} tone="success" />
        <KpiCard label="Team Scheduling Rate" value={`${data.kpis.schedulingRate}%`} icon={CalendarCheck} tone="info" delta={{ label: "Best in 6mo", direction: "up" }} />
        <KpiCard label="Total Leads (period)" value={data.kpis.totalLeads} icon={Users} tone="brand" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
          </CardHeader>
          <div className="p-4">
            <LeaderboardBars
              max={100}
              rows={data.staffWorkload
                .map((w, i) => ({
                  label: w.staff.name,
                  value: w.schedulingRate,
                  suffix: "%",
                  avatarName: w.staff.name,
                  avatarColor: w.staff.color,
                  rank: i + 1,
                }))
                .sort((a, b) => b.value - a.value)}
            />
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Forecast — Next Quarter</CardTitle>
          </CardHeader>
          <div className="p-4">
            <div className="flex items-end gap-3 h-24">
              {data.forecast.map((f) => {
                const max = Math.max(...data.forecast.map((x) => x.value));
                return (
                  <div key={f.label} className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className={`w-full rounded-t ${f.projected ? "bg-info/40 border border-dashed border-info" : "bg-info/70"}`}
                      style={{ height: `${(f.value / max) * 80}px` }}
                    />
                    <span className="text-[10.5px] text-ink-faint">{f.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11.5px] text-ink-faint mt-3">
              Projected 43 leads / ~27 scheduled in Sep, based on current DSA + Regional Search trajectory.
            </p>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Service Area Performance</CardTitle>
          </CardHeader>
          <div className="p-4">
            <div className="relative h-64 rounded-md bg-gradient-to-b from-surface-2 to-surface overflow-hidden">
              {BUBBLES.map((b) => (
                <div
                  key={b.label}
                  className="absolute flex flex-col items-center gap-1"
                  style={{ top: b.top, left: b.left }}
                >
                  <div
                    className={`rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-surface ${
                      b.tone === "brand" ? "bg-brand" : "bg-info"
                    }`}
                    style={{ width: b.size, height: b.size }}
                  >
                    {b.value}
                  </div>
                  <span className="text-[10.5px] font-semibold text-ink-soft whitespace-nowrap">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Operational Bottlenecks</CardTitle>
          </CardHeader>
          <div className="p-4 flex flex-col gap-3">
            {BOTTLENECKS.map((b) => (
              <div key={b.title} className="flex gap-2.5">
                <AlertTriangle className={`h-4 w-4 shrink-0 mt-0.5 ${b.tone === "danger" ? "text-danger" : "text-warning"}`} />
                <div>
                  <p className="text-[12.6px] font-semibold">{b.title}</p>
                  <p className="text-[11px] text-ink-faint">{b.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
