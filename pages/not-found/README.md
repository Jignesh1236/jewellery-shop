# not-found/ — 404 Page

**Route:** any unmatched path (`*`)
**Goal:** turn a dead end into a helpful next step.

## Components (`pages/not-found/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `not-found-message/` | Friendly "Page not found" heading, short explanation, actions: "Go to homepage" (filled) + "Browse products" (outlined/tonal) + optional search entry and helpful links | Set document `<title>` to "Page not found"; `<h1>` present; no blame language; illustration/3D is decorative (`aria-hidden`) or described; not-found state must return the correct HTTP 404 status from the server/renderer |

## Page rules

- Layout: centered, compact-friendly, fits without scrolling at 320×568.
- No auto-redirect — let the user choose; a countdown redirect breaks back button and screen readers.
- If the URL looks like a product slug (e.g., `/product/…`), consider showing popular products (`product-card`) as a recovery path.
- **States:** static; if a search box is included, show "no results" feedback inline.
- Keep the same header/footer so users aren't stranded outside the shop.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `product-card` (optional suggestions).
