import './profile-form.css';
import { icon } from '@/lib/icons.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const USER_KEY = 'aurea.user';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null') || {};
  } catch {
    return {};
  }
}

/**
 * Profile editor: name, email, phone + password change entry.
 * @param {{ onUserChange?: (user: object) => void }} [options]
 * @returns {HTMLElement}
 */
export function createProfileForm({ onUserChange = () => {} } = {}) {
  const root = document.createElement('div');
  root.className = 'account-panel';
  const user = readUser();

  root.innerHTML = `
    <div class="account-panel__head">
      <div>
        <p class="eyebrow">Your details</p>
        <h2 class="md-headline-medium account-panel__title">Profile</h2>
      </div>
    </div>

    <form class="account-form" data-profile novalidate>
      <div class="field-row field-row--2">
        <div class="field" data-field="name">
          <label class="field__label" for="account-name">Full name</label>
          <input id="account-name" name="name" type="text" autocomplete="name" value="${user.name || ''}" aria-describedby="account-name-error" />
          <p class="field__error" id="account-name-error" role="alert"></p>
        </div>
        <div class="field" data-field="email">
          <label class="field__label" for="account-email">Email address</label>
          <input id="account-email" name="email" type="email" autocomplete="email" value="${user.email || ''}" aria-describedby="account-email-error" />
          <p class="field__error" id="account-email-error" role="alert"></p>
        </div>
      </div>
      <div class="field" data-field="phone">
        <label class="field__label" for="account-phone">Phone <span class="field__optional">(optional)</span></label>
        <input id="account-phone" name="phone" type="tel" autocomplete="tel" value="${user.phone || ''}" />
      </div>
      <div class="account-form__actions">
        <button class="btn btn--filled" type="submit">Save changes</button>
        <button class="btn btn--outlined" type="button" data-toggle-password aria-expanded="false" aria-controls="account-password-block">Change password</button>
      </div>
      <p class="account-form__status md-body-small" data-status role="status" aria-live="polite"></p>
    </form>

    <form class="account-form account-form--password" id="account-password-block" data-password hidden novalidate>
      <h3 class="md-title-large">Change password</h3>
      <div class="field-row field-row--2">
        <div class="field" data-field="newPassword">
          <label class="field__label" for="account-new-password">New password</label>
          <input id="account-new-password" name="newPassword" type="password" autocomplete="new-password" aria-describedby="account-newPassword-error" />
          <p class="field__error" id="account-newPassword-error" role="alert"></p>
        </div>
        <div class="field" data-field="confirmPassword">
          <label class="field__label" for="account-confirm-password">Confirm password</label>
          <input id="account-confirm-password" name="confirmPassword" type="password" autocomplete="new-password" aria-describedby="account-confirmPassword-error" />
          <p class="field__error" id="account-confirmPassword-error" role="alert"></p>
        </div>
      </div>
      <div class="account-form__actions">
        <button class="btn btn--filled btn--sm" type="submit">Update password</button>
        <button class="btn btn--text btn--sm" type="button" data-cancel-password>Cancel</button>
      </div>
    </form>`;

  const profileForm = root.querySelector('[data-profile]');
  const passwordForm = root.querySelector('[data-password]');
  const togglePassword = root.querySelector('[data-toggle-password]');
  const statusEl = root.querySelector('[data-status]');

  function setError(form, fieldName, message) {
    const field = form.querySelector(`[data-field="${fieldName}"]`);
    const input = field.querySelector('input');
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.querySelector('.field__error').textContent = message || '';
  }

  profileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = profileForm.querySelector('#account-name');
    const email = profileForm.querySelector('#account-email');
    const phone = profileForm.querySelector('#account-phone');
    let ok = true;

    if (name.value.trim().length < 2) {
      setError(profileForm, 'name', 'Enter your full name.');
      ok = false;
    } else setError(profileForm, 'name', '');

    if (!EMAIL_PATTERN.test(email.value.trim())) {
      setError(profileForm, 'email', 'Enter a valid email address.');
      ok = false;
    } else setError(profileForm, 'email', '');

    if (!ok) {
      (profileForm.querySelector('.is-invalid input') || name).focus();
      return;
    }

    const next = { name: name.value.trim(), email: email.value.trim().toLowerCase(), phone: phone.value.trim() };
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    onUserChange(next);
    statusEl.textContent = 'Profile saved.';
    showToast('Profile updated.');
  });

  function setPasswordOpen(open) {
    passwordForm.hidden = !open;
    togglePassword.setAttribute('aria-expanded', String(open));
    if (open) passwordForm.querySelector('#account-new-password').focus();
  }

  togglePassword.addEventListener('click', () => setPasswordOpen(passwordForm.hidden));
  root.querySelector('[data-cancel-password]').addEventListener('click', () => {
    passwordForm.reset();
    setError(passwordForm, 'newPassword', '');
    setError(passwordForm, 'confirmPassword', '');
    setPasswordOpen(false);
    togglePassword.focus();
  });

  passwordForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const next = passwordForm.querySelector('#account-new-password');
    const confirm = passwordForm.querySelector('#account-confirm-password');
    let ok = true;

    if (next.value.length < 6) {
      setError(passwordForm, 'newPassword', 'Passwords are at least 6 characters.');
      ok = false;
    } else setError(passwordForm, 'newPassword', '');

    if (confirm.value !== next.value || !confirm.value) {
      setError(passwordForm, 'confirmPassword', 'Passwords do not match.');
      ok = false;
    } else setError(passwordForm, 'confirmPassword', '');

    if (!ok) {
      (passwordForm.querySelector('.is-invalid input') || next).focus();
      return;
    }

    passwordForm.reset();
    setPasswordOpen(false);
    showToast('Password updated.');
  });

  void icon;
  return root;
}
