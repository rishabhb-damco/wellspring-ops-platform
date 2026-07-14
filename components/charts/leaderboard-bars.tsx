import { Avatar } from "@/components/ui/avatar";

export interface LeaderboardRow {
  label: string;
  value: number;
  suffix?: string;
  avatarName?: string;
  avatarColor?: string;
  rank?: number;
}

export function LeaderboardBars({ rows, max = 100 }: { rows: LeaderboardRow[]; max?: number }) {
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-2.5">
          {row.rank && <span className="w-4 text-xs font-bold text-ink-faint">{row.rank}</span>}
          {row.avatarName && row.avatarColor && (
            <Avatar name={row.avatarName} color={row.avatarColor} size="sm" />
          )}
          <span className="w-28 shrink-0 text-xs truncate">{row.label}</span>
          <div className="flex-1 h-1.5 rounded-full bg-surface-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-info"
              style={{ width: `${Math.min((row.value / max) * 100, 100)}%` }}
            />
          </div>
          <b className="w-14 shrink-0 text-right text-xs tabular-nums">
            {row.value}
            {row.suffix ?? ""}
          </b>
        </div>
      ))}
    </div>
  );
}
