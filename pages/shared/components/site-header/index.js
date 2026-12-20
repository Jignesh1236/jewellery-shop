import './site-header.css';
import { brandMark, icon } from '@/lib/icons.js';
import { getTheme, onThemeChange, toggleTheme } from '@/lib/theme.js';
import { getCartCount, onCartChange } from '@/store/cart.js';

/**
 * Sticky top app bar: logo, primary nav, search / theme / account / cart actions.
 * Note: the theme button uses `data-theme-toggle` so it never collides with
 * the `<html data-theme="light|dark">` attribute used for theming.
 * @param {{ onSearch?: () => void, onCart?: () => void, onMenu?: () => void }} handlers
 * @returns {HTMLElement}
 */
export function createSiteHeader({ onSearch, onCart, onMenu } = {}) {
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container site-header__inner">
      <button class="icon-btn site-header__menu-btn" type="button" aria-label="Open navigation menu" aria-haspopup="dialog" data-menu>
        ${icon('menu', { size: 22 })}
      </button>

      <a class="brand" href="/" aria-label="Lumen — home">
        ${brandMark(true)}
      </a>

      <nav class="site-header__nav" aria-label="Primary">
        <ul class="site-header__links">
          <li><a class="site-header__link" href="/shop">Shop</a></li>
          <li><a class="site-header__link" href="#categories">Categories</a></li>
          <li><a class="site-header__link" href="/about">About</a></li>
          <li><a class="site-header__link" href="/contact">Contact</a></li>
        </ul>
      </nav>

      <div class="site-header__actions">
        <button class="icon-btn" type="button" aria-label="Search products" data-search>
          ${icon('search', { size: 22 })}
        </button>
        <button class="icon-btn site-header__theme" type="button" data-theme-toggle>
          ${icon('moon', { size: 22 })}
        </button>
        <a class="icon-btn site-header__account" href="/account" aria-label="Account">
          ${icon('user', { size: 22 })}
        </a>
        <button class="icon-btn site-header__cart" type="button" data-cart>
          ${icon('bag', { size: 22 })}
          <span class="site-header__count" data-cart-count hidden></span>
        </button>
      </div>
    </div>`;

  const themeBtn = header.querySelector('[data-theme-toggle]');
  const cartBtn = header.querySelector('[data-cart]');
  const countEl = header.querySelector('[data-cart-count]');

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
  onThemeChange(paintTheme);
  themeBtn.addEventListener('click', toggleTheme);

  // ---- Cart badge ----
  let lastCount = null;
  function paintCart() {
    const count = getCartCount();
    countEl.textContent = count > 99 ? '99+' : String(count);
    countEl.hidden = count === 0;
    cartBtn.setAttribute(
      'aria-label',
      count === 0
        ? 'Open cart, empty'
        : `Open cart, ${count} item${count === 1 ? '' : 's'}`,
    );
    if (lastCount !== null && count !== lastCount) {
      countEl.classList.remove('is-bumped');
      void countEl.offsetWidth;
      countEl.classList.add('is-bumped');
    }
    lastCount = count;
  }
  paintCart();
  onCartChange(paintCart);

  // ---- Actions ----
  header.querySelector('[data-search]').addEventListener('click', () => onSearch?.());
  header.querySelector('[data-menu]').addEventListener('click', () => onMenu?.());
  cartBtn.addEventListener('click', () => onCart?.());

  // ---- Elevation on scroll ----
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  return header;
}
