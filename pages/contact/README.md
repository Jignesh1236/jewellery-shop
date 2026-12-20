# contact/ — Contact & Client Care

**Route:** `/contact` (anchors: `#shipping`, `#faq`)
**Goal:** answer common questions fast and give a clear, low-friction way to reach client care.

## Components (`pages/contact/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `contact-form/` | Message form: name, email, topic, optional order number, message | Inline validation (`.field__error`, `aria-invalid`), in-place success panel with "Send another message", `showToast` on submit |
| `contact-info/` | Client care card: email, telephone, atelier address, hours, appointment note | Links use `mailto:` / `tel:`; values from `BRAND` |
| `faq-accordion/` | Native `<details>` FAQ list from `FAQS` | First item open; chevron rotates on open; 48px+ summary rows |

## Page layout (`pages/contact/index.js` + `contact.css`)

- Page hero → two-column form + info grid (form first on compact) → `#shipping` section (three `SHIPPING_SUMMARY` cards + delivery/returns copy) → `#faq`.
- Exported as `renderContactPage()`.

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
