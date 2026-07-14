# Wellspring Ops

Production Next.js implementation of the Wellspring Operations Platform — the CRM/pipeline tool for Wellspring Therapeutic Partners' intake team, built from the approved PRD, Frontend Technical Specification, and UI Prototype for this project.

Every screen is real, interactive React — not a static mockup. The app is fully self-contained: it runs with `npm install && npm run dev` and needs no database, backend, or environment variables. All data is served by a mock API layer (see [Mock data](#mock-data)) that mirrors the shape a real backend would return, so wiring up a real API later is a swap, not a rewrite.

## Project overview

| | |
|---|---|
| **Client** | Wellspring Therapeutic Partners (mental health / private practice, Troy & Clinton Township, MI) |
| **Purpose** | Replace a Google Sheets–based lead pipeline with a real operations platform: pipeline board, lead management, scheduling, tasks, reporting, and admin |
| **Screens** | Login, Dashboard, Pipeline Board, Leads (table + detail + intake + merge), Calendar, Tasks, Reports, Executive Overview, Settings (Users / Permissions / Integrations / Sheets Sync / Notifications / Audit Log) |
| **Status** | Frontend complete on mock data — see [Current implementation status](#current-implementation-status) |

## Technology stack

| Layer | Choice | Version | Notes |
|---|---|---|---|
| Framework | Next.js (App Router) | 15.5.20 | Deliberately pinned to the 15.x stable line — see note below |
| Language | TypeScript | 5.x, `strict: true` | |
| Styling | Tailwind CSS | v4 | CSS-first config — design tokens live in `app/globals.css` under `@theme`, **there is intentionally no `tailwind.config.*` file**; that's how v4 works, not an omission |
| Components | Hand-built shadcn/ui-style primitives on Radix UI primitives | — | Not generated via the shadcn CLI, so there's no `components.json`; the components in `components/ui/` follow the same file-per-component, Tailwind-variant convention shadcn/ui uses |
| Server state | TanStack Query | 5.x | Every screen's data access goes through a query/mutation hook, never a direct fetch in a component |
| Tables | TanStack Table | 8.x | Powers the reusable `DataTable` in `components/shared/` |
| Forms | React Hook Form + Zod | RHF 7.x, Zod 4.x | `@hookform/resolvers` bridges the two; Zod schemas are the single source of truth for both validation and TypeScript types |
| Global UI state | Zustand | 5.x | Deliberately small — only mobile-nav open/close and theme; everything else is server state (TanStack Query) or local component state |
| Charts | Recharts | 3.x | Plus one small hand-built SVG bubble map on the Executive screen (no chart library has a good primitive for it) |
| Icons | Lucide | 1.x | |
| Toasts | Sonner | 2.x | |

**Why Next.js 15, not 16:** the project was originally scaffolded on Next.js 16.2.10 / React 19.2, which hit a reproducible Turbopack build bug (`Expected workStore to be initialized`) unrelated to any application code — confirmed by building the identical source from a different filesystem path. Next.js 15.5.20 is the current stable line, fully supports every pattern used here (async `params`, Server/Client Component split, etc.), and builds cleanly.

## Folder structure

```
app/                          Routes only (App Router) — no business logic lives here
  (auth)/login/                 Sign-in screen
  (app)/                        Authenticated shell (sidebar + top bar), layout.tsx sets dynamic rendering
    dashboard/                   Main dashboard — KPIs, funnel, trend, source mix, tasks, activity, alerts
    pipeline/                    Kanban board (drag-and-drop stage changes)
    leads/                       Table view (search, sort, paginate)
      [leadId]/                   Lead detail — profile, insurance, timeline, AI insights panel, tabs
      [leadId]/merge/              Duplicate-merge reconciliation screen
      new/                        Structured intake form (RHF + Zod, conditional guardian fields)
    calendar/                    Day / Week / Month scheduling view
    tasks/                       Task queue (overdue / today / upcoming / completed) + team workload
    reports/                     Funnel, referral, insurance, provider, and trend reports
    executive/                   Leadership overview, forecast, service-area map, bottlenecks
    settings/                    Users, Permissions, Integrations, Google Sheets Sync, Notifications, Audit Log
  layout.tsx                    Root layout — fonts, providers
  globals.css                  Design tokens (Tailwind v4 @theme) + base styles
  not-found.tsx                 Global 404
components/
  ui/                          Base primitives: button, input, select, dialog, sheet, table, tabs, badge, ...
  shared/                      Composed, cross-feature components: DataTable, KpiCard, StatusBadge, PageHeader, EmptyState, ErrorState
  layout/                      Sidebar, Topbar, AppShell
  charts/                      Recharts wrappers: TrendChart, DonutChart, FunnelBars, LeaderboardBars
features/
  leads/  tasks/  dashboard/  notifications/
    components/                 Feature-specific UI (KanbanCard, LeadTimeline, AiInsightsPanel, ...)
    hooks/                      TanStack Query hooks — the only thing screens call for data
    schema/                     Zod schemas (leads only, for the intake form)
services/                      Mock "API" functions — one file per domain, same async shape a real client would have
lib/
  mock/                         Seed data (leads, tasks, staff, activities, notifications, appointments) + derived aggregate calculations
  utils.ts                      cn(), date/relative-time formatters, avatar color hashing
store/                         Zustand stores (UI-only state — see Global UI state above)
providers/                     QueryClientProvider, ThemeProvider, TooltipProvider, Toaster — composed in AppProviders
types/                         Shared domain types (Lead, Task, Activity, Staff, ...)
constants/                     Sidebar nav items, pipeline stage metadata + colors, TanStack Query key factory
public/                        Empty — favicon is served via app/favicon.ico (App Router convention)
```

## Installation

```bash
npm install
```

No environment variables, no `.env` file, no database, no external accounts required.

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll land on `/dashboard`. Every screen is reachable from the sidebar; the mobile hamburger menu opens the same sidebar as an overlay below 768px.

Sign-in at `/login` doesn't check a real credential — any syntactically valid email + a 6+ character password signs you in (there's no backend to check against; see [Current implementation status](#current-implementation-status)).

## Build

```bash
npm run build   # production build — see Verified build below
npm run start   # serve that build locally on port 3000
```

## Available scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build (TypeScript check + ESLint + route compilation) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint on its own |

## Verified build

Last verified on Next.js 15.5.20:

```
Route (app)                                 Size  First Load JS
┌ ○ /                                      134 B         102 kB
├ ○ /_not-found                            134 B         102 kB
├ ƒ /calendar                            3.33 kB         115 kB
├ ƒ /dashboard                           5.21 kB         261 kB
├ ƒ /executive                           5.36 kB         131 kB
├ ƒ /leads                               18.1 kB         144 kB
├ ƒ /leads/[leadId]                      13.6 kB         176 kB
├ ƒ /leads/[leadId]/merge                4.17 kB         139 kB
├ ƒ /leads/new                           11.9 kB         192 kB
├ ○ /login                               2.32 kB         151 kB
├ ƒ /pipeline                            5.69 kB         141 kB
├ ƒ /reports                             1.64 kB         245 kB
├ ƒ /settings                            8.87 kB         121 kB
└ ƒ /tasks                               6.09 kB         145 kB

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

Zero TypeScript errors, zero ESLint errors, all 14 routes compile.

## Deployment

Zero-config on both platforms — no environment variables to set.

**Vercel**
```bash
npx vercel --prod
```
`vercel.json` just pins framework detection; Vercel's Next.js runtime handles the rest.

**Netlify**
```bash
npx netlify-cli deploy --prod
```
`netlify.toml` wires up `@netlify/plugin-nextjs`, which Netlify would otherwise auto-detect anyway.

## Mock data

There's no backend. `services/*.service.ts` expose the same async, Promise-based shape a real API client would (including a simulated network delay), backed by in-memory arrays in `lib/mock/` (`leads.ts`, `tasks.ts`, `staff.ts`, `activities.ts`, `notifications.ts`, `appointments.ts`). `lib/mock/derived.ts` computes KPIs, funnels, source mix, and leaderboards **from that same data** rather than hardcoding numbers — moving a Kanban card, completing a task, or submitting the intake form updates figures shown elsewhere in the app within the current session.

TanStack Query hooks in each `features/*/hooks/` folder are the *only* thing screens call for data. Swapping the mock services for real `fetch`/API-client calls is a same-shape drop-in — no hook, component, or screen needs to change, only the inside of the `services/` functions.

Data resets on every full page reload / server restart — nothing is persisted, by design (there's nowhere to persist it to yet).

## Current implementation status

**Done:**
- All 9 primary screens, fully interactive, on the approved design system
- Real drag-and-drop pipeline board, sortable/searchable leads table, dynamic lead detail routing
- Structured intake form with Zod validation, conditional guardian fields for minors, insurance-eligibility warning
- Duplicate detection banner + merge reconciliation screen (seeded with one demo duplicate pair)
- Task completion with optimistic UI updates
- Dashboards, reports, and executive KPIs computed live from the mock dataset

**Not yet done (by design — no backend exists to do it against):**
- Authentication is cosmetic only (no session, no real credential check, no protected-route middleware)
- No persistence — mock data lives in memory for the life of the server process
- No Google Sheets sync (the Settings → Sync tab is a static UI mock of what that screen will show)
- No role-based access control enforcement (the Permissions tab in Settings displays a matrix; nothing actually gates behavior by role yet)
- No real-time updates between browser tabs/sessions

## Future backend integration notes

The seam is intentionally narrow:

1. Replace the bodies of the functions in `services/*.service.ts` with real HTTP calls (or a generated API client). Keep the same function names, parameters, and return types — every hook in `features/*/hooks/` is already written against that contract.
2. Introduce real auth (session cookie, JWT, or provider of choice) behind `app/(auth)/login/page.tsx` and add a `middleware.ts` at the project root to protect the `(app)` route group. Nothing else needs to change to support that.
3. Move `lib/mock/derived.ts`'s aggregate calculations server-side (an API endpoint or a server component) once there's a real dataset large enough that client-side computation stops being free.
4. Wire the Settings → Google Sheets Sync tab to a real sync job/status endpoint once that backend service exists; the UI shell is already built.
5. Add role-based conditional rendering (a `<Can>`-style permission check) once real roles come from the auth layer — the Permissions matrix in Settings already describes the intended shape.
