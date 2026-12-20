import './cart-item-list.css';
import { icon } from '@/lib/icons.js';
import { createCartItem } from '../cart-item/index.js';

/**
 * List of cart lines with a "continue shopping" link.
 * @param {{ lines: Array<object>, onQty: Function, onRemove: Function }} options
 * @returns {{ element: HTMLElement, update: (lines: Array<object>) => void }}
 */
export function createCartItemList({ lines = [], onQty, onRemove } = {}) {
  const root = document.createElement('section');
  root.className = 'cart-list';
  root.setAttribute('aria-label', 'Items in your bag');

  function update(nextLines = []) {
    const headingId = 'cart-list-count';
    const total = nextLines.reduce((sum, line) => sum + line.qty, 0);
    root.innerHTML = `
      <p class="cart-list__count md-label-large" id="${headingId}" aria-live="polite">
        ${total} ${total === 1 ? 'piece' : 'pieces'} in your bag
      </p>
      <ul class="cart-list__items" aria-labelledby="${headingId}"></ul>
      <a class="text-link cart-list__continue" href="/shop">
        ${icon('arrowLeft', { size: 16 })}
        Continue shopping
      </a>`;

    const list = root.querySelector('.cart-list__items');
    nextLines.forEach((line) => {
      const max = Math.min(10, Math.max(line.qty, line.product.stock || 10));
      list.append(createCartItem({ line, maxQty: max, onQty, onRemove }));
    });
  }

  update(lines);
  return { element: root, update };
}
