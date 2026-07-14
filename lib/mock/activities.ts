import type { Activity } from "@/types/domain";
import { LEADS } from "@/lib/mock/leads";

function iso(hoursOffsetFromNow: number): string {
  const base = new Date("2026-07-13T13:00:00Z");
  base.setUTCHours(base.getUTCHours() + hoursOffsetFromNow);
  return base.toISOString();
}

const jordan = LEADS.find((l) => l.name === "Jordan Michaels")!;
const ethan = LEADS.find((l) => l.name === "Ethan Brooks")!;
const grace = LEADS.find((l) => l.name === "Grace Kim")!;
const priya = LEADS.find((l) => l.name === "Priya Nair")!;
const emma = LEADS.find((l) => l.name === "Emma Sullivan")!;

export const ACTIVITIES: Activity[] = [
  { id: "A1", leadId: jordan.id, type: "created", headline: "Lead created", detail: "Source: Google Ads", staffName: "System", occurredAt: iso(-4) },
  { id: "A2", leadId: jordan.id, type: "automation", headline: "Insurance eligibility confirmed", detail: "BCBS PPO — accepted plan. No action needed.", staffName: "Automation", occurredAt: iso(-3.9) },
  { id: "A3", leadId: jordan.id, type: "automation", headline: "Priority set to Urgent", detail: "Clinical risk keyword detected in intake notes — routed for immediate outreach.", staffName: "Automation AR-041", occurredAt: iso(-3.8) },
  { id: "A4", leadId: jordan.id, type: "automation", headline: "Follow-up task created", detail: "Due within 24h per SLA policy.", staffName: "Automation AR-002", occurredAt: iso(-3.7) },
  { id: "A5", leadId: jordan.id, type: "note", headline: "Note added", detail: "Client mentioned difficulty sleeping and elevated anxiety related to a recent job change. Prefers evening appointments.", staffName: "Sarah Jennings", occurredAt: iso(-2) },

  { id: "A6", leadId: ethan.id, type: "created", headline: "Lead created", detail: "Source: Google Ads", staffName: "System", occurredAt: iso(-50) },
  { id: "A7", leadId: ethan.id, type: "call", headline: "Call attempt — no answer", staffName: "Devon Brooks", occurredAt: iso(-40) },
  { id: "A8", leadId: ethan.id, type: "email", headline: "Left voicemail and emailed", staffName: "Devon Brooks", occurredAt: iso(-30) },
  { id: "A9", leadId: ethan.id, type: "automation", headline: "SLA breach — escalated to Manager", detail: "No contact within 24 hours.", staffName: "Automation AR-005", occurredAt: iso(-2) },

  { id: "A10", leadId: grace.id, type: "created", headline: "Lead created", detail: "Referral — Dr. Nguyen", staffName: "System", occurredAt: iso(-30) },
  { id: "A11", leadId: grace.id, type: "call", headline: "Call attempt — reached, requested callback", staffName: "Marcus Cole", occurredAt: iso(-6) },

  { id: "A12", leadId: priya.id, type: "stage_change", headline: "Stage changed to Consult Scheduled", detail: "Kelly Simmons LMFT, Jul 16 10:00 AM", staffName: "Marcus Cole", occurredAt: iso(-12) },

  { id: "A13", leadId: emma.id, type: "created", headline: "Lead created", detail: "Source: Google Ads", staffName: "System", occurredAt: iso(-2) },
];

export const RECENT_ACTIVITY_FEED: Activity[] = [
  { id: "R1", leadId: priya.id, type: "stage_change", headline: "Stage changed to Scheduled", staffName: "Priya Nair", occurredAt: iso(-0.2) },
  { id: "R2", leadId: ethan.id, type: "call", headline: "Call logged — no answer", staffName: "Marcus Cole", occurredAt: iso(-0.6) },
  { id: "R3", leadId: grace.id, type: "email", headline: "Eligibility email sent", staffName: "Devon Brooks", occurredAt: iso(-1) },
  { id: "R4", leadId: emma.id, type: "created", headline: "New lead created — Emma Sullivan", detail: "Google Ads", staffName: "System", occurredAt: iso(-2) },
];

export function activitiesForLead(leadId: string): Activity[] {
  return ACTIVITIES.filter((a) => a.leadId === leadId).sort(
    (a, b) => new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime()
  );
}
