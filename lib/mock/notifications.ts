import type { AppNotification } from "@/types/domain";

function iso(hoursOffsetFromNow: number): string {
  const base = new Date("2026-07-13T13:00:00Z");
  base.setUTCHours(base.getUTCHours() + hoursOffsetFromNow);
  return base.toISOString();
}

export const NOTIFICATIONS: AppNotification[] = [
  { id: "N1", title: "SLA breach — WS-10306", detail: "No contact in 26 hours", severity: "danger", read: false, createdAt: iso(-2) },
  { id: "N2", title: "Possible duplicate detected", detail: "WS-10315 ↔ WS-10336", severity: "warning", read: false, createdAt: iso(-4) },
  { id: "N3", title: "Sync conflict — Google Sheets", detail: 'Field "Insurance" edited in both places', severity: "danger", read: false, createdAt: iso(-6) },
  { id: "N4", title: "Weekly KPI snapshot ready", detail: "Jul 6 – Jul 12 performance summary", severity: "info", read: true, createdAt: iso(-20) },
  { id: "N5", title: "ADHD Testing waitlist at capacity", detail: "4 qualified leads waiting more than 2 weeks", severity: "warning", read: true, createdAt: iso(-30) },
];
