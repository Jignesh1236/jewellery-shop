# shop/ — Product Listing Page

**Route:** `/shop` (also `/shop?category=…&sort=…&page=…`)
**Goal:** let users browse, narrow down, and find products quickly.

## Components (`pages/shop/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `category-header/` | Category title, description, result count | Updates with active category; `<h1>` for the page |
| `filter-sidebar/` | Filter groups: category, price range, size, color, rating, availability | Sticky on expanded; becomes a filter drawer on compact (focus trap, Apply/Clear) |
| `active-filters/` | Removable chips for applied filters + "Clear all" | Each chip has an accessible remove button (`aria-label="Remove filter …"`) |
| `sort-select/` | Sort dropdown (relevance, newest, price asc/desc, rating) | Native `<select>` styled or M3 menu with keyboard support; visible label |
| `product-grid/` | Responsive grid composing shared `product-card` | `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`; 2 cols compact, 3–4 expanded |
| `pagination/` | Page navigation: prev/next, page numbers, result range | `nav aria-label="Pagination"`, `aria-current="page"`; infinite scroll optional — keep a "Load more" button fallback |

## Page rules

- Layout: expanded+ = filter sidebar (fixed width ~280px) + product grid; compact = grid + "Filters" and "Sort" buttons row, sidebar moves into a drawer.
- **States:** loading (card skeletons), empty (no results + clear-filters action), error (retry), end of list.
- URL reflects filters/sort/page so views are shareable and back-button works.
- Product card is **shared** (`pages/shared/components/product-card/`) — don't duplicate it here.
- Filter controls: 48px targets, checkboxes/radios with labels, price inputs use `inputmode="numeric"`.
- Result count changes announce via `aria-live="polite"`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `breadcrumbs`, `product-card`, `price-tag`, `rating-stars`, `modal` (filter drawer base).
