"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export interface DonutDatum {
  label: string;
  pct: number;
  color: string;
}

export function DonutChart({ data }: { data: DonutDatum[] }) {
  return (
    <div className="flex items-center gap-5">
      <div className="h-[110px] w-[110px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="pct"
              nameKey="label"
              innerRadius={32}
              outerRadius={52}
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((d) => (
                <Cell key={d.label} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col gap-2 text-xs">
        {data.map((d) => (
          <div key={d.label} className="flex items-center justify-between gap-4 min-w-[150px]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm shrink-0" style={{ background: d.color }} />
              {d.label}
            </span>
            <b className="tabular-nums">{d.pct}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
