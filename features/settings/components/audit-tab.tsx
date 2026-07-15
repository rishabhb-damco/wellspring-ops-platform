import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const AUDIT_ROWS = [
  { time: "9:03 AM", user: "System", entity: "Lead #WS-10300", field: "priority", change: "standard → urgent" },
  { time: "8:47 AM", user: "Sarah Jennings", entity: "Lead #WS-10327", field: "stage", change: "New → Attempted Contact" },
  { time: "8:20 AM", user: "Marcus Cole", entity: "Lead #WS-10309", field: "owner", change: "Devon Brooks → Marcus Cole" },
];

export function AuditTab() {
  return (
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
  );
}
