"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StageBadge, PriorityBadge, InsuranceBadge } from "@/components/shared/status-badge";
import { LeadTimeline } from "@/features/leads/components/lead-timeline";
import { AiInsightsPanel } from "@/features/leads/components/ai-insights-panel";
import { useLead, useLeadActivities } from "@/features/leads/hooks/use-lead";
import { useUpdateLeadStage } from "@/features/leads/hooks/use-update-lead-stage";
import { PIPELINE_STAGES } from "@/constants/pipeline-stages";
import { formatDateTime } from "@/lib/utils";

export default function LeadDetailPage({ params }: { params: Promise<{ leadId: string }> }) {
  const { leadId } = use(params);
  const router = useRouter();
  const { data: lead, isLoading } = useLead(leadId);
  const { data: activities } = useLeadActivities(leadId);
  const updateStage = useUpdateLeadStage();
  const [notes] = useState<string[]>([]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-64" />
        <div className="grid lg:grid-cols-3 gap-4">
          <Skeleton className="h-80" />
          <Skeleton className="h-80 lg:col-span-2" />
        </div>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="py-20 text-center">
        <p className="font-semibold mb-2">Lead not found</p>
        <Button variant="secondary" onClick={() => router.push("/leads")}>
          Back to Leads
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/leads"
        className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-faint hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Leads
      </Link>

      <PageHeader
        title={`${lead.name} `}
        subtitle={undefined}
        actions={
          <>
            {lead.isDuplicateOf && (
              <Button variant="secondary" size="sm" onClick={() => router.push(`/leads/${lead.id}/merge`)}>
                Review Merge
              </Button>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="sm">
                  Change Stage <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {PIPELINE_STAGES.map((s) => (
                  <DropdownMenuItem key={s.id} onSelect={() => updateStage.mutate({ leadId, stage: s.id })}>
                    {s.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />
      <div className="flex gap-1.5 -mt-4 mb-5">
        <StageBadge stage={lead.stage} />
        <PriorityBadge priority={lead.priority} />
        <Badge variant="neutral">{lead.location}</Badge>
        {lead.isDuplicateOf && <Badge variant="warning">Possible duplicate</Badge>}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <div className="p-4 flex flex-col gap-2 text-[12.8px]">
              <Row label="Age" value={String(lead.age)} />
              <Row label="Zip Code" value={lead.zip} />
              <Row label="Referral Source" value={lead.referrerName ? `${lead.referralChannel} — ${lead.referrerName}` : lead.referralChannel} />
              <Row label="Service Requested" value={lead.service} />
              <Row label="Appointment Type" value={lead.appointmentType} />
              {lead.reason && <Row label="Reason" value={lead.reason} />}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Insurance</CardTitle>
              <InsuranceBadge carrier={lead.insurance.carrier} eligible={lead.insurance.eligible} />
            </CardHeader>
            <div className="p-4 flex flex-col gap-2 text-[12.8px]">
              <Row label="Carrier" value={lead.insurance.carrier} />
              <Row
                label="Verified"
                value={lead.insurance.verifiedAt ? formatDateTime(lead.insurance.verifiedAt) : "Not eligible"}
              />
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointment</CardTitle>
            </CardHeader>
            <div className="p-4">
              {lead.nextAppointment ? (
                <div>
                  <p className="text-[13px] font-bold">{formatDateTime(lead.nextAppointment.date)}</p>
                  <p className="text-xs text-ink-faint">{lead.nextAppointment.provider}</p>
                </div>
              ) : (
                <p className="text-xs text-ink-faint">Not yet scheduled</p>
              )}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[12.6px]">
                <FileText className="h-4 w-4 text-ink-faint" /> Intake_Form.pdf
              </div>
              <div className="flex items-center gap-2 text-[12.6px]">
                <FileText className="h-4 w-4 text-ink-faint" /> Insurance_Card.jpg
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <AiInsightsPanel lead={lead} />

          <Card>
            <Tabs defaultValue="timeline">
              <TabsList className="px-4">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="appointments">Appointments</TabsTrigger>
                <TabsTrigger value="audit">Activity Log</TabsTrigger>
              </TabsList>
              <div className="p-4">
                <TabsContent value="timeline">
                  <LeadTimeline activities={activities ?? []} />
                </TabsContent>
                <TabsContent value="notes">
                  {notes.length === 0 ? (
                    <p className="text-xs text-ink-faint">No standalone notes yet — notes appear in the timeline.</p>
                  ) : null}
                </TabsContent>
                <TabsContent value="tasks">
                  <p className="text-xs text-ink-faint">
                    Task detail for this lead lives on the{" "}
                    <Link href="/tasks" className="text-brand-600 font-semibold">
                      Tasks
                    </Link>{" "}
                    board.
                  </p>
                </TabsContent>
                <TabsContent value="appointments">
                  {lead.nextAppointment ? (
                    <p className="text-[12.8px]">
                      {formatDateTime(lead.nextAppointment.date)} with {lead.nextAppointment.provider}
                    </p>
                  ) : (
                    <p className="text-xs text-ink-faint">No appointments booked yet.</p>
                  )}
                </TabsContent>
                <TabsContent value="audit">
                  <div className="flex flex-col gap-2 text-[12.6px]">
                    {(activities ?? []).map((a) => (
                      <div key={a.id} className="flex justify-between border-b border-border pb-1.5">
                        <span>{a.headline}</span>
                        <span className="text-ink-faint">{formatDateTime(a.occurredAt)}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-border pb-2 last:border-0 last:pb-0">
      <span className="text-ink-faint">{label}</span>
      <span className="font-semibold text-right">{value}</span>
    </div>
  );
}
