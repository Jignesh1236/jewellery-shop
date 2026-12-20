import './toast.css';
import { icon } from '@/lib/icons.js';

/**
 * Snackbar-style toast notifications.
 * A single polite live region is created once; max 3 toasts visible.
 */

const region = document.createElement('div');
region.className = 'toast-region';
region.setAttribute('aria-live', 'polite');
region.setAttribute('aria-atomic', 'false');
document.body.append(region);

const MAX_VISIBLE = 3;
const EXIT_MS = 220;
const active = new Set();

// Toasts sit above modals (so feedback inside a drawer/sheet stays visible),
// which means they would cover a drawer's footer actions. Clear them whenever
// a modal opens; toasts created while a modal is already open are unaffected.
document.addEventListener('lumen:modal-opened', () => {
  [...active].forEach((dismiss) => dismiss());
});

/**
 * @param {string} message plain text
 * @param {{ actionLabel?: string, onAction?: () => void, duration?: number }} [options]
 */
export function showToast(message, { actionLabel, onAction, duration = 4200 } = {}) {
  while (region.children.length >= MAX_VISIBLE) {
    region.firstElementChild?.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  const text = document.createElement('span');
  text.className = 'toast__msg';
  text.textContent = message;
  toast.append(text);

  let timer = null;
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    active.delete(dismiss);
    clearTimeout(timer);
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), EXIT_MS);
  };
  active.add(dismiss);

  if (actionLabel && typeof onAction === 'function') {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'toast__action';
    action.textContent = actionLabel;
    action.addEventListener('click', () => {
      onAction();
      dismiss();
    });
    toast.append(action);
  }

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'toast__close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.innerHTML = icon('close', { size: 18 });
  close.addEventListener('click', dismiss);
  toast.append(close);

  region.append(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  const startTimer = () => {
    if (dismissed) return;
    clearTimeout(timer);
    timer = setTimeout(dismiss, duration);
  };

  toast.addEventListener('mouseenter', () => clearTimeout(timer));
  toast.addEventListener('mouseleave', startTimer);
  toast.addEventListener('focusin', () => clearTimeout(timer));
  toast.addEventListener('focusout', startTimer);
  startTimer();

  return { dismiss };
}
