import './order-items.css';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import { SHIPPING_METHODS } from '@/lib/totals.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

/**
 * Purchased pieces, shipping address and delivery estimate.
 * @param {object} order
 * @returns {HTMLElement}
 */
export function createOrderItems(order) {
  const root = document.createElement('section');
  root.className = 'order-items';
  root.setAttribute('aria-labelledby', 'order-items-title');

  const method = SHIPPING_METHODS.find((item) => item.id === order.shippingMethod) || SHIPPING_METHODS[0];
  const date = new Date(order.date);
  const shipBy = new Date(date.getTime() + (order.shippingMethod === 'express' ? 2 : 5) * 86400000);
  const eta = shipBy.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const address = order.address || {};

  root.innerHTML = `
    <h2 class="md-headline-small order-items__title" id="order-items-title">Your order</h2>
    <ul class="order-items__list">
      ${order.items
        .map(
          (item) => `
        <li class="order-item">
          <a class="order-item__media" href="/product/${esc(item.slug)}" tabindex="-1" aria-hidden="true">
            <img src="${esc(item.image)}" alt="" width="96" height="96" loading="lazy" decoding="async" />
            <span class="order-item__qty">${item.qty}</span>
          </a>
          <div class="order-item__text">
            <a class="order-item__name md-title-small" href="/product/${esc(item.slug)}">${esc(item.name)}</a>
            <span class="order-item__meta md-body-small">${esc(item.option || 'Standard')} · Qty ${item.qty}</span>
          </div>
          <span class="order-item__price md-title-small">${formatPrice(item.price * item.qty)}</span>
        </li>`,
        )
        .join('')}
    </ul>

    <div class="order-items__meta">
      <div>
        <h3 class="md-label-large order-items__meta-title">Delivery to</h3>
        <p class="md-body-medium">${esc(address.firstName)} ${esc(address.lastName)}<br />
        ${esc(address.address1)}${address.address2 ? `<br />${esc(address.address2)}` : ''}<br />
        ${esc(address.city)}, ${esc(address.state)} ${esc(address.postalCode)}<br />
        ${esc(address.country)}</p>
      </div>
      <div>
        <h3 class="md-label-large order-items__meta-title">Estimated delivery</h3>
        <p class="md-body-medium">${esc(method.label)} — ${esc(method.eta)}</p>
        <p class="md-body-small order-items__eta">Arriving by ${eta}</p>
      </div>
    </div>`;

  return root;
}
