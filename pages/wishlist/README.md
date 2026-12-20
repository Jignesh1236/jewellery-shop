# wishlist/ — Saved Products

**Route:** `/wishlist`
**Goal:** let users revisit saved products and move them to the cart.

## Components (`pages/wishlist/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `wishlist-grid/` | Responsive grid of saved products + item count header | `auto-fit` grid; guest wishlist stored locally, synced on login (or prompt to sign in) |
| `wishlist-card/` | Saved product tile: image, name, price, rating, "Add to cart", "Remove" | Similar to shared `product-card` but with explicit remove + move-to-cart actions (kept page-local on purpose); 48px icon buttons with `aria-label` incl. product name; out-of-stock state disables add to cart |
| `empty-wishlist/` | Empty state: message + "Explore products" CTA | Shown when list is empty; no dead end — link to `/shop` |

## Page rules

- Layout: compact = 1–2 columns; expanded = 3–4 columns, same grid tokens as shop.
- Removing an item gives immediate feedback (item animates out, optional "Undo" in `toast`); announce remaining count via `aria-live`.
- "Add to cart" opens `cart-drawer` / shows `toast`; decide whether item stays in wishlist (default: stays, with "Move to cart" option removing it).
- **States:** loading, empty, item out of stock, price changed notice, error.
- Wishlist count in header badge stays in sync.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `breadcrumbs`, `price-tag`, `rating-stars`.
