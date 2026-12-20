import './confirmation-header.css';
import { icon } from '@/lib/icons.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const STEPS = [
  { title: 'Order confirmed', text: 'We’ve received your order and payment.' },
  { title: 'Hand-finished in our atelier', text: 'Your piece is checked, polished and packed within 1–2 business days.' },
  { title: 'On its way', text: 'You’ll receive a tracking link by email as soon as it ships.' },
];

/**
 * Success header: thank-you, order number, confirmation note and next steps.
 * @param {object} order
 * @returns {HTMLElement}
 */
export function createConfirmationHeader(order) {
  const root = document.createElement('header');
  root.className = 'confirm-header';

  const firstName = order.address?.firstName || 'Friend';

  root.innerHTML = `
    <div class="container--narrow confirm-header__inner">
      <span class="confirm-header__icon" aria-hidden="true">${icon('check', { size: 30 })}</span>
      <p class="eyebrow">Order confirmed</p>
      <h1 class="md-display-medium confirm-header__title">Thank you, ${firstName}!</h1>
      <p class="md-body-large confirm-header__lead">
        Your order is confirmed. A receipt and your order details are on their way to
        <strong>${order.email}</strong>.
      </p>

      <div class="confirm-header__number-row">
        <span class="md-label-medium">Order number</span>
        <code class="confirm-header__number md-title-medium" data-order-number>${order.id}</code>
        <button class="icon-btn icon-btn--sm" type="button" data-copy aria-label="Copy order number">
          ${icon('copy', { size: 18 })}
        </button>
      </div>

      <ol class="confirm-header__steps">
        ${STEPS.map(
          (step, index) => `
          <li class="confirm-header__step${index === 0 ? ' is-done' : ''}">
            <span class="confirm-header__step-num" aria-hidden="true">${index === 0 ? icon('check', { size: 14 }) : index + 1}</span>
            <span>
              <span class="confirm-header__step-title md-title-small">${step.title}</span>
              <span class="confirm-header__step-text md-body-small">${step.text}</span>
            </span>
          </li>`,
        ).join('')}
      </ol>
    </div>`;

  const copyBtn = root.querySelector('[data-copy]');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      showToast(`Order number ${order.id} copied`);
      copyBtn.innerHTML = icon('check', { size: 18 });
      setTimeout(() => {
        if (copyBtn.isConnected) copyBtn.innerHTML = icon('copy', { size: 18 });
      }, 1600);
    } catch {
      showToast(`Your order number is ${order.id}`);
    }
  });

  return root;
}
