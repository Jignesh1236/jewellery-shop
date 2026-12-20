import './empty-cart.css';
import { icon } from '@/lib/icons.js';

/** Empty bag state with links back into the shop. */
export function createEmptyCart() {
  const root = document.createElement('div');
  root.className = 'empty-cart';
  root.innerHTML = `
    <span class="empty-cart__icon" aria-hidden="true">${icon('bag', { size: 32 })}</span>
    <h2 class="md-headline-medium empty-cart__title">Your bag is empty</h2>
    <p class="md-body-large empty-cart__copy">
      Nothing here yet. Explore our rings, necklaces, earrings and bracelets —
      each piece is made by hand in small batches.
    </p>
    <div class="empty-cart__actions">
      <a class="btn btn--filled btn--lg" href="/shop">
        Explore the collection
        ${icon('arrowRight', { size: 18 })}
      </a>
      <a class="btn btn--outlined btn--lg" href="/wishlist">View your wishlist</a>
    </div>`;
  return root;
}
