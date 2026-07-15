"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { LeaderboardBars } from "@/components/charts/leaderboard-bars";
import { useTasks, useCompleteTask } from "@/features/tasks/hooks/use-tasks";
import { computeStaffWorkload } from "@/lib/mock/derived";
import { formatDateTime } from "@/lib/utils";
import { CalendarClock, CheckSquare, AlarmClock, ListChecks } from "lucide-react";
import type { Task } from "@/types/domain";

const TYPE_TONE: Record<Task["type"], "brand" | "warning" | "neutral"> = {
  follow_up: "warning",
  reminder: "brand",
  ops: "neutral",
};

function groupTasks(tasks: Task[]) {
  const now = new Date("2026-07-13T13:00:00Z").getTime();
  const dayMs = 86_400_000;
  const overdue = tasks.filter((t) => t.status !== "completed" && new Date(t.dueAt).getTime() < now);
  const today = tasks.filter(
    (t) => t.status !== "completed" && new Date(t.dueAt).getTime() >= now && new Date(t.dueAt).getTime() < now + dayMs
  );
  const upcoming = tasks.filter((t) => t.status !== "completed" && new Date(t.dueAt).getTime() >= now + dayMs);
  const completed = tasks.filter((t) => t.status === "completed");
  return { overdue, today, upcoming, completed };
}

function TaskRow({ task }: { task: Task }) {
  const completeTask = useCompleteTask();
  const done = task.status === "completed";
  return (
    <div className="flex items-center gap-2.5 py-2 border-b border-border last:border-0">
      <button
        className={`h-4 w-4 rounded border shrink-0 ${done ? "bg-success border-success" : "border-border-strong hover:border-brand"}`}
        onClick={() => !done && completeTask.mutate(task.id)}
        aria-label="Complete task"
      />
      <div className="min-w-0 flex-1">
        <p className={`text-[13px] font-semibold truncate ${done ? "line-through text-ink-faint" : ""}`}>
          {task.title}
        </p>
        <p className="text-[11px] text-ink-faint">
          {done ? `Completed ${formatDateTime(task.completedAt!)}` : formatDateTime(task.dueAt)}
          {task.leadDisplayId ? ` · ${task.leadDisplayId}` : ""}
        </p>
      </div>
      <Badge variant={TYPE_TONE[task.type]}>{task.type.replace("_", " ")}</Badge>
    </div>
  );
}

export default function TasksPage() {
  const { data: tasks, isLoading, isError, refetch } = useTasks();
  const workload = computeStaffWorkload();

  if (isError) {
    return <ErrorState onRetry={() => refetch()} />;
  }

  if (isLoading || !tasks) {
    return (
      <div className="flex flex-col gap-3">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const { overdue, today, upcoming, completed } = groupTasks(tasks);

  return (
    <div>
      <PageHeader
        title="Tasks"
        subtitle={`${tasks.filter((t) => t.status !== "completed").length} open across the team`}
        actions={
          <Button
            size="sm"
            onClick={() => toast.info("A task-creation form isn't built in this MVP yet — tasks are seeded from mock data and automation rules.")}
          >
            <Plus className="h-4 w-4" /> New Task
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <KpiCard label="Today" value={today.length} icon={CalendarClock} tone="brand" />
        <KpiCard label="Overdue" value={overdue.length} icon={AlarmClock} tone="danger" />
        <KpiCard label="Upcoming" value={upcoming.length} icon={ListChecks} tone="info" />
        <KpiCard label="Completed (wk)" value={completed.length} icon={CheckSquare} tone="success" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Tasks</CardTitle>
          </CardHeader>
          <div className="p-3">
            {overdue.length > 0 && (
              <>
                <p className="text-[11px] font-bold uppercase text-danger mb-1 mt-1 px-1">Overdue</p>
                {overdue.map((t) => (
                  <TaskRow key={t.id} task={t} />
                ))}
              </>
            )}
            {today.length > 0 && (
              <>
                <p className="text-[11px] font-bold uppercase text-ink-faint mb-1 mt-3 px-1">Today</p>
                {today.map((t) => (
                  <TaskRow key={t.id} task={t} />
                ))}
              </>
            )}
            {upcoming.length > 0 && (
              <>
                <p className="text-[11px] font-bold uppercase text-ink-faint mb-1 mt-3 px-1">Upcoming</p>
                {upcoming.map((t) => (
                  <TaskRow key={t.id} task={t} />
                ))}
              </>
            )}
            {completed.length > 0 && (
              <>
                <p className="text-[11px] font-bold uppercase text-ink-faint mb-1 mt-3 px-1">Completed</p>
                {completed.map((t) => (
                  <TaskRow key={t.id} task={t} />
                ))}
              </>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Workload</CardTitle>
          </CardHeader>
          <div className="p-4">
            <LeaderboardBars
              max={12}
              rows={workload.map((w) => ({
                label: w.staff.name.split(" ")[0] + " " + w.staff.name.split(" ")[1]?.[0],
                value: w.owned,
                avatarName: w.staff.name,
                avatarColor: w.staff.color,
              }))}
            />
            <Link href="/executive" className="mt-3 inline-block text-xs font-semibold text-brand-600">
              View full team performance →
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
