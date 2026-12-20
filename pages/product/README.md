# product/ — Product Detail Page

**Route:** `/product/:slug`
**Goal:** give all information needed to choose confidently and add to cart with minimal friction.

## Components (`pages/product/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `product-gallery/` | Main image + thumbnails; zoom/rotate or 3D viewer slot | Keyboard-operable thumbnails; `alt` per image; arrows + `aria-live` for current image; 3D canvas has accessible description and reduced-motion fallback |
| `product-info/` | Title (`<h1>`), short description, price, rating, stock status, SKU | Composes shared `price-tag` + `rating-stars`; stock shown as text + icon, not color alone |
| `variant-selector/` | Color / size / material options | Radio-group semantics; out-of-stock options disabled and labeled; selected state uses fill + check, not color alone |
| `quantity-selector/` | Stepper (− / value / +) with min/max, direct input | Labels on buttons ("Decrease quantity"), input `inputmode="numeric"`, limit errors announced |
| `add-to-cart/` | Primary CTA (+ optional "Buy now") + wishlist icon button | Primary filled button; loading state while adding; success opens `cart-drawer`/`toast`; disabled when unavailable |
| `product-tabs/` | Details / Specifications / Shipping & returns | Proper ARIA tabs pattern (arrow keys, `aria-selected`, panel association); content readable without JS if possible |
| `product-reviews/` | Rating summary, distribution bars, review list, write-review entry | Uses shared `rating-stars`; dates, verified badge; empty state "No reviews yet"; accessible rating input |
| `related-products/` | "You may also like" shelf | Composes shared `product-card`; horizontally scrollable on compact |

## Page rules

- Layout: compact = single column (gallery → info → CTA → tabs → reviews → related); expanded+ = two columns (gallery left, sticky buy-box right), tabs full width below.
- **Sticky buy box** on expanded must not cover content or trap focus; never more than ~45% of viewport height.
- Price, stock, and CTA update when a variant changes; announce price/availability changes via `aria-live="polite"`.
- Primary action visible without scrolling where possible on compact; thumb-reachable.
- **States:** loading (skeleton), out of stock (disabled CTA + notify option), variant unavailable, added-to-cart confirmation, error adding.
- URL reflects selected variant (`?color=…&size=…`) for shareability.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `breadcrumbs`, `product-card`, `price-tag`, `rating-stars`, `modal` (image zoom).
