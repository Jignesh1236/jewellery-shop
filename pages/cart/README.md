# cart/ — Shopping Cart Page

**Route:** `/cart`
**Goal:** review items, adjust quantities, apply discounts, and proceed to checkout with a clear cost breakdown.

## Components (`pages/cart/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `cart-item-list/` | List container for cart lines + "continue shopping" link | Renders `cart-item`s; `<ul>` semantics; announces item count changes |
| `cart-item/` | One line: image, name (link), variant, price, quantity stepper, remove, line total | Min 48px targets; quantity uses labeled −/+ buttons + numeric input; remove has `aria-label` incl. product name; optimistic update with error rollback |
| `coupon-form/` | Promo code input + Apply + applied-code state with remove | Labeled input, `autocomplete="off"`, success/error feedback in text + `aria-live`; errors not color-only |
| `cart-summary/` | Subtotal, discounts, shipping estimate, tax, total, "Proceed to checkout" CTA, payment/secure note | Sticky on expanded; totals use `tabular-nums`; primary CTA disabled only when cart invalid; shows loading during recalculation |
| `empty-cart/` | Empty state: illustration/icon, message, "Start shopping" CTA | Also shown when last item is removed; keeps header/footer and other helpful links |

## Page rules

- Layout: compact = items stacked, summary below; expanded = items (≈2/3) + sticky summary (≈1/3).
- **States:** loading (skeleton lines), empty (`empty-cart`), updating quantity (per-item spinner/disabled), out-of-stock or insufficient stock warning per line, coupon error, summary recalculation error.
- Price/total changes announce via `aria-live="polite"` (debounced, not on every keystroke).
- Quantity stepper respects stock limits and shows a text message when the limit is reached.
- Order summary mirrors the checkout summary numbers — same formatting/currency rules.
- Never auto-remove an item without clear feedback; offer undo via `toast` where feasible.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `toast`, `breadcrumbs`, `price-tag`, `modal` (remove confirmation), `product-card` (optional "you may also like").
