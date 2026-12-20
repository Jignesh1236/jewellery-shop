import './empty-wishlist.css';
import { icon } from '@/lib/icons.js';

/**
 * Empty wishlist state.
 * @returns {HTMLElement}
 */
export function createEmptyWishlist() {
  const root = document.createElement('div');
  root.className = 'empty-wishlist panel-surface';
  root.setAttribute('role', 'status');
  root.innerHTML = `
    <span class="empty-wishlist__icon" aria-hidden="true">${icon('heart', { size: 30 })}</span>
    <h2 class="md-headline-medium">Nothing saved just yet</h2>
    <p class="md-body-large">
      Tap the heart on any piece to keep it here while you decide. Your wishlist stays on this
      device, ready when you are.
    </p>
    <a class="btn btn--filled btn--lg" href="/shop">
      Discover the collection
      ${icon('arrowRight', { size: 18 })}
    </a>`;
  return root;
}
