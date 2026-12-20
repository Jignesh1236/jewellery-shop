# account/ — Customer Account

**Route:** `/account`, `/account/orders`, `/account/addresses`, `/account/profile`
**Goal:** let signed-in customers manage their profile, addresses, and orders.

## Components (`pages/account/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `account-nav/` | Section navigation: Profile, Orders, Addresses, Wishlist link, Sign out | `nav` with `aria-current="page"`; becomes tabs/segmented control or drawer on compact; shows active state clearly |
| `profile-form/` | Name, email, phone, password change entry | Persistent labels, `autocomplete` tokens; separate "Change password" flow; save success via `toast` + inline status; email change may need verification notice |
| `address-book/` | Saved addresses list with default badge; add/edit/delete actions | Cards with clear labels; default address marked with text + icon; delete asks for confirmation |
| `address-form/` | Add/edit address inside a modal or inline panel | Same autocomplete/validation rules as checkout's `shipping-address-form`; returns focus to trigger on close |
| `order-history/` | List of past orders with status filter and empty state | `<ul>` of `order-card`s; filter as tabs/segmented control; empty state → "Start shopping"; loading skeletons |
| `order-card/` | Order summary row: number, date, status, total, item thumbnails, "View details" / "Reorder" | Status shown as text + icon badge (not color only); links to order detail; reorder adds items and opens `cart-drawer` |

## Page rules

- Layout: compact = top section tabs/nav then content; medium+ = left `account-nav` sidebar + content area.
- Unauthenticated access redirects to `/login?next=/account/...` and returns after sign-in.
- **States:** loading (skeleton), empty (no orders / no addresses), error with retry, saving/saved feedback.
- Destructive actions (delete address, sign out) confirm or offer undo via `toast`.
- Sensitive info: never show full card numbers; mask where needed.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `breadcrumbs`, `modal` (address confirm), `price-tag`, `product-card` (wishlist preview, optional).
