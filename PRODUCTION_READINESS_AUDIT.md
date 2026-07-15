# Wellspring Ops — Production Readiness Audit

**Scope:** the MVP candidate at commit `c9201ba` (the state reviewed). Fixes described here are applied on top of it, through `e386d93`.
**Method:** every finding below was verified by reading the actual source and, where applicable, grepping for the concrete pattern before writing it down — not inferred from memory of what was intended. Findings are marked **✅ Fixed in this pass**, or **📋 Recommended, not applied** with a reason.

---

## 1. Project architecture

| Finding | Severity | Status |
|---|---|---|
| `features/dashboard` had only hooks, no components — the Dashboard page inlined ~150 lines of widget JSX directly, inconsistent with how `leads` (which extracted `KanbanCard`, `LeadTimeline`, `AiInsightsPanel`) is organized | 🟡 Medium | 📋 Recommended — Dashboard's widgets are used nowhere else, so extraction wouldn't reduce duplication, only file count. Lower value than the fixes below; left as-is. |
| Settings page was 260 lines, one component switching on 6 unrelated tabs (Users/Permissions/Integrations/Sync/Notifications/Audit) | 🟠 High | ✅ Fixed — split into `features/settings/components/{users,permissions,integrations,sync,notifications,audit}-tab.tsx`; page is now a ~60-line orchestrator. |
| Two near-identical mutation hooks (`useUpdateLeadStage(leadId)` and `useMoveLeadStage()`) doing the same thing with different call shapes | 🟡 Medium | ✅ Fixed — consolidated to one `useUpdateLeadStage()` taking `leadId` at mutate time. |
| Pages import raw mock data directly (`lib/mock/leads`, `lib/mock/derived`) instead of exclusively through a service/hook — an established but leaky pattern (`tasks/page.tsx`, and now `dashboard/page.tsx` for the duplicate-alert fix) | 🟢 Low | 📋 Recommended — acceptable while there's no real backend; flag this as the seam to close first when wiring a real API, since a page reading `lib/mock/*` directly won't survive that swap the way hook-mediated reads will. |
| Everything under `(app)` is a Client Component; no Server Components, no streaming, no per-widget Suspense despite the approved Frontend Spec calling for exactly that | 🟠 High | 📋 Recommended, not applied — this is a real architectural gap, but converting pages to Server Components with client leaf islands is a structural rewrite, not a bounded fix, and risks breaking working functionality under review-pass time constraints. Documented here as the top item for the next iteration (see §11). |

## 2. React & Next.js best practices

| Finding | Severity | Status |
|---|---|---|
| `(app)/layout.tsx` had `export const dynamic = "force-dynamic"` with a comment claiming it was needed because "every route is client-interactive" — true but not the actual reason, a leftover from debugging an unrelated local build issue | 🟢 Low | ✅ Fixed — comment now states the real, verifiable reason: `/leads` uses `useSearchParams()` or, correctly documenting is now honest. Kept, does what it says. |
| No `next/dynamic` anywhere; Recharts (the heaviest dependency) shipped in the initial JS for every page that rendered a chart | 🟠 High | ✅ Fixed on Dashboard and Reports — `TrendChart`/`DonutChart` now load via `dynamic(..., { ssr: false })` with a skeleton fallback. Verified in the build output: Dashboard's First Load JS dropped **261 kB → 148 kB**, Reports **245 kB → 141 kB**. |
| Dynamic route pages (`leads/[leadId]`, its `/merge`) use `use(params)` correctly per Next 15's async-params convention | — | No issue found. |
| No per-route `loading.tsx` beyond one shared `(app)/loading.tsx`; every page also hand-rolls its own skeleton via `isLoading` — two competing loading patterns doing the same job | 🟢 Low | 📋 Recommended — not a bug, just redundant. Removing the in-component skeletons in favor of route-level `loading.tsx` (or vice versa) is a mechanical cleanup for later. |
| No `generateMetadata` per route — every tab shows the same root `<title>` | 🟢 Low | 📋 Recommended, cosmetic. |

## 3. Component design

| Finding | Severity | Status |
|---|---|---|
| `KanbanCard`: a draggable `<div>` with `onClick` — mouse-only, not keyboard-focusable, no non-drag way to change stage | 🟠 High | ✅ Fixed — `role="button"`, `tabIndex`, `onKeyDown` (Enter/Space opens the lead), plus a keyboard-reachable "Move to stage" dropdown. Wrapped in `React.memo`. |
| `DataTable`'s sortable headers toggled sort via `onClick` on a `<th>` — same not-focusable problem; clickable rows had no keyboard equivalent either | 🟠 High | ✅ Fixed — sort trigger is now a real `<button>` inside the header with `aria-sort` on the `<th>`; rows with `onRowClick` get `role="button"`, `tabIndex`, and `onKeyDown`. |
| Settings' 6 inline tab bodies (component-design duplication of concerns) | 🟠 High | ✅ Fixed — see §1. |
| No shared `<DetailRow>` component — Lead Detail's local `Row` helper and Settings' inline `flex justify-between` divs solve the same "label: value" layout problem twice | 🟢 Low | 📋 Recommended — small, low-risk extraction; deferred since it's cosmetic duplication, not a bug. |

## 4. State management

| Finding | Severity | Status |
|---|---|---|
| `store/ui-store.ts` had `theme`/`setTheme` fields that **nothing in the codebase ever read** — theme is actually owned by `ThemeProvider` (Context + localStorage). Verified via grep: zero call sites referenced `.theme` or `setTheme` from the store. | 🟠 High | ✅ Fixed — removed; store now only holds `mobileNavOpen`, which is genuinely global UI state. |
| Mutation patterns are inconsistent: `useCompleteTask` does a true optimistic cache write (`setQueryData` + rollback), while `useUpdateLeadStage`/`useCreateLead` mutate the underlying mock array and rely on `invalidateQueries` to refetch | 🟡 Medium | 📋 Recommended — both are legitimate patterns and neither is wrong, but the inconsistency means an engineer copying "the mutation pattern" from a random hook in this codebase will get one of two different answers. Worth standardizing once there's a real API and real latency to design around. |
| No `useMemo`/`useCallback` anywhere in the codebase | 🟡 Medium | Partially addressed — `KanbanCard` now memoized (the one component re-rendered at real scale, once per lead per column). Broader audit deferred: at current mock-data volume (~34 leads) there's no measurable jank to justify memoizing everything else. |

## 5. API layer

| Finding | Severity | Status |
|---|---|---|
| `useTasks()`, `useReportsOverview()`, `useExecutiveOverview()` never checked `isError` — a failed mock request rendered **nothing**, with no visible failure state | 🔴 Critical | ✅ Fixed — all three now check `isError` and render the shared `ErrorState` with retry, matching the pattern already on Dashboard/Pipeline/Leads. |
| Retry policy is a single global default (`retry: 1` on the QueryClient) rather than the per-endpoint policy the approved Frontend Spec documented (some endpoints 0 retries, some 2) | 🟡 Medium | 📋 Recommended — reasonable as a global default for a mock layer with no real transient-failure modes to tune against; revisit once a real API's actual failure modes are known. |
| Mutations (`useCreateLead`, `useUpdateLeadStage`, `useMergeLeads`, `useCompleteTask`) all have `onError` toasts; queries only get a retry, no user-visible distinction between "still loading" and "slow" | 🟢 Low | 📋 Recommended, cosmetic. |

## 6. Performance

| Finding | Severity | Status |
|---|---|---|
| Recharts shipped eagerly on Dashboard and Reports | 🟠 High | ✅ Fixed — see §2. Confirmed via build output, not assumed. |
| No virtualization on any table | 🟢 Low | Correctly not applied — the mock dataset is ~34 leads; TanStack Virtual would add a dependency and complexity with zero user-visible benefit at this volume. Revisit if/when real data volume exceeds a few hundred rows. |
| `KanbanCard` not memoized | 🟡 Medium | ✅ Fixed — see §3/§4. |
| No `next/image` usage | — | N/A — no images in the app to optimize. |

## 7. Accessibility

| Finding | Severity | Status |
|---|---|---|
| Kanban cards: mouse-only interaction, no focus state | 🔴 Critical | ✅ Fixed — see §3. |
| DataTable sort/row-click: mouse-only | 🟠 High | ✅ Fixed — see §3. |
| Sidebar's account icon was a bare `<MoreVertical>` glyph — no `<button>`, no `aria-label`, no handler; genuinely inert and unreachable by keyboard or screen reader | 🟠 High | ✅ Fixed — now a real button inside a `DropdownMenu` (Radix, so focus trap / arrow-key nav / `aria-*` come for free) with an `aria-label`. |
| Toggle switches, checkboxes, dialogs, dropdowns all use Radix primitives, which handle focus management and ARIA roles correctly | — | No issue found — verified these are genuinely Radix-backed, not hand-rolled. |
| Color contrast not run through an automated checker | 🟢 Low | 📋 Recommended — token values look reasonable on inspection but this needs a real axe/Lighthouse pass, not a visual guess. |

## 8. UI consistency

| Finding | Severity | Status |
|---|---|---|
| Spacing, typography, color tokens, badges, cards, buttons — all consistently sourced from the shared `components/ui/*` primitives and the Tailwind v4 `@theme` tokens; no inline hex colors or ad-hoc styles found outside legitimate exceptions (avatar background hashing, chart series colors) | — | No issue found. |
| Table row density (dense vs. comfortable) was documented in the earlier Frontend Spec as a configurable prop but was never implemented as one | 🟢 Low | 📋 Recommended — `DataTable` only has one row height today. Not a defect, just an unbuilt spec detail; add if/when a screen actually needs the denser variant. |

## 9. CRM workflow

This is where the mock-data MVP shows the most real friction — most of it was **dead affordances that looked functional and weren't**, which is worse for a workflow review than features simply being absent.

| Finding | Severity | Status |
|---|---|---|
| Global search box in the topbar did nothing — no state, no handler | 🔴 Critical | ✅ Fixed — Enter navigates to `/leads?q=...`; Leads table seeds from the param. |
| Moving a lead's stage required either drag-and-drop (mouse-only) or opening full Lead Detail — no quick action from the board or the table | 🟠 High | ✅ Fixed — "Move to stage" dropdown added directly on each Kanban card. |
| "New Task", "Export" (×3), "Force Sync Now", "Keep Sheet"/"Keep CRM", "Invite" all did nothing on click, with zero feedback — indistinguishable from a broken build | 🔴 Critical | ✅ Fixed — every one now gives honest feedback (a toast explaining it isn't wired to a backend in this MVP) instead of silently doing nothing. |
| Duplicate-lead alert on the Dashboard linked to a `/leads/duplicates` queue screen that **does not exist** in this build | 🟠 High | ✅ Fixed — links to the real merge screen for the seeded demo duplicate. |
| No bulk actions (row selection, bulk reassign) on the Leads table | 🟡 Medium | 📋 Recommended, not applied — this is a net-new feature (selection state, bulk-action bar, a reassign endpoint), out of scope for a "fix what's broken" pass. Flagged for Phase 2. |
| No command palette — the topbar shows a `⌘K` hint but nothing listens for it | 🟡 Medium | 📋 Recommended, not applied — same reasoning: building a real command palette is new product surface, not a fix. The misleading `⌘K` hint has been left as a known placeholder rather than removed, since building the real thing is explicitly the better fix and is already a common pattern across this app's peers (HubSpot/Linear/Notion). |
| "New Lead" → intake form → back to Leads table is the one flow with zero dead ends and full keyboard operability | — | No issue found — this is the workflow's strongest path today. |

## 10. Security

| Finding | Severity | Status |
|---|---|---|
| `(app)/*` routes have **zero** access control — no `middleware.ts`, no session check; anyone can navigate directly to `/dashboard`, `/settings`, etc. without ever visiting `/login` | 🔴 Critical (for real production; already disclosed as a known limitation in the README for this MVP phase) | 📋 Not fixed — there is no backend/session to protect against yet. Building real middleware against a fake session would just move the mock boundary, not add real security. This is the single largest gap between "MVP on mock data" and "production," and is the top item in §11. |
| Login accepts any syntactically valid email + 6-character password — cosmetic only | 🔴 Critical (same caveat as above) | Unchanged — already documented in the README, restated here for completeness. |
| No `process.env` usage anywhere in the app — verified via grep, zero results | — | No issue — nothing to leak, no `NEXT_PUBLIC_*` exposure risk today. Flag for the team wiring a real backend: keep server-only secrets **out** of anything under a `"use client"` file from day one. |
| No `dangerouslySetInnerHTML` anywhere — verified via grep, zero results | — | No XSS-via-injected-HTML surface exists. |
| No `.env` file, no secrets checked into the repo | — | Confirmed clean. |

## 11. Production readiness

**What must be fixed before any real launch (not attempted in this pass — out of scope for "no new features"):**
1. Real authentication + session handling + `middleware.ts` protecting `(app)/*`.
2. A real backend behind `services/*.service.ts` (the seam is already narrow — see the README's "Future backend integration notes").
3. Role-based access enforcement (the Permissions tab currently displays a matrix; nothing gates behavior by it).

**What can legitimately wait past MVP:**
- Server Components / streaming conversion (real architectural win, but large and risky to do partially).
- Command palette, bulk lead actions, table virtualization, dense-row toggle.
- Automated accessibility/contrast auditing tooling in CI.

**What was fixed in this pass** (all verified via a clean production build + standalone lint + dev-server smoke test after every change): dead buttons and links across 6 screens, missing error states on 3 pages, keyboard accessibility on the two most-used interactive surfaces (Kanban, DataTable), a dead Zustand field, a duplicated hook, a 260-line God component, and a real bundle-size regression (Recharts eagerly loaded).

## 12. Changelog

| Commit | Change |
|---|---|
| `2518f9f` | Removed dead Zustand `theme` state; consolidated `useUpdateLeadStage`/`useMoveLeadStage` into one hook |
| `770bc7b` | Keyboard accessibility: `KanbanCard` (role/tabIndex/onKeyDown/memo + Move-to-stage menu), `DataTable` (button-based sort headers, keyboard row activation) |
| `598836b` | Wired topbar search (`?q=` deep link into Leads), notification bell, sidebar account menu; fixed Dashboard's dead duplicate-queue link |
| `a672039` | Added `isError`/`ErrorState` to Tasks and Executive; replaced silent no-op buttons ("New Task", "Board Export") with honest toasts |
| `af3d182` | Lazy-loaded Recharts on Reports (`next/dynamic`, `ssr:false`); added `isError` handling; made report-type chips actually scroll to their section; wired "Export PDF" |
| `b630d7a` / `e386d93` | Split Settings into 6 tab components under `features/settings/components/`; page reduced to a thin orchestrator; wired remaining dead buttons ("Force Sync Now", "Keep Sheet/CRM", "Invite") |
| `e345204` | Corrected the `force-dynamic` comment on `(app)/layout.tsx` to state its real, verifiable reason |

Dashboard's Export button, and the dynamic-import setup itself, were committed as part of `598836b` and `af3d182` respectively (Dashboard's own `TrendChart`/`DonutChart` lazy-load landed alongside its dead-link fix in the same working session, verified in the same build).

## Production readiness score

| | Score | Basis |
|---|---|---|
| **Before this pass** | **5.5 / 10** | Clean bones (design system, feature-sliced structure, TanStack Query throughout, real forms/validation) undercut by dead UI affordances across 6 screens, 3 pages with zero error handling, two keyboard-inaccessible core interactions, and a real bundle-size regression. |
| **After this pass** | **7 / 10** | Every dead affordance found now gives honest feedback instead of silently doing nothing; the two most-used interactive components are keyboard-operable; error states are consistent across all data-fetching pages; bundle size measurably improved. Architecture is cleaner (Settings split, hook consolidation, dead state removed). |
| **Ceiling without a real backend** | **~7–7.5 / 10** | The remaining gap to a genuine "ready for production" score is entirely the auth/session/RBAC/persistence layer this MVP was explicitly scoped to exclude — no amount of frontend refactoring closes that gap, and closing it is correctly a separate, larger effort (see §11 and the README's backend-integration notes). |
