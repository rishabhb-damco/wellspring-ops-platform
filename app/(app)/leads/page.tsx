"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Search, Download, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { DataTable } from "@/components/shared/data-table";
import { ErrorState } from "@/components/shared/error-state";
import { StageBadge, InsuranceBadge } from "@/components/shared/status-badge";
import { useLeads } from "@/features/leads/hooks/use-leads";
import { staffById } from "@/lib/mock/staff";
import { formatDate } from "@/lib/utils";
import type { Lead } from "@/types/domain";

const columns: ColumnDef<Lead, unknown>[] = [
  {
    accessorKey: "name",
    header: "Lead",
    cell: ({ row }) => {
      const lead = row.original;
      const owner = staffById(lead.ownerId);
      return (
        <div className="flex items-center gap-2.5">
          <Avatar name={lead.name} color={owner.color} size="sm" />
          <div>
            <p className="font-semibold text-[13px]">{lead.name}</p>
            <p className="text-[11px] text-ink-faint">
              {lead.displayId} · {lead.location}
            </p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => <StageBadge stage={row.original.stage} />,
  },
  {
    accessorKey: "referralChannel",
    header: "Source",
  },
  {
    id: "insurance",
    header: "Insurance",
    accessorFn: (row) => row.insurance.carrier,
    cell: ({ row }) => (
      <InsuranceBadge carrier={row.original.insurance.carrier} eligible={row.original.insurance.eligible} />
    ),
  },
  {
    id: "owner",
    header: "Owner",
    cell: ({ row }) => {
      const owner = staffById(row.original.ownerId);
      return <Avatar name={owner.name} color={owner.color} size="sm" />;
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => <span className="tabular-nums">{formatDate(row.original.createdAt)}</span>,
  },
];

export default function LeadsPage() {
  const searchParams = useSearchParams();
  // Seeds from ?q= so the topbar's global search (and any other future deep link)
  // lands here pre-filled instead of on a blank, silently-ignored search box.
  const [search, setSearch] = React.useState(() => searchParams.get("q") ?? "");
  const { data: leads, isLoading, isError, refetch } = useLeads({ search: search || undefined });
  const router = useRouter();

  return (
    <div>
      <PageHeader
        title="Leads"
        subtitle={leads ? `${leads.length} matching leads` : "Loading…"}
        actions={
          <>
            <Button variant="secondary" size="sm">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button size="sm" onClick={() => router.push("/leads/new")}>
              <Plus className="h-4 w-4" /> New Lead
            </Button>
          </>
        }
      />

      <div className="flex items-center gap-2 mb-3 max-w-xs">
        <div className="flex flex-1 items-center gap-2 rounded-md border border-border-strong bg-surface px-2.5 py-1.5">
          <Search className="h-4 w-4 text-ink-faint" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads…"
            className="flex-1 bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      <Card>
        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : (
          <DataTable
            columns={columns}
            data={leads ?? []}
            isLoading={isLoading}
            onRowClick={(lead) => router.push(`/leads/${lead.id}`)}
            emptyTitle="No leads match your search"
            emptyDescription="Try a different name or Client ID."
            pageSize={12}
          />
        )}
      </Card>
    </div>
  );
}
