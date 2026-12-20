import './mobile-nav.css';
import { brandMark, icon } from '@/lib/icons.js';
import { createModal } from '@pages/shared/components/modal/index.js';

const LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '#categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Compact-screen navigation drawer (left sheet).
 * @param {{ onCart?: () => void }} handlers
 */
export function createMobileNav({ onCart } = {}) {
  const content = document.createElement('div');
  content.className = 'mobile-nav';
  content.innerHTML = `
    <div class="mobile-nav__head">
      <a class="brand" href="/" aria-label="Lumen — home">
        ${brandMark(true)}
      </a>
    </div>

    <nav class="mobile-nav__section" aria-label="Mobile primary">
      <ul class="mobile-nav__links">
        ${LINKS.map(
          (link) => `
          <li>
            <a class="mobile-nav__link" href="${link.href}">
              <span>${link.label}</span>
              ${icon('arrowUpRight', { size: 20 })}
            </a>
          </li>`,
        ).join('')}
      </ul>
    </nav>

    <div class="mobile-nav__divider" role="presentation"></div>

    <nav class="mobile-nav__section" aria-label="Account">
      <ul class="mobile-nav__links mobile-nav__links--secondary">
        <li>
          <a class="mobile-nav__link" href="/account">
            <span class="mobile-nav__icon">${icon('user', { size: 20 })}</span>
            <span>Account</span>
          </a>
        </li>
        <li>
          <a class="mobile-nav__link" href="/wishlist">
            <span class="mobile-nav__icon">${icon('heart', { size: 20 })}</span>
            <span>Wishlist</span>
          </a>
        </li>
        <li>
          <button class="mobile-nav__link" type="button" data-open-cart>
            <span class="mobile-nav__icon">${icon('bag', { size: 20 })}</span>
            <span>Cart</span>
          </button>
        </li>
      </ul>
    </nav>

    <div class="mobile-nav__foot">
      <a class="btn btn--filled mobile-nav__cta" href="/shop">
        Shop the collection
        ${icon('arrowRight', { size: 18 })}
      </a>
      <p class="md-body-small">Free shipping on orders over $75 · 30-day returns</p>
    </div>`;

  const modal = createModal({
    variant: 'left',
    label: 'Navigation menu',
    className: 'mobile-nav-panel',
    content,
  });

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

  return modal;
}
