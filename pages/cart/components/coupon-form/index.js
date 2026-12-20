import './coupon-form.css';
import { icon } from '@/lib/icons.js';
import { BRAND } from '@/data/products.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const STORAGE_KEY = 'aurea.coupon';
const VALID_CODE = (BRAND?.promoCode || 'AUREA10').toUpperCase();
export const COUPON_RATE = 0.1;

export function getCoupon() {
  try {
    const code = localStorage.getItem(STORAGE_KEY);
    return code && code.toUpperCase() === VALID_CODE ? VALID_CODE : null;
  } catch {
    return null;
  }
}

function setCoupon(code) {
  try {
    if (code) localStorage.setItem(STORAGE_KEY, code);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable — session only */
  }
}

/**
 * Promo code input with applied state. Valid code gives 10% off.
 * @param {{ onChange?: (rate: number) => void }} [options]
 * @returns {HTMLElement}
 */
export function createCouponForm({ onChange = () => {} } = {}) {
  const root = document.createElement('div');
  root.className = 'coupon-form';
  let applied = getCoupon();

  function renderApplied() {
    root.innerHTML = `
      <p class="coupon-form__applied" role="status">
        <span class="coupon-form__applied-chip md-label-large">
          ${icon('check', { size: 16 })}
          ${applied} applied — 10% off
        </span>
        <button class="coupon-form__remove md-body-small" type="button" data-remove>Remove code</button>
      </p>`;
    root.querySelector('[data-remove]').addEventListener('click', () => {
      applied = null;
      setCoupon(null);
      renderForm();
      onChange(0);
      showToast('Promo code removed.');
    });
  }

  function renderForm() {
    root.innerHTML = `
      <form class="coupon-form__form" novalidate>
        <label class="field__label" for="cart-coupon">Promo code</label>
        <div class="coupon-form__row">
          <input class="coupon-form__input md-body-medium" id="cart-coupon" name="coupon" type="text" autocomplete="off" autocapitalize="characters" placeholder="e.g. ${VALID_CODE}" aria-describedby="cart-coupon-error" />
          <button class="btn btn--outlined btn--sm coupon-form__apply" type="submit">Apply</button>
        </div>
        <p class="field__error" id="cart-coupon-error" data-error role="alert"></p>
      </form>`;

    const form = root.querySelector('form');
    const input = root.querySelector('#cart-coupon');
    const errorEl = root.querySelector('[data-error]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const code = input.value.trim().toUpperCase();
      if (!code) {
        errorEl.textContent = 'Enter a promo code first.';
        input.focus();
        return;
      }
      if (code !== VALID_CODE) {
        errorEl.textContent = `“${code}” isn’t a valid code. Check the spelling and try again.`;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      applied = VALID_CODE;
      setCoupon(applied);
      renderApplied();
      onChange(COUPON_RATE);
      showToast(`Code ${VALID_CODE} applied — 10% off your order.`);
    });

    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    });
  }

  if (applied) renderApplied();
  else renderForm();

  return root;
}
