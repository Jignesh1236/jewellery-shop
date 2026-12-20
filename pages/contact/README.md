# contact/ — Contact & FAQ

**Route:** `/contact`
**Goal:** make it easy to reach support and answer common questions before they're asked.

## Components (`pages/contact/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `contact-form/` | Name, email, subject/topic select, message, submit | Visible labels; `type="email"`, `autocomplete`, appropriate `inputmode`; topic as native `<select>` or labeled radios; required fields marked in text; inline validation; error summary focused on submit; success replaces form with confirmation message (`role="status"`) |
| `contact-info/` | Support email/phone (clickable `mailto:`/`tel:`), hours, response-time note, social links | Use `tel:` with `inputmode="tel"` display; social links have accessible names (`aria-label="Instagram"`) and rel="noopener" if `target="_blank"` |
| `faq-accordion/` | Collapsible Q&A list, grouped by topic, with search/filter optional | Real `<button>` headers with `aria-expanded` + `aria-controls`; content stays in DOM or is properly hidden; keyboard operable; deep-linkable anchors (`#shipping`) |

## Page rules

- Layout: compact = `contact-info` → `contact-form` → `faq-accordion`; expanded = form (left, ~60%) + info (right, ~40%), FAQ full width below.
- **States:** form idle/submitting/success/error; FAQ collapsed/expanded/filtered/no matches.
- Accessible form rules are non-negotiable: labels, error text, focus management, 48px targets.
- Don't expose a personal email in obfuscated JS-only tricks that break without JS — use a normal readable address or plain `mailto:`.
- FAQ answers can link to `/shop`, `/account`, or policy pages.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`, `breadcrumbs`.
