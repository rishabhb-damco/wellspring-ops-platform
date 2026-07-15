"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MoreVertical, Settings, LogOut } from "lucide-react";
import { toast } from "sonner";
import { NAV_ITEMS } from "@/constants/nav";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUIStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen);
  const closeMobileNav = useUIStore((s) => s.closeMobileNav);

  return (
    <>
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={closeMobileNav}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          "fixed md:sticky top-0 z-50 flex h-screen w-[236px] flex-col border-r border-border bg-surface transition-transform md:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center gap-2.5 px-4 py-4">
          <div className="h-7 w-7 rounded-md bg-brand text-white flex items-center justify-center font-bold text-sm">
            W
          </div>
          <div>
            <p className="text-sm font-bold leading-none">Wellspring Ops</p>
            <p className="text-[10.5px] uppercase tracking-wide text-ink-faint mt-0.5">
              Operations Platform
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-2">
          <p className="px-2.5 pt-2 pb-1.5 text-[10.5px] uppercase tracking-wide text-ink-faint">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileNav}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 mb-0.5 text-[13.3px] font-medium transition-colors",
                  active
                    ? "bg-brand-soft text-brand-600 font-semibold"
                    : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 border-t border-border p-3">
          <Avatar name="Sarah Jennings" color="#6b46c1" />
          <div className="min-w-0">
            <p className="text-[12.6px] font-semibold truncate">Sarah Jennings</p>
            <p className="text-[11px] text-ink-faint truncate">Intake Coordinator</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="Account menu"
                className="ml-auto shrink-0 rounded p-1 text-ink-faint hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => router.push("/settings")}>
                <Settings className="h-3.5 w-3.5" /> Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => toast.info("Sign-out isn't wired to real auth in this MVP build.")}
              >
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </>
  );
}
