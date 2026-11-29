# UI/UX & Motion Enhancement Plan (File-by-File)

**Target:** Existing Web Application (`Hillside Pizza & Ambarsari Kulcha`)  
**Implementation Approach:** Non-destructive enhancement. Reusing existing architecture, brand tokens, and content while elevating polish, typography, card design, and micro-interactions.

---

## 1. Architecture & Core Motion System

### 1.1 `src/lib/motion.ts`
- Implement standard cubic bezier easing: `[0.22, 1, 0.36, 1]`.
- Define reusable spring physics: `{ type: 'spring', stiffness: 260, damping: 26, mass: 0.8 }`.
- Export standardized animation variants:
  - `fadeUp`: `{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }`
  - `fadeIn`: `{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, ease } } }`
  - `stagger(delay, start)`: container orchestration.
  - `viewportOnce`: `{ once: true, amount: 0.15, margin: '0px 0px -5% 0px' }`.
- Build reusable motion components:
  - `<Reveal>`: Viewport scroll-triggered fade/slide wrapper (`whileInView`).
  - `<RevealGroup>` & `<RevealItem>`: Staggered child reveals for grids and lists.
  - `<MotionCard>`: Base card wrapper with hover lift (`y: -4px`), subtle border shift, and layered warm shadow elevation.
  - `<MotionButton>`: Unified button wrapper with subtle hover lift and spring tap feedback (`scale: 0.98`).
  - `<PageTransition>`: Route transition wrapper (opacity + 8px translateY) for `AnimatePresence`.

### 1.2 `src/styles/globals.css` & `tailwind.config.js`
- Refine fluid typography rules for headings with clamp:
  - H1: `clamp(2.25rem, 5vw, 3.75rem)`
  - H2: `clamp(1.75rem, 3.5vw, 2.75rem)`
  - H3: `clamp(1.25rem, 2.5vw, 1.75rem)`
- Refine layered warm shadow tokens in Tailwind:
  - `shadow-card`: `0 1px 3px rgba(30, 26, 23, 0.04), 0 6px 16px -2px rgba(30, 26, 23, 0.06)`
  - `shadow-card-hover`: `0 2px 6px rgba(30, 26, 23, 0.05), 0 16px 32px -4px rgba(30, 26, 23, 0.10)`
- Add `@media (prefers-reduced-motion: reduce)` rules to instantly zero out transforms and durations.
- Add fine pointer guards for hover effects: `@media (hover: hover) and (pointer: fine)`.

---

## 2. Layout & Global Navigation

### 2.1 `src/App.tsx`
- Ensure `<MotionConfig reducedMotion="user">` wraps the app.
- Wrap route view in `<AnimatePresence mode="wait">` using `location.pathname` as key.
- Maintain scroll-to-top behavior while allowing seamless transitions without content flash.

### 2.2 `src/components/layout/Header.tsx`
- Refine sticky header transition with fixed heights, micro-padding animation, and backdrop blur.
- Add active link animated indicator (subtle background pill or underline).
- Keep Call and WhatsApp CTA buttons prominently styled with unified `<MotionButton>` / hover lift.

### 2.3 `src/components/layout/MobileNav.tsx`
- Integrate `AnimatePresence` for smooth drawer slide-in (`x: '100%'` -> `0`) and backdrop fade.
- Add staggered link reveals on open.
- Maintain full accessibility: Escape key listener, scroll lock, focus management.

### 2.4 `src/components/layout/Footer.tsx`
- Wrap footer columns in `<RevealGroup>` and `<RevealItem>` for elegant staggered entrance on scroll.
- Add smooth hover color transitions on all footer links.

### 2.5 `src/components/layout/FloatingWhatsApp.tsx`
- Enhance floating Call & WhatsApp dock with micro-elevation, hover spring, and clear accessible tooltips.

---

## 3. Page-Level Enhancements

### 3.1 Home Page (`src/pages/Home.tsx` and child sections)
- **`Hero.tsx`:** Staggered load entrance for eyebrow, title, subtitle, lead, and CTA buttons.
- **`StoryStrip.tsx`:** Scroll reveal for the dual tradition story block.
- **`Signatures.tsx`:** Staggered cards with `<MotionCard>` lift and subtle badge shine.
- **`MoreToTry.tsx`:** Smooth horizontal snap container with elegant hover cards.
- **`CategoryIndex.tsx`:** Clean staggered grid with smooth row highlight on hover.
- **`WhyChoose.tsx`:** 4 pillar cards wrapped with `<RevealGroup>` and unified card elevation.
- **`CraftBand.tsx` & `AboutTeaser.tsx`:** Scroll reveal for tandoor & pizza storytelling.
- **`HoursLocation.tsx`:** Elevated cards with live status indicator pulse and interactive map button.
- **`ClosingCta.tsx`:** High-contrast warm closure with smooth CTA hover effects.

### 3.2 About Us Page (`src/pages/About.tsx`)
- Stat tiles with `<RevealGroup>` staggered entrance.
- Story narrative cards with refined reading line length (~65ch) and generous typography rhythm.
- Devotion and 4-pillars grid with consistent card elevations and leaf icons.
- Owner's message block with editorial typographic pull-quote styling.

### 3.3 Menu Page (`src/pages/Menu.tsx` and menu components)
- Header with Call to Order CTA.
- Smooth transition on search input with clear button.
- Staggered category sections and `<MenuItemCard>` with unified modern card elevation, hover lift, and clear diet badges.
- Questions strip with dual Call & WhatsApp actions.

### 3.4 Contact Page (`src/pages/Contact.tsx` and contact components)
- `ContactDetails.tsx`: Elevated cards with quick-dial and WhatsApp buttons.
- `EnquiryForm.tsx`: Premium input focus rings (tomato tint), smooth submit button micro-interaction with loading/success state feedback.

---

## 4. Verification & Testing Guardrails

1. Run TypeScript typecheck: `npm run typecheck`.
2. Run Menu Validation: `npm run validate:menu`.
3. Run Content & Claims Audit: `npm run audit:content`.
4. Run Link Audit: `npm run audit:links`.
5. Run Vitest Unit Tests: `npm test`.
6. Run Playwright E2E suite across all 11 viewports and accessibility audits: `npx playwright test`.
7. Re-prerender all static HTML and verify no JS is required to read full content: `npm run build`.
