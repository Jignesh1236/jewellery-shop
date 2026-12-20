import './contact-form.css';
import { icon } from '@/lib/icons.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SUBJECTS = [
  'Order enquiry',
  'Repairs, resizing or polishing',
  'Ring size or styling advice',
  'Press or partnership',
  'Something else',
];

function field({ id, label, type = 'text', autocomplete, optional = false, control }) {
  return `
    <div class="field" data-field="${id}">
      <label class="field__label" for="${id}">
        ${label}${optional ? ' <span class="field__optional">(optional)</span>' : ''}
      </label>
      ${control || `<input id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete || 'on'}" aria-describedby="${id}-error" />`}
      <p class="field__error" id="${id}-error" data-error role="alert"></p>
    </div>`;
}

/**
 * Contact form with inline validation and an in-place success state.
 * @returns {HTMLElement}
 */
export function createContactForm() {
  const root = document.createElement('div');
  root.className = 'contact-form card-surface';
  root.innerHTML = `
    <p class="eyebrow">Write to us</p>
    <h2 class="md-headline-small contact-form__title">Send a message</h2>
    <form class="contact-form__form" novalidate>
      <div class="field-row field-row--2">
        ${field({ id: 'contact-name', label: 'Full name', autocomplete: 'name' })}
        ${field({ id: 'contact-email', label: 'Email address', type: 'email', autocomplete: 'email' })}
      </div>
      <div class="field-row field-row--2">
        ${field({
          id: 'contact-subject',
          label: 'What can we help with?',
          control: `<select id="contact-subject" name="contact-subject" aria-describedby="contact-subject-error">
            <option value="">Choose a topic…</option>
            ${SUBJECTS.map((subject) => `<option value="${subject}">${subject}</option>`).join('')}
          </select>`,
        })}
        ${field({ id: 'contact-order', label: 'Order number', autocomplete: 'off', optional: true, control: `<input id="contact-order" name="contact-order" type="text" placeholder="e.g. AU-482913" autocomplete="off" aria-describedby="contact-order-error" />` })}
      </div>
      ${field({
        id: 'contact-message',
        label: 'Your message',
        control: `<textarea id="contact-message" name="contact-message" rows="5" placeholder="Tell us a little about how we can help…" aria-describedby="contact-message-error"></textarea>`,
      })}
      <p class="contact-form__privacy md-body-small">
        We only use your details to reply to this enquiry. Read our
        <a href="/privacy">privacy policy</a>.
      </p>
      <button class="btn btn--filled btn--lg" type="submit">
        Send message
        ${icon('arrowRight', { size: 18 })}
      </button>
    </form>
    <div class="contact-form__success" role="status" aria-live="polite" hidden></div>`;

  const form = root.querySelector('form');
  const success = root.querySelector('.contact-form__success');

  const validators = {
    'contact-name': (value) =>
      value.trim().length >= 2 ? '' : 'Please tell us your name so we know how to address you.',
    'contact-email': (value) => {
      const email = value.trim();
      if (!email) return 'Enter your email address so we can reply.';
      return EMAIL_PATTERN.test(email) ? '' : 'That email doesn’t look right — check for typos.';
    },
    'contact-subject': (value) => (value ? '' : 'Please choose a topic.'),
    'contact-order': () => '',
    'contact-message': (value) =>
      value.trim().length >= 10 ? '' : 'Please add a few more details (at least 10 characters).',
  };

  function setError(id, message) {
    const field = form.querySelector(`[data-field="${id}"]`);
    const input = form.querySelector(`#${id}`);
    const error = form.querySelector(`#${id}-error`);
    if (!field || !input || !error) return;
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
  }

  function validateField(id) {
    const input = form.querySelector(`#${id}`);
    const message = validators[id](input.value);
    setError(id, message);
    return !message;
  }

  // Validate on blur and clear errors as the visitor corrects them.
  Object.keys(validators).forEach((id) => {
    const input = form.querySelector(`#${id}`);
    input.addEventListener('blur', () => {
      if (input.value.trim()) validateField(id);
    });
    input.addEventListener('input', () => {
      const field = form.querySelector(`[data-field="${id}"]`);
      if (field?.classList.contains('is-invalid')) validateField(id);
    });
    input.addEventListener('change', () => {
      if (input.tagName === 'SELECT') validateField(id);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;
    Object.keys(validators).forEach((id) => {
      if (!validateField(id) && !firstInvalid) firstInvalid = form.querySelector(`#${id}`);
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = form.querySelector('#contact-name').value.trim();
    const firstName = name.split(/\s+/)[0];
    form.hidden = true;
    success.hidden = false;
    success.innerHTML = `
      <span class="contact-form__success-icon" aria-hidden="true">${icon('check', { size: 26 })}</span>
      <h3 class="md-headline-small">Thank you, ${firstName}.</h3>
      <p class="md-body-medium">
        Your message is with our client care team. We reply to every note within one business day,
        Monday to Saturday.
      </p>
      <button class="btn btn--outlined" type="button" data-reset>Send another message</button>`;
    success.querySelector('[data-reset]').addEventListener('click', () => {
      form.reset();
      Object.keys(validators).forEach((id) => setError(id, ''));
      form.hidden = false;
      success.hidden = true;
      form.querySelector('#contact-name').focus();
    });
    showToast('Message sent — we’ll be in touch within one business day.');
  });

  return root;
}
