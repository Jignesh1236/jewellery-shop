import './contact-details-form.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Contact details: email + phone for order updates.
 * @returns {{ element: HTMLElement, validate: () => object, getValues: () => object }}
 */
export function createContactDetailsForm() {
  const root = document.createElement('fieldset');
  root.className = 'checkout-fieldset';
  root.innerHTML = `
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">01</span>
      Contact details
    </legend>
    <p class="checkout-fieldset__hint md-body-small">
      We’ll send your order confirmation and delivery updates here. Guest checkout is always available.
    </p>
    <div class="field-row field-row--2">
      <div class="field" data-field="email">
        <label class="field__label" for="checkout-email">Email address</label>
        <input id="checkout-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" aria-describedby="checkout-email-error" />
        <p class="field__error" id="checkout-email-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="phone">
        <label class="field__label" for="checkout-phone">Phone <span class="field__optional">(optional)</span></label>
        <input id="checkout-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+1 212 555 0100" aria-describedby="checkout-phone-error" />
        <p class="field__error" id="checkout-phone-error" data-error role="alert"></p>
      </div>
    </div>`;

  const email = root.querySelector('#checkout-email');
  const phone = root.querySelector('#checkout-phone');

  function setError(name, message) {
    const field = root.querySelector(`[data-field="${name}"]`);
    const input = field.querySelector('input');
    const error = field.querySelector('[data-error]');
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message || '';
    return !message;
  }

  function validateField(name) {
    if (name === 'email') {
      const value = email.value.trim();
      if (!value) return setError('email', 'Enter your email address for order updates.');
      if (!EMAIL_PATTERN.test(value)) return setError('email', 'That email doesn’t look right — check for typos.');
      return setError('email', '');
    }
    if (phone.value.trim() && phone.value.trim().replace(/\D/g, '').length < 7) {
      return setError('phone', 'Enter a full phone number, or leave it blank.');
    }
    return setError('phone', '');
  }

  [email, phone].forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim() || input === email) validateField(input.name);
    });
    input.addEventListener('input', () => {
      const field = input.closest('.field');
      if (field.classList.contains('is-invalid')) validateField(input.name);
    });
  });

  return {
    element: root,
    validate() {
      const errors = {};
      if (!validateField('email')) errors.email = root.querySelector('#checkout-email-error').textContent;
      if (!validateField('phone')) errors.phone = root.querySelector('#checkout-phone-error').textContent;
      return errors;
    },
    getValues: () => ({ email: email.value.trim().toLowerCase(), phone: phone.value.trim() }),
  };
}
