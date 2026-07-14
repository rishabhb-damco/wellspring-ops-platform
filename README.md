# Wellspring Ops

Production-grade Next.js implementation of the Wellspring Operations Platform — the CRM/pipeline tool for Wellspring Therapeutic Partners' intake team. Built from the approved PRD, Frontend Technical Specification, and UI Prototype for this project.

Every screen is real, interactive React — not a static mockup. Data is served by a mock API layer (see [Mock data](#mock-data)) so the whole app runs standalone with no backend, database, or environment variables required.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Components | Hand-built shadcn/ui-style primitives on Radix UI |
| Server state | TanStack Query |
| Tables | TanStack Table |
| Forms | React Hook Form + Zod |
| Global UI state | Zustand |
| Charts | Recharts (+ a small custom SVG bubble map) |
| Icons | Lucide |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll land on `/dashboard`.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

No environment variables are required. This build has no `.env` file and needs none — all data comes from the in-memory mock layer under `lib/mock/`.

## Project structure

```
app/                        Routes only (App Router)
  (auth)/login/              Sign-in screen
  (app)/                     Authenticated shell (sidebar + top bar)
    dashboard/                Main dashboard
    pipeline/                 Kanban board
    leads/                    Table, [leadId] detail, new, merge
    calendar/                 Week/day/month scheduling view
    tasks/                    Task queue + team workload
    reports/                  Funnel, referral, insurance, provider reports
    executive/                Leadership overview + forecast
    settings/                 Users, permissions, integrations, sync, notifications, audit
components/
  ui/                        Base primitives (button, input, dialog, table, ...)
  shared/                    Composed cross-feature components (DataTable, KpiCard, ...)
  layout/                    Sidebar, Topbar, AppShell
  charts/                    Recharts wrappers (trend, donut, funnel, leaderboard)
features/
  leads/  tasks/  dashboard/  notifications/
    components/  hooks/  schema/            One folder per domain
services/                    Mock "API" functions (one file per domain)
lib/
  mock/                      Seed data + derived aggregate calculations
  utils.ts                   cn(), formatters, avatar color hashing
store/                       Zustand stores (UI-only state)
providers/                   QueryClient, Theme, app-wide providers
types/                       Shared domain types
constants/                   Nav items, pipeline stage metadata, query keys
```

## Mock data

There's no backend. `services/*.service.ts` expose the same async, Promise-based shape a real API client would (including a simulated network delay), backed by in-memory arrays in `lib/mock/`. TanStack Query hooks in each `features/*/hooks/` folder are the only thing screens call — swapping the mock services for real `fetch` calls against a real API is a same-shape drop-in, not a rewrite.

KPIs, funnels, and leaderboards are computed from the actual mock lead/task data (see `lib/mock/derived.ts`), not hardcoded — creating a lead, moving a pipeline stage, or completing a task updates the numbers you see elsewhere in the app.

## Deployment

Zero-config on both:

**Vercel**
```bash
npx vercel --prod
```

**Netlify**
```bash
npx netlify-cli deploy --prod
```

Both auto-detect Next.js and require no configuration file — no environment variables to set.
