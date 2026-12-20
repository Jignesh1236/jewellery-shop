import './quantity-selector.css';
import { icon } from '@/lib/icons.js';

/**
 * Quantity stepper with labelled −/+ buttons and a numeric input.
 * @param {{ value?: number, min?: number, max?: number, onChange?: (qty: number) => void }} options
 * @returns {{ element: HTMLElement, getValue: () => number, setValue: (qty: number) => void }}
 */
export function createQuantitySelector({ value = 1, min = 1, max = 10, onChange = () => {} } = {}) {
  const limit = Math.max(min, Math.min(99, max || 10));
  let current = Math.min(limit, Math.max(min, value));

  const root = document.createElement('div');
  root.className = 'quantity-selector';
  root.innerHTML = `
    <label class="quantity-selector__label md-label-large" for="product-qty">Quantity</label>
    <div class="quantity-selector__control">
      <button class="icon-btn icon-btn--sm quantity-selector__btn" type="button" data-dec aria-label="Decrease quantity">
        ${icon('minus', { size: 18 })}
      </button>
      <input class="quantity-selector__input" id="product-qty" data-input type="text" inputmode="numeric" pattern="[0-9]*" value="${current}" aria-describedby="product-qty-note" />
      <button class="icon-btn icon-btn--sm quantity-selector__btn" type="button" data-inc aria-label="Increase quantity">
        ${icon('plus', { size: 18 })}
      </button>
    </div>
    <p class="quantity-selector__note md-body-small" id="product-qty-note" data-note aria-live="polite"></p>`;

  const input = root.querySelector('[data-input]');
  const dec = root.querySelector('[data-dec]');
  const inc = root.querySelector('[data-inc]');
  const note = root.querySelector('[data-note]');

  function paint(announce = false) {
    input.value = String(current);
    dec.disabled = current <= min;
    inc.disabled = current >= limit;
    note.textContent = current >= limit ? `Maximum ${limit} per order for this piece.` : '';
    if (announce) onChange(current);
  }

  function set(next, announce = true) {
    const parsed = Math.floor(Number(next));
    if (!Number.isFinite(parsed)) {
      paint();
      return;
    }
    current = Math.min(limit, Math.max(min, parsed));
    paint(announce);
  }

  dec.addEventListener('click', () => set(current - 1));
  inc.addEventListener('click', () => set(current + 1));
  input.addEventListener('change', () => set(input.value));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      set(current + 1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      set(current - 1);
    }
  });

  paint();
  return {
    element: root,
    getValue: () => current,
    setValue: (next) => set(next, false),
  };
}
