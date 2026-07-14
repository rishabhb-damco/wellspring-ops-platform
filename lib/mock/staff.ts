import type { Staff } from "@/types/domain";

export const STAFF: Staff[] = [
  { id: "sj", name: "Sarah Jennings", initials: "SJ", color: "#0d9488", role: "Intake Coordinator", location: "Troy" },
  { id: "mc", name: "Marcus Cole", initials: "MC", color: "#6b46c1", role: "Intake Coordinator", location: "Clinton Township" },
  { id: "db", name: "Devon Brooks", initials: "DB", color: "#c2410c", role: "Manager", location: "Both" },
  { id: "pa", name: "Priya Anand", initials: "PA", color: "#0369a1", role: "Intake Coordinator", location: "Troy" },
  { id: "la", name: "Dr. Lena Ahuja NP", initials: "LA", color: "#059669", role: "Provider", location: "Troy" },
  { id: "mr", name: "Dr. Miguel Reyes NP", initials: "MR", color: "#7c3aed", role: "Provider", location: "Clinton Township" },
  { id: "ks", name: "Kelly Simmons LMFT", initials: "KS", color: "#ca8a04", role: "Provider", location: "Troy" },
];

export function staffById(id: string): Staff {
  return STAFF.find((s) => s.id === id) ?? STAFF[0];
}
