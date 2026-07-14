import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/constants/query-keys";
import {
  fetchDashboardOverview,
  fetchExecutiveOverview,
  fetchReportsOverview,
} from "@/services/dashboard.service";

export function useDashboardOverview() {
  return useQuery({ queryKey: queryKeys.dashboard.overview, queryFn: fetchDashboardOverview });
}

export function useExecutiveOverview() {
  return useQuery({ queryKey: queryKeys.dashboard.executive, queryFn: fetchExecutiveOverview });
}

export function useReportsOverview() {
  return useQuery({ queryKey: queryKeys.dashboard.reports, queryFn: fetchReportsOverview });
}
