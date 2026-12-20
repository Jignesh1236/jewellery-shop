# about/ — About Us

**Route:** `/about`
**Goal:** build trust — tell the brand story, show the people and values behind the store.

## Components (`pages/about/components/`)

| Folder | Role | Notes |
| --- | --- | --- |
| `about-hero/` | Page title (`<h1>`), short mission statement, supporting visual (image or 3D scene) | Visual has alt text/accessible description; text readable over imagery (scrim or solid surface); reduced-motion fallback |
| `story-section/` | Narrative blocks: founding story, values, milestones/timeline | Alternating text + media; heading hierarchy h2/h3; body copy ≤ 65ch; images have dimensions + `loading="lazy"` |
| `team-grid/` | Team members: photo, name, role, optional social link | Responsive auto-fit grid; portraits have meaningful alt (name + role); decorative social icons `aria-hidden` with labeled links |

## Page rules

- Layout: max-width prose container (~72rem) with 16/24px side margins; alternate surface roles between sections for rhythm.
- Content is scannable: short paragraphs, headings every 2–3 paragraphs, no walls of text.
- **States:** mostly static; handle image loading errors with a neutral placeholder background.
- Every claim/testimonial should be real content — no lorem ipsum in production.
- Lead readers onward: include a soft CTA at the end (e.g., "Explore products" → `/shop` or "Contact us" → `/contact`).

## Shared components used

`site-header`, `site-footer`, `mobile-nav`, `cart-drawer`, `search-overlay`, `toast`.
