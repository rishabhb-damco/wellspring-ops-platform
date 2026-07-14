export type PipelineStageId =
  | "new"
  | "attempted"
  | "contacted"
  | "scheduled"
  | "completed"
  | "qualified"
  | "converted"
  | "lost";

export type Priority = "standard" | "high" | "urgent";

export type ServiceType = "Psychotherapy" | "Medication Management" | "ADHD Testing";

export type ReferralChannel =
  | "Google Ads"
  | "Internal"
  | "Referral"
  | "Psychology Today"
  | "Organic Search";

export interface InsuranceInfo {
  carrier: string;
  eligible: boolean;
  verifiedAt: string | null;
}

export interface Lead {
  id: string;
  displayId: string;
  name: string;
  age: number;
  zip: string;
  location: "Troy" | "Clinton Township";
  stage: PipelineStageId;
  priority: Priority;
  service: ServiceType;
  appointmentType: "Virtual" | "In-Person" | "Either";
  referralChannel: ReferralChannel;
  referrerName?: string;
  insurance: InsuranceInfo;
  ownerId: string;
  createdAt: string;
  stageChangedAt: string;
  lostReason?: string;
  nextAppointment?: { date: string; provider: string } | null;
  reason?: string;
  isDuplicateOf?: string;
}

export interface Staff {
  id: string;
  name: string;
  initials: string;
  color: string;
  role: "Intake Coordinator" | "Manager" | "Provider" | "Admin";
  location: "Troy" | "Clinton Township" | "Both";
}

export type ActivityType =
  | "created"
  | "call"
  | "email"
  | "note"
  | "stage_change"
  | "automation";

export interface Activity {
  id: string;
  leadId: string;
  type: ActivityType;
  headline: string;
  detail?: string;
  staffName: string;
  occurredAt: string;
}

export type TaskType = "follow_up" | "reminder" | "ops";
export type TaskStatus = "open" | "completed" | "overdue";

export interface Task {
  id: string;
  title: string;
  leadId?: string;
  leadDisplayId?: string;
  type: TaskType;
  status: TaskStatus;
  dueAt: string;
  assigneeId: string;
  completedAt?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  severity: "info" | "warning" | "danger";
  read: boolean;
  createdAt: string;
}

export interface FunnelStage {
  label: string;
  count: number;
}

export interface TrendPoint {
  label: string;
  leads: number;
  scheduled: number;
}
