"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { Users, CalendarCheck, AlertTriangle, Clock, Percent, DollarSign, Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { FunnelBars } from "@/components/charts/funnel-bars";
import { useDashboardOverview } from "@/features/dashboard/hooks/use-dashboard";
import { useTasks, useCompleteTask } from "@/features/tasks/hooks/use-tasks";
import { formatRelativeTime } from "@/lib/utils";
import { LEADS } from "@/lib/mock/leads";

const TrendChart = dynamic(() => import("@/components/charts/trend-chart").then((m) => m.TrendChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[200px] w-full" />,
});
const DonutChart = dynamic(() => import("@/components/charts/donut-chart").then((m) => m.DonutChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[110px] w-full" />,
});

const firstDuplicate = LEADS.find((l) => l.isDuplicateOf);

const SOURCE_COLORS: Record<string, string> = {
  "Google Ads": "var(--info)",
  Internal: "var(--brand)",
  Referral: "var(--success)",
  "Psychology Today": "var(--ink-faint)",
  "Organic Search": "#7c3aed",
};

export default function DashboardPage() {
  const { data, isLoading, isError, refetch } = useDashboardOverview();
  const { data: tasks } = useTasks();
  const completeTask = useCompleteTask();

  const todaysTasks = (tasks ?? []).filter((t) => t.status !== "completed").slice(0, 4);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Troy & Clinton Township · connected to live mock pipeline data"
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast.info("Export isn't wired to a backend in this MVP build.")}
          >
            <Download className="h-4 w-4" /> Export
          </Button>
        }
      />

      {isError && <ErrorState onRetry={() => refetch()} />}

      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-4">
            <KpiCard label="Total Leads" value={data.kpis.totalLeads} icon={Users} tone="info" delta={{ label: "Active pipeline", direction: "up" }} />
            <KpiCard label="Scheduled" value={data.kpis.scheduled} icon={CalendarCheck} tone="success" delta={{ label: `${data.kpis.schedulingRate}% rate`, direction: "up" }} />
            <KpiCard label="Conversion Rate" value={`${data.kpis.conversionRate}%`} icon={Percent} tone="brand" />
            <KpiCard label="Overdue Tasks" value={data.kpis.overdueTasks} icon={Clock} tone="warning" />
            <KpiCard label="Lost — Insurance" value={`${data.kpis.lostInsurancePct}%`} icon={AlertTriangle} tone="danger" />
            <KpiCard label="Active Pipeline" value={data.kpis.activeLeads} icon={DollarSign} tone="info" />
          </div>

          <div className="grid lg:grid-cols-3 gap-4 mb-4">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Lead & Scheduling Trend</CardTitle>
                <span className="text-[11px] text-ink-faint">Last 12 weeks</span>
              </CardHeader>
              <div className="p-4">
                <TrendChart data={data.trend} />
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Lead Source Mix</CardTitle>
              </CardHeader>
              <div className="p-4">
                <DonutChart
                  data={data.sourceMix.map((s) => ({
                    label: s.label,
                    pct: s.pct,
                    color: SOURCE_COLORS[s.label] ?? "var(--ink-faint)",
                  }))}
                />
              </div>
            </Card>
          </div>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
              <span className="text-[11px] text-ink-faint">New Lead → Converted</span>
            </CardHeader>
            <div className="p-4">
              <FunnelBars data={data.funnel} />
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Today&apos;s Tasks</CardTitle>
                <Link href="/tasks" className="text-xs text-brand-600 font-semibold">View all</Link>
              </CardHeader>
              <div className="p-3">
                {todaysTasks.length === 0 && (
                  <p className="text-xs text-ink-faint px-1 py-3">You&apos;re all caught up.</p>
                )}
                {todaysTasks.map((t) => (
                  <div key={t.id} className="flex items-center gap-2.5 py-2 border-b border-border last:border-0">
                    <button
                      className="h-4 w-4 rounded border border-border-strong shrink-0 hover:border-brand"
                      onClick={() => completeTask.mutate(t.id)}
                      aria-label="Complete task"
                    />
                    <div className="min-w-0">
                      <p className="text-[12.8px] font-semibold truncate">{t.title}</p>
                      <p className="text-[11px] text-ink-faint">{t.leadDisplayId ?? "Ops"}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <div className="p-3">
                {data.recentActivity.map((a) => (
                  <div key={a.id} className="py-2 border-b border-border last:border-0">
                    <p className="text-[12.8px] font-semibold">{a.headline}</p>
                    <p className="text-[11px] text-ink-faint">
                      {a.staffName} · {formatRelativeTime(a.occurredAt)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alerts</CardTitle>
              </CardHeader>
              <div className="p-3 flex flex-col gap-2.5">
                <div className="flex gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-danger shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12.6px] font-semibold">SLA breach — WS-10306</p>
                    <p className="text-[11px] text-ink-faint">No contact in 26 hours</p>
                  </div>
                </div>
                {firstDuplicate && (
                  <div className="flex gap-2.5">
                    <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12.6px] font-semibold">Possible duplicate detected</p>
                      <Link
                        href={`/leads/${firstDuplicate.id}/merge`}
                        className="text-[11px] text-brand-600 font-semibold hover:underline"
                      >
                        Review {firstDuplicate.displayId} merge →
                      </Link>
                    </div>
                  </div>
                )}
                <div className="flex gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-danger shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12.6px] font-semibold">Sync conflict — Google Sheets</p>
                    <p className="text-[11px] text-ink-faint">Insurance field edited in both places</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
