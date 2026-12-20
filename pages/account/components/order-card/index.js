import './order-card.css';
import { icon } from '@/lib/icons.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import { addToCart } from '@/store/cart.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const STATUS_ICON = { Processing: 'clock', Shipped: 'truck', Delivered: 'check', Cancelled: 'close' };

/**
 * One past order: number, date, status, total, thumbnails, details + reorder.
 * @param {object} order
 * @returns {HTMLElement}
 */
export function createOrderCard(order) {
  const item = document.createElement('li');
  item.className = 'order-card';

  const count = order.items.reduce((sum, entry) => sum + entry.qty, 0);
  const date = new Date(order.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  const statusTone = order.status === 'Delivered' ? 'badge--gold' : 'badge--primary';

  item.innerHTML = `
    <div class="order-card__head">
      <div class="order-card__id">
        <span class="md-label-medium">Order</span>
        <span class="md-title-small">${order.id}</span>
      </div>
      <span class="badge ${statusTone} order-card__status">
        ${icon(STATUS_ICON[order.status] || 'clock', { size: 12 })}
        ${order.status}
      </span>
    </div>

    <p class="order-card__meta md-body-small">Placed ${date} · ${count} ${count === 1 ? 'piece' : 'pieces'}</p>

    <ul class="order-card__thumbs" aria-label="Items in this order">
      ${order.items
        .slice(0, 4)
        .map((entry) => `<li><img src="${entry.image}" alt="${entry.name}" width="56" height="56" loading="lazy" decoding="async" /></li>`)
        .join('')}
      ${order.items.length > 4 ? `<li class="order-card__more md-body-small">+${order.items.length - 4}</li>` : ''}
    </ul>

    <div class="order-card__details" data-details hidden>
      <ul class="order-card__lines">
        ${order.items
          .map(
            (entry) => `
          <li>
            <span>${entry.name}${entry.option ? ` <span class="order-card__option">(${entry.option})</span>` : ''} × ${entry.qty}</span>
            <span>${formatPrice(entry.price * entry.qty)}</span>
          </li>`,
          )
          .join('')}
      </ul>
    </div>

    <div class="order-card__foot">
      <span class="order-card__total md-title-medium">${formatPrice(order.total)}</span>
      <div class="order-card__actions">
        <button class="btn btn--text btn--sm" type="button" data-toggle aria-expanded="false">View details</button>
        <button class="btn btn--outlined btn--sm" type="button" data-reorder>Reorder</button>
      </div>
    </div>`;

  const details = item.querySelector('[data-details]');
  const toggle = item.querySelector('[data-toggle]');
  toggle.addEventListener('click', () => {
    const open = details.hidden;
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide details' : 'View details';
  });

  item.querySelector('[data-reorder]').addEventListener('click', () => {
    order.items.forEach((entry) => addToCart(entry.id, entry.qty, entry.option || ''));
    showToast('Items added to your bag');
    document.dispatchEvent(new CustomEvent('aurea:open-cart'));
  });

  return item;
}
