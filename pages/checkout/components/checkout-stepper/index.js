import './checkout-stepper.css';
import { icon } from '@/lib/icons.js';

const STEPS = [
  { id: 'bag', label: 'Bag' },
  { id: 'details', label: 'Details' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'payment', label: 'Payment' },
];

/**
 * Checkout progress indicator (Bag → Details → Shipping → Payment).
 * @param {{ current?: string }} [options]
 * @returns {{ element: HTMLElement, setCurrent: (id: string) => void }}
 */
export function createCheckoutStepper({ current = 'details' } = {}) {
  let active = current;
  const root = document.createElement('nav');
  root.className = 'checkout-stepper';
  root.setAttribute('aria-label', 'Checkout progress');

  function paint() {
    const activeIndex = STEPS.findIndex((step) => step.id === active);
    root.innerHTML = `<ol class="checkout-stepper__list">${STEPS.map((step, index) => {
      const done = index < activeIndex;
      const isCurrent = index === activeIndex;
      return `
        <li class="checkout-stepper__item${done ? ' is-done' : ''}${isCurrent ? ' is-current' : ''}" ${isCurrent ? 'aria-current="step"' : ''}>
          <span class="checkout-stepper__marker" aria-hidden="true">${done ? icon('check', { size: 16 }) : index + 1}</span>
          <span class="checkout-stepper__label md-label-large">${step.label}</span>
        </li>`;
    }).join('')}</ol>`;
  }

  paint();
  return {
    element: root,
    setCurrent(id) {
      active = id;
      paint();
    },
  };
}
