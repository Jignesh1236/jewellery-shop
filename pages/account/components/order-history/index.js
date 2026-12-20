import './order-history.css';
import { icon } from '@/lib/icons.js';
import { createOrderCard } from '../order-card/index.js';

const ORDERS_KEY = 'aurea.orders';
const FILTERS = ['All', 'Processing', 'Delivered'];

function loadOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

/** Past orders with a status filter and empty state. */
export function createOrderHistory() {
  const root = document.createElement('div');
  root.className = 'account-panel';
  const orders = loadOrders();
  let filter = 'All';

  function paint() {
    const visible = filter === 'All' ? orders : orders.filter((order) => order.status === filter);

    root.innerHTML = `
      <div class="account-panel__head">
        <div>
          <p class="eyebrow">Your purchases</p>
          <h2 class="md-headline-medium account-panel__title">Order history</h2>
        </div>
      </div>
      <div class="order-history__filters" role="group" aria-label="Filter orders by status">
        ${FILTERS.map(
          (name) => `<button class="order-history__filter${name === filter ? ' is-active' : ''}" type="button" data-filter="${name}" aria-pressed="${name === filter}">${name}</button>`,
        ).join('')}
      </div>
      <div data-list></div>`;

    const list = root.querySelector('[data-list]');

    if (visible.length === 0) {
      list.innerHTML = `
        <div class="order-history__empty">
          ${icon('package', { size: 28 })}
          <p class="md-title-medium">${orders.length === 0 ? 'No orders yet' : `No ${filter.toLowerCase()} orders`}</p>
          <p class="md-body-medium">${orders.length === 0 ? 'When you place an order, it will appear here so you can track and reorder it.' : 'Try a different status filter.'}</p>
          ${orders.length === 0 ? '<a class="btn btn--filled" href="/shop">Explore the collection</a>' : ''}
        </div>`;
    } else {
      const ul = document.createElement('ul');
      ul.className = 'order-history__list';
      visible.forEach((order) => ul.append(createOrderCard(order)));
      list.replaceChildren(ul);
    }

    root.querySelectorAll('[data-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        filter = button.dataset.filter;
        paint();
      });
    });
  }

  paint();
  return root;
}
