# Auréa — Fine Jewellery Storefront

A clean, borderless e-commerce storefront for a fictional fine-jewellery maison, **Auréa**.
Built with vanilla JavaScript (ES modules) and Vite, with a burgundy Material 3–style design
system and the Inter typeface.

**Live site:** <https://jignesh1236.github.io/jewellery-shop/>

---

## Screenshots

| Home | Shop |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Shop page with filters](docs/screenshots/shop.png) |

| Product | Cart |
| --- | --- |
| ![Product detail page](docs/screenshots/product.png) | ![Shopping bag](docs/screenshots/cart.png) |

| Checkout | About |
| --- | --- |
| ![Checkout page](docs/screenshots/checkout.png) | ![About page](docs/screenshots/about.png) |

---

## Features

- **Home** — hero, category tiles, featured products, brand story, promo code, newsletter sign-up.
- **Shop** — category / price / rating / stock filters, sorting, pagination and a mobile filter drawer.
- **Product** — image gallery, size and quantity selectors, Add to bag, Buy it now, tabs, reviews and related pieces.
- **Cart** — quantity steppers, undo remove, promo code `AUREA10` (10% off), live order summary and shipping estimate.
- **Checkout** — validated contact, shipping and payment forms, error summary, shipping methods, demo card payment, order confirmation.
- **Account** — profile, order history and saved addresses (demo data stays in `localStorage`).
- **Wishlist, About, Contact, Sign in, Register, Privacy / Terms / Cookies and 404 pages.**
- **Light and dark themes** — system-aware, with a manual toggle.
- **Motion** — reveal and page transitions powered by `motion`.
- **Responsive and accessible** — keyboard-friendly focus styles, skip link, ARIA labels and reduced-motion support.

## Tech stack

- [Vite](https://vite.dev/) 8 — dev server and build
- Vanilla JavaScript ES modules — no UI framework
- Plain CSS with custom properties (Material 3–style tokens in `src/styles/tokens.css`)
- [`motion`](https://motion.dev/) for animation
- `Inter` from Google Fonts

## Project structure

```
├── index.html
├── public/
│   └── images/              # product, editorial and hero photography (+ CREDITS.md)
├── src/
│   ├── main.js              # app bootstrap, site chrome, router start
│   ├── router.js            # client-side router with loaders and transitions
│   ├── data/products.js     # catalogue data (products, categories, brand, reviews)
│   ├── lib/                 # base-path, theme, icons, motion, totals helpers
│   ├── store/               # cart and wishlist stores (localStorage-backed)
│   └── styles/              # tokens, base styles, utilities
├── pages/                   # one folder per route, each with its own components
│   ├── home/
│   ├── shop/
│   ├── product/
│   ├── cart/
│   ├── checkout/
│   ├── order-confirmation/
│   ├── wishlist/
│   ├── account/
│   ├── about/
│   ├── contact/
│   ├── login/
│   ├── register/
│   ├── legal/
│   ├── not-found/
│   └── shared/components/   # header, mobile nav, cart drawer, search, footer, toast, modal
└── vite.config.js
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Deploy to GitHub Pages

The site is published from the `gh-pages` branch at
<https://jignesh1236.github.io/jewellery-shop/>.

`vite.config.js` sets `base: '/jewellery-shop/'` and, on every build, also writes `404.html`
(a copy of `index.html`, so deep links like `/product/vera-solitaire-ring` work on Pages) and
`.nojekyll`.

To publish an update, build and push `dist/` to the `gh-pages` branch:

```bash
npm run build
# copy dist/ to a gh-pages branch and push it with SSH:
#   git remote: git@github.com:Jignesh1236/jewellery-shop.git
# GitHub Pages source: branch "gh-pages", folder "/ (root)"
```

## Demo notes

- Payments, sign-in and orders are demonstrations only. Cart, wishlist, account and orders are stored in the browser (`localStorage`) and nothing is sent to a server.
- Promo code for the demo: `AUREA10` (10% off).
- Products, prices, reviews and the maison story are fictional demo content.

## Image credits

Photography is sourced from Unsplash and listed in [`public/images/CREDITS.md`](public/images/CREDITS.md).
