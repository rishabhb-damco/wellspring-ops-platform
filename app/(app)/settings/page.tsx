"use client";

import * as React from "react";
import { Users, Shield, Link2, FileSpreadsheet, Bell, History, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { STAFF } from "@/lib/mock/staff";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "users", label: "Users", icon: Users },
  { id: "permissions", label: "Permissions", icon: Shield },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "sync", label: "Google Sheets Sync", icon: FileSpreadsheet },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "audit", label: "Audit Logs", icon: History },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const AUDIT_ROWS = [
  { time: "9:03 AM", user: "System", entity: "Lead #WS-10300", field: "priority", change: "standard → urgent" },
  { time: "8:47 AM", user: "Sarah Jennings", entity: "Lead #WS-10327", field: "stage", change: "New → Attempted Contact" },
  { time: "8:20 AM", user: "Marcus Cole", entity: "Lead #WS-10309", field: "owner", change: "Devon Brooks → Marcus Cole" },
];

const PERMISSIONS = [
  { permission: "View all leads", admin: true, manager: true, coordinator: false, provider: "partial" },
  { permission: "Reassign leads", admin: true, manager: true, coordinator: false, provider: false },
  { permission: "Manage users", admin: true, manager: false, coordinator: false, provider: false },
  { permission: "Edit automation rules", admin: true, manager: false, coordinator: false, provider: false },
] as const;

function PermCell({ value }: { value: boolean | "partial" }) {
  if (value === true) return <Badge variant="success">●</Badge>;
  if (value === "partial") return <Badge variant="warning">◐</Badge>;
  return <span className="text-ink-faint">—</span>;
}

export default function SettingsPage() {
  const [section, setSection] = React.useState<SectionId>("users");
  const [notifPrefs, setNotifPrefs] = React.useState({
    sla: true,
    daily: true,
    weekly: true,
    duplicate: false,
    syncFail: true,
  });

  return (
    <div>
      <PageHeader title="Settings" subtitle="Organization configuration" />
      <div className="grid md:grid-cols-[200px_1fr] gap-5">
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13.3px] font-medium whitespace-nowrap",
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
          {section === "users" && (
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <Button size="sm">
                  <Plus className="h-4 w-4" /> Invite
                </Button>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {STAFF.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar name={s.name} color={s.color} size="sm" />
                          {s.name}
                        </div>
                      </TableCell>
                      <TableCell>{s.role}</TableCell>
                      <TableCell>{s.location}</TableCell>
                      <TableCell>
                        <Badge variant="success">Active</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {section === "permissions" && (
            <Card>
              <CardHeader>
                <CardTitle>Role Permissions</CardTitle>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Permission</TableHead>
                    <TableHead>Admin</TableHead>
                    <TableHead>Manager</TableHead>
                    <TableHead>Coordinator</TableHead>
                    <TableHead>Provider</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PERMISSIONS.map((p) => (
                    <TableRow key={p.permission}>
                      <TableCell>{p.permission}</TableCell>
                      <TableCell><PermCell value={p.admin} /></TableCell>
                      <TableCell><PermCell value={p.manager} /></TableCell>
                      <TableCell><PermCell value={p.coordinator} /></TableCell>
                      <TableCell><PermCell value={p.provider} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {section === "integrations" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="p-4 flex items-center gap-3">
                <FileSpreadsheet className="h-7 w-7 text-success" />
                <div>
                  <p className="text-[13px] font-bold">Google Sheets</p>
                  <p className="text-xs text-ink-faint">Connected · Consultation Sheet</p>
                </div>
                <Badge variant="success" className="ml-auto">Connected</Badge>
              </Card>
              <Card className="p-4 flex items-center gap-3">
                <Link2 className="h-7 w-7 text-info" />
                <div>
                  <p className="text-[13px] font-bold">Gmail</p>
                  <p className="text-xs text-ink-faint">Notification delivery</p>
                </div>
                <Badge variant="success" className="ml-auto">Connected</Badge>
              </Card>
            </div>
          )}

          {section === "sync" && (
            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sync Health</CardTitle>
                  <Badge variant="success">● Synced</Badge>
                </CardHeader>
                <div className="p-4 flex flex-col gap-2 text-[12.8px]">
                  <div className="flex justify-between"><span className="text-ink-faint">Last synced</span><b>2 minutes ago</b></div>
                  <div className="flex justify-between"><span className="text-ink-faint">Queue</span><b>0 pending</b></div>
                  <div className="flex justify-between"><span className="text-ink-faint">Failures (24h)</span><b>1</b></div>
                  <Button size="sm" variant="secondary" className="mt-2 self-start">Force Sync Now</Button>
                </div>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Conflict Queue</CardTitle>
                  <Badge variant="warning">1 open</Badge>
                </CardHeader>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[12.8px] font-semibold">WS-10309 · Insurance field</p>
                    <p className="text-xs text-ink-faint">Sheet: &quot;HAP&quot; &nbsp;·&nbsp; CRM: &quot;Medicaid&quot;</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary">Keep Sheet</Button>
                    <Button size="sm" variant="secondary">Keep CRM</Button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {section === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <div className="p-4 flex flex-col gap-3">
                {[
                  { key: "sla" as const, label: "SLA breach alerts" },
                  { key: "daily" as const, label: "Daily summary email" },
                  { key: "weekly" as const, label: "Weekly KPI snapshot" },
                  { key: "duplicate" as const, label: "Duplicate detection alerts" },
                  { key: "syncFail" as const, label: "Sync failure alerts" },
                ].map((row) => (
                  <div key={row.key} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                    <span className="text-[12.8px]">{row.label}</span>
                    <Switch
                      checked={notifPrefs[row.key]}
                      onCheckedChange={(v) => setNotifPrefs((p) => ({ ...p, [row.key]: v }))}
                    />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {section === "audit" && (
            <Card>
              <CardHeader>
                <CardTitle>Audit Log</CardTitle>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Field</TableHead>
                    <TableHead>Change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {AUDIT_ROWS.map((r, i) => (
                    <TableRow key={i}>
                      <TableCell className="tabular-nums">{r.time}</TableCell>
                      <TableCell>{r.user}</TableCell>
                      <TableCell>{r.entity}</TableCell>
                      <TableCell>{r.field}</TableCell>
                      <TableCell>{r.change}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
