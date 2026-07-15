import { FileSpreadsheet, Link2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function IntegrationsTab() {
  return (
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
  );
}
