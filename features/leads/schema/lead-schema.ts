import { z } from "zod";

export const leadIntakeSchema = z
  .object({
    name: z.string().min(2, "Enter the client's name"),
    dob: z.string().min(1, "Date of birth is required"),
    zip: z.string().regex(/^\d{5}$/, "Enter a valid 5-digit zip code"),
    location: z.enum(["Troy", "Clinton Township"]),
    service: z.enum(["Psychotherapy", "Medication Management", "ADHD Testing"]),
    appointmentType: z.enum(["Virtual", "In-Person", "Either"]),
    referralChannel: z.enum(["Google Ads", "Internal", "Referral", "Psychology Today", "Organic Search"]),
    referrerName: z.string().optional(),
    carrier: z.string().min(2, "Select an insurance carrier"),
    reason: z.string().optional(),
    guardianName: z.string().optional(),
    guardianPhone: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const age = ageFromDob(data.dob);
    if (age !== null && age < 18) {
      if (!data.guardianName) {
        ctx.addIssue({ code: "custom", path: ["guardianName"], message: "Guardian name is required for minors" });
      }
      if (!data.guardianPhone) {
        ctx.addIssue({ code: "custom", path: ["guardianPhone"], message: "Guardian phone is required for minors" });
      }
    }
    if (data.referralChannel === "Referral" && !data.referrerName) {
      ctx.addIssue({ code: "custom", path: ["referrerName"], message: "Name the referral source" });
    }
  });

export type LeadIntakeForm = z.infer<typeof leadIntakeSchema>;

export function ageFromDob(dob: string): number | null {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;
  const ref = new Date("2026-07-13");
  let age = ref.getFullYear() - birth.getFullYear();
  const m = ref.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) age--;
  return age;
}

export const ACCEPTED_CARRIERS = ["BCBS PPO", "Aetna", "Priority Health", "McLaren", "UHC", "Tricare", "BCN"];
export const DECLINED_CARRIERS = ["Medicaid", "HAP"];
export const ALL_CARRIERS = [...ACCEPTED_CARRIERS, ...DECLINED_CARRIERS];
