import { sleep } from "@/lib/utils";
import {
  computeFunnel,
  computeKpis,
  computeSourceMix,
  computeInsuranceMix,
  computeReferralPerformance,
  computeStaffWorkload,
  TREND_12W,
  FORECAST_NEXT_QUARTER,
} from "@/lib/mock/derived";
import { RECENT_ACTIVITY_FEED } from "@/lib/mock/activities";
import { STAFF } from "@/lib/mock/staff";

export async function fetchDashboardOverview() {
  await sleep(260);
  return {
    kpis: computeKpis(),
    funnel: computeFunnel(),
    sourceMix: computeSourceMix(),
    trend: TREND_12W,
    recentActivity: RECENT_ACTIVITY_FEED,
  };
}

export async function fetchExecutiveOverview() {
  await sleep(300);
  return {
    kpis: computeKpis(),
    staffWorkload: computeStaffWorkload(),
    forecast: FORECAST_NEXT_QUARTER,
    providers: STAFF.filter((s) => s.role === "Provider"),
  };
}

export async function fetchReportsOverview() {
  await sleep(280);
  return {
    funnel: computeFunnel(),
    referralPerformance: computeReferralPerformance(),
    insuranceMix: computeInsuranceMix(),
    trend: TREND_12W,
  };
}
