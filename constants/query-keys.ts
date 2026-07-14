import type { LeadFilters } from "@/services/leads.service";

export const queryKeys = {
  leads: {
    all: ["leads"] as const,
    list: (filters: LeadFilters) => ["leads", "list", filters] as const,
    detail: (id: string) => ["leads", "detail", id] as const,
    activities: (id: string) => ["leads", id, "activities"] as const,
  },
  tasks: {
    all: ["tasks"] as const,
  },
  dashboard: {
    overview: ["dashboard", "overview"] as const,
    executive: ["dashboard", "executive"] as const,
    reports: ["dashboard", "reports"] as const,
  },
  notifications: {
    all: ["notifications"] as const,
  },
};
