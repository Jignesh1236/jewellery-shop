import './wishlist-grid.css';
import { getProduct } from '@/data/products.js';
import { getWishlist, onWishlistChange } from '@/store/wishlist.js';
import { createProductCard } from '@pages/shared/components/product-card/index.js';
import { createEmptyWishlist } from '../empty-wishlist/index.js';

function contentSignature(ids) {
  return ids.join('|');
}

/**
 * Saved pieces grid. Re-renders whenever the wishlist store changes and falls
 * back to the empty state when nothing is saved.
 * @param {{ onCountChange?: (count: number) => void }} [options]
 * @returns {HTMLElement}
 */
export function createWishlistGrid({ onCountChange } = {}) {
  const root = document.createElement('div');
  root.className = 'wishlist-grid';
  let signature = null;
  let initialised = false;

  function render() {
    const ids = getWishlist();
    const nextSignature = contentSignature(ids);
    if (initialised && nextSignature === signature) return;
    signature = nextSignature;
    initialised = true;

    const products = ids.map((id) => getProduct(id)).filter(Boolean);
    if (typeof onCountChange === 'function') onCountChange(products.length);

    if (products.length === 0) {
      root.replaceChildren(createEmptyWishlist());
      return;
    }

    const grid = document.createElement('ul');
    grid.className = 'wishlist-grid__list';
    products.forEach((product) => {
      const item = document.createElement('li');
      item.className = 'wishlist-grid__item';
      item.dataset.reveal = '';
      item.append(createProductCard(product));
      grid.append(item);
    });

    const note = document.createElement('p');
    note.className = 'wishlist-grid__note md-body-small';
    note.textContent =
      'Tap the heart on a piece to remove it. Saved pieces stay on this device.';

    root.replaceChildren(grid, note);
  }

  render();
  const unsubscribe = onWishlistChange(() => {
    render();
    // Keep keyboard users anchored after a card disappears.
    if (root.querySelector('.empty-wishlist')) {
      const heading = root.querySelector('.empty-wishlist h2');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  });

  root.addEventListener('aurea:destroy', () => unsubscribe());
  return root;
}
