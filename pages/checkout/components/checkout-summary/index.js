import './checkout-summary.css';
import { icon } from '@/lib/icons.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';

/**
 * Checkout order summary — collapsible on compact, sticky on expanded.
 * @param {{ lines: Array<object>, totals: { subtotal: number, discount: number, shipping: number, tax: number, total: number } }} options
 * @returns {HTMLElement}
 */
export function createCheckoutSummary({ lines = [], totals }) {
  const root = document.createElement('aside');
  root.className = 'checkout-summary';
  root.setAttribute('aria-labelledby', 'checkout-summary-title');

  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);

  root.innerHTML = `
    <details class="checkout-summary__details" open>
      <summary class="checkout-summary__toggle md-label-large">
        <span class="checkout-summary__toggle-label">Order summary</span>
        <span class="checkout-summary__toggle-total md-title-small">${formatPrice(totals.total)}</span>
        <span class="checkout-summary__toggle-icon" aria-hidden="true">${icon('chevronDown', { size: 18 })}</span>
      </summary>

      <div class="checkout-summary__body">
        <h2 class="md-title-large checkout-summary__title" id="checkout-summary-title">
          ${itemCount} ${itemCount === 1 ? 'piece' : 'pieces'}
        </h2>
        <ul class="checkout-summary__lines">
          ${lines
            .map(
              (line) => `
            <li class="checkout-summary__line">
              <span class="checkout-summary__thumb">
                <img src="${line.product.image}" alt="" width="56" height="56" loading="lazy" decoding="async" />
                <span class="checkout-summary__qty" aria-hidden="true">${line.qty}</span>
              </span>
              <span class="checkout-summary__line-text">
                <span class="md-title-small">${line.product.name}</span>
                <span class="md-body-small checkout-summary__line-meta">${line.option || line.product.categoryLabel}</span>
              </span>
              <span class="checkout-summary__line-price md-title-small">${formatPrice(line.product.price * line.qty)}</span>
            </li>`,
            )
            .join('')}
        </ul>

        <dl class="checkout-summary__totals">
          <div><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
          ${totals.discount > 0 ? `<div class="checkout-summary__discount"><dt>Promo discount</dt><dd>−${formatPrice(totals.discount)}</dd></div>` : ''}
          <div><dt>Shipping</dt><dd>${totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</dd></div>
          <div><dt>Tax</dt><dd>${formatPrice(totals.tax)}</dd></div>
        </dl>
        <div class="checkout-summary__total">
          <span class="md-title-medium">Total</span>
          <span class="md-headline-small checkout-summary__total-value" data-total>${formatPrice(totals.total)}</span>
        </div>
      </div>
    </details>

    <div class="checkout-summary__submit">
      <button class="btn btn--filled btn--lg btn--block" type="submit" form="checkout-form" data-place-order>
        ${icon('lock', { size: 16 })}
        <span data-place-label>Place order · ${formatPrice(totals.total)}</span>
      </button>
      <p class="checkout-summary__note md-body-small">
        By placing your order you agree to our <a href="/terms">terms</a> and <a href="/privacy">privacy policy</a>.
      </p>
    </div>`;

  return root;
}
