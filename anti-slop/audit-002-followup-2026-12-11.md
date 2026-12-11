# Anti-Slop Follow-Up Audit Report (002)

- **Project**: `/home/ideees/Projects/web/porto-improvement` (`Hafizh Sulthan Bachtiyar - Software Engineer`)
- **Date**: 2026-12-11
- **Baseline Audit**: [audit-002-2026-12-11.md](file:///home/ideees/Projects/web/porto-improvement/anti-slop/audit-002-2026-12-11.md)
- **Approved Scope**: Findings **1, 2, 4, 5, 6, 7, 8** (`1 - 8 kecuali 3`) + **17 (label/visibility), 18, 19, 20** (`lanjut low dulu`)
- **Explicitly Deferred / Reverted / Untouched**:
  - Finding **3** (`HeroSection.tsx`: `"Great software should feel effortless."` — left untouched per user instruction).
  - `"Teams & Programs I've Worked With"` strip in `HeroSection.tsx` (Finding **17** visual part preserved per user instruction).
  - Findings **9–16** (MEDIUM findings — including Findings **15** and **16**, reverted back to original shadow/motion behavior per user instruction `kemalikan 15 16`).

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

### 8. [Finding 17 — R-05 / C-3] Align Navigation Labels (Teams Strip Preserved)
- Kept the `"Teams & Programs I've Worked With"` organizations strip in [HeroSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/HeroSection.tsx) unchanged per user request.
- Updated [CommandPalette.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CommandPalette.tsx) entry `#sec-experience` from `"Career & Skills"` to `"Experience"` (`"Work history at PT INKA, Bangkit, Eforel, Kominfo, CV Pramita"`) matching `#experience`.
- Removed `initial={{ opacity: 0 }}` / `whileInView` reveal traps on [ProcessAndProofSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ProcessAndProofSection.tsx) experience rows and updated `viewport={{ once: true, amount: 'some' }}` in [AboutSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/AboutSection.tsx) and [FooterSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FooterSection.tsx) so anchor jumps never leave rows invisible.

### 9. [Finding 18 — R-11] Radius Hierarchy
- Established an intentional radius hierarchy documented in [DESIGN.md](file:///home/ideees/Projects/web/porto-improvement/DESIGN.md) (`rounded-3xl` cards/modals, `rounded-2xl` media/panels, `rounded-xl` filter tracks/secondary buttons/toast, `rounded-lg` active tab lenses/tags, and `rounded-full` reserved strictly for the floating `Navbar` capsule, primary capsule CTAs, `44×44px` circular icon buttons, and bullet dots) across [AboutSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/AboutSection.tsx), [SelectedWorksSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/SelectedWorksSection.tsx), [FooterSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/FooterSection.tsx), [CaseStudyModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/CaseStudyModal.tsx), [ResumeModal.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ResumeModal.tsx), [ContactDrawer.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/ContactDrawer.tsx), and [Toast.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/Toast.tsx).

### 10. [Finding 19 — R-21] Single-Theme Dark Mode Rationale
- Documented why `<html class="dark">` obsidian mode (`#07070A`) is enforced without a light toggle in [DESIGN.md](file:///home/ideees/Projects/web/porto-improvement/DESIGN.md).

### 11. [Finding 20 — R-31 / Dead Code] Code Hygiene & Visual Rationale
- Removed unused `ImpactMetric`, `IMPACT_METRICS`, and `skillIndex` from [portfolioData.ts](file:///home/ideees/Projects/web/porto-improvement/src/data/portfolioData.ts), removed unused `onFilterWork` prop and `ProjectCategory` import from [HeroSection.tsx](file:///home/ideees/Projects/web/porto-improvement/src/components/HeroSection.tsx), and removed the decorative `/* === ... === */` banner comment from [index.css](file:///home/ideees/Projects/web/porto-improvement/src/index.css).
- Documented single-line architectural reasons for typography, navigation index, and radius hierarchy in [DESIGN.md](file:///home/ideees/Projects/web/porto-improvement/DESIGN.md).

---

## Verification & Delivery Gate

| Check | Result | Exact Scope & Evidence |
|---|---|---|
| Typecheck (`npm run lint` / `tsc --noEmit`) | **PASS** | Verified after reverting Findings 15 & 16 (`HeroSection.tsx`, `App.tsx`, `ProcessAndProofSection.tsx`, `FooterSection.tsx`, `AboutSection.tsx`, `Navbar.tsx`, `FloatingMobileShowcase.tsx`, `CaseStudyModal.tsx`, `index.css`, `MagneticButton.tsx`, `ScrollGlassGlint.tsx`). Exit `0`. |
| Production Build (`npm run build` / `vite build`) | **PASS** | Ran after reverting Findings 15 & 16. `2080 modules transformed`, `dist/index.html 3.86 kB`, `dist/assets/index-MHNjsoHF.css 69.01 kB`, `dist/assets/index-B0tmPqSw.js 470.44 kB`, `built in 1.36s`. |
| Contrast Audit (`contrast-check.py`) | **PASS (tokens)** | `#09090B` on `#FF551A`: `6.22:1` (`#09090B` on `#FF6730`: `6.85:1`); `#A1A1AA` on `#07070A`: `7.85:1` and on `#14141A`: `7.16:1`; `#FF551A` on `#07070A`: `6.29:1`; `#FF6B35` on `#07070A`: `7.10:1`; `#FF7340` on `#07070A`: `7.45:1`; `#FF7A45` on `#140504`: `7.71:1` (hero scrim preserved airy per user request). |
