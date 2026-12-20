import './order-confirmation.css';
import { icon } from '@/lib/icons.js';
import { createConfirmationHeader } from './components/confirmation-header/index.js';
import { createOrderItems } from './components/order-items/index.js';
import { createOrderTotals } from './components/order-totals/index.js';

const LAST_ORDER_KEY = 'aurea.lastOrder';

function readOrder() {
  try {
    const order = JSON.parse(sessionStorage.getItem(LAST_ORDER_KEY) || 'null');
    return order && order.id && Array.isArray(order.items) && order.totals ? order : null;
  } catch {
    return null;
  }
}

/** Order confirmation page. */
export function renderOrderConfirmationPage() {
  const root = document.createElement('div');
  root.className = 'page page--order-confirmation confirm-page';
  const order = readOrder();

  if (!order) {
    root.innerHTML = `
      <div class="container--narrow confirm-page__missing">
        <span class="confirm-page__missing-icon" aria-hidden="true">${icon('package', { size: 30 })}</span>
        <p class="eyebrow">Order not found</p>
        <h1 class="md-display-small">We couldn’t find that order.</h1>
        <p class="md-body-large">
          This link may have expired, or the order was placed in another browser. Our client care team
          can help you track it — write to <a href="mailto:care@aurea.example">care@aurea.example</a>.
        </p>
        <div class="confirm-page__missing-actions">
          <a class="btn btn--filled" href="/shop">Continue shopping ${icon('arrowRight', { size: 18 })}</a>
          <a class="btn btn--outlined" href="/contact">Contact client care</a>
        </div>
      </div>`;
    return root;
  }

  const body = document.createElement('div');
  body.className = 'container confirm-page__body';
  body.append(createOrderItems(order), createOrderTotals(order));

  const actions = document.createElement('div');
  actions.className = 'container confirm-page__actions';
  actions.innerHTML = `
    <a class="btn btn--filled btn--lg" href="/shop">Continue shopping ${icon('arrowRight', { size: 18 })}</a>
    <a class="btn btn--outlined btn--lg" href="/account">View your account</a>
    <button class="btn btn--text confirm-page__print" type="button" data-print>${icon('package', { size: 16 })} Print order</button>`;
  actions.querySelector('[data-print]').addEventListener('click', () => window.print());

  root.append(createConfirmationHeader(order), body, actions);
  return root;
}
