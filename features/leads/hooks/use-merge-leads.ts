import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/constants/query-keys";
import { mergeLeads } from "@/services/leads.service";

export function useMergeLeads() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ keepId, archiveId }: { keepId: string; archiveId: string }) =>
      mergeLeads(keepId, archiveId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      toast.success("Records merged");
    },
    onError: () => toast.error("Couldn't merge records."),
  });
}
