# login/ — Sign In

**Route:** `/login`
**Goal:** a calm, low-friction return path for existing clients (demo-only auth).

## Components (`pages/login/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `login-form/` | Sign-in card: email, password with show/hide toggle, forgot-password helper, submit, link to register | Inline validation; stores a display profile in `localStorage['aurea.user']` (never a password) and navigates to `/account` via `ctx.navigate`; success toast |

## Page layout (`pages/login/index.js` + `login.css`)

- Single column on compact; two columns from 960px with an editorial photo panel (`/images/editorial/gold-chains.webp`) and a short brand quote.
- Exported as `renderLoginPage(ctx)`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
