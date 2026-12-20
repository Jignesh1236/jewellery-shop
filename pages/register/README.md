# register/ — Create Account

**Route:** `/register`
**Goal:** let new customers create an account quickly — while keeping guest checkout available elsewhere.

## Components (`pages/register/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `register-form/` | Name, email, password (+ strength/requirements), confirm password, terms checkbox, submit, link to `/login` | `<form>` with `autocomplete="name"`, `"email"`, `"new-password"`; password requirements visible as a checklist with text + icon (not color only); show/hide toggle with `aria-pressed`; terms checkbox has visible label + link; inline validation on blur; error summary focused on submit |

## Page rules

- Layout and card styling mirror `login/` for a consistent auth experience; includes optional `social-login` pattern if the design calls for it (reuse the login page's component only if promoted to shared — otherwise keep a local variant).
- Password requirements update live and are announced politely; don't block paste.
- Clear success path: verify email notice or auto sign-in → redirect to `/account` or the `next` param.
- **States:** idle, submitting, field errors, email-already-exists (with "Sign in instead" link), network error, success.
- Don't pre-check marketing consent; transactional emails only unless opted in.

## Shared components used

`site-header` (minimal variant), `site-footer`, `toast`.
