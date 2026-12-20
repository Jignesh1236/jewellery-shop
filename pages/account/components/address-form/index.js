import './address-form.css';

const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Australia', 'India', 'France', 'Germany', 'Singapore'];

/**
 * Address form used inside the address modal.
 * @param {{ address?: object, onSubmit: (address: object) => void, onCancel?: () => void }} options
 * @returns {HTMLElement}
 */
export function createAddressForm({ address = null, onSubmit = () => {}, onCancel = () => {} } = {}) {
  const root = document.createElement('form');
  root.className = 'address-form';
  root.noValidate = true;
  const value = (key, fallback = '') => address?.[key] ?? fallback;

  root.innerHTML = `
    <div class="field-row field-row--2">
      <div class="field" data-field="label">
        <label class="field__label" for="addr-label">Label</label>
        <input id="addr-label" name="label" type="text" value="${value('label', 'Home')}" placeholder="Home, Work…" />
      </div>
      <div class="field" data-field="country">
        <label class="field__label" for="addr-country">Country</label>
        <select id="addr-country" name="country">
          ${COUNTRIES.map((country) => `<option value="${country}" ${country === value('country', 'United States') ? 'selected' : ''}>${country}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="field-row field-row--2">
      <div class="field" data-field="firstName">
        <label class="field__label" for="addr-first">First name</label>
        <input id="addr-first" name="firstName" type="text" autocomplete="given-name" value="${value('firstName')}" aria-describedby="addr-first-error" />
        <p class="field__error" id="addr-first-error" role="alert"></p>
      </div>
      <div class="field" data-field="lastName">
        <label class="field__label" for="addr-last">Last name</label>
        <input id="addr-last" name="lastName" type="text" autocomplete="family-name" value="${value('lastName')}" aria-describedby="addr-last-error" />
        <p class="field__error" id="addr-last-error" role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="address1">
      <label class="field__label" for="addr-line1">Street address</label>
      <input id="addr-line1" name="address1" type="text" autocomplete="address-line1" value="${value('address1')}" aria-describedby="addr-line1-error" />
      <p class="field__error" id="addr-line1-error" role="alert"></p>
    </div>
    <div class="field">
      <label class="field__label" for="addr-line2">Apartment, suite, etc. <span class="field__optional">(optional)</span></label>
      <input id="addr-line2" name="address2" type="text" autocomplete="address-line2" value="${value('address2')}" />
    </div>
    <div class="field-row field-row--3">
      <div class="field" data-field="city">
        <label class="field__label" for="addr-city">City</label>
        <input id="addr-city" name="city" type="text" autocomplete="address-level2" value="${value('city')}" aria-describedby="addr-city-error" />
        <p class="field__error" id="addr-city-error" role="alert"></p>
      </div>
      <div class="field" data-field="state">
        <label class="field__label" for="addr-state">State / region</label>
        <input id="addr-state" name="state" type="text" autocomplete="address-level1" value="${value('state')}" aria-describedby="addr-state-error" />
        <p class="field__error" id="addr-state-error" role="alert"></p>
      </div>
      <div class="field" data-field="postalCode">
        <label class="field__label" for="addr-postal">Postal code</label>
        <input id="addr-postal" name="postalCode" type="text" autocomplete="postal-code" value="${value('postalCode')}" aria-describedby="addr-postal-error" />
        <p class="field__error" id="addr-postal-error" role="alert"></p>
      </div>
    </div>
    <label class="choice">
      <input type="checkbox" name="isDefault" ${value('isDefault', false) ? 'checked' : ''} />
      Set as default address
    </label>
    <div class="address-form__actions">
      <button class="btn btn--filled" type="submit">${address ? 'Save address' : 'Add address'}</button>
      <button class="btn btn--text" type="button" data-cancel>Cancel</button>
    </div>`;

  const rules = {
    firstName: (v) => (v.trim().length >= 2 ? '' : 'Required'),
    lastName: (v) => (v.trim().length >= 2 ? '' : 'Required'),
    address1: (v) => (v.trim().length >= 4 ? '' : 'Required'),
    city: (v) => (v.trim().length >= 2 ? '' : 'Required'),
    state: (v) => (v.trim().length >= 2 ? '' : 'Required'),
    postalCode: (v) => (/^[A-Za-z0-9 -]{3,10}$/.test(v.trim()) ? '' : 'Invalid code'),
  };

  root.querySelector('[data-cancel]').addEventListener('click', () => onCancel());

  root.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;
    Object.entries(rules).forEach(([name, rule]) => {
      const field = root.querySelector(`[data-field="${name}"]`);
      const input = root.querySelector(`[name="${name}"]`);
      const error = field.querySelector('.field__error');
      const message = rule(input.value);
      field.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      error.textContent = message;
      if (message && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = {};
    ['label', 'country', 'firstName', 'lastName', 'address1', 'address2', 'city', 'state', 'postalCode'].forEach((name) => {
      data[name] = root.querySelector(`[name="${name}"]`).value.trim();
    });
    data.label = data.label || 'Address';
    data.isDefault = root.querySelector('[name="isDefault"]').checked;
    onSubmit(data);
  });

  return root;
}
