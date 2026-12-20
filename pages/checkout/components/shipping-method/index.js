import './shipping-method.css';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import { SHIPPING_METHODS } from '@/lib/totals.js';

/**
 * Delivery options as radio cards.
 * @param {{ value?: string, prices?: Record<string, number>, onChange?: (methodId: string) => void }} options
 * @returns {{ element: HTMLElement, getValue: () => string }}
 */
export function createShippingMethod({ value = 'standard', prices = {}, onChange = () => {} } = {}) {
  let current = value;

  const root = document.createElement('fieldset');
  root.className = 'checkout-fieldset';
  root.innerHTML = `
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">03</span>
      Delivery method
    </legend>
    <div class="shipping-methods">
      ${SHIPPING_METHODS.map((method, index) => {
        const cost = prices[method.id] ?? method.cost;
        return `
        <label class="shipping-method" for="ship-${method.id}">
          <input type="radio" id="ship-${method.id}" name="shipping-method" value="${method.id}" ${method.id === current ? 'checked' : ''} ${index === 0 ? 'data-autofocus-skip' : ''} />
          <span class="shipping-method__body">
            <span class="shipping-method__name md-title-small">${method.label}</span>
            <span class="shipping-method__eta md-body-small">${method.eta}</span>
          </span>
          <span class="shipping-method__cost md-title-small">${cost === 0 ? 'Complimentary' : formatPrice(cost)}</span>
        </label>`;
      }).join('')}
    </div>`;

  root.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    current = event.target.value;
    onChange(current);
  });

  return {
    element: root,
    getValue: () => current,
  };
}
