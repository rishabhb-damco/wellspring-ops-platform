"use client";

import { useRouter } from "next/navigation";
import { GripVertical } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PriorityBadge } from "@/components/shared/status-badge";
import { staffById } from "@/lib/mock/staff";
import type { Lead } from "@/types/domain";

function daysInStage(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

export function KanbanCard({ lead, onDragStart }: { lead: Lead; onDragStart: (id: string) => void }) {
  const router = useRouter();
  const owner = staffById(lead.ownerId);
  const days = daysInStage(lead.stageChangedAt);
  const health = days >= 2 ? (days >= 4 ? "bg-danger" : "bg-warning") : "bg-success";

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", lead.id);
        onDragStart(lead.id);
      }}
      onClick={() => router.push(`/leads/${lead.id}`)}
      className="mb-2.5 cursor-pointer rounded-md border border-border bg-surface p-2.5 shadow-sm hover:border-border-strong active:cursor-grabbing"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[10.5px] text-ink-faint">{lead.displayId}</span>
        <div className="flex items-center gap-1">
          {lead.priority !== "standard" && <PriorityBadge priority={lead.priority} />}
          <GripVertical className="h-3.5 w-3.5 text-ink-faint" />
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
          <span className={`h-1.5 w-1.5 rounded-full ${health}`} />
          {days === 0 ? "today" : `${days}d`}
        </span>
      </div>
    </div>
  );
}
