# register/ — Create Account

**Route:** `/register`
**Goal:** invite new clients in with a short, reassuring form (demo-only auth).

## Components (`pages/register/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `register-form/` | Create-account card: name, email, password + confirm, terms checkbox, submit, link to sign in | Inline validation (password ≥8 chars with a number, matching confirm, terms accepted); stores a display profile in `localStorage['aurea.user']` (no password stored) and navigates to `/account` via `ctx.navigate`; success toast |

## Page layout (`pages/register/index.js` + `register.css`)

- Single column on compact; two columns from 960px with an editorial flat-lay panel (`/images/editorial/bridal-flatlay.webp`) and a short brand quote.
- Exported as `renderRegisterPage(ctx)`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
