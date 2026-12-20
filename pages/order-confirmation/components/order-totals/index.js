import './order-totals.css';
import { icon } from '@/lib/icons.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';

/**
 * Totals + payment summary for a placed order.
 * @param {object} order
 * @returns {HTMLElement}
 */
export function createOrderTotals(order) {
  const { totals } = order;
  const root = document.createElement('section');
  root.className = 'order-totals';
  root.setAttribute('aria-labelledby', 'order-totals-title');

  root.innerHTML = `
    <h2 class="md-headline-small order-totals__title" id="order-totals-title">Payment summary</h2>
    <dl class="order-totals__rows">
      <div><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
      ${totals.discount > 0 ? `<div class="order-totals__discount"><dt>Promo discount</dt><dd>−${formatPrice(totals.discount)}</dd></div>` : ''}
      <div><dt>Shipping</dt><dd>${totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</dd></div>
      <div><dt>Tax</dt><dd>${formatPrice(totals.tax)}</dd></div>
    </dl>
    <div class="order-totals__paid">
      <span class="md-title-medium">Total paid</span>
      <span class="md-headline-small order-totals__paid-value">${formatPrice(totals.total)}</span>
    </div>
    <p class="order-totals__method md-body-small">
      ${icon('creditCard', { size: 16 })}
      Paid with ${order.payment?.brand || 'Card'} ending in ${order.payment?.last4 || '••••'}
    </p>`;

  return root;
}
