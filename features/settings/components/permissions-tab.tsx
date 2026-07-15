import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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

export function PermissionsTab() {
  return (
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
  );
}
