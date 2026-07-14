import { Badge } from "@/components/ui/badge";
import { stageMeta } from "@/constants/pipeline-stages";
import type { PipelineStageId, Priority } from "@/types/domain";

export function StageBadge({ stage }: { stage: PipelineStageId }) {
  const meta = stageMeta(stage);
  return <Badge variant={meta.color}>{meta.label}</Badge>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === "standard") return null;
  return (
    <Badge variant={priority === "urgent" ? "danger" : "warning"}>
      {priority === "urgent" ? "⚑ Urgent" : "High"}
    </Badge>
  );
}

export function InsuranceBadge({ carrier, eligible }: { carrier: string; eligible: boolean }) {
  return <Badge variant={eligible ? "success" : "danger"}>{carrier}</Badge>;
}
