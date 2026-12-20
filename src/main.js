import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/motion.css';

import { initTheme } from '@/lib/theme.js';
import { initRouter, navigate, normalizeUrl } from '@/router.js';
import { createSiteHeader } from '@pages/shared/components/site-header/index.js';
import { createSiteFooter } from '@pages/shared/components/site-footer/index.js';
import { createMobileNav } from '@pages/shared/components/mobile-nav/index.js';
import { createCartDrawer } from '@pages/shared/components/cart-drawer/index.js';
import { createSearchOverlay } from '@pages/shared/components/search-overlay/index.js';

initTheme();

const app = document.querySelector('#app');

// ---- Skip link ----
const skipLink = document.createElement('a');
skipLink.className = 'skip-link';
skipLink.href = '#main';
skipLink.textContent = 'Skip to main content';

// ---- Overlays (singletons, appended to <body> by their modal primitives) ----
const cartDrawer = createCartDrawer();
const searchOverlay = createSearchOverlay();
const mobileNav = createMobileNav({ onCart: () => cartDrawer.open() });

// ---- Shell ----
const header = createSiteHeader({
  onSearch: () => searchOverlay.open(),
  onCart: () => cartDrawer.open(),
  onMenu: () => mobileNav.open(),
});

const main = document.createElement('main');
main.id = 'main';
main.className = 'site-main';
main.tabIndex = -1;

const footer = createSiteFooter();

app.append(skipLink, header, main, footer);

// Toasts / drawers can ask to open the cart from anywhere.
document.addEventListener('aurea:open-cart', () => cartDrawer.open());

// ---- Client-side navigation: intercept same-origin link clicks ----
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link) return;
  if (link.hasAttribute('download')) return;
  if (link.target && link.target !== '_self') return;
  if (link.dataset.native !== undefined) return;

  let url;
  try {
    url = normalizeUrl(link.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin) return;

  // Same page (including fragment-only links) → let the browser handle it.
  const current = normalizeUrl(window.location.href);
  if (url.pathname === current.pathname && url.search === current.search) return;
  // Plain anchor links on the current page where only the hash differs but the
  // link was written as `#foo` are already handled above; here we navigate.
  event.preventDefault();
  navigate(url);
});

// Close transient overlays whenever the route changes.
document.addEventListener('aurea:route-changed', () => {
  if (cartDrawer.isOpen) cartDrawer.close?.();
});

initRouter(main);
