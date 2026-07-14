import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/constants/query-keys";
import { fetchLead, fetchLeadActivities } from "@/services/leads.service";

export function useLead(id: string) {
  return useQuery({
    queryKey: queryKeys.leads.detail(id),
    queryFn: () => fetchLead(id),
    enabled: !!id,
  });
}

export function useLeadActivities(id: string) {
  return useQuery({
    queryKey: queryKeys.leads.activities(id),
    queryFn: () => fetchLeadActivities(id),
    enabled: !!id,
  });
}
