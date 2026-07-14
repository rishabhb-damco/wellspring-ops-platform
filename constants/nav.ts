import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Kanban,
  Users,
  CalendarDays,
  CheckSquare,
  BarChart3,
  Target,
  Settings,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Pipeline Board", href: "/pipeline", icon: Kanban },
  { label: "Leads", href: "/leads", icon: Users },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Executive", href: "/executive", icon: Target },
  { label: "Settings", href: "/settings", icon: Settings },
];
