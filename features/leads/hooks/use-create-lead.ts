import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/constants/query-keys";
import { createLead } from "@/services/leads.service";

export function useCreateLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createLead,
    onSuccess: (lead) => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.overview });
      toast.success(`Lead created — ${lead.displayId}`);
    },
    onError: () => toast.error("Couldn't create lead. Try again."),
  });
}
