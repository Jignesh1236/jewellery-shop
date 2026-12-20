import './cart-drawer.css';
import { icon } from '@/lib/icons.js';
import { productArt } from '@/lib/product-art.js';
import { createModal } from '@pages/shared/components/modal/index.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import {
  getCart,
  getCartCount,
  getCartSubtotal,
  onCartChange,
  removeFromCart,
  setQty,
} from '@/store/cart.js';

const FREE_SHIPPING_AT = 75;
const MAX_QTY = 99;

function lineTemplate({ product, qty }) {
  return `
    <li class="cart-line" data-id="${product.id}">
      <a class="cart-line__media product-art-bg--${product.bg}" href="/product/${product.slug}" tabindex="-1" aria-hidden="true">
        ${productArt(product.art)}
      </a>
      <div class="cart-line__info">
        <a class="cart-line__name md-title-small" href="/product/${product.slug}">${product.name}</a>
        <p class="cart-line__meta md-body-small">${product.categoryLabel} · ${formatPrice(product.price)} each</p>
        <div class="cart-line__controls">
          <div class="qty-stepper" role="group" aria-label="Quantity for ${product.name}">
            <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-dec aria-label="Decrease quantity of ${product.name}" ${qty <= 1 ? 'disabled' : ''}>
              ${icon('minus', { size: 18 })}
            </button>
            <span class="qty-stepper__value md-label-large" aria-hidden="true">${qty}</span>
            <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-inc aria-label="Increase quantity of ${product.name}" ${qty >= MAX_QTY ? 'disabled' : ''}>
              ${icon('plus', { size: 18 })}
            </button>
          </div>
          <span class="cart-line__price md-title-small">${formatPrice(product.price * qty)}</span>
          <button class="icon-btn icon-btn--sm cart-line__remove" type="button" data-remove aria-label="Remove ${product.name} from cart">
            ${icon('trash', { size: 18 })}
          </button>
        </div>
      </div>
    </li>`;
}

function emptyTemplate() {
  return `
    <div class="cart-drawer__empty">
      <span class="cart-drawer__empty-icon">${icon('bag', { size: 30 })}</span>
      <p class="md-title-medium">Your cart is empty</p>
      <p class="md-body-medium">Looks like you haven’t added anything yet. Explore our favourites to get started.</p>
      <a class="btn btn--filled" href="/shop">Start shopping</a>
    </div>`;
}

/** Mini-cart right sheet. @returns {{ open: () => void, close: () => void }} */
export function createCartDrawer() {
  const titleId = 'cart-drawer-title';

  const content = document.createElement('div');
  content.className = 'cart-drawer';
  content.innerHTML = `
    <div class="cart-drawer__head">
      <h2 class="cart-drawer__title md-title-large" id="${titleId}">
        Your cart
        <span class="cart-drawer__count md-title-small" data-count aria-live="polite"></span>
      </h2>
    </div>
    <div class="cart-drawer__body" data-body></div>
    <div class="cart-drawer__foot" data-foot></div>`;

  const modal = createModal({
    variant: 'right',
    labelledBy: titleId,
    className: 'cart-drawer-panel',
    content,
  });

  const countEl = content.querySelector('[data-count]');
  const body = content.querySelector('[data-body]');
  const foot = content.querySelector('[data-foot]');

  function render() {
    const cart = getCart();
    const count = getCartCount();
    countEl.textContent = count ? `(${count} item${count === 1 ? '' : 's'})` : '';

    if (cart.length === 0) {
      body.innerHTML = emptyTemplate();
      foot.innerHTML = '';
      foot.hidden = true;
      return;
    }

    const subtotal = getCartSubtotal();
    const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal);

    body.innerHTML = `<ul class="cart-drawer__lines">${cart.map(lineTemplate).join('')}</ul>`;
    foot.hidden = false;
    foot.innerHTML = `
      <div class="cart-drawer__subtotal">
        <span class="md-title-medium">Subtotal</span>
        <span class="cart-drawer__total md-title-large">${formatPrice(subtotal)}</span>
      </div>
      <p class="cart-drawer__note md-body-small">
        ${
          remaining > 0
            ? `Add ${formatPrice(remaining)} more for free shipping. Taxes calculated at checkout.`
            : 'Your order qualifies for free shipping. Taxes calculated at checkout.'
        }
      </p>
      <div class="cart-drawer__actions">
        <a class="btn btn--outlined" href="/cart">View cart</a>
        <a class="btn btn--filled" href="/checkout">Checkout ${icon('arrowRight', { size: 18 })}</a>
      </div>`;
  }

  // Event delegation for quantity steppers and remove
  body.addEventListener('click', (event) => {
    const line = event.target.closest('.cart-line');
    if (!line) return;
    const id = line.dataset.id;

    if (event.target.closest('[data-inc]')) {
      setQty(id, Number(line.querySelector('.qty-stepper__value').textContent) + 1);
      body.querySelector(`.cart-line[data-id="${id}"] [data-inc]`)?.focus();
    } else if (event.target.closest('[data-dec]')) {
      setQty(id, Number(line.querySelector('.qty-stepper__value').textContent) - 1);
      body.querySelector(`.cart-line[data-id="${id}"] [data-dec]`)?.focus();
    } else if (event.target.closest('[data-remove]')) {
      const index = [...body.querySelectorAll('.cart-line')].indexOf(line);
      removeFromCart(id);
      // Move focus to a sensible neighbour after re-render
      const lines = [...body.querySelectorAll('.cart-line')];
      const next = lines[index] || lines[index - 1];
      if (next) {
        next.querySelector('[data-remove]')?.focus();
      } else {
        body.querySelector('.cart-drawer__empty a')?.focus();
      }
    }
  });

  onCartChange(render);
  render();

  return {
    open: () => modal.open(),
    close: () => modal.close(),
    modal,
  };
}
