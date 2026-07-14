import type { Task } from "@/types/domain";
import { LEADS } from "@/lib/mock/leads";

function iso(hoursOffsetFromNow: number): string {
  const base = new Date("2026-07-13T13:00:00Z");
  base.setUTCHours(base.getUTCHours() + hoursOffsetFromNow);
  return base.toISOString();
}

const leadByName = (name: string) => LEADS.find((l) => l.name === name)!;

export const TASKS: Task[] = [
  {
    id: "T1",
    title: `Follow up — ${leadByName("Ethan Brooks").name}`,
    leadId: leadByName("Ethan Brooks").id,
    leadDisplayId: leadByName("Ethan Brooks").displayId,
    type: "follow_up",
    status: "overdue",
    dueAt: iso(-26),
    assigneeId: "db",
  },
  {
    id: "T2",
    title: "Confirm HAP insurance status with Wellspring team",
    type: "ops",
    status: "overdue",
    dueAt: iso(-72),
    assigneeId: "db",
  },
  {
    id: "T3",
    title: `Call ${leadByName("Marcus Webb").name} — insurance follow-up`,
    leadId: leadByName("Marcus Webb").id,
    leadDisplayId: leadByName("Marcus Webb").displayId,
    type: "follow_up",
    status: "open",
    dueAt: iso(1),
    assigneeId: "pa",
  },
  {
    id: "T4",
    title: `Send paperwork reminder — ${leadByName("Liam Carter").name}`,
    leadId: leadByName("Liam Carter").id,
    leadDisplayId: leadByName("Liam Carter").displayId,
    type: "reminder",
    status: "open",
    dueAt: iso(3.5),
    assigneeId: "pa",
  },
  {
    id: "T5",
    title: "Review ADHD testing waitlist capacity",
    type: "ops",
    status: "open",
    dueAt: iso(8),
    assigneeId: "db",
  },
  {
    id: "T6",
    title: `First contact call — ${leadByName("Jordan Michaels").name}`,
    leadId: leadByName("Jordan Michaels").id,
    leadDisplayId: leadByName("Jordan Michaels").displayId,
    type: "follow_up",
    status: "open",
    dueAt: iso(5),
    assigneeId: "sj",
  },
  {
    id: "T7",
    title: `Confirm consult reminder — ${leadByName("Elijah Park").name}`,
    leadId: leadByName("Elijah Park").id,
    leadDisplayId: leadByName("Elijah Park").displayId,
    type: "reminder",
    status: "open",
    dueAt: iso(24),
    assigneeId: "sj",
  },
  {
    id: "T8",
    title: `Confirm consult — ${leadByName("Ava Thompson").name}`,
    leadId: leadByName("Ava Thompson").id,
    leadDisplayId: leadByName("Ava Thompson").displayId,
    type: "follow_up",
    status: "completed",
    dueAt: iso(-3),
    completedAt: iso(-3.5),
    assigneeId: "sj",
  },
  {
    id: "T9",
    title: `Log consultation outcome — ${leadByName("Ethan Wells").name}`,
    leadId: leadByName("Ethan Wells").id,
    leadDisplayId: leadByName("Ethan Wells").displayId,
    type: "follow_up",
    status: "completed",
    dueAt: iso(-10),
    completedAt: iso(-9.5),
    assigneeId: "db",
  },
  {
    id: "T10",
    title: `Insurance eligibility recheck — ${leadByName("Grace Kim").name}`,
    leadId: leadByName("Grace Kim").id,
    leadDisplayId: leadByName("Grace Kim").displayId,
    type: "follow_up",
    status: "open",
    dueAt: iso(6),
    assigneeId: "mc",
  },
];
