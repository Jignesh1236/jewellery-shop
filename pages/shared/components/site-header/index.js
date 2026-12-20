import './site-header.css';
import { brandMark, icon } from '@/lib/icons.js';
import { getTheme, onThemeChange, toggleTheme } from '@/lib/theme.js';
import { getCartCount, onCartChange } from '@/store/cart.js';
import { getWishlist, onWishlistChange } from '@/store/wishlist.js';
import { BRAND } from '@/data/products.js';

const NAV_LINKS = [
  { label: 'All jewellery', href: '/shop' },
  { label: 'Rings', href: '/shop?category=rings' },
  { label: 'Necklaces', href: '/shop?category=necklaces' },
  { label: 'Earrings', href: '/shop?category=earrings' },
  { label: 'Bracelets', href: '/shop?category=bracelets' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function normalizePath(pathname) {
  const path = String(pathname || '/').replace(/\/index\.html$/i, '/');
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

/** True when `link` matches the current pathname (and category, for /shop). */
function isCurrentLink(link, pathname, search) {
  let url;
  try {
    url = new URL(link.href, window.location.origin);
  } catch {
    return false;
  }
  if (normalizePath(url.pathname) !== normalizePath(pathname)) return false;

  // Category filters on the shop listing: /shop is current only without a
  // category, /shop?category=rings only when that exact category is active.
  if (normalizePath(url.pathname) === '/shop') {
    const linkCategory = url.searchParams.get('category');
    const currentCategory = new URLSearchParams(search || '').get('category');
    return linkCategory ? currentCategory === linkCategory : !currentCategory;
  }
  return true;
}

/**
 * Sticky top bar: Auréa brand, editorial primary nav, search / wishlist /
 * account / theme / bag actions. Condenses on scroll (announcement bar folds
 * away, hairline border + subtle elevation appear).
 *
 * Note: the theme button uses `data-theme-toggle` so it never collides with
 * the `<html data-theme="light|dark">` attribute used for theming.
 *
 * @param {{ onSearch?: () => void, onCart?: () => void, onMenu?: () => void }} handlers
 * @returns {HTMLElement}
 */
export function createSiteHeader({ onSearch, onCart, onMenu } = {}) {
  const threshold = Number(BRAND?.freeShippingThreshold) || 250;

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="site-header__announce">
      <p class="site-header__announce-text">
        Complimentary shipping on orders over $${threshold}
        <span class="site-header__announce-dot" aria-hidden="true">·</span>
        30-day returns
      </p>
    </div>

    <div class="container site-header__inner">
      <button class="icon-btn site-header__menu-btn" type="button" aria-label="Open navigation menu" aria-haspopup="dialog" data-menu>
        ${icon('menu', { size: 22 })}
      </button>

      <a class="brand site-header__brand" href="/" aria-label="Auréa — home">
        ${brandMark(true)}
      </a>

      <nav class="site-header__nav" aria-label="Primary">
        <ul class="site-header__links">
          ${NAV_LINKS.map(
            (link) => `
            <li>
              <a class="site-header__link" href="${link.href}">${link.label}</a>
            </li>`,
          ).join('')}
        </ul>
      </nav>

      <div class="site-header__actions">
        <button class="icon-btn site-header__search" type="button" aria-label="Search jewellery" aria-haspopup="dialog" data-search>
          ${icon('search', { size: 22 })}
        </button>
        <a class="icon-btn site-header__wish" href="/wishlist" aria-label="Wishlist, empty" data-wishlist-link>
          ${icon('heart', { size: 22 })}
          <span class="site-header__count site-header__count--wish" data-wish-count hidden></span>
        </a>
        <a class="icon-btn site-header__account" href="/account" aria-label="Account">
          ${icon('user', { size: 22 })}
        </a>
        <button class="icon-btn site-header__theme" type="button" data-theme-toggle>
          ${icon('moon', { size: 22 })}
        </button>
        <button class="icon-btn site-header__cart" type="button" aria-label="Open bag, empty" aria-haspopup="dialog" data-cart>
          ${icon('bag', { size: 22 })}
          <span class="site-header__count" data-cart-count hidden></span>
        </button>
      </div>
    </div>`;

  const themeBtn = header.querySelector('[data-theme-toggle]');
  const cartBtn = header.querySelector('[data-cart]');
  const countEl = header.querySelector('[data-cart-count]');
  const wishLink = header.querySelector('[data-wishlist-link]');
  const wishCountEl = header.querySelector('[data-wish-count]');

  // ---- Active nav link (computed from the current location on every init) ----
  const { pathname, search } = window.location;
  header.querySelectorAll('.site-header__link').forEach((link) => {
    if (isCurrentLink(link, pathname, search)) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // ---- Theme toggle ----
  function paintTheme(theme) {
    const dark = theme === 'dark';
    themeBtn.innerHTML = icon(dark ? 'sun' : 'moon', { size: 22 });
    themeBtn.setAttribute(
      'aria-label',
      dark ? 'Switch to light theme' : 'Switch to dark theme',
    );
    themeBtn.setAttribute('title', dark ? 'Light theme' : 'Dark theme');
  }
  paintTheme(getTheme());
  const unsubscribeTheme = onThemeChange(paintTheme);
  themeBtn.addEventListener('click', toggleTheme);

  function bump(el) {
    el.classList.remove('is-bumped');
    void el.offsetWidth;
    el.classList.add('is-bumped');
  }

  // ---- Bag badge ----
  let lastCount = null;
  function paintCart() {
    const count = getCartCount();
    countEl.textContent = count > 99 ? '99+' : String(count);
    countEl.hidden = count === 0;
    cartBtn.setAttribute(
      'aria-label',
      count === 0
        ? 'Open bag, empty'
        : `Open bag, ${count} item${count === 1 ? '' : 's'}`,
    );
    if (lastCount !== null && count !== lastCount) bump(countEl);
    lastCount = count;
  }
  paintCart();
  const unsubscribeCart = onCartChange(paintCart);

  // ---- Wishlist badge ----
  let lastWish = null;
  function paintWishlist() {
    const count = getWishlist().length;
    wishCountEl.textContent = count > 99 ? '99+' : String(count);
    wishCountEl.hidden = count === 0;
    wishLink.classList.toggle('has-items', count > 0);
    wishLink.setAttribute(
      'aria-label',
      count === 0
        ? 'Wishlist, empty'
        : `Wishlist, ${count} saved item${count === 1 ? '' : 's'}`,
    );
    if (lastWish !== null && count !== lastWish) bump(wishCountEl);
    lastWish = count;
  }
  paintWishlist();
  const unsubscribeWishlist = onWishlistChange(paintWishlist);

  // ---- Actions ----
  header.querySelector('[data-search]').addEventListener('click', () => onSearch?.());
  header.querySelector('[data-menu]').addEventListener('click', () => onMenu?.());
  cartBtn.addEventListener('click', () => onCart?.());

  // ---- Condensed state on scroll ----
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Cleanup when the shell swaps the header out ----
  header.addEventListener('aurea:destroy', () => {
    window.removeEventListener('scroll', onScroll);
    unsubscribeTheme();
    unsubscribeCart();
    unsubscribeWishlist();
  });

  return header;
}
