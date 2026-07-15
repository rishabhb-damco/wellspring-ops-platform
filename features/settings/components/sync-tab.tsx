"use client";

import { toast } from "sonner";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function SyncTab() {
  return (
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
          <Button
            size="sm"
            variant="secondary"
            className="mt-2 self-start"
            onClick={() => toast.info("No live Google Sheets connection in this MVP build — nothing to sync yet.")}
          >
            Force Sync Now
          </Button>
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
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast.info("Conflict resolution isn't wired to a real sync job in this MVP build.")}
            >
              Keep Sheet
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast.info("Conflict resolution isn't wired to a real sync job in this MVP build.")}
            >
              Keep CRM
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
