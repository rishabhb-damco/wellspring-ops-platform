import type { PipelineStageId } from "@/types/domain";

export interface StageMeta {
  id: PipelineStageId;
  label: string;
  color: "info" | "brand" | "success" | "warning" | "danger" | "neutral";
}

export const PIPELINE_STAGES: StageMeta[] = [
  { id: "new", label: "New Lead", color: "info" },
  { id: "attempted", label: "Attempted Contact", color: "warning" },
  { id: "contacted", label: "Contacted", color: "brand" },
  { id: "scheduled", label: "Consult Scheduled", color: "brand" },
  { id: "completed", label: "Consult Completed", color: "info" },
  { id: "qualified", label: "Qualified", color: "success" },
  { id: "converted", label: "Converted", color: "success" },
  { id: "lost", label: "Lost", color: "danger" },
];

export function stageMeta(id: PipelineStageId): StageMeta {
  return PIPELINE_STAGES.find((s) => s.id === id) ?? PIPELINE_STAGES[0];
}
