# CreatorScout — Influencer Search

A polished influencer-discovery app: search verified creators across **Instagram, YouTube and TikTok**, drill into their engagement analytics, and build a persistent shortlist.

Built on the Wobb starter (React + TypeScript + Vite + Tailwind), then substantially reworked — bugs fixed, UI redesigned, state moved to Zustand, and the "Add to List" feature fully implemented.

> **Live demo (Vercel):** **https://wobb-influencer-search-ochre.vercel.app**
> **Mirror (GitHub Pages):** https://codewithcid.github.io/wobb-influencer-search/

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the dev server                     |
| `npm run build`      | Type-check (`tsc -b`) + production build |
| `npm run preview`    | Preview the production build             |
| `npm run lint`       | Run ESLint                               |
| `npm test`           | Run the Vitest suite                     |
| `npm run test:watch` | Vitest in watch mode                     |
| `npm run format`     | Format with Prettier                     |

---

## What I changed

### 1. Bugs & correctness fixes

| #   | Bug                                                                                                                                                                                         | Fix                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | **Search was case-sensitive on usernames** — `p.username.includes(query)` matched raw case while full names were lower-cased, so "Cristiano" found the name but not the `cristiano` handle. | Normalised both sides (trim + lower-case) in [`filterProfiles`](src/data/search.ts).               |
| 2   | **Engagement rate was 100× too high** — the detail page did `engagement_rate * 10000`.                                                                                                      | Single shared [`formatEngagementRate`](src/lib/format.ts) (`× 100`); covered by a regression test. |
| 3   | **"Engagements" card showed the engagement _rate_**, not the engagement _count_.                                                                                                            | Now renders `formatCompact(engagements)`.                                                          |
| 4   | **Three divergent follower formatters** copy-pasted across components with inconsistent rounding.                                                                                           | Consolidated into [`src/lib/format.ts`](src/lib/format.ts).                                        |
| 5   | **Locale-dependent number grouping** — `toLocaleString()` renders `1,250,000` as `12,50,000` in an `en-IN` browser.                                                                         | Pinned to `en-US` grouping.                                                                        |
| 6   | **Stale-closure click counter** in `SearchPage` (`setClickCount(clickCount + 1)`) — dead debug code.                                                                                        | Removed.                                                                                           |
| 7   | **Images had no `alt` text**; `target="_blank"` links lacked `rel="noopener noreferrer"`.                                                                                                   | Fixed everywhere (+ avatar fallback).                                                              |
| 8   | **`react-beautiful-dnd`** was a dependency but unused — and is abandoned / incompatible with React 19 StrictMode.                                                                           | Removed.                                                                                           |
| 9   | **Dead code / template cruft** — unused `SearchBar`, leftover `data-search` DOM attribute, fixed `700px`/`1126px` widths, template SVGs.                                                    | Removed.                                                                                           |

### 2. UI/UX redesign

- **Design system** with semantic tokens (`bg-surface`, `text-muted`, `border-line`, …) driving a full **light/dark theme** (system-aware + manual toggle, no flash of the wrong theme on load).
- **Responsive card grid** (1 → 2 → 3 columns) replacing the fixed-width list.
- **Sticky header** with brand, theme toggle, and a live "My list" counter.
- **Redesigned profile page**: gradient hero, key-stat cards, a **follower-growth sparkline**, **top posts** gallery, **top hashtags**, and **similar creators** — all built from the rich profile JSON.
- Proper **loading skeletons**, **empty states**, **error** and **404** states.
- **Micro-interactions** via Framer Motion (staggered card entrance, animated drawer), respecting `prefers-reduced-motion`.

### 3. State management → Zustand

- [`useSelectionStore`](src/store/useSelectionStore.ts) with the **`persist`** middleware (localStorage) — the selected list survives refreshes.
- Narrow **selector hooks** (`useSelectionCount`, `useIsSelected`, `useSelectionActions`) so components only re-render on the slice they use.
- Theme is a second small persisted store.

### 4. "Select profile & Add to List" (fully implemented)

- Add from either the **card** or the **profile page**; the button reflects selected state (`aria-pressed`) and toasts feedback.
- **Duplicates prevented** by `user_id`.
- **Slide-out drawer** to view the list, navigate to a profile, **remove** items, or **clear all**.
- **Persisted** across refreshes.

### 5. Code quality & structure

Reorganised into a clear, feature-oriented structure:

```
src/
├─ components/
│  ├─ ui/          # generic primitives (Button, Avatar, Skeleton, Sparkline…)
│  ├─ layout/      # AppShell, Header, PageLoader
│  ├─ profile/     # cards, tabs, search, detail sections
│  └─ selection/   # the selected-list drawer
├─ data/           # static data access + platform config
├─ hooks/          # useDebouncedValue, useProfile, useTheme
├─ lib/            # cn(), formatters
├─ pages/          # route components
├─ store/          # Zustand stores
├─ types/          # shared TypeScript types
└─ test/           # Vitest setup
```

Proper types throughout (no `any`), `forwardRef` primitives, accessible interactive elements.

### 6. Performance

- **Route-level code splitting** — the detail page and each profile's JSON are lazy-loaded.
- **Vendor chunk splitting** (React / Framer Motion) for better caching.
- `useMemo` for profile extraction/filtering; **debounced** search input; `React.memo` on `ProfileCard`; narrow Zustand selectors.

---

## Libraries added (and why)

| Library                                 | Why                                                                     |
| --------------------------------------- | ----------------------------------------------------------------------- |
| **zustand**                             | Required for state management; tiny, hook-based, first-class `persist`. |
| **framer-motion**                       | Smooth, accessible micro-interactions (drawer, card stagger).           |
| **lucide-react**                        | Consistent, tree-shakeable icon set.                                    |
| **sonner**                              | Lightweight, accessible toast feedback on add/remove.                   |
| **clsx** + **tailwind-merge**           | Ergonomic conditional class names with conflict resolution (`cn`).      |
| **vitest** + **@testing-library/react** | Fast unit/component tests sharing Vite's config.                        |
| **prettier** (+ tailwind plugin)        | Consistent formatting and class ordering (DX).                          |

Deliberately **did not** add a heavy chart library — the follower sparkline is a small hand-rolled SVG.

## Accessibility

Semantic landmarks, `role="tablist"`/`tab` with `aria-selected`, `aria-pressed` toggle buttons, `aria-live` result count, labelled icon buttons, `alt` text with graceful avatar fallback, visible focus rings, Escape-to-close + scroll-lock on the drawer, and `prefers-reduced-motion` support.

## Testing

20 tests across formatters, the search filter (incl. bug regressions), the Zustand store (add/dedupe/remove/toggle/clear/persist), the `AddToListButton` interaction, and a full-`<App>` smoke render.

```bash
npm test
```

## Deployment

- **Vercel/Netlify:** zero-config (SPA rewrites in [`vercel.json`](vercel.json) and [`public/_redirects`](public/_redirects)).
- **GitHub Pages:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) lints, tests, builds (with the correct base path), adds a `404.html` SPA fallback, and deploys on every push to `main`.

---

## Assumptions

- The JSON files are treated as a **static, local API** — no network layer is added (loaded via `import.meta.glob` so each profile is a lazy chunk).
- Only a handful of profiles ship with detail files; opening any other creator shows a friendly "no detailed data" state rather than an error.
- `engagement_rate` is a fraction (e.g. `0.0125` = `1.25%`).
- The selected list is a **client-side, per-browser** shortlist (localStorage); no auth/backend.

## Trade-offs

- **Persistence via localStorage** (per requirements) rather than a backend — simple and offline-friendly, but not shared across devices.
- **Hand-rolled sparkline** instead of a charting lib — smaller bundle, less flexible than e.g. Recharts.
- **`import.meta.glob`** keeps everything static/offline; a real app would fetch from an API with caching (e.g. React Query).
- **Framer Motion** adds ~40 KB gzip — justified by the interaction polish, isolated into its own cached chunk.

## Possible future improvements

- List virtualization once result sets grow beyond a screenful.
- Sort/advanced filters (followers, engagement, verified-only) and multi-platform search.
- Compare-selected view; export shortlist to CSV.
- Data-fetching layer (React Query) if the JSON becomes a live API.
- E2E tests (Playwright) and Storybook for the UI primitives.
