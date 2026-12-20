# pages/ — E-commerce Pages & Per-Page Component System

Every page of the e-commerce site lives in its own folder here and owns a **separate component system** under `pages/<page>/components/`.

```
pages/
├── README.md
├── shared/                     ← global shell components reused across pages
│   ├── README.md
│   └── components/
│       ├── site-header/
│       ├── site-footer/
│       └── ...
├── home/
│   ├── README.md
│   └── components/
│       ├── hero-banner/
│       ├── category-grid/
│       └── ...
├── shop/
│   ├── README.md
│   └── components/
│       └── ...
└── ...
```

## Rules

1. **Page-local by default.** A component lives in the page that uses it: `pages/<page>/components/<component-name>/`.
2. **One folder per component**, kebab-case, matching the component name (`product-gallery/`, `cart-summary/`).
3. **Promote, don't duplicate.** If a component is needed by 2+ pages, move it to `pages/shared/components/` and list it in [`shared/README.md`](shared/README.md).
4. **No cross-page imports.** `pages/cart/` must never import from `pages/product/` or `pages/shop/`. Need something from another page? Promote it to `shared/`, or keep a local copy with page-specific behavior.
5. **Each page README stays in sync** — it lists that page's components and their job. Update it when adding/removing/renaming components.
6. **Component folder contents (when we build them):**
   - `index.js` — markup + behavior (render function / custom element / module)
   - `<component-name>.css` — scoped styles, tokens only (no raw hex)
   - `README.md` — only for complex components (variants, states, data contract)
   - Folders are empty for now on purpose; they get files as each page is built.
7. **Design rules apply to every component** — tokens, 4px spacing grid, 48px touch targets, visible focus, 4.5:1 contrast, reduced-motion support, light + dark themes. Full rulebook: `in-dev/design-system/README.md` (local only, gitignored).
8. **States are required:** default, hover (pointer only), focus-visible, pressed, disabled — plus loading / empty / error where relevant.

## Page map

| Page | Route | Purpose | Local components |
| --- | --- | --- | --- |
| [`shared`](shared/README.md) | — | Global shell reused across pages (header, footer, overlays, product card…) | 11 |
| [`home`](home/README.md) | `/` | Landing page: hero, categories, featured products, promos | 6 |
| [`shop`](shop/README.md) | `/shop` | Product listing with filters, sorting, pagination | 6 |
| [`product`](product/README.md) | `/product/:slug` | Product detail: gallery, options, add to cart, reviews | 8 |
| [`cart`](cart/README.md) | `/cart` | Cart items, coupon, order summary | 5 |
| [`checkout`](checkout/README.md) | `/checkout` | Multi-step checkout: contact, shipping, payment, summary | 6 |
| [`order-confirmation`](order-confirmation/README.md) | `/order/confirmation` | Thank-you page after successful order | 3 |
| [`account`](account/README.md) | `/account` | Profile, addresses, order history | 6 |
| [`wishlist`](wishlist/README.md) | `/wishlist` | Saved products | 3 |
| [`login`](login/README.md) | `/login` | Sign in | 2 |
| [`register`](register/README.md) | `/register` | Create account | 1 |
| [`about`](about/README.md) | `/about` | Brand story, team | 3 |
| [`contact`](contact/README.md) | `/contact` | Contact form, details, FAQ | 3 |
| [`not-found`](not-found/README.md) | `*` | 404 page | 1 |

**Total: 64 component folders** (11 shared + 53 page-local).

## Shared vs page-local — quick decision

- Used on **one** page → keep it in that page's `components/`.
- Used on **two or more** pages (or part of the global shell) → `pages/shared/components/`.
- Looks similar but behaves differently per page → keep page-local copies (e.g., `wishlist-card` is separate from shared `product-card` because it has remove/move-to-cart actions).
