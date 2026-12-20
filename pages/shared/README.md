# shared/ — Global Shell Components

Components here are used across two or more pages (or frame every page). Everything else belongs to a page-local `components/` folder.

## Components

| Folder | Role | Used on |
| --- | --- | --- |
| `site-header/` | Top bar: logo, primary nav, search trigger, account link, cart button with badge; sticky/condensed on scroll | all pages |
| `site-footer/` | Footer: link columns, payment icons, social, legal | all pages |
| `mobile-nav/` | Compact-screen navigation drawer (focus trap, Esc to close) | all pages (compact) |
| `cart-drawer/` | Mini-cart sheet opened from header: items, subtotal, "View cart" / "Checkout" | all pages |
| `search-overlay/` | Quick search dialog with suggestions; opens from header | all pages |
| `modal/` | Base dialog primitive: scrim, focus trap, Esc close, scroll lock, `aria-modal` (API + variants in [`components/modal/README.md`](components/modal/README.md)) | composed by drawers/dialogs on all pages |
| `toast/` | Snackbar for transient feedback (added to cart, errors); `aria-live` region | all pages |
| `breadcrumbs/` | Current location trail with `nav aria-label="Breadcrumb"` | shop, product, cart, checkout, account |
| `product-card/` | Product tile: image, name, price, rating, wishlist/quick-add actions; links to product page | home, shop, product (related), wishlist? (uses own card) |
| `price-tag/` | Price display with currency, sale price, compare-at strikethrough, discount badge | product-card, product-info, cart-item, summaries |
| `rating-stars/` | Star rating display + optional count; accessible text label | product-card, product-info, product-reviews, testimonials |

## Rules

- Shared components must stay **generic** — page-specific content comes in via props/attributes/slots, not hard-coded.
- Anything shared **must be listed here** first; don't drop components into `shared/` without updating this table.
- `modal/` is the only primitive that handles focus trapping; drawers/dialogs should reuse it rather than reimplementing.
- `site-header`, `cart-drawer`, `toast` coordinate through app-level state (cart count, open/close); keep that wiring outside the component folders.
- Styling and states follow `in-dev/design-system/README.md` (tokens, 48px targets, focus-visible, reduced motion, light/dark).
