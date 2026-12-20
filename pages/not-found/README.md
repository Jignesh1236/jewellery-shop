# not-found/ — 404 Page

**Route:** `*` (unknown paths and missing `/product/:slug` entries)
**Goal:** reassure, explain briefly, and guide people back to the collection.

## Components (`pages/not-found/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `not-found-message/` | 404 panel: code watermark, emblem, heading, copy, CTAs, popular category links | `data-reveal`; links to `/shop`, `/`, and the four category views |

## Page rules

- `<h1>` is the only heading; the decorative "404" is `aria-hidden`.
- Links use 48px-friendly rows; primary CTA is `.btn--filled`.
- Exported as `renderNotFoundPage()` from `pages/not-found/index.js`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
