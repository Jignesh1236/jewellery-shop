# wishlist/ — Saved Pieces

**Route:** `/wishlist`
**Goal:** keep saved pieces in one calm place and make removing or reconsidering them effortless.

## Components (`pages/wishlist/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `wishlist-grid/` | Grid of saved products composed from the shared `product-card` | Subscribes to `onWishlistChange`, re-renders on change, swaps to the empty state at zero, reports the count to the page (`onCountChange`); unsubscribes on `aurea:destroy` |
| `empty-wishlist/` | Empty state with heart emblem, copy and CTA to `/shop` | `role="status"`; receives focus heading after the last item is removed |

## Page layout (`pages/wishlist/index.js` + `wishlist.css`)

- Page hero with `<h1>` and live count (`aria-live="polite"`), then the grid container.
- Grid: 2 columns compact → 3 from 600px → 4 from 1200px.
- Exported as `renderWishlistPage()`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `product-card`, `price-tag`, `rating-stars`.
