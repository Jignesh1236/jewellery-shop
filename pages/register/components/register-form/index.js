import './register-form.css';
import { icon } from '@/lib/icons.js';
import { showToast } from '@pages/shared/components/toast/index.js';
import { withBase } from '@/lib/base.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USER_KEY = 'aurea.user';

function titleCase(value) {
  return value
    .replace(/[._-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

/**
 * Create-account form (demo auth — saves a local display profile only).
 * @param {{ navigate: Function, toast?: typeof showToast }} ctx
 * @returns {HTMLElement}
 */
export function createRegisterForm({ navigate, toast = showToast } = {}) {
  const root = document.createElement('div');
  root.className = 'auth-card register-card card-surface';
  root.innerHTML = `
    <p class="eyebrow">Join the maison</p>
    <h1 class="md-headline-large auth-card__title">Create your account</h1>
    <p class="auth-card__lead md-body-medium">
      Save your ring size, keep your wishlist in one place and follow every order from atelier to
      door.
    </p>

    <form class="auth-form" novalidate>
      <div class="field" data-field="name">
        <label class="field__label" for="register-name">Full name</label>
        <input id="register-name" name="name" type="text" autocomplete="name" placeholder="Ananya Mehta" aria-describedby="register-name-error" />
        <p class="field__error" id="register-name-error" role="alert"></p>
      </div>

      <div class="field" data-field="email">
        <label class="field__label" for="register-email">Email address</label>
        <input id="register-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="register-email-error" />
        <p class="field__error" id="register-email-error" role="alert"></p>
      </div>

      <div class="field-row field-row--2">
        <div class="field" data-field="password">
          <label class="field__label" for="register-password">Password</label>
          <input id="register-password" name="password" type="password" autocomplete="new-password" placeholder="At least 8 characters" aria-describedby="register-password-hint register-password-error" />
          <p class="field__hint" id="register-password-hint">Use 8+ characters with a number.</p>
          <p class="field__error" id="register-password-error" role="alert"></p>
        </div>
        <div class="field" data-field="confirm">
          <label class="field__label" for="register-confirm">Confirm password</label>
          <input id="register-confirm" name="confirm" type="password" autocomplete="new-password" placeholder="Repeat your password" aria-describedby="register-confirm-error" />
          <p class="field__error" id="register-confirm-error" role="alert"></p>
        </div>
      </div>

      <div class="field" data-field="terms">
        <label class="choice register-card__terms">
          <input id="register-terms" name="terms" type="checkbox" aria-describedby="register-terms-error" />
          <span class="md-body-medium">
            I agree to the <a href="/terms">Terms of service</a> and <a href="/privacy">Privacy policy</a>.
          </span>
        </label>
        <p class="field__error" id="register-terms-error" role="alert"></p>
      </div>

      <button class="btn btn--filled btn--lg btn--block" type="submit">
        Create account
        ${icon('arrowRight', { size: 18 })}
      </button>
    </form>

    <p class="auth-card__switch md-body-medium">
      Already have an account? <a href="/login">Sign in</a>
    </p>
    <p class="auth-card__demo md-body-small">
      This is a demonstration boutique — your details stay in this browser and no password is stored.
    </p>`;

  const form = root.querySelector('form');
  const fields = {
    name: root.querySelector('#register-name'),
    email: root.querySelector('#register-email'),
    password: root.querySelector('#register-password'),
    confirm: root.querySelector('#register-confirm'),
    terms: root.querySelector('#register-terms'),
  };

  const validators = {
    name: () => (fields.name.value.trim().length >= 2 ? '' : 'Please enter your full name.'),
    email: () => {
      const email = fields.email.value.trim();
      if (!email) return 'Enter your email address.';
      return EMAIL_PATTERN.test(email) ? '' : 'That email doesn’t look right — check for typos.';
    },
    password: () => {
      const value = fields.password.value;
      if (value.length < 8) return 'Use at least 8 characters.';
      if (!/\d/.test(value)) return 'Include at least one number.';
      return '';
    },
    confirm: () =>
      fields.confirm.value === fields.password.value ? '' : 'Passwords don’t match yet.',
    terms: () => (fields.terms.checked ? '' : 'Please accept the terms to create an account.'),
  };

  function validateField(name) {
    const message = validators[name]();
    const field = root.querySelector(`[data-field="${name}"]`);
    const input = fields[name];
    const error = root.querySelector(`#register-${name}-error`);
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
    return !message;
  }

  Object.keys(fields).forEach((name) => {
    const input = fields[name];
    const eventName = input.type === 'checkbox' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      if (root.querySelector(`[data-field="${name}"]`).classList.contains('is-invalid')) {
        validateField(name);
      }
      if (name === 'password' && fields.confirm.value) {
        const confirmField = root.querySelector('[data-field="confirm"]');
        if (confirmField.classList.contains('is-invalid')) validateField('confirm');
      }
    });
    input.addEventListener('blur', () => {
      if ((input.type === 'checkbox' && !input.checked) || (input.type !== 'checkbox' && !input.value)) return;
      validateField(name);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;
    Object.keys(validators).forEach((name) => {
      if (!validateField(name) && !firstInvalid) firstInvalid = fields[name];
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = fields.name.value.trim().replace(/\s+/g, ' ');
    const email = fields.email.value.trim().toLowerCase();
    try {
      localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
    } catch {
      /* storage unavailable — session-only account */
    }
    toast(`Welcome to Auréa, ${name.split(' ')[0]}.`);
    if (typeof navigate === 'function') navigate('/account');
    else window.location.href = withBase('/account');
  });

  return root;
}
