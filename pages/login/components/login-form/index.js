import './login-form.css';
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
 * Sign-in form (demo auth — stores a display profile locally, never a password).
 * @param {{ navigate: (url: string, options?: object) => void, toast?: typeof showToast }} ctx
 * @returns {HTMLElement}
 */
export function createLoginForm({ navigate, toast = showToast } = {}) {
  const root = document.createElement('div');
  root.className = 'auth-card card-surface';
  root.innerHTML = `
    <p class="eyebrow">Welcome back</p>
    <h1 class="md-headline-large auth-card__title">Sign in to your account</h1>
    <p class="auth-card__lead md-body-medium">
      Track orders, save your ring size and keep your wishlist close.
    </p>

    <form class="auth-form" novalidate>
      <div class="field" data-field="email">
        <label class="field__label" for="login-email">Email address</label>
        <input id="login-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="login-email-error" />
        <p class="field__error" id="login-email-error" role="alert"></p>
      </div>

      <div class="field" data-field="password">
        <div class="auth-card__label-row">
          <label class="field__label" for="login-password">Password</label>
          <button class="auth-card__link" type="button" data-forgot>Forgot password?</button>
        </div>
        <div class="auth-card__password">
          <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Your password" aria-describedby="login-password-error" />
          <button class="icon-btn icon-btn--sm auth-card__reveal" type="button" data-reveal-password aria-label="Show password" aria-pressed="false">
            ${icon('sun', { size: 18 })}
          </button>
        </div>
        <p class="field__error" id="login-password-error" role="alert"></p>
      </div>

      <button class="btn btn--filled btn--lg btn--block" type="submit">
        Sign in
        ${icon('arrowRight', { size: 18 })}
      </button>
    </form>

    <p class="auth-card__switch md-body-medium">
      New to Auréa? <a href="/register">Create an account</a>
    </p>
    <p class="auth-card__demo md-body-small">
      This is a demonstration boutique — any valid email and a password of 6+ characters will sign you in.
    </p>`;

  const form = root.querySelector('form');
  const email = root.querySelector('#login-email');
  const password = root.querySelector('#login-password');
  const reveal = root.querySelector('[data-reveal-password]');

  function setError(name, message) {
    const field = root.querySelector(`[data-field="${name}"]`);
    const input = name === 'email' ? email : password;
    const error = root.querySelector(`#login-${name}-error`);
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
  }

  function validate() {
    let ok = true;
    if (!email.value.trim()) {
      setError('email', 'Enter your email address.');
      ok = false;
    } else if (!EMAIL_PATTERN.test(email.value.trim())) {
      setError('email', 'That email doesn’t look right — check for typos.');
      ok = false;
    } else {
      setError('email', '');
    }

    if (!password.value) {
      setError('password', 'Enter your password.');
      ok = false;
    } else if (password.value.length < 6) {
      setError('password', 'Passwords are at least 6 characters.');
      ok = false;
    } else {
      setError('password', '');
    }
    return ok;
  }

  [email, password].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  reveal.addEventListener('click', () => {
    const showing = password.type === 'text';
    password.type = showing ? 'password' : 'text';
    reveal.setAttribute('aria-pressed', String(!showing));
    reveal.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    password.focus({ preventScroll: true });
  });

  root.querySelector('[data-forgot]').addEventListener('click', () => {
    toast('Password reset is not part of this demo — write to care@aurea.example for help.');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validate()) {
      (root.querySelector('.is-invalid input') || email).focus();
      return;
    }
    const cleanEmail = email.value.trim().toLowerCase();
    let existing = null;
    try {
      existing = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      existing = null;
    }
    const name =
      existing && existing.email === cleanEmail && existing.name
        ? existing.name
        : titleCase(cleanEmail.split('@')[0]) || 'Friend';
    try {
      localStorage.setItem(USER_KEY, JSON.stringify({ name, email: cleanEmail }));
    } catch {
      /* storage unavailable — session-only sign in */
    }
    toast(`Welcome back, ${name.split(' ')[0]}.`);
    if (typeof navigate === 'function') navigate('/account');
    else window.location.href = withBase('/account');
  });

  return root;
}
