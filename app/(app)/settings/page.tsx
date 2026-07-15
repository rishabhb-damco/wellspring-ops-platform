"use client";

import * as React from "react";
import { Users, Shield, Link2, FileSpreadsheet, Bell, History } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { UsersTab } from "@/features/settings/components/users-tab";
import { PermissionsTab } from "@/features/settings/components/permissions-tab";
import { IntegrationsTab } from "@/features/settings/components/integrations-tab";
import { SyncTab } from "@/features/settings/components/sync-tab";
import { NotificationsTab } from "@/features/settings/components/notifications-tab";
import { AuditTab } from "@/features/settings/components/audit-tab";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "users", label: "Users", icon: Users, Component: UsersTab },
  { id: "permissions", label: "Permissions", icon: Shield, Component: PermissionsTab },
  { id: "integrations", label: "Integrations", icon: Link2, Component: IntegrationsTab },
  { id: "sync", label: "Google Sheets Sync", icon: FileSpreadsheet, Component: SyncTab },
  { id: "notifications", label: "Notifications", icon: Bell, Component: NotificationsTab },
  { id: "audit", label: "Audit Logs", icon: History, Component: AuditTab },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export default function SettingsPage() {
  const [section, setSection] = React.useState<SectionId>("users");
  const Active = SECTIONS.find((s) => s.id === section)!.Component;

  return (
    <div>
      <PageHeader title="Settings" subtitle="Organization configuration" />
      <div className="grid md:grid-cols-[200px_1fr] gap-5">
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible" aria-label="Settings sections">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                aria-current={section === s.id ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13.3px] font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  section === s.id
                    ? "bg-brand-soft text-brand-600 font-semibold"
                    : "text-ink-soft hover:bg-surface-2"
                )}
              >
                <Icon className="h-4 w-4" /> {s.label}
              </button>
            );
          })}
        </nav>

        <div>
          <Active />
        </div>
      </div>
    </div>
  );
}
