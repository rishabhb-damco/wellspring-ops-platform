import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/constants/query-keys";
import { updateLeadStage } from "@/services/leads.service";
import type { PipelineStageId } from "@/types/domain";
import { stageMeta } from "@/constants/pipeline-stages";

export function useUpdateLeadStage(leadId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ stage, lostReason }: { stage: PipelineStageId; lostReason?: string }) =>
      updateLeadStage(leadId, stage, lostReason),
    onSuccess: (lead) => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.overview });
      toast.success(`${lead.name} moved to ${stageMeta(lead.stage).label}`);
    },
    onError: () => toast.error("Couldn't update stage. Try again."),
  });
}

/** Generic variant for surfaces (e.g. the Kanban board) that move different leads dynamically. */
export function useMoveLeadStage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ leadId, stage, lostReason }: { leadId: string; stage: PipelineStageId; lostReason?: string }) =>
      updateLeadStage(leadId, stage, lostReason),
    onSuccess: (lead) => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.overview });
      toast.success(`${lead.name} moved to ${stageMeta(lead.stage).label}`);
    },
    onError: () => toast.error("Couldn't update stage. Try again."),
  });
}
