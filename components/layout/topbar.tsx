"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Menu, Search, Bell, CheckSquare, Plus, Moon, Sun } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/ui-store";
import { useTheme } from "@/providers/theme-provider";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import { useTasks } from "@/features/tasks/hooks/use-tasks";

export function Topbar() {
  const toggleMobileNav = useUIStore((s) => s.toggleMobileNav);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const { data: notifications } = useNotifications();
  const { data: tasks } = useTasks();
  const [search, setSearch] = React.useState("");

  const unread = notifications?.filter((n) => !n.read) ?? [];
  const dueTodayCount = tasks?.filter((t) => t.status !== "completed").length ?? 0;

  const submitSearch = () => {
    if (search.trim()) router.push(`/leads?q=${encodeURIComponent(search.trim())}`);
  };

  const showNotifications = () => {
    if (unread.length === 0) {
      toast.info("You're all caught up — no unread notifications.");
      return;
    }
    toast.info(unread[0].title, { description: unread[0].detail });
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface px-3.5 md:px-5">
      <button
        className="md:hidden flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-soft"
        onClick={toggleMobileNav}
        aria-label="Toggle navigation"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="hidden sm:flex flex-1 max-w-[420px] items-center gap-2 rounded-md border border-border bg-surface-2 px-3 py-2 text-ink-faint">
        <Search className="h-4 w-4 shrink-0" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submitSearch();
          }}
          placeholder="Search leads by name or Client ID…"
          aria-label="Search leads"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink-faint text-ink"
        />
        <span className="text-[10.5px] border border-border-strong rounded px-1.5 py-0.5 font-mono text-ink-faint">
          ↵
        </span>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <Button size="sm" onClick={() => router.push("/leads/new")}>
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Lead</span>
        </Button>
        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-soft hover:bg-surface-2"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <Link
          href="/tasks"
          className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-soft hover:bg-surface-2"
          aria-label={`Tasks — ${dueTodayCount} open`}
        >
          <CheckSquare className="h-4 w-4" />
          {dueTodayCount > 0 && (
            <span className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-danger px-1 text-[9px] font-bold text-white flex items-center justify-center">
              {dueTodayCount}
            </span>
          )}
        </Link>
        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-soft hover:bg-surface-2"
          aria-label={`Notifications — ${unread.length} unread`}
          onClick={showNotifications}
        >
          <Bell className="h-4 w-4" />
          {unread.length > 0 && (
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
          )}
        </button>
        <Avatar name="Sarah Jennings" color="#6b46c1" size="sm" />
      </div>
    </header>
  );
}
