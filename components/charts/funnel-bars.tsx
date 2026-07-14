import type { FunnelStage } from "@/types/domain";

export function FunnelBars({ data }: { data: FunnelStage[] }) {
  const max = data[0]?.count || 1;
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}>
      {data.map((stage, i) => {
        const pct = Math.round((stage.count / max) * 100);
        const isLast = i === data.length - 1;
        return (
          <div key={stage.label} className="text-center">
            <div className="h-9 rounded-md bg-surface-3 overflow-hidden flex items-end">
              <div
                className={isLast ? "w-full bg-success" : "w-full bg-info"}
                style={{ height: `${Math.max(pct, 8)}%`, opacity: 0.35 + (pct / 100) * 0.65 }}
              />
            </div>
            <div className="mt-1.5 text-xs font-bold tabular-nums">{stage.label}</div>
            <div className="text-[11px] text-ink-faint tabular-nums">{stage.count}</div>
          </div>
        );
      })}
    </div>
  );
}
