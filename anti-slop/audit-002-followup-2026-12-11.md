# Anti-Slop Follow-Up Audit Report (002)

- **Project**: `/home/ideees/Projects/web/porto-improvement` (`Hafizh Sulthan Bachtiyar - Software Engineer`)
- **Date**: 2026-12-11
- **Baseline Audit**: [audit-002-2026-12-11.md](file:///home/ideees/Projects/web/porto-improvement/anti-slop/audit-002-2026-12-11.md)
- **Approved Scope**: Findings **1, 2, 4, 5, 6, 7, 8** (`1 - 8 kecuali 3`)
- **Explicitly Deferred / Untouched**:
  - Finding **3** (`HeroSection.tsx`: `"Great software should feel effortless."` — left untouched per user instruction).
  - Findings **9–20** (MEDIUM & LOW findings — deferred outside approved scope).

---

## Summary of Fixes Applied

### 1. [Finding 1 — R-02] Remove All Em Dashes (`—`)
- Replaced all em dashes across user-facing copy, code comments/labels, HTML title, and metadata:
  - [index.html](file:///home/ideees/Projects/web/porto-improvement/index.html)
  - [metadata.json](file:///home/ideees/Projects/web/porto-improvement/metadata.json)
  - [portfolioData.ts](file:///home/ideees/Projects/web/porto-improvement/src/data/portfolioData.ts)
  - [HeroSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/HeroSection.tsx)
  - [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx)
  - [ResumeModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ResumeModal.tsx)

### 2. [Finding 2 — R-03] Keyboard Navigation, Visible Focus Rings, and Touch Targets
- Added a `"Skip to main content"` skip link (`href="#main-content"`) and `<main id="main-content" tabIndex={-1}>` landmark in [App.tsx](file:///home/ideees/Projects/web/porto-improvement/src/App.tsx).
- Replaced bare `focus:outline-none` usage on inputs/buttons with explicit `:focus-visible` outlines in [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx) and [CommandPalette.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CommandPalette.tsx).
- Upgraded interactive buttons, links, tabs, and modal close controls to at least `44×44px` (`h-11` / `w-11` / `min-h-11` / `min-w-11`) across:
  - [Navbar.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/Navbar.tsx)
  - [SelectedWorksSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/SelectedWorksSection.tsx)
  - [FooterSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FooterSection.tsx) (including `min-w-11 justify-center` on `CV` and `Top` links)
  - [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx)
  - [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx)
  - [CommandPalette.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CommandPalette.tsx)
  - [ResumeModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ResumeModal.tsx)

### 3. [Finding 4 — R-23 / R-38] Honest Product Screenshots & Clean Metadata
- Updated [metadata.json](file:///home/ideees/Projects/web/porto-improvement/metadata.json) to `"name": "Hafizh Sulthan Bachtiyar - Software Engineer"`, removing the placeholder `"Maren Solis"` reference and unused capability flag.
- Restored real application screenshots from git history (`e1557af`) into `/public/assets/hafizh/`:
  - `saku-1.webp` through `saku-4.webp`
  - `stuntzilla-splash.webp`, `stuntzilla-1.webp` through `stuntzilla-3.webp`
  - Moved IntervalFit splash image to `/public/assets/hafizh/intervalfit-splash.jpeg`.
- Added `ShowcaseScreen.cropTop?: boolean` in [FloatingMobileShowcase.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FloatingMobileShowcase.tsx) and wired `matchedScreen?.cropTop !== false` in [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx) + [portfolioData.ts](file:///home/ideees/Projects/web/porto-improvement/src/data/portfolioData.ts) so **Saku** (`cropTop: false`) and **StuntZilla** display authentic UI screens inside `FloatingMobileShowcase` instead of AI-generated mockups with garbled Indonesian text.
- Removed unused mockup assets (`public/assets/aistudio/`, `src/assets/images/`, `public/assets/hafizh/{saku,stuntzilla,intervalfit}.webp`, `public/assets/hafizh/portrait.png`).

### 4. [Finding 5 — R-25] Contrast & Hero Scrim Readability
- Switched foreground text on `#FF551A` / `#FF6730` CTA buttons and active tabs to `#09090B` in [AboutSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/AboutSection.tsx), [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx), [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx), [Navbar.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/Navbar.tsx), and [FooterSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FooterSection.tsx).
- Replaced `text-zinc-500` / `placeholder:text-zinc-500` / `text-zinc-600` on dark backgrounds with `zinc-400` in [ProcessAndProofSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ProcessAndProofSection.tsx), [FooterSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FooterSection.tsx), [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx), [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx), and [CommandPalette.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CommandPalette.tsx).
- Kept the airy original hero studio gradient scrim in [HeroSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/HeroSection.tsx) (`bg-gradient-to-b from-black/18 via-transparent via-45% md:via-60% to-[#140504]/90 md:to-[#140504]/82` and `bg-gradient-to-r from-transparent via-transparent to-[#2A0406]/35`) per user preference so the molten-amber glow is not overly darkened.

### 5. [Finding 6 — R-27] Filter Empty State
- Added a clean empty-state container with a `"Show all projects"` reset button (`min-h-11`) in [SelectedWorksSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/SelectedWorksSection.tsx) whenever `filteredStudies.length === 0`.

### 6. [Finding 7 — R-32] Modal & Drawer Accessibility
- Created reusable ref-counted focus-trap and scroll-lock hook [useModalA11y.ts](file:///home/ideees/Projects/web/porto-improvement/src/utils/useModalA11y.ts) handling `Tab`/`Shift+Tab` trapping, initial focus placement, reference-counted body scroll locking (`lockBodyScroll`/`unlockBodyScroll`), and focus restoration to the opener element.
- Wired `useModalA11y` as the single source of truth for body scroll locking into [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx) (removing the duplicate `document.body.style.overflow` effect that previously left `overflow: hidden` after closing; includes nested `lightboxOpen` state), [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx), [ResumeModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ResumeModal.tsx), and [CommandPalette.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CommandPalette.tsx).
- Applied `inert={anyOverlayOpen}` to the background wrapper in [App.tsx](file:///home/ideees/Projects/web/porto-improvement/src/App.tsx).

### 7. [Finding 8 — R-37] Design Contract
- Created [DESIGN.md](file:///home/ideees/Projects/web/porto-improvement/DESIGN.md) declaring `Dial: ENERGY 3 / RHYTHM 2 / MOTION 2`, color palette, typography, honest product-screenshot policy, and accessibility rules.

---

## Verification & Delivery Gate

| Check | Result | Exact Scope & Evidence |
|---|---|---|
| Typecheck (`npm run lint` / `tsc --noEmit`) | **PASS** | Ran after final code edit (`useModalA11y.ts`, `CaseStudyModal.tsx`, `HeroSection.tsx`). Exit `0`. |
| Production Build (`npm run build` / `vite build`) | **PASS** | Ran after final code edit. `2080 modules transformed`, `dist/index.html 3.86 kB`, `dist/assets/index-7RalRtA8.css 70.59 kB`, `dist/assets/index-Bst0Lxv4.js 470.62 kB`, `built in 933ms`. |
| Contrast Audit (`contrast-check.py`) | **PASS (tokens)** | `#09090B` on `#FF551A`: `6.22:1` (`#09090B` on `#FF6730`: `6.85:1`); `#A1A1AA` on `#07070A`: `7.85:1` and on `#14141A`: `7.16:1`; `#FF551A` on `#07070A`: `6.29:1`; `#FF6B35` on `#07070A`: `7.10:1`; `#FF7340` on `#07070A`: `7.45:1`; `#FF7A45` on `#140504`: `7.71:1` (hero scrim restored to original airy gradient per user request). |
| Em-Dash Check (`grep -rn "—" src index.html metadata.json`) | **PASS** | `NONE` (checked across prior edit; subsequent edits added no em dashes). |
| Dark-Surface `zinc-500` Check | **PASS** | `grep -rn "zinc-500" src \| grep -v "print:text-zinc-500"` -> `NONE`. |
| Asset Integrity Check (`/assets/hafizh/*` in `portfolioData.ts`) | **PASS** | All 21 referenced `/assets/hafizh/*` paths exist on disk (`OK`). |
| Real Browser Verification (`http://127.0.0.1:4173/`, `1440×900`) | **PASS** | Ran after all code edits: `0` console errors, `32` requests (`0` failed). Verified internal modal wheel scroll (`600px` delta), `body` style clearing (`""`) and `600px`/`800px` page wheel scroll after closing `CaseStudyModal` (via Close button and `Escape`) and `ContactDrawer`, and `44×44px` dimensions on footer `"CV"` and `"Top"` controls. |
