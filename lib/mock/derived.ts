import { LEADS, ACCEPTED_CARRIER_LIST } from "@/lib/mock/leads";
import { TASKS } from "@/lib/mock/tasks";
import { STAFF } from "@/lib/mock/staff";
import type { FunnelStage, TrendPoint } from "@/types/domain";

const STAGE_ORDER = ["new", "attempted", "contacted", "scheduled", "completed", "converted"] as const;
const STAGE_LABELS: Record<string, string> = {
  new: "New",
  attempted: "Attempted",
  contacted: "Contacted",
  scheduled: "Scheduled",
  completed: "Completed",
  converted: "Converted",
};

export function computeFunnel(): FunnelStage[] {
  // Funnel is cumulative: a lead currently past a stage still counts as having passed through it.
  const rank: Record<string, number> = {
    new: 0, attempted: 1, contacted: 2, scheduled: 3, completed: 4, qualified: 5, converted: 6, lost: 6,
  };
  return STAGE_ORDER.map((stage, idx) => ({
    label: STAGE_LABELS[stage],
    count: LEADS.filter((l) => rank[l.stage] >= idx).length,
  }));
}

export function computeKpis() {
  const total = LEADS.length;
  const scheduledOrLater = LEADS.filter((l) =>
    ["scheduled", "completed", "qualified", "converted"].includes(l.stage)
  ).length;
  const converted = LEADS.filter((l) => l.stage === "converted").length;
  const lost = LEADS.filter((l) => l.stage === "lost").length;
  const lostInsurance = LEADS.filter((l) => l.stage === "lost" && l.lostReason === "Insurance").length;
  const schedulingRate = total ? Math.round((scheduledOrLater / total) * 1000) / 10 : 0;
  const conversionRate = total ? Math.round((converted / total) * 1000) / 10 : 0;
  const overdueTasks = TASKS.filter((t) => t.status === "overdue").length;
  return {
    totalLeads: total,
    scheduled: scheduledOrLater,
    schedulingRate,
    conversionRate,
    converted,
    lost,
    lostInsurancePct: lost ? Math.round((lostInsurance / lost) * 100) : 0,
    overdueTasks,
    activeLeads: LEADS.filter((l) => !["converted", "lost"].includes(l.stage)).length,
  };
}

export function computeSourceMix() {
  const total = LEADS.length;
  const counts: Record<string, number> = {};
  for (const l of LEADS) counts[l.referralChannel] = (counts[l.referralChannel] ?? 0) + 1;
  return Object.entries(counts)
    .map(([label, count]) => ({ label, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count);
}

export function computeInsuranceMix() {
  const total = LEADS.length;
  const accepted = LEADS.filter((l) => ACCEPTED_CARRIER_LIST.includes(l.insurance.carrier)).length;
  const declined = LEADS.filter((l) => !ACCEPTED_CARRIER_LIST.includes(l.insurance.carrier)).length;
  return [
    { label: "Accepted carriers", count: accepted, pct: Math.round((accepted / total) * 100) },
    { label: "Medicaid / HAP", count: declined, pct: Math.round((declined / total) * 100) },
  ];
}

export function computeReferralPerformance() {
  const bySource = computeSourceMix();
  return bySource.map((s) => {
    const leadsForSource = LEADS.filter((l) => l.referralChannel === s.label);
    const scheduled = leadsForSource.filter((l) =>
      ["scheduled", "completed", "qualified", "converted"].includes(l.stage)
    ).length;
    return {
      label: s.label,
      leads: leadsForSource.length,
      schedulingRate: leadsForSource.length ? Math.round((scheduled / leadsForSource.length) * 100) : 0,
    };
  });
}

export function computeStaffWorkload() {
  return STAFF.filter((s) => s.role === "Intake Coordinator" || s.role === "Manager").map((s) => {
    const owned = LEADS.filter((l) => l.ownerId === s.id && !["converted", "lost"].includes(l.stage)).length;
    const scheduled = LEADS.filter(
      (l) => l.ownerId === s.id && ["scheduled", "completed", "qualified", "converted"].includes(l.stage)
    ).length;
    const total = LEADS.filter((l) => l.ownerId === s.id).length;
    return {
      staff: s,
      owned,
      schedulingRate: total ? Math.round((scheduled / total) * 100) : 0,
    };
  });
}

// 12-week trend — deterministic shape (no randomness, so server/client render identically).
export const TREND_12W: TrendPoint[] = [
  { label: "Apr 20", leads: 21, scheduled: 9 },
  { label: "Apr 27", leads: 24, scheduled: 11 },
  { label: "May 4", leads: 19, scheduled: 10 },
  { label: "May 11", leads: 28, scheduled: 15 },
  { label: "May 18", leads: 25, scheduled: 13 },
  { label: "May 25", leads: 30, scheduled: 17 },
  { label: "Jun 1", leads: 27, scheduled: 16 },
  { label: "Jun 8", leads: 33, scheduled: 19 },
  { label: "Jun 15", leads: 31, scheduled: 20 },
  { label: "Jun 22", leads: 35, scheduled: 22 },
  { label: "Jun 29", leads: 34, scheduled: 23 },
  { label: "Jul 6", leads: LEADS.length, scheduled: computeKpis().scheduled },
];

export const FORECAST_NEXT_QUARTER = [
  { label: "Jul", value: 34, projected: false },
  { label: "Aug", value: 38, projected: true },
  { label: "Sep", value: 43, projected: true },
];
