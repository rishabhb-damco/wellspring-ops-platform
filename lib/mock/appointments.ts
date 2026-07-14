export interface CalendarAppointment {
  day: number; // 0 = Mon .. 6 = Sun
  hour: number; // 9-15
  label: string;
  tone: "info" | "brand" | "success";
}

export const WEEK_DAYS = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17", "Sat 18", "Sun 19"];
export const HOURS = [9, 10, 11, 13, 14, 15];

export const APPOINTMENTS: CalendarAppointment[] = [
  { day: 0, hour: 9, label: "Grant · Therapy", tone: "info" },
  { day: 1, hour: 10, label: "Bennett · Therapy", tone: "success" },
  { day: 2, hour: 9, label: "Kim · Med Mgmt", tone: "brand" },
  { day: 2, hour: 11, label: "Foster · Therapy", tone: "success" },
  { day: 2, hour: 14, label: "Sullivan · Med Mgmt", tone: "brand" },
  { day: 3, hour: 10, label: "Park · Med Mgmt", tone: "info" },
  { day: 4, hour: 9, label: "Reed · Testing", tone: "info" },
  { day: 4, hour: 13, label: "Webb · Therapy", tone: "success" },
  { day: 4, hour: 15, label: "Wells · Therapy", tone: "success" },
  { day: 0, hour: 13, label: "Patel · Med Mgmt", tone: "brand" },
  { day: 1, hour: 14, label: "Cruz · Testing", tone: "info" },
];

export const CALENDAR_PROVIDERS = ["All Providers", "Dr. Lena Ahuja NP", "Dr. Miguel Reyes NP", "Kelly Simmons LMFT"];
