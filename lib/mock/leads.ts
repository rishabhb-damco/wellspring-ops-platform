import type { Lead, PipelineStageId, ReferralChannel, ServiceType } from "@/types/domain";

const ACCEPTED_CARRIERS = ["BCBS PPO", "Aetna", "Priority Health", "McLaren", "UHC", "Tricare", "BCN"];
const DECLINED_CARRIERS = ["Medicaid", "HAP"];

interface Seed {
  name: string;
  age: number;
  zip: string;
  location: "Troy" | "Clinton Township";
  stage: PipelineStageId;
  service: ServiceType;
  appointmentType: "Virtual" | "In-Person" | "Either";
  referralChannel: ReferralChannel;
  referrerName?: string;
  carrier: string;
  ownerId: string;
  createdDay: number; // days before 2026-07-13
  priority?: "high" | "urgent";
  lostReason?: string;
  reason?: string;
}

const SEEDS: Seed[] = [
  { name: "Jordan Michaels", age: 27, zip: "48083", location: "Troy", stage: "new", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "BCBS PPO", ownerId: "sj", createdDay: 0, priority: "urgent", reason: "Anxiety, work stress" },
  { name: "Sofia Ramirez", age: 34, zip: "48035", location: "Clinton Township", stage: "new", service: "Medication Management", appointmentType: "Either", referralChannel: "Internal", carrier: "Medicaid", ownerId: "mc", createdDay: 0, reason: "Depression, sleep issues" },
  { name: "Noah Bennett", age: 16, zip: "48098", location: "Troy", stage: "new", service: "ADHD Testing", appointmentType: "In-Person", referralChannel: "Referral", referrerName: "Dr. Alvarez (Pediatrician)", carrier: "Aetna", ownerId: "sj", createdDay: 1, reason: "ADHD evaluation" },
  { name: "Ethan Brooks", age: 41, zip: "48098", location: "Troy", stage: "attempted", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "Aetna", ownerId: "db", createdDay: 2, priority: "urgent", reason: "Self harm, depression" },
  { name: "Grace Kim", age: 29, zip: "48083", location: "Troy", stage: "attempted", service: "Medication Management", appointmentType: "Either", referralChannel: "Referral", referrerName: "Dr. Nguyen", carrier: "Priority Health", ownerId: "mc", createdDay: 1, reason: "Anxiety, bipolar" },
  { name: "Isabella Cruz", age: 24, zip: "48035", location: "Clinton Township", stage: "contacted", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Psychology Today", carrier: "UHC", ownerId: "sj", createdDay: 1, reason: "Relationship issues" },
  { name: "Mason Reed", age: 19, zip: "48098", location: "Troy", stage: "contacted", service: "ADHD Testing", appointmentType: "In-Person", referralChannel: "Google Ads", carrier: "McLaren", ownerId: "db", createdDay: 3, reason: "OCD, focus issues" },
  { name: "Chloe Foster", age: 31, zip: "48083", location: "Troy", stage: "contacted", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Internal", carrier: "Tricare", ownerId: "mc", createdDay: 4, reason: "Trauma, eating disorder" },
  { name: "Elijah Park", age: 45, zip: "48035", location: "Clinton Township", stage: "scheduled", service: "Medication Management", appointmentType: "Either", referralChannel: "Google Ads", carrier: "BCN", ownerId: "sj", createdDay: 7, reason: "Anxiety, stress" },
  { name: "Zoe Bennett", age: 22, zip: "48098", location: "Troy", stage: "scheduled", service: "Psychotherapy", appointmentType: "Either", referralChannel: "Referral", referrerName: "A friend", carrier: "Aetna", ownerId: "db", createdDay: 6, reason: "Anxiety" },
  { name: "Lucas Grant", age: 38, zip: "48083", location: "Troy", stage: "completed", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Google Ads", carrier: "BCBS PPO", ownerId: "sj", createdDay: 10, reason: "Grief, loss" },
  { name: "Maya Patel", age: 33, zip: "48035", location: "Clinton Township", stage: "qualified", service: "Medication Management", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "UHC", ownerId: "mc", createdDay: 13, reason: "ADHD, anxiety" },
  { name: "Owen Hayes", age: 26, zip: "48098", location: "Troy", stage: "converted", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Internal", carrier: "Priority Health", ownerId: "sj", createdDay: 23, reason: "Anxiety" },
  { name: "Layla Morgan", age: 30, zip: "48035", location: "Clinton Township", stage: "lost", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "Medicaid", ownerId: "db", createdDay: 22, lostReason: "Insurance", reason: "Depression" },
  { name: "Emma Sullivan", age: 20, zip: "48083", location: "Troy", stage: "new", service: "Medication Management", appointmentType: "Either", referralChannel: "Google Ads", carrier: "Aetna", ownerId: "pa", createdDay: 0, reason: "ADHD" },
  { name: "Liam Carter", age: 36, zip: "48098", location: "Troy", stage: "qualified", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Referral", referrerName: "Denise", carrier: "BCBS PPO", ownerId: "pa", createdDay: 12, reason: "Anxiety, stress" },
  { name: "Ava Thompson", age: 28, zip: "48035", location: "Clinton Township", stage: "completed", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Internal", carrier: "UHC", ownerId: "sj", createdDay: 9, reason: "Anxiety" },
  { name: "Marcus Webb", age: 44, zip: "48083", location: "Troy", stage: "contacted", service: "Medication Management", appointmentType: "Either", referralChannel: "Google Ads", carrier: "HAP", ownerId: "pa", createdDay: 2, reason: "Depression, sleep" },
  { name: "Priya Nair", age: 25, zip: "48098", location: "Troy", stage: "scheduled", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Psychology Today", carrier: "Aetna", ownerId: "mc", createdDay: 5, reason: "Anxiety, LGBTQIA" },
  { name: "Ethan Wells", age: 32, zip: "48035", location: "Clinton Township", stage: "completed", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Internal", carrier: "McLaren", ownerId: "db", createdDay: 8, reason: "Relationship issues" },
  { name: "Chloe Bennett", age: 17, zip: "48098", location: "Troy", stage: "new", service: "ADHD Testing", appointmentType: "In-Person", referralChannel: "Referral", referrerName: "Pediatrician", carrier: "BCN", ownerId: "sj", createdDay: 1, reason: "ADHD, emotional regulation" },
  { name: "Aiden Wells", age: 39, zip: "48083", location: "Troy", stage: "attempted", service: "Psychotherapy", appointmentType: "Either", referralChannel: "Google Ads", carrier: "Priority Health", ownerId: "mc", createdDay: 1, reason: "Anxiety" },
  { name: "Isla Foster", age: 23, zip: "48035", location: "Clinton Township", stage: "lost", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "Medicaid", ownerId: "db", createdDay: 15, lostReason: "Insurance", reason: "Anxiety, depression" },
  { name: "Lincoln Park", age: 46, zip: "48098", location: "Troy", stage: "lost", service: "Medication Management", appointmentType: "Either", referralChannel: "Google Ads", carrier: "HAP", ownerId: "pa", createdDay: 18, lostReason: "Insurance", reason: "ADHD" },
  { name: "Nora James", age: 21, zip: "48083", location: "Troy", stage: "lost", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Psychology Today", carrier: "BCBS PPO", ownerId: "sj", createdDay: 20, lostReason: "No-response", reason: "Anxiety" },
  { name: "Miles Anderson", age: 35, zip: "48035", location: "Clinton Township", stage: "converted", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Referral", referrerName: "Lisa", carrier: "UHC", ownerId: "mc", createdDay: 30, reason: "Grief" },
  { name: "Ruby Chen", age: 29, zip: "48098", location: "Troy", stage: "converted", service: "Medication Management", appointmentType: "Virtual", referralChannel: "Internal", carrier: "Aetna", ownerId: "sj", createdDay: 27, reason: "Anxiety, ADHD" },
  { name: "Hannah Reyes", age: 24, zip: "48083", location: "Troy", stage: "contacted", service: "Psychotherapy", appointmentType: "Either", referralChannel: "Google Ads", carrier: "Tricare", ownerId: "pa", createdDay: 3, reason: "Depression" },
  { name: "Caleb Diaz", age: 42, zip: "48035", location: "Clinton Township", stage: "attempted", service: "Medication Management", appointmentType: "Either", referralChannel: "Google Ads", carrier: "BCN", ownerId: "db", createdDay: 1, reason: "Anxiety, sleep" },
  { name: "Violet Adams", age: 19, zip: "48098", location: "Troy", stage: "new", service: "ADHD Testing", appointmentType: "In-Person", referralChannel: "Referral", referrerName: "School counselor", carrier: "Priority Health", ownerId: "mc", createdDay: 0, reason: "ADHD testing" },
  { name: "Levi Brooks", age: 37, zip: "48083", location: "Troy", stage: "scheduled", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "BCBS PPO", ownerId: "sj", createdDay: 6, reason: "Work stress" },
  { name: "Aria Simmons", age: 26, zip: "48035", location: "Clinton Township", stage: "qualified", service: "Psychotherapy", appointmentType: "In-Person", referralChannel: "Internal", carrier: "UHC", ownerId: "db", createdDay: 14, reason: "Anxiety" },
  { name: "Gabriel Ross", age: 48, zip: "48098", location: "Troy", stage: "completed", service: "Medication Management", appointmentType: "Either", referralChannel: "Referral", referrerName: "Insurance company", carrier: "McLaren", ownerId: "pa", createdDay: 11, reason: "Anxiety, bipolar" },
  { name: "Stella Moore", age: 22, zip: "48083", location: "Troy", stage: "converted", service: "Psychotherapy", appointmentType: "Virtual", referralChannel: "Google Ads", carrier: "Aetna", ownerId: "mc", createdDay: 26, reason: "Anxiety" },
  { name: "Nathaniel Cross", age: 33, zip: "48035", location: "Clinton Township", stage: "lost", service: "Psychotherapy", appointmentType: "Either", referralChannel: "Google Ads", carrier: "Medicaid", ownerId: "sj", createdDay: 17, lostReason: "Insurance", reason: "Depression" },
];

function daysAgoIso(days: number, hour = 9, minute = 0): string {
  const base = new Date("2026-07-13T00:00:00Z");
  base.setUTCDate(base.getUTCDate() - days);
  base.setUTCHours(hour, minute, 0, 0);
  return base.toISOString();
}

export const LEADS: Lead[] = SEEDS.map((seed, i) => {
  const declined = DECLINED_CARRIERS.includes(seed.carrier);
  const createdAt = daysAgoIso(seed.createdDay, 8 + (i % 6));
  const stageChangedAt = daysAgoIso(Math.max(seed.createdDay - (i % 3), 0), 9 + (i % 5));
  return {
    id: `L${1000 + i}`,
    displayId: `WS-${10300 + i * 3}`,
    name: seed.name,
    age: seed.age,
    zip: seed.zip,
    location: seed.location,
    stage: seed.stage,
    priority: seed.priority ?? "standard",
    service: seed.service,
    appointmentType: seed.appointmentType,
    referralChannel: seed.referralChannel,
    referrerName: seed.referrerName,
    insurance: {
      carrier: seed.carrier,
      eligible: !declined,
      verifiedAt: declined ? null : createdAt,
    },
    ownerId: seed.ownerId,
    createdAt,
    stageChangedAt,
    lostReason: seed.lostReason,
    reason: seed.reason,
    nextAppointment:
      seed.stage === "scheduled"
        ? { date: daysAgoIso(-((i % 5) + 2), 10 + (i % 6)), provider: i % 2 === 0 ? "Dr. Lena Ahuja NP" : "Kelly Simmons LMFT" }
        : null,
  } satisfies Lead;
});

// Flag a demo duplicate pair for the Duplicate Review feature.
LEADS[5].isDuplicateOf = LEADS[12].displayId;

export function findLead(id: string): Lead | undefined {
  return LEADS.find((l) => l.id === id || l.displayId === id);
}

export const ACCEPTED_CARRIER_LIST = ACCEPTED_CARRIERS;
export const DECLINED_CARRIER_LIST = DECLINED_CARRIERS;
