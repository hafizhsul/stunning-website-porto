# Portfolio Backlog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the remaining audit findings on the Hafizh portfolio: crawlable bilingual routes, single contact source, smaller bundle, modal exit animation, error boundary, CI, and filter cleanup.

**Architecture:** Keep the SPA + Vite setup. Language becomes path-based (`/` = en, `/id` = id) instead of context-only state, with `hreflang` + sitemap entries so both locales are indexable. Navbar toggle navigates between paths. Framer Motion moves to `LazyMotion`/`m` with `domMax` so unused features drop from the main chunk.

**Tech Stack:** React 19, Vite 8, TypeScript 6, Tailwind v4, Framer Motion, react-router 8, node:test (no test framework).

**Spec:** `/home/ideees/Projects/web/porto-improvement/anti-slop/audit-001-2026-09-14.md` (findings 4, 6, 7, 9) plus the follow-up findings raised after the first refactor (modal exit, 404 link, error boundary, CI, empty filters).

## Global Constraints

- No new runtime dependencies. Tests use `node:test` only.
- Never delete files. Dead code stays in `archive/` (gitignored).
- All UI text goes through i18n (`t` / `pick`) or is a proper noun.
- Public origin is `https://hafizhesbe.my.id`; canonical of the English page is `/`.
- Contact values are defined once in `src/data/content.ts`.

## Review Focus

- Indonesian user landing on `/` with an English-locale browser must still be able to reach `/id`; the redirect must never loop.
- A crawler fetching `/` must not be redirected to `/id` (no cloaking).
- Closing the project modal must return focus to the button that opened it, not to `<body>`.
- The lazy modal chunk must not break when the network drops the chunk after the app has loaded.
- `LazyMotion strict` must not throw: no `motion.*` component may remain inside the provider.

---

### Task 1: Path-based bilingual routes

**Files:**
- Modify: `src/context/i18n.tsx`
- Modify: `src/pages/Landing.tsx`
- Modify: `src/main.tsx`
- Modify: `index.html`
- Modify: `public/sitemap.xml`

**Interfaces:**
- Produces: `I18nProvider({ lang: Lang, children })`; `useI18n().setLang(lang: Lang)` navigates to the matching path.

- [ ] `I18nProvider` takes `lang` as a prop, sets `document.documentElement.lang`, and `setLang` writes `localStorage.lang` then `navigate(next === "id" ? "/id" : "/")`.
- [ ] `Landing` derives `lang` from `useLocation().pathname === "/id"`.
- [ ] `Landing` redirects `/` → `/id` once when there is no saved language and `navigator.language` starts with `id`.
- [ ] `main.tsx` routes `/id` to `Landing`.
- [ ] `index.html` gains `hreflang` alternates for `en`, `id`, `x-default`.
- [ ] `public/sitemap.xml` gains the `/id` URL.
- [ ] Verify: `npm run lint && npm test && npm run build`.

### Task 2: Single source for contact links

**Files:**
- Modify: `src/data/content.ts`
- Modify: `src/components/site/contact.tsx`
- Modify: `src/components/site/footer.tsx`
- Modify: `src/components/site/whatsapp-cta.tsx`

- [ ] Export `EMAIL`, `GITHUB_URL`, `LINKEDIN_URL`, `WHATSAPP_URL`, `WHATSAPP_MESSAGE` from `content.ts`.
- [ ] `SOCIALS` and every contact surface import those constants.
- [ ] Verify: `grep -rn "hafizhbachtiyar123@gmail.com" src` shows only `content.ts`.

### Task 3: Framer Motion → LazyMotion

**Files:**
- Modify: `src/pages/Landing.tsx`, `src/components/site/{shared,navbar,hero,projects,project-modal,contact}.tsx`

- [ ] Wrap the Landing tree in `<LazyMotion features={domMax} strict>`.
- [ ] Replace every `motion.*` with `m.*` inside the provider tree.
- [ ] Verify: build passes with `strict` (no console throw).

> **Outcome:** `strict` builds clean. The main chunk did **not** shrink (471 kB, unchanged): with `domMax` imported statically the layout/drag features land in the same chunk, and the remaining weight is `react-icons` + `lucide-react` + Framer core. A real reduction needs a different library or CSS-driven motion, which is out of scope here. `layout` animation was therefore kept (no UX regression for no gain).

### Task 4: Modal exit animation + extracted interaction helpers

**Files:**
- Modify: `src/lib/portfolio.ts`, `src/components/site/projects.tsx`, `src/components/site/project-modal.tsx`
- Test: `test/portfolio.test.ts`

**Interfaces:**
- Produces: `stepIndex(current: number, delta: number, length: number): number`; `getTrapTarget(activeIndex: number, count: number, shift: boolean): number | null`.

- [ ] Write failing tests for `stepIndex` (clamps at both ends) and `getTrapTarget` (wrap forward from last, backward from first, `null` in the middle).
- [ ] Implement both in `lib/portfolio.ts`; use them in the modal (gallery arrows, drag, keyboard, Tab trap).
- [ ] `ProjectModal` accepts `project: Project | null`, keeps the last project for exit content, and owns an inner `AnimatePresence`.
- [ ] `Projects` renders the modal unconditionally inside `Suspense` (removes the preload effect).
- [ ] Verify: `npm test` passes.

### Task 5: Error boundary + 404 escape hatch

**Files:**
- Create: `src/components/error-boundary.tsx`
- Modify: `src/main.tsx`, `src/pages/NotFound.tsx`

- [ ] Class `ErrorBoundary` with theme-token fallback and a reload action.
- [ ] Wrap `<Routes>` in `main.tsx`.
- [ ] `NotFound` links back to `/`.
- [ ] Verify: `npm run build`.

### Task 6: CI

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] GitHub Actions on push/PR: `npm ci`, `lint`, `test`, `build` on Node 24.
- [ ] Verify: YAML parses (`node -e` YAML check not available — visual review only).

### Task 7: Drop permanently empty filters

**Files:**
- Modify: `src/data/content.ts`

- [ ] Remove `Backend` and `Open source` from `FILTERS`.
- [ ] Verify: every remaining filter yields at least one project.
