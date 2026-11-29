# Hillside Pizza & Ambarsari Kulcha

Production-ready, accessible, high-performance web application for **Hillside Pizza & Ambarsari Kulcha** (Dartmouth, Nova Scotia, Canada).

Rebuilt with **Vite, React 18, TypeScript, Tailwind CSS, motion, react-hook-form + zod, and Static Site Generation (SSG)**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Starts the local development server at `http://localhost:5173`.

### Production Build & Static Prerendering
```bash
npm run build
```
This compiles TypeScript, bundles client assets with Vite, prerenders static HTML for all routes (`/`, `/about`, `/menu`, `/contact`, `/404`), and generates `sitemap.xml`.

### Preview Production Build
```bash
npm run preview
```

---

## 🧪 Testing & Validation Suite

| Command | Purpose |
|---|---|
| `npm test` | Runs all Vitest unit tests (WhatsApp formatter, hours logic, diacritic search, price formats, frozen data integrity). |
| `npm run validate:menu` | Automated gate: verifies all 12 categories, exact 120 items, exact prices, variants, diets, and non-empty descriptions vs ground truth. |
| `npm run audit:content` | Audits build output and source code for forbidden claims (unverified certifications, fake reviews, delivery claims). |
| `npm run audit:links` | Audits all 122 links in prerendered HTML to ensure zero dead or `#` placeholder links. |
| `npm run test:e2e` | Runs Playwright tests (8 site flows, 88 zero-horizontal-overflow checks across 11 viewports, and 8 Axe-Core WCAG 2.2 AA accessibility evaluations). |

---

## ⚙️ Configuration & Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_SITE_URL` | Base canonical domain for OpenGraph cards, sitemaps, and robots.txt. **Must be configured before production deployment.** | `https://example.com` |

---

## 📱 How to Change the WhatsApp Number
The WhatsApp contact and enquiry system is centralized in a single configuration file:
- File: `src/lib/whatsapp.ts`
- Constant:
```ts
export const WHATSAPP_NUMBER = '19024448224'; // digits only, country code first (1 for Canada/US)
```
Updating this constant automatically updates all direct chat links, floating action buttons, and form submission destinations across the entire site.

---

## 🍕 How to Update Menu Items & Prices
1. Menu data is frozen in `src/data/menu.json`.
2. Update the item's name, price, variant, or description in `src/data/menu.json`.
3. Update the matching record in `tests/fixtures/menu-ground-truth.json`.
4. Run `npm run validate:menu` to verify data consistency across categories and totals.

---

## 🚢 Deployment (Vercel / Netlify / Cloudflare Pages)

Because the project outputs statically prerendered HTML with client-side hydration:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** Set `VITE_SITE_URL` to your production domain (e.g. `https://hillsidepizzadartmouth.ca`).

### Netlify (`netlify.toml` / Settings)
- Publish directory: `dist`
- Status 200 rewrite for client-side routing fallback: `/* /index.html 200`

### Vercel (`vercel.json`)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

---

## 📁 Project Structure

```
hillside/
├── dist/                      # Static prerendered pages + bundled assets
├── docs/
│   ├── BRAND.md               # Brand guidelines & emblem geometry
│   ├── DATA_GAPS.md           # Log of source omissions & data gaps
│   └── IMAGE_CREDITS.md       # Photography audit & recommendations
├── public/
│   ├── brand/                 # Custom SVGs, icons, apple-touch-icon, og-image
│   ├── favicon.svg            # Browser tab favicon
│   ├── manifest.webmanifest   # Web App Manifest
│   ├── robots.txt             # Search engine crawler permissions
│   └── sitemap.xml            # XML Sitemap (generated)
├── scripts/
│   ├── audit-content.ts       # Greps build output for forbidden claim strings
│   ├── audit-links.ts         # Validates every link target across all pages
│   ├── extract-menu.ts        # Live scraper & parser for Odoo categories
│   ├── generate-brand-images.ts # Rasterizes SVG emblems to PNGs
│   ├── generate-sitemap.ts    # Generates sitemap.xml
│   ├── prerender.tsx          # Static site generator for React routes
│   └── validate-menu.ts       # 120-item ground truth validation gate
├── src/
│   ├── components/
│   │   ├── brand/             # Logo component & loader dismisser
│   │   ├── contact/           # EnquiryForm & ContactDetails
│   │   ├── home/              # 10 editorial home page sections
│   │   ├── layout/            # Header, MobileNav, Footer, FloatingWhatsApp, ScrollProgress
│   │   └── menu/              # MenuSidebar, CategoryChips, CategorySheet, MenuItemCard, PriceDisplay, DietMark
│   ├── data/
│   │   ├── content.ts         # Verbatim story text, pillars, and owner quotes
│   │   ├── menu.json          # 120 validated menu items across 12 categories
│   │   └── site.ts            # Business facts, address, hours, contacts
│   ├── lib/
│   │   ├── format.ts          # Price & string formatting
│   │   ├── hours.ts           # America/Halifax live Kitchen Hours status
│   │   ├── loader.ts          # Inline loader dismiss logic
│   │   ├── motion.ts          # Animation variants & easing
│   │   ├── search.ts          # Diacritic-insensitive menu search
│   │   ├── seo.ts             # Metadata & JSON-LD generation
│   │   └── whatsapp.ts        # WhatsApp message builder & wa.me URLs
│   ├── pages/                 # Home, About, Menu, Contact, NotFound
│   └── styles/                # globals.css, theme tokens, Tailwind base
└── tests/
    ├── e2e/                   # Playwright site flows, overflow, & axe-core a11y tests
    ├── fixtures/              # Verified menu ground truth table (120 items)
    └── unit/                  # Vitest unit test suite (22 tests)
```
