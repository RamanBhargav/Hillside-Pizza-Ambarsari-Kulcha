# UI/UX & Motion Comprehensive Audit

**Project:** Hillside Pizza & Ambarsari Kulcha (Dartmouth, Nova Scotia, Canada)  
**Date:** November 2026  
**Auditor:** Senior Frontend Engineer & UI/UX Designer  
**Scope:** Whole Application UI/UX, Component Architecture, Responsive Layouts (360px, 768px, 1280px), Motion, Accessibility, and Performance.

---

## 1. System & Architecture Inventory

- **Framework:** Vite 5.4 + React 18.3 + TypeScript 5.7 (strict mode).
- **Styling:** Tailwind CSS 3.4 with custom design tokens (`cream`, `paper`, `charcoal`, `tomato`, `orange`, `leaf`, `sand`).
- **Typography:** Fraunces (serif for editorial display/headings) + DM Sans (sans-serif for interface & body copy).
- **Animation Library:** `motion` (v12.0.0, imported via `motion/react`).
- **Prerendering / SSG:** Custom static prerender script (`scripts/prerender.tsx`) generating full static HTML for `/`, `/about`, `/menu`, `/contact`, `/404`.
- **Forms & Validation:** `react-hook-form` + `zod` schema validation for WhatsApp enquiry dispatch.

---

## 2. Multi-Viewport Inspection Findings (360px, 768px, 1280px)

### 2.1 Viewport 360px (Mobile Small: iPhone SE, Android Compact)
- **Header & Navbar:**
  - Header actions are functional, but mobile drawer menu open/close is abrupt without enter/exit motion.
  - Quick-call button in navbar is useful, but header transitions on scroll could be softer and smoother.
- **Hero Section:**
  - Eyebrow badges wrap tightly. Spacing between H1 and subtitle needs fluid clamp scaling so it doesn't crowd on compact 360px screens.
  - CTAs are stacked; buttons need uniform 44px+ touch targets and spring micro-interactions.
- **Cards (Signatures & Menu Items):**
  - Card borders are slightly flat. Adding subtle warm-tinted layered shadows and refined internal paddings (20px on mobile) will create superior depth.
  - Price tags on compact cards with multiple variants wrap slightly abruptly; needs balanced spacing.
- **Category Chips on Menu:**
  - Sticky category chips bar works well, but active chip needs smoother layout indicator and subtle scroll snap.
- **Contact Form:**
  - Form inputs are solid, but focus states can be elevated with subtle warm glow rings and micro-transitions.

### 2.2 Viewport 768px (Tablet: iPad Mini / Air)
- **Header:**
  - Tablet breakpoint currently hides desktop nav links, falling back to hamburger. The spacing between the logo, quick-action buttons, and hamburger can be balanced.
- **Two-Column Grids:**
  - Sections like Craft Band and Signatures transition from 1 to 2 columns nicely, but lack subtle staggered entrance as user scrolls down.
- **Hours & Location Card:**
  - Dual columns (Hours table + Location card) are readable, but lack subtle interactive lift on cards.

### 2.3 Viewport 1280px+ (Desktop Large)
- **Type Scale & Hierarchy:**
  - Display headings can benefit from fluid `clamp()` sizing, negative letter-spacing (`tracking-tight`), and refined optical line heights.
  - Section headers follow the pattern (eyebrow + H2 + lead), but can be elevated with unified spacing tokens.
- **Card Interactions:**
  - Hover states on desktop should have refined elevation (`y: -4px`) with soft, layered, warm-tinted shadows (`rgba(30, 26, 23, 0.08)`) instead of harsh dark borders.
  - Button hovers need subtle lift (`y: -1.5px`) with spring active taps (`scale: 0.98`).
- **Scroll Orchestration:**
  - Pages currently lack structured scroll reveals. Adding viewport-triggered `<Reveal>` and `<RevealGroup>` wrappers will transform the experience into an editorial, high-end culinary narrative.

---

## 3. Concrete Problems & Priority Matrix

| Area | Issue Identified | Solution | Priority |
|---|---|---|:---:|
| **Motion Foundation** | Incomplete shared motion primitives in `src/lib/motion.ts` | Implement standardized `ease`, `spring`, `fadeUp`, `fadeIn`, `stagger`, `viewportOnce`, `<Reveal>`, `<RevealGroup>`, `<MotionCard>`, `<MotionButton>`, `<PageTransition>`. | **P0** |
| **Page Transitions** | Abrupt route transitions without presence animations | Wrap routes in `AnimatePresence mode="wait"` with subtle 200ms fade + 8px translateY transition. | **P0** |
| **Mobile Navigation** | Abrupt modal open/close on mobile menu drawer | Animate mobile menu with `AnimatePresence`, slide-in drawer (`x: '100%'` -> `0`), fade backdrop, and staggered links. | **P0** |
| **Card Design System** | Inconsistent card elevation, flat resting borders | Unify all cards across the site to modern 20px/24px radii, layered warm shadows, low-contrast sand borders, and subtle -4px hover lifts. | **P1** |
| **Button Consistency** | Button sizes, radii, and tap micro-interactions differ slightly | Implement unified `<MotionButton>` / button classes with spring tap feedback, hover lift, focus-visible rings, and proper icon nudge. | **P1** |
| **Scroll Reveals** | Sections render statically without narrative reveals | Apply `<Reveal>` to section headers, craft stories, pillars, and stat blocks with `viewport={{ once: true }}`. | **P1** |
| **Menu Experience** | 120 items appear instantaneously without staggered flow | Add subtle row-staggered reveals on menu categories, animated active chip indicators, and silky filter transitions. | **P1** |
| **Accessibility & Reduced Motion** | Need strict reduced-motion guardrails for all animations | Wrap in `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)`. | **P0** |

---

## 4. Next Step
Proceed immediately to `docs/UI-UX-PLAN.md` detailing file-by-file changes, then execute the implementation without delay.
