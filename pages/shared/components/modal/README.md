# modal/ — Dialog primitive

Base overlay that owns everything focus- and scroll-related so drawers, sheets and dialogs don't reimplement it. Rendered into `<body>`, one root per instance.

## Usage

```js
import { createModal } from '@pages/shared/components/modal/index.js';

const modal = createModal({
  variant: 'right', // 'center' | 'left' | 'right' | 'top'
  className: 'cart-drawer-panel', // extra class on the panel
  labelledBy: 'cart-drawer-title', // id of the visible title (preferred)
  // label: 'Search products', // aria-label fallback when no visible title
  content: domNode, // Node or HTML string placed in .modal__content
  onClose: () => {}, // optional, called after every close
});

modal.open();
modal.close();
modal.setContent(nextNode);
modal.destroy();
```

## Behaviour

- `role="dialog"` + `aria-modal="true"` on the panel; close button (`aria-label="Close dialog"`) is injected automatically.
- Scrim click and `Escape` close; `Tab` / `Shift+Tab` cycle inside the panel and never escape it.
- Opening locks page scroll (`html.modal-open`), focuses `[data-autofocus]` → first focusable element → panel, and dispatches `aurea:modal-opened` on `document` (the `toast` region listens for it to clear stale toasts).
- Closing restores focus to the element that was focused before opening (unless `close({ restoreFocus: false })`).
- Exit transition is 260ms; with `prefers-reduced-motion: reduce` the root hides immediately.
- Elements marked `data-modal-close` also close the dialog.

## Slots & hooks

| Hook | Purpose |
| --- | --- |
| `panel` | The dialog element (set `aria-labelledby` / `aria-label` yourself if building on it directly) |
| `content` | `.modal__content` scroll container — clear it in `onClose` for overlays that reset state (see `search-overlay`) |
| `[data-autofocus]` | Initial focus target on open |
| `[data-modal-close]` | Any element that should close the dialog when clicked |

## Layout variants

| Variant | Panel placement | Used by |
| --- | --- | --- |
| `center` | Centered dialog, max 32rem, 28px radius | confirmations, quick views (future pages) |
| `right` | Full-height right sheet, max 26rem, start corners 28px | `cart-drawer` |
| `left` | Full-height left drawer, max 86% / 20rem | `mobile-nav` |
| `top` | Top sheet, max 40rem, 28px radius | `search-overlay` |

Styling lives in `modal.css` (tokens only). The panel close button is offset 10px from the top/end corner; panels that put content near that corner should reserve space (see cart drawer / search panel padding).
