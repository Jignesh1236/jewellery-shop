# home/ — Landing Page

**Route:** `/`
**Goal:** make a strong first impression, route visitors to categories, and surface featured/best-selling products.

## Components (`pages/home/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `hero-banner/` | Editorial hero: headline, subcopy, primary + secondary CTA, rating proof, arched portrait with a linked bestseller card | One primary CTA; hero image gets `fetchpriority="high"` and has an alt description |
| `category-grid/` | Responsive grid of top categories (image, name, item count) | `auto-fit` grid; links to `/shop?category=…`; 2 cols compact → 4 cols expanded |
| `featured-products/` | Featured / best-seller shelf | Composes shared `product-card` + `price-tag` + `rating-stars`; horizontally scrollable on compact, grid on expanded; "View all" link |
| `promo-banner/` | Time-boxed offer / seasonal sale callout with countdown or CTA | Text must state the offer without relying on color; dismissible if intrusive |
| `testimonials/` | Customer quotes with rating, name, avatar | Uses shared `rating-stars`; static list (no auto-rotating carousel unless pausable) |
| `newsletter-signup/` | Email capture: label, input, submit, success/error message | Real `<label>`, `type="email"`, inline validation, `aria-live` feedback, 48px target |

## Page rules

- Above the fold on compact: hero + one clear CTA; no heavy 3D that delays LCP.
- Sections alternate surface roles (`surface` / `surface-container-low`) or spacing rather than hard dividers.
- Section vertical rhythm: `--space-8` / `--space-9` (48–64px), tighter on compact (`--space-6`).
- Lazy-load images below the fold; hero image gets `fetchpriority="high"`.
- Loading state: skeletons for `featured-products` and `category-grid`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `product-card`, `price-tag`, `rating-stars`.
