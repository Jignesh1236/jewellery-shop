import './product-grid.css';
import { icon } from '@/lib/icons.js';
import { createProductCard } from '@pages/shared/components/product-card/index.js';

function createEmptyState(onClear) {
  const empty = document.createElement('div');
  empty.className = 'shop-empty';
  empty.innerHTML = `
    <span class="shop-empty__icon" aria-hidden="true">${icon('gem', { size: 28 })}</span>
    <h2 class="shop-empty__title md-headline-small">No pieces match your filters</h2>
    <p class="shop-empty__text md-body-medium">Try widening your price range or removing a filter to see more of the Auréa collection.</p>`;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn--filled shop-empty__action';
  button.textContent = 'Clear all filters';
  button.addEventListener('click', () => {
    if (typeof onClear === 'function') onClear();
  });
  empty.append(button);

  return empty;
}

/**
 * Responsive product grid composing the shared product-card tile.
 * Returns an empty state (with a "Clear all filters" action) when there are no results.
 *
 * @param {Array<object>} products
 * @param {{ onClear?: () => void }} [options]
 * @returns {HTMLElement}
 */
export function createProductGrid(products = [], { onClear = null } = {}) {
  const list = Array.isArray(products) ? products : [];
  if (list.length === 0) return createEmptyState(onClear);

  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  list.forEach((product) => grid.append(createProductCard(product)));
  return grid;
}
