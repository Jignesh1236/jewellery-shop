import './add-to-cart.css';
import { icon } from '@/lib/icons.js';
import { addToCart } from '@/store/cart.js';
import { isWishlisted, onWishlistChange, toggleWishlist } from '@/store/wishlist.js';
import { showToast } from '@pages/shared/components/toast/index.js';

/**
 * Purchase actions: Add to bag, Buy now and the wishlist toggle.
 * @param {{ product: object, onSubmit: (option: string, qty: number) => void }} options
 * @returns {HTMLElement}
 */
export function createAddToCart({ product, onSubmit = () => {} } = {}) {
  const root = document.createElement('div');
  root.className = 'add-to-cart';
  const soldOut = product.stock <= 0;

  root.innerHTML = `
    <div class="add-to-cart__row">
      <button class="btn btn--filled btn--lg add-to-cart__primary" type="button" data-add ${soldOut ? 'disabled' : ''}>
        ${icon('bag', { size: 18 })}
        <span data-add-label>${soldOut ? 'Currently unavailable' : 'Add to bag'}</span>
      </button>
      <button class="icon-btn icon-btn--bordered add-to-cart__wish" type="button" data-wish aria-pressed="false" aria-label="Add ${product.name} to wishlist">
        ${icon('heart', { size: 20 })}
      </button>
    </div>
    <button class="btn btn--outlined btn--lg btn--block" type="button" data-buy ${soldOut ? 'disabled' : ''}>
      Buy it now
    </button>
    <p class="add-to-cart__note md-body-small">
      ${icon('shield', { size: 16 })}
      Complimentary shipping over $250 · 30-day returns · Two-year warranty
    </p>`;

  const addBtn = root.querySelector('[data-add]');
  const addLabel = root.querySelector('[data-add-label]');
  const buyBtn = root.querySelector('[data-buy]');
  const wishBtn = root.querySelector('[data-wish]');

  function paintWishlist(active) {
    wishBtn.classList.toggle('is-active', active);
    wishBtn.setAttribute('aria-pressed', String(active));
    wishBtn.setAttribute(
      'aria-label',
      active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`,
    );
  }
  paintWishlist(isWishlisted(product.id));
  const unsubscribe = onWishlistChange((ids) => paintWishlist(ids.includes(product.id)));

  wishBtn.addEventListener('click', () => {
    const added = toggleWishlist(product.id);
    showToast(added ? `${product.name} saved to your wishlist` : `${product.name} removed from your wishlist`);
  });

  let resetTimer = null;
  function confirmAdded() {
    addBtn.classList.add('is-added');
    addLabel.textContent = 'Added to bag';
    addBtn.querySelector('.icon').outerHTML = icon('check', { size: 18 });
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      if (!addBtn.isConnected) return;
      addBtn.classList.remove('is-added');
      addLabel.textContent = 'Add to bag';
      addBtn.querySelector('.icon').outerHTML = icon('bag', { size: 18 });
    }, 1800);
  }

  addBtn.addEventListener('click', () => {
    if (soldOut) return;
    onSubmit('add');
    confirmAdded();
  });

  buyBtn.addEventListener('click', () => {
    if (soldOut) return;
    onSubmit('buy');
  });

  root.addEventListener('aurea:destroy', () => {
    unsubscribe();
    clearTimeout(resetTimer);
  });

  return root;
}
