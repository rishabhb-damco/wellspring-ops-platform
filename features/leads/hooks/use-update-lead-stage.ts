import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/constants/query-keys";
import { updateLeadStage } from "@/services/leads.service";
import type { PipelineStageId } from "@/types/domain";
import { stageMeta } from "@/constants/pipeline-stages";

/**
 * Single hook for changing a lead's pipeline stage, used both by the Kanban board
 * (moving different leads) and Lead Detail (moving the lead currently open) — the
 * lead ID is a mutate-time argument rather than a hook-time argument so one hook
 * instance covers both call shapes without duplicating the mutation logic.
 */
export function useUpdateLeadStage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      leadId,
      stage,
      lostReason,
    }: {
      leadId: string;
      stage: PipelineStageId;
      lostReason?: string;
    }) => updateLeadStage(leadId, stage, lostReason),
    onSuccess: (lead) => {
      qc.invalidateQueries({ queryKey: queryKeys.leads.all });
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.overview });
      toast.success(`${lead.name} moved to ${stageMeta(lead.stage).label}`);
    },
    onError: () => toast.error("Couldn't update stage. Try again."),
  });
}
