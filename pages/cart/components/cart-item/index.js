import './cart-item.css';
import { icon } from '@/lib/icons.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

/**
 * One cart line: photo, name (link), option, price, quantity stepper, remove, line total.
 * @param {{ line: { key: string, product: object, qty: number, option: string }, maxQty?: number, onQty: (key: string, qty: number) => void, onRemove: (key: string) => void }} options
 * @returns {HTMLElement}
 */
export function createCartItem({ line, maxQty = 99, onQty, onRemove }) {
  const { key, product, qty, option } = line;
  const limit = Math.min(99, Math.max(qty, Math.min(maxQty, 99)));

  const item = document.createElement('li');
  item.className = 'cart-item';
  item.dataset.key = key;
  item.innerHTML = `
    <a class="cart-item__media" href="/product/${esc(product.slug)}" tabindex="-1" aria-hidden="true">
      <img src="${esc(product.image)}" alt="" width="160" height="160" loading="lazy" decoding="async" />
    </a>
    <div class="cart-item__info">
      <div class="cart-item__head">
        <div>
          <p class="eyebrow cart-item__collection">${esc(product.collection || product.categoryLabel)}</p>
          <h3 class="md-title-large cart-item__name">
            <a href="/product/${esc(product.slug)}">${esc(product.name)}</a>
          </h3>
          ${option ? `<p class="cart-item__option md-body-small">${esc(product.options?.label || 'Option')}: ${esc(option)}</p>` : ''}
        </div>
        <button class="icon-btn cart-item__remove" type="button" data-remove aria-label="Remove ${esc(product.name)} from bag">
          ${icon('trash', { size: 18 })}
        </button>
      </div>
      <p class="cart-item__unit md-body-small">${formatPrice(product.price)} each</p>
      <div class="cart-item__controls">
        <div class="qty-stepper" role="group" aria-label="Quantity for ${esc(product.name)}">
          <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-dec aria-label="Decrease quantity of ${esc(product.name)}" ${qty <= 1 ? 'disabled' : ''}>
            ${icon('minus', { size: 18 })}
          </button>
          <span class="qty-stepper__value md-label-large" data-qty aria-live="polite">${qty}</span>
          <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-inc aria-label="Increase quantity of ${esc(product.name)}" ${qty >= limit ? 'disabled' : ''}>
            ${icon('plus', { size: 18 })}
          </button>
        </div>
        <span class="cart-item__total md-title-large">${formatPrice(product.price * qty)}</span>
      </div>
      <p class="cart-item__note md-body-small" data-note ${qty >= limit ? '' : 'hidden'}>
        ${qty >= limit ? `You can order up to ${limit} of this piece.` : ''}
      </p>
    </div>`;

  item.querySelector('[data-inc]').addEventListener('click', () => onQty?.(key, qty + 1));
  item.querySelector('[data-dec]').addEventListener('click', () => onQty?.(key, qty - 1));
  item.querySelector('[data-remove]').addEventListener('click', () => onRemove?.(key));

  return item;
}
