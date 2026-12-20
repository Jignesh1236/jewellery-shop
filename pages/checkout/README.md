# checkout/ — Checkout Page

**Route:** `/checkout`
**Goal:** collect contact, shipping, and payment details with minimal friction and maximum trust.

## Components (`pages/checkout/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `checkout-stepper/` | Progress indicator: Cart → Details → Shipping → Payment | `nav`/`ol` with `aria-current="step"`; completed steps show check icon + text; don't rely on color |
| `contact-details-form/` | Email + phone for order updates | `type="email"`, `autocomplete="email"`, `inputmode="tel"`; inline validation on blur, errors linked via `aria-describedby` |
| `shipping-address-form/` | Name, address lines, city, state, postal code, country; "save address" & "billing same as shipping" | Proper `autocomplete` tokens (`given-name`, `street-address`, `postal-code`, `country`); persistent labels; group errors summary with focus move |
| `shipping-method/` | Radio list of delivery options with price + ETA | `fieldset`/`legend`; radio cards with 48px targets; selected state uses border + icon, not color alone |
| `payment-form/` | Card number, expiry, CVC, name; saved cards; wallet buttons | Hosted payment fields if possible (never log card data); `inputmode="numeric"`, `autocomplete="cc-number"` etc.; show accepted cards; loading + failure states |
| `checkout-summary/` | Read-only order lines (collapsible on compact), subtotal, shipping, tax, total, place-order CTA, trust/security note | Sticky on expanded; single primary CTA "Place order"; disabled + spinner while submitting; total uses `tabular-nums` |

## Page rules

- Layout: compact = single column steps, summary collapsed at top ("Order summary · $X" toggle); expanded = form (left ~60%) + sticky summary (right ~40%).
- **States:** loading, validating, payment processing, payment declined (clear message + retry, keep entered data), 3-D Secure redirect notice, success → route to `/order/confirmation`.
- Validation: never disable submit as the only error strategy — on submit, show an error summary, focus it, and link each message to its field.
- Focus moves to the first invalid field or error summary on failed submit.
- Keep the flow to as few steps as possible; allow editing cart via a link back (warn if form state would be lost).
- Guest checkout available by default; don't force account creation.
- Autofill-friendly: correct `type`, `name`, `autocomplete`, `inputmode`.

## Shared components used

`site-header` (minimal/condensed variant), `toast`, `breadcrumbs`, `modal` (address/payment dialogs if any), `price-tag`, `mobile-nav` (optional — checkout usually strips distractions).
