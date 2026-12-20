import './shipping-address-form.css';

const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Australia', 'India', 'France', 'Germany', 'Singapore'];

/**
 * Shipping address fields with autocomplete tokens, "billing same as shipping"
 * and an optional save-address preference.
 * @returns {{ element: HTMLElement, validate: () => object, getValues: () => object }}
 */
export function createShippingAddressForm() {
  const root = document.createElement('fieldset');
  root.className = 'checkout-fieldset';
  root.innerHTML = `
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">02</span>
      Shipping address
    </legend>
    <div class="field-row field-row--2">
      <div class="field" data-field="firstName">
        <label class="field__label" for="checkout-first-name">First name</label>
        <input id="checkout-first-name" name="firstName" type="text" autocomplete="given-name" aria-describedby="checkout-firstName-error" />
        <p class="field__error" id="checkout-firstName-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="lastName">
        <label class="field__label" for="checkout-last-name">Last name</label>
        <input id="checkout-last-name" name="lastName" type="text" autocomplete="family-name" aria-describedby="checkout-lastName-error" />
        <p class="field__error" id="checkout-lastName-error" data-error role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="address1">
      <label class="field__label" for="checkout-address1">Street address</label>
      <input id="checkout-address1" name="address1" type="text" autocomplete="address-line1" aria-describedby="checkout-address1-error" />
      <p class="field__error" id="checkout-address1-error" data-error role="alert"></p>
    </div>
    <div class="field" data-field="address2">
      <label class="field__label" for="checkout-address2">Apartment, suite, etc. <span class="field__optional">(optional)</span></label>
      <input id="checkout-address2" name="address2" type="text" autocomplete="address-line2" />
    </div>
    <div class="field-row field-row--3">
      <div class="field" data-field="city">
        <label class="field__label" for="checkout-city">City</label>
        <input id="checkout-city" name="city" type="text" autocomplete="address-level2" aria-describedby="checkout-city-error" />
        <p class="field__error" id="checkout-city-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="state">
        <label class="field__label" for="checkout-state">State / region</label>
        <input id="checkout-state" name="state" type="text" autocomplete="address-level1" aria-describedby="checkout-state-error" />
        <p class="field__error" id="checkout-state-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="postalCode">
        <label class="field__label" for="checkout-postal">Postal code</label>
        <input id="checkout-postal" name="postalCode" type="text" autocomplete="postal-code" inputmode="numeric" aria-describedby="checkout-postalCode-error" />
        <p class="field__error" id="checkout-postalCode-error" data-error role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="country">
      <label class="field__label" for="checkout-country">Country</label>
      <select id="checkout-country" name="country" autocomplete="country-name">
        ${COUNTRIES.map((country) => `<option value="${country}">${country}</option>`).join('')}
      </select>
    </div>
    <div class="checkout-checks">
      <label class="choice">
        <input type="checkbox" name="billingSame" checked />
        Billing address is the same as shipping
      </label>
      <label class="choice">
        <input type="checkbox" name="saveAddress" />
        Save this address to my account
      </label>
    </div>`;

  const rules = {
    firstName: (v) => (v.trim().length >= 2 ? '' : 'Enter your first name.'),
    lastName: (v) => (v.trim().length >= 2 ? '' : 'Enter your last name.'),
    address1: (v) => (v.trim().length >= 4 ? '' : 'Enter your street address.'),
    city: (v) => (v.trim().length >= 2 ? '' : 'Enter your city.'),
    state: (v) => (v.trim().length >= 2 ? '' : 'Enter your state or region.'),
    postalCode: (v) => (/^[A-Za-z0-9 -]{3,10}$/.test(v.trim()) ? '' : 'Enter a valid postal code.'),
  };

  function inputFor(name) {
    return root.querySelector(`[name="${name}"]`);
  }

  function setError(name, message) {
    const field = root.querySelector(`[data-field="${name}"]`);
    if (!field) return true;
    const input = inputFor(name);
    const error = field.querySelector('[data-error]');
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message || '';
    return !message;
  }

  function validateField(name) {
    if (!rules[name]) return true;
    return setError(name, rules[name](inputFor(name).value));
  }

  Object.keys(rules).forEach((name) => {
    const input = inputFor(name);
    input.addEventListener('blur', () => validateField(name));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('is-invalid')) validateField(name);
    });
  });

  return {
    element: root,
    validate() {
      const errors = {};
      Object.keys(rules).forEach((name) => {
        if (!validateField(name)) errors[name] = root.querySelector(`#checkout-${name}-error`)?.textContent || 'Required';
      });
      return errors;
    },
    getValues() {
      const values = {};
      [...root.querySelectorAll('input[type="text"], select')].forEach((el) => {
        values[el.name] = el.value.trim();
      });
      values.billingSame = root.querySelector('[name="billingSame"]').checked;
      values.saveAddress = root.querySelector('[name="saveAddress"]').checked;
      return values;
    },
  };
}
