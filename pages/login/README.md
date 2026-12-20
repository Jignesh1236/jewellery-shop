# login/ — Sign In

**Route:** `/login` (supports `?next=/cart` redirect)
**Goal:** get returning customers signed in with as little friction as possible.

## Components (`pages/login/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `login-form/` | Email + password, show/hide password toggle, "Forgot password?" link, submit, link to `/register` | `<form>` with `autocomplete="email"` / `"current-password"`; show/hide toggle is a real button with `aria-pressed` + label; error summary announced and focused; loading state on submit; preserve email on failure |
| `social-login/` | Divider "or continue with" + provider buttons (Google, Apple, …) | Each button names the provider; provider icons decorative; official brand assets only per provider guidelines; hide providers that aren't configured |

## Page rules

- Layout: single centered card (max-width ~400px), `surface-container` card with 12px radius; compact = padded full-width card.
- Don't reveal whether an email exists in error messages ("Email or password is incorrect").
- Rate-limit / lockout messaging; CAPTCHA only when necessary and accessible.
- Redirect to `next` param after success (validate it's a local path); otherwise `/account`.
- **States:** idle, submitting (disabled + spinner), invalid credentials, network error, success redirect.
- MFA step (if enabled) renders inline in the same card (code input, `inputmode="numeric"`, `autocomplete="one-time-code"`).

## Shared components used

`site-header` (minimal variant), `site-footer`, `toast`, `modal` (forgot-password dialog, optional).
