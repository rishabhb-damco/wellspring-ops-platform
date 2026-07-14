import { Phone, Mail, StickyNote, ArrowRightLeft, Plus, Sparkles } from "lucide-react";
import type { Activity, ActivityType } from "@/types/domain";
import { formatDateTime } from "@/lib/utils";

const ICONS: Record<ActivityType, typeof Phone> = {
  call: Phone,
  email: Mail,
  note: StickyNote,
  stage_change: ArrowRightLeft,
  created: Plus,
  automation: Sparkles,
};

export function LeadTimeline({ activities }: { activities: Activity[] }) {
  if (!activities.length) {
    return <p className="text-xs text-ink-faint py-4">No activity logged yet.</p>;
  }
  return (
    <div className="relative pl-5">
      <div className="absolute left-[7px] top-1 bottom-1 w-px bg-border-strong" />
      <div className="flex flex-col gap-4">
        {activities.map((a) => {
          const Icon = ICONS[a.type];
          return (
            <div key={a.id} className="relative">
              <div className="absolute -left-5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-border-strong bg-surface-2">
                <Icon className="h-2.5 w-2.5" />
              </div>
              <p className="text-[13px] font-semibold">{a.headline}</p>
              <p className="text-[11.3px] text-ink-faint">
                {a.staffName} · {formatDateTime(a.occurredAt)}
              </p>
              {a.detail && (
                <p className="mt-1 rounded-md bg-surface-2 px-2.5 py-1.5 text-[12.5px] text-ink-soft">
                  {a.detail}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
