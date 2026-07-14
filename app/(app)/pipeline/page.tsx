"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { KanbanCard } from "@/features/leads/components/kanban-card";
import { useLeads } from "@/features/leads/hooks/use-leads";
import { useMoveLeadStage } from "@/features/leads/hooks/use-update-lead-stage";
import { PIPELINE_STAGES } from "@/constants/pipeline-stages";

export default function PipelineBoardPage() {
  const { data: leads, isLoading, isError, refetch } = useLeads();
  const moveStage = useMoveLeadStage();
  const router = useRouter();

  return (
    <div>
      <PageHeader
        title="Pipeline Board"
        subtitle={leads ? `${leads.length} total leads across ${PIPELINE_STAGES.length} stages` : "Loading…"}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => router.push("/leads")}>
              Table View
            </Button>
            <Button variant="secondary" size="sm" onClick={() => router.push("/calendar")}>
              Calendar View
            </Button>
            <Button size="sm" onClick={() => router.push("/leads/new")}>
              New Lead
            </Button>
          </>
        }
      />

      {isError && <ErrorState onRetry={() => refetch()} />}

      {isLoading && (
        <div className="flex gap-3 overflow-x-auto">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-96 w-64 shrink-0" />
          ))}
        </div>
      )}

      {leads && (
        <div className="flex gap-3 overflow-x-auto pb-3">
          {PIPELINE_STAGES.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage.id);
            return (
              <div
                key={stage.id}
                className="w-64 shrink-0 rounded-lg bg-surface-2 p-2.5"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const leadId = e.dataTransfer.getData("text/plain");
                  if (leadId) moveStage.mutate({ leadId, stage: stage.id });
                }}
              >
                <div className="flex items-center justify-between px-0.5 mb-2.5">
                  <span className="text-[12.3px] font-bold">{stage.label}</span>
                  <span className="text-[11px] text-ink-faint bg-surface border border-border rounded-full px-1.5">
                    {stageLeads.length}
                  </span>
                </div>
                {stageLeads.length === 0 && (
                  <p className="text-[11.5px] text-ink-faint px-1 py-4 text-center">No leads</p>
                )}
                {stageLeads.map((lead) => (
                  <KanbanCard key={lead.id} lead={lead} onDragStart={() => {}} />
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
