import './wishlist.css';
import { createWishlistGrid } from './components/wishlist-grid/index.js';

/**
 * Wishlist page — saved products from the local wishlist store.
 * @returns {HTMLElement}
 */
export function renderWishlistPage() {
  const root = document.createElement('div');
  root.className = 'page page--wishlist wishlist-page';

  const count = document.createElement('span');
  count.className = 'wishlist-page__count md-label-large';
  count.setAttribute('aria-live', 'polite');

  const hero = document.createElement('header');
  hero.className = 'page-hero';
  hero.innerHTML = `
    <div class="container">
      <p class="eyebrow">Saved for later</p>
      <h1 class="md-display-medium page-hero__title">Your wishlist</h1>
      <p class="md-body-large page-hero__lead">
        Pieces you’re dreaming about, kept in one quiet place until the moment feels right.
      </p>
    </div>`;
  hero.querySelector('.container').append(count);

  const body = document.createElement('div');
  body.className = 'container wishlist-page__body';
  body.append(
    createWishlistGrid({
      onCountChange: (total) => {
        count.textContent =
          total === 0 ? '' : `${total} ${total === 1 ? 'piece' : 'pieces'} saved`;
      },
    }),
  );

  root.append(hero, body);
  return root;
}
