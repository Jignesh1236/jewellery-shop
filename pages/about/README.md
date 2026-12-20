# about/ — Our Story

**Route:** `/about` (anchors: `#story`, `#craft`)
**Goal:** build trust in the maison — materials, craft and values — and lead gently into the shop.

## Components (`pages/about/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `about-hero/` | Editorial split hero: `<h1>`, lead, CTAs, key facts, portrait photo with `data-parallax` | Uses `/images/hero/hero-editorial.webp`; `data-reveal` on copy and figure |
| `story-section/` | Story copy (`#story` anchor) + four value cards (recycled gold, traceable stones, small batches, lifetime care) | Values use icon tokens (`leaf`, `gem`, `sparkle`, `shield`) |
| `craft-section/` | Atelier photo + four-step craft process (`#craft` anchor) and CTA to `/shop` | Uses `/images/editorial/atelier-showcase.webp` |

## Page rules

- Exported as `renderAboutPage()` from `pages/about/index.js`.
- All anchors referenced by the footer (`#story`, `#craft`) exist on the page.
- Mobile-first grid; two columns from 840px; photos sit on `--media-bg`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
