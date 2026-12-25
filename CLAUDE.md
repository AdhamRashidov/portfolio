# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Adham's personal developer portfolio: a single-page, frontend-only site (no backend) showing bio, projects, tech stack, GitHub repositories and contact links. Goals: high performance, responsive UI, clean modular structure. Deployed on Vercel.

Stack: React 19 + TypeScript, Vite 7, Tailwind CSS v4, Shadcn UI (new-york, zinc), Lucide icons, TanStack Query, React Router 7.

UI copy and code comments are written in Uzbek; keep new user-facing text in Uzbek.

## Commands

```bash
npm run dev      # Vite dev server, exposed on the LAN (--host)
npm run build    # tsc -b && vite build; this is also the type check
npm run preview  # serve the production build
npm run lint     # ESLint (flat config in eslint.config.js)
npx tsc -b       # type check only
```

- There is no test framework; `npm run build` and `npm run lint` are the verification steps. Unused locals/parameters fail the build.

## Data & archive rules

1. **Active data**: project details **MUST** live in `src/data/projects.json`. `categories` defines the tabs and their order; each project links to one through its `category` field. To remove a tab, delete its `categories` entry; to add one, add an entry plus projects with the matching `category`. A category with no projects is hidden until one is added (`getActiveCategories` in `lib/projects.ts`).
2. **Archive (CRITICAL)**: `src/data/death.json` is strictly an offline archive for deleted/abandoned projects. **NEVER** import or use it in production components.
3. **No hardcoded content**: do not hardcode portfolio data in JSX; pull active project data from `projects.json` and work history/education from `experience.json`/`education.json` (both are `TimelineItem[]`, rendered by `custom/timeline-card.tsx`; `null` or empty fields are hidden).

Project fields with non-obvious behavior (type in `src/types/types.ts`, rendered by `src/custom/project-card.tsx`):

- `id`: projects are sorted by `id` **descending** within a tab, so a higher id appears first. JSON order does not matter.
- `githubLink` / `liveDemo`: `null` hides the corresponding buttons.
- `featured`: badge on the image. `alarm`: "private source, copyright" notice. `process`: animated "in progress" badge.
- `image`: absolute path into `public/`, e.g. `/images/foo.png`. A broken path silently falls back to a stock Unsplash photo.

## Architecture

- `main.tsx` (QueryClient, router, toaster) → `App.tsx` → `MainLayout` (header/footer) → `Home`, which stacks the sections. There is one real route; every other path redirects to `/`.
- **Navigation is by section id, not routes.** `Header` observes every `section[id]` to highlight the active link and scrolls to it. A new section needs an `id`, a place in `pages/home.tsx`, and an entry in `navLinks` in `header.tsx` (shared by the desktop nav and the mobile sheet menu). The 64px header height is repeated in `main-layout.tsx` (`pt-16`), `header.tsx` (height, scroll offset) and `index.css` (`scroll-margin-top`, `--header-offset`). `hooks/useAutoHideHeader.ts` hides the header on scroll down and shows it on scroll up by toggling `data-header-hidden` on `<html>`; anything sticky under the header should use `top-(--header-offset)`.
- **Projects flow**: `projects.json` → `lib/projects.ts` (filter/sort) → `pages/sections/projects.tsx` (tabs) → `custom/project-card.tsx`. Tabs and cards form a viewport-high panel: `hooks/useDockedScroll.ts` lets the card list scroll only while the panel sits at the top of the viewport, then hands the scroll over to the page.
- **GitHub data**: `hooks/gitHubService.ts` holds plain fetch functions (not hooks), consumed with `useQuery` in `pages/sections/github.tsx`. Calls are unauthenticated, hence rate limited, so keep the 1-hour `staleTime` (set globally in `main.tsx`). The full repo list is fetched only when its sheet opens (`enabled: false` + `refetch`).
- **Two Button components**: `components/ui/button.tsx` is the stock Shadcn one; `custom/button.tsx` is the customized one (adds `md`/`xl` sizes, larger `lg`, different `outline`/`ghost`). Check which is imported before using a size.
- **Shared section pieces**: start new sections with `custom/section-header.tsx` (or `section-badge.tsx` alone) and render technologies with `custom/tech-badge.tsx` rather than repeating their classes.
- **Theme**: `utils/themetoggle.tsx` toggles `.dark` on `<body>` (not `<html>`) and stores it in `localStorage`. Tailwind v4 has no config file; tokens live in `src/index.css`. The first ~125 lines of that file are a commented-out old theme; edit the live one below it. The design is deliberately minimal black and white: use `primary`/`foreground` for emphasis and do not add accent colors.

## Environment variables

Read through `import.meta.env`, so they are public in the bundle: `VITE_GITHUB_USERNAME`, `VITE_EMAIL`, `VITE_GITHUB`, `VITE_LINKEDIN`, `VITE_TELEGRAM`, `VITE_INSTAGRAM`, `VITE_FREELANCER`. Social links are stored **without** `https://`; `lib/contacts.ts` builds the full URLs (`CONTACT_LINKS`); use it instead of reading these variables or hardcoding links. `.env` is untracked; `.env.example` lists the keys, and production values are set in the Vercel project settings, so add new variables in all three places. Never put secrets in `VITE_` variables.

## Directory structure

Strictly adhere to this layout when adding files. Import with the `@/` alias (`src/`).

```text
src/
├── components/common/   # Layout pieces (header, footer)
├── components/ui/       # Low-level Shadcn UI elements
├── custom/              # Project-specific components
├── data/                # Static JSON (projects, experience, education; death.json is the archive)
├── hooks/               # Custom hooks & client-side API integrations
├── layout/              # Page layouts
├── lib/                 # Shared non-UI helpers (cn, project filtering, contact links)
├── pages/sections/      # Sections composed by pages/home.tsx
├── types/               # TypeScript interfaces
└── utils/               # Small utility components (copy button, theme toggle)
```
