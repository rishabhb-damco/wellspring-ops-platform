import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface KpiCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "brand" | "info" | "success" | "warning" | "danger";
  delta?: { label: string; direction: "up" | "down" };
}

const toneClasses: Record<string, string> = {
  brand: "bg-brand-soft text-brand-600",
  info: "bg-info-soft text-info",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export function KpiCard({ label, value, icon: Icon, tone = "info", delta }: KpiCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
          {label}
        </span>
        <div className={cn("h-6 w-6 rounded-md flex items-center justify-center", toneClasses[tone])}>
          <Icon className="h-3.5 w-3.5" />
        </div>
      </div>
      <div className="text-2xl font-bold tracking-tight tabular-nums">{value}</div>
      {delta && (
        <div
          className={cn(
            "flex items-center gap-1 text-xs font-bold mt-1.5",
            delta.direction === "up" ? "text-success" : "text-danger"
          )}
        >
          {delta.direction === "up" ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {delta.label}
        </div>
      )}
    </Card>
  );
}
