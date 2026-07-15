"use client";

import { memo } from "react";
import { useRouter } from "next/navigation";
import { GripVertical, ChevronDown } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PriorityBadge } from "@/components/shared/status-badge";
import { staffById } from "@/lib/mock/staff";
import { useUpdateLeadStage } from "@/features/leads/hooks/use-update-lead-stage";
import { PIPELINE_STAGES } from "@/constants/pipeline-stages";
import type { Lead } from "@/types/domain";

function daysInStage(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

function KanbanCardImpl({ lead }: { lead: Lead }) {
  const router = useRouter();
  const owner = staffById(lead.ownerId);
  const days = daysInStage(lead.stageChangedAt);
  const health = days >= 2 ? (days >= 4 ? "bg-danger" : "bg-warning") : "bg-success";
  const moveStage = useUpdateLeadStage();

  const openLead = () => router.push(`/leads/${lead.id}`);

  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", lead.id)}
      role="button"
      tabIndex={0}
      onClick={openLead}
      onKeyDown={(e) => {
        // Space/Enter open the lead; dragging is mouse-only, so the "Move to
        // stage" menu below is the keyboard-reachable way to change stage.
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLead();
        }
      }}
      aria-label={`${lead.name}, ${lead.displayId}, open lead detail`}
      className="mb-2.5 cursor-pointer rounded-md border border-border bg-surface p-2.5 shadow-sm hover:border-border-strong active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[10.5px] text-ink-faint">{lead.displayId}</span>
        <div className="flex items-center gap-1">
          {lead.priority !== "standard" && <PriorityBadge priority={lead.priority} />}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label={`Move ${lead.name} to a different stage`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center rounded p-0.5 text-ink-faint hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <ChevronDown className="h-3 w-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              {PIPELINE_STAGES.filter((s) => s.id !== lead.stage).map((s) => (
                <DropdownMenuItem
                  key={s.id}
                  onSelect={() => moveStage.mutate({ leadId: lead.id, stage: s.id })}
                >
                  Move to {s.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <GripVertical className="h-3.5 w-3.5 text-ink-faint" aria-hidden />
        </div>
      </div>
      <p className="text-[13px] font-bold mb-1.5">{lead.name}</p>
      <div className="flex flex-wrap gap-1 mb-2">
        <Badge variant="info">{lead.service}</Badge>
        <Badge variant={lead.insurance.eligible ? "success" : "danger"}>{lead.insurance.carrier}</Badge>
      </div>
      <div className="flex items-center justify-between">
        <Avatar name={owner.name} color={owner.color} size="xs" />
        <span className="flex items-center gap-1 text-[11px] text-ink-faint">
          <span className={`h-1.5 w-1.5 rounded-full ${health}`} aria-hidden />
          {days === 0 ? "today" : `${days}d`} in stage
        </span>
      </div>
    </div>
  );
}

// Every filter change on the Pipeline Board re-renders the whole column list;
// memoizing means only cards whose own `lead` reference actually changed re-render.
export const KanbanCard = memo(KanbanCardImpl);
