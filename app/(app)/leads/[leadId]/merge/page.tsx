"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLead } from "@/features/leads/hooks/use-lead";
import { useMergeLeads } from "@/features/leads/hooks/use-merge-leads";
import { findLead } from "@/lib/mock/leads";

export default function MergeLeadPage({ params }: { params: Promise<{ leadId: string }> }) {
  const { leadId } = use(params);
  const router = useRouter();
  const { data: lead, isLoading } = useLead(leadId);
  const merge = useMergeLeads();

  const duplicate = lead?.isDuplicateOf ? findLead(lead.isDuplicateOf) : undefined;

  if (isLoading) return <Skeleton className="h-96 w-full" />;

  if (!lead || !duplicate) {
    return (
      <div className="py-16 text-center">
        <p className="font-semibold mb-2">No duplicate match found for this lead</p>
        <Button variant="secondary" onClick={() => router.push(`/leads/${leadId}`)}>
          Back to Lead
        </Button>
      </div>
    );
  }

  const fields: { label: string; a: string; b: string }[] = [
    { label: "Name", a: lead.name, b: duplicate.name },
    { label: "Stage", a: lead.stage, b: duplicate.stage },
    { label: "Insurance", a: lead.insurance.carrier, b: duplicate.insurance.carrier },
    { label: "Referral", a: lead.referralChannel, b: duplicate.referralChannel },
    { label: "Owner", a: lead.ownerId, b: duplicate.ownerId },
  ];

  return (
    <div className="max-w-3xl">
      <button
        onClick={() => router.push(`/leads/${leadId}`)}
        className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-faint hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Lead
      </button>
      <PageHeader
        title={`Merge ${lead.displayId} ↔ ${duplicate.displayId}`}
        subtitle="Field-by-field reconciliation — the surviving record's ID never changes"
      />
      <Card>
        <CardHeader>
          <CardTitle>Compare records</CardTitle>
        </CardHeader>
        <div className="p-4">
          <div className="grid grid-cols-3 gap-2 text-xs font-bold uppercase text-ink-faint mb-2 px-1">
            <span>Field</span>
            <span>{lead.displayId} (this record)</span>
            <span>{duplicate.displayId}</span>
          </div>
          {fields.map((f) => (
            <div key={f.label} className="grid grid-cols-3 gap-2 py-2 border-b border-border text-[12.8px]">
              <span className="text-ink-faint">{f.label}</span>
              <span className="font-semibold">{f.a}</span>
              <span className="font-semibold">{f.b}</span>
            </div>
          ))}
          <div className="flex gap-2 mt-4">
            <Button
              onClick={() =>
                merge.mutate(
                  { keepId: lead.id, archiveId: duplicate.id },
                  { onSuccess: () => router.push(`/leads/${lead.id}`) }
                )
              }
            >
              Keep {lead.displayId}, archive {duplicate.displayId}
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                merge.mutate(
                  { keepId: duplicate.id, archiveId: lead.id },
                  { onSuccess: () => router.push(`/leads/${duplicate.id}`) }
                )
              }
            >
              Keep {duplicate.displayId} instead
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
