import { LEADS, findLead } from "@/lib/mock/leads";
import { activitiesForLead, ACTIVITIES } from "@/lib/mock/activities";
import { sleep } from "@/lib/utils";
import type { Lead, PipelineStageId } from "@/types/domain";

export interface LeadFilters {
  stage?: PipelineStageId;
  search?: string;
}

export async function fetchLeads(filters: LeadFilters = {}): Promise<Lead[]> {
  await sleep(280);
  let results = [...LEADS];
  if (filters.stage) results = results.filter((l) => l.stage === filters.stage);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (l) => l.name.toLowerCase().includes(q) || l.displayId.toLowerCase().includes(q)
    );
  }
  return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function fetchLead(id: string): Promise<Lead | undefined> {
  await sleep(200);
  return findLead(id);
}

export async function fetchLeadActivities(id: string) {
  await sleep(180);
  return activitiesForLead(id);
}

export async function updateLeadStage(id: string, stage: PipelineStageId, lostReason?: string): Promise<Lead> {
  await sleep(220);
  const lead = findLead(id);
  if (!lead) throw new Error("Lead not found");
  lead.stage = stage;
  lead.stageChangedAt = new Date().toISOString();
  if (stage === "lost" && lostReason) lead.lostReason = lostReason;
  ACTIVITIES.push({
    id: `A-${Date.now()}`,
    leadId: lead.id,
    type: "stage_change",
    headline: `Stage changed to ${stage}`,
    staffName: "You",
    occurredAt: new Date().toISOString(),
  });
  return lead;
}

export async function createLead(input: {
  name: string;
  age: number;
  zip: string;
  location: "Troy" | "Clinton Township";
  service: Lead["service"];
  appointmentType: Lead["appointmentType"];
  referralChannel: Lead["referralChannel"];
  referrerName?: string;
  carrier: string;
  ownerId: string;
  reason?: string;
}): Promise<Lead> {
  await sleep(320);
  const declined = ["Medicaid", "HAP"].includes(input.carrier);
  const nextIndex = LEADS.length;
  const lead: Lead = {
    id: `L${2000 + nextIndex}`,
    displayId: `WS-${10500 + nextIndex}`,
    name: input.name,
    age: input.age,
    zip: input.zip,
    location: input.location,
    stage: "new",
    priority: "standard",
    service: input.service,
    appointmentType: input.appointmentType,
    referralChannel: input.referralChannel,
    referrerName: input.referrerName,
    insurance: { carrier: input.carrier, eligible: !declined, verifiedAt: declined ? null : new Date().toISOString() },
    ownerId: input.ownerId,
    createdAt: new Date().toISOString(),
    stageChangedAt: new Date().toISOString(),
    reason: input.reason,
    nextAppointment: null,
  };
  LEADS.unshift(lead);
  ACTIVITIES.push({
    id: `A-${Date.now()}`,
    leadId: lead.id,
    type: "created",
    headline: "Lead created",
    detail: `Source: ${input.referralChannel}`,
    staffName: "You",
    occurredAt: lead.createdAt,
  });
  return lead;
}

export async function mergeLeads(keepId: string, archiveId: string): Promise<void> {
  await sleep(300);
  const archived = findLead(archiveId);
  if (archived) archived.isDuplicateOf = keepId;
}
