import './payment-form.css';
import { icon } from '@/lib/icons.js';

function formatCardNumber(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

/**
 * Card payment fields (demo only — nothing leaves the browser).
 * @returns {{ element: HTMLElement, validate: () => object, getValues: () => object }}
 */
export function createPaymentForm() {
  const root = document.createElement('fieldset');
  root.className = 'checkout-fieldset';
  root.innerHTML = `
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">04</span>
      Payment
    </legend>
    <p class="checkout-fieldset__secure md-body-small">
      ${icon('lock', { size: 16 })}
      Secure payment · This is a demonstration boutique — no real card is charged.
    </p>
    <div class="field" data-field="cardName">
      <label class="field__label" for="checkout-card-name">Name on card</label>
      <input id="checkout-card-name" name="cardName" type="text" autocomplete="cc-name" aria-describedby="checkout-cardName-error" />
      <p class="field__error" id="checkout-cardName-error" data-error role="alert"></p>
    </div>
    <div class="field" data-field="cardNumber">
      <label class="field__label" for="checkout-card-number">Card number</label>
      <input id="checkout-card-number" name="cardNumber" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="23" aria-describedby="checkout-cardNumber-error" />
      <p class="field__error" id="checkout-cardNumber-error" data-error role="alert"></p>
    </div>
    <div class="field-row field-row--2">
      <div class="field" data-field="cardExpiry">
        <label class="field__label" for="checkout-card-expiry">Expiry (MM/YY)</label>
        <input id="checkout-card-expiry" name="cardExpiry" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="12/28" maxlength="5" aria-describedby="checkout-cardExpiry-error" />
        <p class="field__error" id="checkout-cardExpiry-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="cardCvc">
        <label class="field__label" for="checkout-card-cvc">Security code</label>
        <input id="checkout-card-cvc" name="cardCvc" type="text" inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4" aria-describedby="checkout-cardCvc-error" />
        <p class="field__error" id="checkout-cardCvc-error" data-error role="alert"></p>
      </div>
    </div>`;

  const inputs = {
    cardName: root.querySelector('#checkout-card-name'),
    cardNumber: root.querySelector('#checkout-card-number'),
    cardExpiry: root.querySelector('#checkout-card-expiry'),
    cardCvc: root.querySelector('#checkout-card-cvc'),
  };

  inputs.cardNumber.addEventListener('input', () => {
    inputs.cardNumber.value = formatCardNumber(inputs.cardNumber.value);
  });

  inputs.cardExpiry.addEventListener('input', () => {
    const digits = inputs.cardExpiry.value.replace(/\D/g, '').slice(0, 4);
    inputs.cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  });

  inputs.cardCvc.addEventListener('input', () => {
    inputs.cardCvc.value = inputs.cardCvc.value.replace(/\D/g, '').slice(0, 4);
  });

  function setError(name, message) {
    const field = root.querySelector(`[data-field="${name}"]`);
    const input = inputs[name];
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.querySelector('[data-error]').textContent = message || '';
    return !message;
  }

  function validateField(name) {
    switch (name) {
      case 'cardName':
        return setError(name, inputs.cardName.value.trim().length >= 2 ? '' : 'Enter the name printed on your card.');
      case 'cardNumber': {
        const digits = inputs.cardNumber.value.replace(/\D/g, '');
        return setError(name, digits.length >= 13 && digits.length <= 19 && /^[0-9 ]+$/.test(inputs.cardNumber.value) ? '' : 'Enter a valid card number (13–19 digits).');
      }
      case 'cardExpiry': {
        const match = inputs.cardExpiry.value.match(/^(\d{2})\/(\d{2})$/);
        if (!match) return setError(name, 'Use the MM/YY format.');
        const month = Number(match[1]);
        const year = 2000 + Number(match[2]);
        const now = new Date();
        const expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1);
        return setError(name, month >= 1 && month <= 12 && !expired ? '' : expired ? 'This card has expired.' : 'Enter a valid month (01–12).');
      }
      case 'cardCvc':
        return setError(name, /^\d{3,4}$/.test(inputs.cardCvc.value) ? '' : 'Enter the 3 or 4 digit security code.');
      default:
        return true;
    }
  }

  Object.entries(inputs).forEach(([name, input]) => {
    input.addEventListener('blur', () => validateField(name));
    input.addEventListener('input', () => {
      const field = input.closest('.field');
      if (field.classList.contains('is-invalid') && name !== 'cardExpiry') validateField(name);
    });
  });

  return {
    element: root,
    validate() {
      const errors = {};
      Object.keys(inputs).forEach((name) => {
        if (!validateField(name)) errors[name] = root.querySelector(`#checkout-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace('card-name', 'card-name')}-error`)?.textContent || 'Check this field';
      });
      return errors;
    },
    getValues() {
      const digits = inputs.cardNumber.value.replace(/\D/g, '');
      return {
        cardName: inputs.cardName.value.trim(),
        last4: digits.slice(-4),
        brand: digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : digits.startsWith('3') ? 'Amex' : 'Card',
      };
    },
  };
}
