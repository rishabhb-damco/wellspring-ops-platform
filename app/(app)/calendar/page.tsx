"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APPOINTMENTS, WEEK_DAYS, HOURS, CALENDAR_PROVIDERS } from "@/lib/mock/appointments";

const TONE_CLASSES: Record<string, string> = {
  info: "bg-info-soft text-info",
  brand: "bg-brand-soft text-brand-600",
  success: "bg-success-soft text-success",
};

export default function CalendarPage() {
  const [view, setView] = React.useState<"day" | "week" | "month">("week");
  const [provider, setProvider] = React.useState(CALENDAR_PROVIDERS[0]);

  return (
    <div>
      <PageHeader
        title="Calendar"
        subtitle="Week of Jul 13 – Jul 19, 2026"
        actions={
          <>
            {(["day", "week", "month"] as const).map((v) => (
              <Button
                key={v}
                size="sm"
                variant={view === v ? "primary" : "secondary"}
                onClick={() => setView(v)}
                className="capitalize"
              >
                {v}
              </Button>
            ))}
            <Button size="sm">
              <Plus className="h-4 w-4" /> New Appointment
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap gap-1.5 mb-4">
        {CALENDAR_PROVIDERS.map((p) => (
          <button
            key={p}
            onClick={() => setProvider(p)}
            className={cn(
              "rounded-md border px-2.5 py-1 text-xs font-semibold",
              provider === p
                ? "border-brand bg-brand-soft text-brand-600"
                : "border-border-strong bg-surface text-ink-soft hover:bg-surface-2"
            )}
          >
            {p}
          </button>
        ))}
      </div>

      {view !== "week" ? (
        <div className="rounded-lg border border-border bg-surface p-10 text-center text-sm text-ink-faint">
          {view === "day" ? "Day view" : "Month view"} — same appointment data, condensed layout. Week
          view below shows the full interaction pattern.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <div className="grid min-w-[720px]" style={{ gridTemplateColumns: "56px repeat(7, 1fr)" }}>
            <div className="border-b border-border bg-surface-2" />
            {WEEK_DAYS.map((d) => (
              <div
                key={d}
                className="border-b border-l border-border bg-surface-2 px-2 py-2 text-center text-xs font-bold"
              >
                {d}
              </div>
            ))}
            {HOURS.map((hour) => (
              <React.Fragment key={hour}>
                <div className="border-t border-border px-2 py-3 text-right text-[10.5px] text-ink-faint">
                  {hour > 12 ? hour - 12 : hour} {hour >= 12 ? "PM" : "AM"}
                </div>
                {WEEK_DAYS.map((_, dayIdx) => {
                  const appts = APPOINTMENTS.filter((a) => a.day === dayIdx && a.hour === hour);
                  return (
                    <div key={dayIdx} className="border-t border-l border-border p-1 min-h-[54px]">
                      {appts.map((a, i) => (
                        <div
                          key={i}
                          className={cn("rounded px-1.5 py-1 text-[10.5px] font-semibold mb-1", TONE_CLASSES[a.tone])}
                        >
                          {a.label}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
