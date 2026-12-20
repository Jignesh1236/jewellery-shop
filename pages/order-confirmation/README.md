# order-confirmation/ — Order Confirmation (Thank You) Page

**Route:** `/order/confirmation` (or `/order/:orderId`)
**Goal:** reassure the customer that payment succeeded, summarize what happens next, and give them a path back to shopping or their account.

## Components (`pages/order-confirmation/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `confirmation-header/` | Success icon, "Thank you, {name}!", order number, confirmation email note, next-steps timeline | Focus moves to the heading on load; order number selectable/copyable; status icon + text (not color alone) |
| `order-items/` | Purchased items: thumbnail, name (link to product), variant, qty, line price; shipping address + delivery estimate | Semantic list or table; matches cart/checkout line formatting |
| `order-totals/` | Subtotal, shipping, tax, discounts, total paid, payment method summary | `tabular-nums`; mirrors `checkout-summary` math exactly |

## Page rules

- Fetch the order by id/token from the URL or session; if missing/invalid, show a friendly "order not found" state with support link — never a blank page.
- Primary actions: **Continue shopping** (filled) + **View order** in account (outlined/text, if logged in).
- No cart/checkout distractions in the header; keep footer.
- Announce success to assistive tech via a live region or focused heading.
- **States:** loading skeleton, not-found/expired, error with retry.
- Print-friendly: a `@media print` layout with clean summary is a nice bonus.

## Shared components used

`site-header` (minimal variant), `site-footer`, `price-tag`.
