import './active-filters.css';
import { icon } from '@/lib/icons.js';
import { getCategory } from '@/data/products.js';
import { PRICE_RANGES, RATING_FILTERS, hasActiveFilters } from '../filter-sidebar/index.js';

export { hasActiveFilters };

/**
 * Describe the active facets as removable chips (category, price, rating, availability).
 * @param {{ category?: string|null, price?: string|null, rating?: string|null, stock?: boolean }} state
 * @returns {Array<{ key: 'category'|'price'|'rating'|'stock', label: string, aria: string }>}
 */
export function describeActiveFilters(state = {}) {
  const chips = [];

  if (state.category) {
    const category = getCategory(state.category);
    if (category) {
      chips.push({
        key: 'category',
        label: category.name,
        aria: `category: ${category.name}`,
      });
    }
  }

  if (state.price) {
    const range = PRICE_RANGES.find((item) => item.id === state.price);
    if (range) {
      chips.push({ key: 'price', label: range.label, aria: `price: ${range.label}` });
    }
  }

  if (state.rating) {
    const rating = RATING_FILTERS.find((item) => item.id === state.rating);
    if (rating) {
      chips.push({ key: 'rating', label: rating.label, aria: `rating: ${rating.label}` });
    }
  }

  if (state.stock) {
    chips.push({ key: 'stock', label: 'In stock only', aria: 'availability: In stock only' });
  }

  return chips;
}

/**
 * Removable chips + "Clear all". The region hides itself when no filters are active.
 *
 * @param {object} options
 * @param {object} options.state current filter state
 * @param {(key: 'category'|'price'|'rating'|'stock') => void} [options.onRemove]
 * @param {() => void} [options.onClear]
 * @returns {{ element: HTMLElement, update: (state: object) => void }}
 */
export function createActiveFilters({ state = {}, onRemove = () => {}, onClear = () => {} } = {}) {
  const root = document.createElement('div');
  root.className = 'active-filters';
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'Active filters');

  let current = state;

  function render() {
    const chips = describeActiveFilters(current);
    root.hidden = chips.length === 0;
    root.replaceChildren();
    if (chips.length === 0) return;

    const list = document.createElement('ul');
    list.className = 'active-filters__list';

    chips.forEach((chip) => {
      const item = document.createElement('li');
      item.className = 'active-filters__item';

      const label = document.createElement('span');
      label.className = 'active-filters__label';
      label.textContent = chip.label;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'active-filters__remove';
      remove.dataset.removeFilter = chip.key;
      remove.setAttribute('aria-label', `Remove filter: ${chip.aria}`);
      remove.innerHTML = icon('close', { size: 16 });
      remove.addEventListener('click', () => onRemove(chip.key));

      item.append(label, remove);
      list.append(item);
    });

    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'active-filters__clear';
    clear.textContent = 'Clear all';
    clear.addEventListener('click', () => onClear());

    root.append(list, clear);
  }

  render();

  return {
    element: root,
    update(nextState = {}) {
      current = nextState;
      render();
    },
  };
}
