# breadcrumbs/ — Location trail

Quiet editorial breadcrumb nav used at the top of inner pages (shop, product, cart, checkout, account, …).

## Usage

```js
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';

const trail = createBreadcrumbs([
  { label: 'Home', href: '/' },
  { label: 'Rings', href: '/shop?category=rings' },
  { label: 'Vera Solitaire Ring' }, // current page
]);
container.prepend(trail);
```

## Contract

- `items`: `Array<{ label: string, href?: string }>` in display order. Labels are inserted with `textContent` (safe for any string).
- The **last** item is always the current page: rendered as `<span class="breadcrumbs__current" aria-current="page">` with no link (any `href` on it is ignored).
- Earlier items with `href` render as links; earlier items without `href` render as plain muted text.
- Returns `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol class="breadcrumbs__list">…</ol></nav>` with chevron separators (`aria-hidden`).
- Empty / invalid input returns an empty `<nav class="breadcrumbs" aria-label="Breadcrumb">`.

## Classes

| Class | Purpose |
| --- | --- |
| `.breadcrumbs` | Root nav (muted body font, 0.8125rem) |
| `.breadcrumbs__list` | Wrapping ordered list |
| `.breadcrumbs__link` | Tappable ancestor link (44px min height, underline on hover) |
| `.breadcrumbs__text` | Non-link ancestor |
| `.breadcrumbs__current` | Current page (`aria-current="page"`) |
| `.breadcrumbs__sep` | Chevron separator (decorative) |
