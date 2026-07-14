import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
      <div className="h-11 w-11 rounded-full bg-surface-2 flex items-center justify-center mb-1">
        <Icon className="h-5 w-5 text-ink-faint" />
      </div>
      <p className="text-sm font-semibold">{title}</p>
      {description && <p className="text-xs text-ink-faint max-w-sm">{description}</p>}
      {actionLabel && onAction && (
        <Button size="sm" variant="secondary" className="mt-2" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
