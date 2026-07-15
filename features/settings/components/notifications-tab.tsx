"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

const ROWS = [
  { key: "sla" as const, label: "SLA breach alerts" },
  { key: "daily" as const, label: "Daily summary email" },
  { key: "weekly" as const, label: "Weekly KPI snapshot" },
  { key: "duplicate" as const, label: "Duplicate detection alerts" },
  { key: "syncFail" as const, label: "Sync failure alerts" },
];

export function NotificationsTab() {
  const [prefs, setPrefs] = React.useState({
    sla: true,
    daily: true,
    weekly: true,
    duplicate: false,
    syncFail: true,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
      </CardHeader>
      <div className="p-4 flex flex-col gap-3">
        {ROWS.map((row) => (
          <div key={row.key} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
            <span className="text-[12.8px]">{row.label}</span>
            <Switch
              checked={prefs[row.key]}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, [row.key]: v }))}
              aria-label={row.label}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
