import './newsletter-signup.css';
import { icon } from '@/lib/icons.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const STORAGE_KEY = 'lumen.newsletter';
const PROMO_CODE = 'LUMEN10';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readSubscription() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw.email === 'string' && EMAIL_PATTERN.test(raw.email)) {
      return raw;
    }
  } catch {
    /* corrupted or unavailable storage */
  }
  return null;
}

function writeSubscription(email) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, code: PROMO_CODE }));
  } catch {
    /* storage unavailable — state still shows for this visit */
  }
}

function validate(value) {
  const email = value.trim();
  if (!email) return { email, error: 'Enter your email address to subscribe.' };
  if (!EMAIL_PATTERN.test(email)) {
    return { email, error: 'That email doesn’t look right. Check for typos and try again.' };
  }
  return { email, error: '' };
}

/**
 * Newsletter capture — inline validation, success state with welcome code,
 * persisted across visits.
 * @returns {HTMLElement}
 */
export function createNewsletterSignup() {
  const section = document.createElement('section');
  section.className = 'newsletter section';
  section.setAttribute('aria-labelledby', 'newsletter-title');

  section.innerHTML = `
    <div class="container">
      <div class="newsletter__panel">
        <span class="newsletter__watermark" aria-hidden="true">${icon('mail', { size: 180 })}</span>
        <div class="newsletter__intro">
          <p class="section__eyebrow md-label-large">Stay in the loop</p>
          <h2 class="newsletter__title md-headline-large" id="newsletter-title">
            Get 10% off your first order
          </h2>
          <p class="newsletter__copy md-body-medium">
            Join the Lumen list for early access to new drops, restocks and
            members-only offers. One thoughtful email a week — unsubscribe anytime.
          </p>
          <ul class="newsletter__perks md-body-small">
            <li>${icon('check', { size: 16 })}Early access to sales</li>
            <li>${icon('check', { size: 16 })}New product drops first</li>
            <li>${icon('check', { size: 16 })}No spam, ever</li>
          </ul>
        </div>
        <div class="newsletter__area" data-area></div>
      </div>
    </div>`;

  const area = section.querySelector('[data-area]');
  let subscribed = readSubscription();

  function renderSuccess(email) {
    area.innerHTML = `
      <div class="newsletter__card newsletter__success" role="status">
        <span class="newsletter__success-icon" aria-hidden="true">${icon('check', { size: 22 })}</span>
        <p class="newsletter__success-title md-title-large">You’re on the list!</p>
        <p class="newsletter__success-copy md-body-medium">
          Your welcome code is ready. Apply it at checkout on your first order —
          we also saved it for you at <strong>${email}</strong>.
        </p>
        <div class="newsletter__code-row">
          <code class="newsletter__code md-title-medium">${PROMO_CODE}</code>
          <button class="icon-btn icon-btn--sm newsletter__copy" type="button" data-copy aria-label="Copy discount code ${PROMO_CODE}">
            ${icon('copy', { size: 18 })}
          </button>
        </div>
      </div>`;

    const copyBtn = area.querySelector('[data-copy]');
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROMO_CODE);
        showToast(`Code ${PROMO_CODE} copied to clipboard`);
        copyBtn.innerHTML = icon('check', { size: 18 });
        setTimeout(() => {
          if (copyBtn.isConnected) copyBtn.innerHTML = icon('copy', { size: 18 });
        }, 1600);
      } catch {
        showToast(`Couldn’t copy automatically — your code is ${PROMO_CODE}`);
      }
    });
  }

  function renderForm() {
    area.innerHTML = `
      <form class="newsletter__card newsletter__form" novalidate>
        <label class="newsletter__label md-title-small" for="newsletter-email">Email address</label>
        <div class="newsletter__row">
          <input
            class="newsletter__input md-body-large"
            id="newsletter-email"
            name="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="you@example.com"
            required
            aria-describedby="newsletter-hint newsletter-error"
            aria-invalid="false" />
          <button class="btn btn--filled btn--lg newsletter__submit" type="submit">
            Subscribe
            ${icon('arrowRight', { size: 18 })}
          </button>
        </div>
        <p class="newsletter__hint md-body-small" id="newsletter-hint">
          By subscribing you agree to receive marketing emails from Lumen. Read our
          <a href="/privacy">privacy policy</a>.
        </p>
        <p class="newsletter__error md-body-small" id="newsletter-error" data-error hidden>
          <span class="newsletter__error-icon" aria-hidden="true">${icon('alert', { size: 16 })}</span>
          <span data-error-text></span>
        </p>
      </form>`;

    const form = area.querySelector('form');
    const input = area.querySelector('#newsletter-email');
    const errorEl = area.querySelector('[data-error]');
    const errorText = area.querySelector('[data-error-text]');

    function setError(message) {
      const hasError = Boolean(message);
      errorEl.hidden = !hasError;
      errorText.textContent = message || '';
      input.setAttribute('aria-invalid', String(hasError));
      input.classList.toggle('is-invalid', hasError);
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { email, error } = validate(input.value);
      if (error) {
        setError(error);
        input.focus();
        return;
      }
      setError('');
      writeSubscription(email);
      subscribed = { email, code: PROMO_CODE };
      renderSuccess(email);
    });

    // Clear the error as soon as the user fixes the value.
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      const { error } = validate(input.value);
      if (!error || input.value.trim() === '') setError('');
    });

    input.addEventListener('blur', () => {
      if (input.value.trim() === '') return;
      const { error } = validate(input.value);
      setError(error);
    });
  }

  if (subscribed) renderSuccess(subscribed.email);
  else renderForm();

  return section;
}
