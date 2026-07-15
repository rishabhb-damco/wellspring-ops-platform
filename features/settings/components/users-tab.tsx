"use client";

import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { STAFF } from "@/lib/mock/staff";

export function UsersTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <Button size="sm" onClick={() => toast.info("Invite flow isn't wired to a backend in this MVP build.")}>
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
  );
}
