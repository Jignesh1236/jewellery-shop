import '@/styles/tokens.css';
import '@/styles/base.css';

import { initTheme } from '@/lib/theme.js';
import { renderHomePage } from '@pages/home/index.js';
import { createSiteHeader } from '@pages/shared/components/site-header/index.js';
import { createSiteFooter } from '@pages/shared/components/site-footer/index.js';
import { createMobileNav } from '@pages/shared/components/mobile-nav/index.js';
import { createCartDrawer } from '@pages/shared/components/cart-drawer/index.js';
import { createSearchOverlay } from '@pages/shared/components/search-overlay/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';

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
main.append(renderHomePage());

const footer = createSiteFooter();

app.append(skipLink, header, main, footer);

// Toasts / drawers can ask to open the cart from anywhere.
document.addEventListener('lumen:open-cart', () => cartDrawer.open());

// ---- Unbuilt routes → "coming soon" toast ----
// The home page is the only implemented route. Internal links to other
// pages are intercepted so the demo never lands on a dead URL.
const PAGE_NAMES = {
  '/shop': 'Shop',
  '/cart': 'Cart',
  '/checkout': 'Checkout',
  '/account': 'Account',
  '/wishlist': 'Wishlist',
  '/about': 'About',
  '/contact': 'Contact',
  '/login': 'Sign in',
  '/register': 'Create account',
  '/privacy': 'Privacy policy',
  '/terms': 'Terms of service',
  '/cookies': 'Cookie policy',
};

function nameForPath(pathname) {
  if (PAGE_NAMES[pathname]) return PAGE_NAMES[pathname];
  if (pathname.startsWith('/product/')) return 'Product page';
  if (pathname.startsWith('/order/')) return 'Order confirmation';
  return 'This page';
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link) return;
  if (link.hasAttribute('download')) return;
  if (link.target && link.target !== '_self') return;

  let url;
  try {
    url = new URL(link.href, window.location.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin) return;

  // Same-page fragment links work natively.
  const samePage = url.pathname === window.location.pathname;
  if (samePage && url.search === window.location.search && url.hash) return;

  const isHome = url.pathname === '/' || url.pathname === '/index.html';
  if (isHome && !url.search && !url.hash) return;

  event.preventDefault();
  const name = nameForPath(url.pathname);
  showToast(`${name} is coming soon — this demo only includes the home page.`);
});
