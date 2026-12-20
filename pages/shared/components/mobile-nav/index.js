import './mobile-nav.css';
import { BRAND } from '@/data/products.js';
import { brandMark, icon } from '@/lib/icons.js';
import { createModal } from '@pages/shared/components/modal/index.js';
import { stripBase } from '@/lib/base.js';
import { getCartCount, onCartChange } from '@/store/cart.js';
import { getWishlist, onWishlistChange } from '@/store/wishlist.js';

const LINKS = [
  { label: 'All jewellery', href: '/shop' },
  { label: 'Rings', href: '/shop?category=rings' },
  { label: 'Necklaces', href: '/shop?category=necklaces' },
  { label: 'Earrings', href: '/shop?category=earrings' },
  { label: 'Bracelets', href: '/shop?category=bracelets' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function normalizePath(pathname) {
  const path = stripBase(String(pathname || '/')).replace(/\/index\.html$/i, '/');
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

function isCurrentLink(link, pathname, search) {
  let url;
  try {
    url = new URL(link.href, window.location.origin);
  } catch {
    return false;
  }
  if (normalizePath(url.pathname) !== normalizePath(pathname)) return false;
  if (normalizePath(url.pathname) === '/shop') {
    const linkCategory = url.searchParams.get('category');
    const currentCategory = new URLSearchParams(search || '').get('category');
    return linkCategory ? currentCategory === linkCategory : !currentCategory;
  }
  return true;
}

/**
 * Compact-screen navigation drawer (left sheet).
 * Closes before navigation when any link inside is clicked, so the router sees
 * a clean state; the cart row closes the drawer then calls `onCart`.
 *
 * @param {{ onCart?: () => void }} handlers
 * @returns {ReturnType<typeof createModal>}
 */
export function createMobileNav({ onCart } = {}) {
  const threshold = Number(BRAND?.freeShippingThreshold) || 250;

  const content = document.createElement('div');
  content.className = 'mobile-nav';
  content.innerHTML = `
    <div class="mobile-nav__head">
      <a class="brand" href="/" aria-label="Auréa — home">
        ${brandMark(true)}
      </a>
    </div>

    <nav class="mobile-nav__section mobile-nav__nav modal__nav" aria-label="Mobile primary">
      <ul class="mobile-nav__links">
        ${LINKS.map(
          (link) => `
          <li>
            <a class="mobile-nav__link" href="${link.href}">
              <span class="mobile-nav__label">${link.label}</span>
              ${icon('arrowUpRight', { size: 18 })}
            </a>
          </li>`,
        ).join('')}
      </ul>
    </nav>

    <div class="mobile-nav__foot">
      <div class="mobile-nav__divider" role="presentation"></div>

      <nav class="mobile-nav__section mobile-nav__section--secondary" aria-label="Account and bag">
        <ul class="mobile-nav__links mobile-nav__links--secondary">
          <li>
            <a class="mobile-nav__link" href="/account">
              <span class="mobile-nav__icon">${icon('user', { size: 18 })}</span>
              <span>Account</span>
            </a>
          </li>
          <li>
            <a class="mobile-nav__link" href="/wishlist">
              <span class="mobile-nav__icon">${icon('heart', { size: 18 })}</span>
              <span>Wishlist</span>
              <span class="mobile-nav__badge" data-nav-wish-count hidden></span>
            </a>
          </li>
          <li>
            <button class="mobile-nav__link" type="button" data-open-cart>
              <span class="mobile-nav__icon">${icon('bag', { size: 18 })}</span>
              <span>Bag</span>
              <span class="mobile-nav__badge" data-nav-cart-count hidden></span>
            </button>
          </li>
        </ul>
      </nav>

      <p class="mobile-nav__note md-body-small">
        Complimentary shipping on orders over $${threshold} · 30-day returns
      </p>
    </div>`;

  // Active link state from the current location.
  const { pathname, search } = window.location;
  content.querySelectorAll('.mobile-nav__nav .mobile-nav__link').forEach((link) => {
    if (isCurrentLink(link, pathname, search)) link.setAttribute('aria-current', 'page');
  });

  const modal = createModal({
    variant: 'left',
    label: 'Navigation menu',
    className: 'mobile-nav-panel',
    content,
  });

  // ---- Bag / wishlist counts ----
  const cartCountEl = content.querySelector('[data-nav-cart-count]');
  const wishCountEl = content.querySelector('[data-nav-wish-count]');

  function paintCounts() {
    const cartCount = getCartCount();
    cartCountEl.textContent = cartCount > 99 ? '99+' : String(cartCount);
    cartCountEl.hidden = cartCount === 0;
    const wishCount = getWishlist().length;
    wishCountEl.textContent = wishCount > 99 ? '99+' : String(wishCount);
    wishCountEl.hidden = wishCount === 0;
  }
  paintCounts();
  const unsubscribeCart = onCartChange(paintCounts);
  const unsubscribeWishlist = onWishlistChange(paintCounts);

  // ---- Close before navigating / opening the bag ----
  content.addEventListener('click', (event) => {
    const cartTrigger = event.target.closest('[data-open-cart]');
    if (cartTrigger) {
      modal.close();
      onCart?.();
      return;
    }
    const link = event.target.closest('a[href]');
    if (link) modal.close();
  });

  // Stop store subscriptions if the shell tears the drawer down.
  const destroyModal = modal.destroy;
  modal.destroy = () => {
    unsubscribeCart();
    unsubscribeWishlist();
    destroyModal();
  };

  return modal;
}
