# IMAGE CREDITS & PHOTOGRAPHY AUDIT

## Source Photography Note
The source website (https://hillsidepizzaxambarsarikulcha.odoo.com/) utilized stock and placeholder photography from Unsplash/Odoo assets across multiple menu items, with several images reused across disparate culinary traditions (for instance, certain flatbread images appearing for different stuffed kulcha items).

## Recommendation for Restaurant Management
Before final commercial production deployment:
1. The restaurant management under owner **Lovepreet Singh** should supply authentic, in-house high-resolution photography of their actual clay-oven Amritsari kulchas, stone-baked pizzas, tandoori appetizers, momos, and curries.
2. Ensure full commercial usage licensing for all imagery.

## Visual Design Strategy in Build
- Beautiful, optimized category-level culinary visual representations and clean typography.
- Category fallback art and SVG culinary icons where source imagery was duplicative or mismatched.
- All `<img>` tags implement:
  - Meaningful `alt` text
  - Explicit `width` and `height` dimensions to prevent Cumulative Layout Shift (CLS)
  - `loading="lazy"` (except LCP hero image which uses `fetchpriority="high"`)
  - `decoding="async"`
