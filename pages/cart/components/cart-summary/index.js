import './cart-summary.css';
import { icon } from '@/lib/icons.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';

/**
 * Order summary: subtotal, discount, shipping estimate, tax, total, checkout CTA.
 * @param {{ totals: { subtotal: number, discount: number, shipping: number, tax: number, total: number }, hasDiscount?: boolean, checkoutHref?: string }} options
 * @returns {HTMLElement}
 */
export function createCartSummary({ totals, hasDiscount = false, checkoutHref = '/checkout' } = {}) {
  const root = document.createElement('aside');
  root.className = 'cart-summary';
  root.setAttribute('aria-labelledby', 'cart-summary-title');

  root.innerHTML = `
    <h2 class="md-headline-small cart-summary__title" id="cart-summary-title">Order summary</h2>
    <dl class="cart-summary__rows" aria-live="polite">
      <div><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
      ${hasDiscount || totals.discount > 0 ? `<div class="cart-summary__discount"><dt>Promo discount</dt><dd>−${formatPrice(totals.discount)}</dd></div>` : ''}
      <div><dt>Shipping estimate</dt><dd>${totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</dd></div>
      <div><dt>Estimated tax</dt><dd>${formatPrice(totals.tax)}</dd></div>
    </dl>
    <div class="cart-summary__total" aria-live="polite">
      <span class="md-title-medium">Total</span>
      <span class="md-headline-small cart-summary__total-value">${formatPrice(totals.total)}</span>
    </div>
    <a class="btn btn--filled btn--lg btn--block" href="${checkoutHref}">
      ${icon('lock', { size: 16 })}
      Proceed to checkout
    </a>
    <p class="cart-summary__note md-body-small">
      Secure checkout · Taxes calculated at checkout · 30-day returns on every order.
    </p>`;

  return root;
}
