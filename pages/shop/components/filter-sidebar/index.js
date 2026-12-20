import './filter-sidebar.css';
import { CATEGORIES } from '@/data/products.js';

/**
 * Price buckets used by the shop filter, URL (`?price=`), chips and matching.
 * Ranges are half-open: [min, max).
 */
export const PRICE_RANGES = [
  { id: '0-400', label: 'Under $400', min: 0, max: 400 },
  { id: '400-800', label: '$400 – $800', min: 400, max: 800 },
  { id: '800-1200', label: '$800 – $1,200', min: 800, max: 1200 },
  { id: '1200-', label: 'Over $1,200', min: 1200, max: Infinity },
];

/** Rating buckets accepted in `?rating=`. */
export const RATING_FILTERS = [{ id: '4.8', label: '4.8 & up' }];

/** True when any filter / facet is narrowing the catalogue. */
export function hasActiveFilters(state = {}) {
  return Boolean(state.category || state.price || state.rating || state.stock);
}

function createOption({ type, name, value, label, countKey, filter, idPrefix }) {
  const row = document.createElement('label');
  row.className = 'filter-option';
  row.htmlFor = `${idPrefix}-${filter}-${value}`;

  const input = document.createElement('input');
  input.type = type;
  input.id = `${idPrefix}-${filter}-${value}`;
  input.name = `${idPrefix}-${filter}`;
  input.value = value;
  input.dataset.filter = filter;

  const text = document.createElement('span');
  text.className = 'filter-option__label';
  text.textContent = label;

  row.append(input, text);

  if (countKey) {
    const count = document.createElement('span');
    count.className = 'filter-option__count';
    count.dataset.count = countKey;
    count.setAttribute('aria-hidden', 'true');
    row.append(count);
  }

  return row;
}

function createGroup(legendText, key) {
  const group = document.createElement('fieldset');
  group.className = 'filter-group';
  group.dataset.group = key;

  const legend = document.createElement('legend');
  legend.className = 'filter-group__legend';
  legend.textContent = legendText;

  const options = document.createElement('div');
  options.className = 'filter-group__options';

  group.append(legend, options);
  return { group, options };
}

/**
 * Filter sidebar: Category (radio), Price (radio), Rating (checkbox), Availability (checkbox).
 * Used twice on the shop page — once in the desktop aside, once inside the compact drawer —
 * with different `idPrefix` values so input ids stay unique.
 *
 * @param {object} options
 * @param {string} [options.idPrefix]
 * @param {{ category: string|null, price: string|null, rating: string|null, stock: boolean }} options.state
 * @param {{ all?: number, rings?: number, necklaces?: number, earrings?: number, bracelets?: number }} [options.counts]
 * @param {boolean} [options.showHeading] renders the "Filters" title + inline Clear all
 * @param {(patch: object) => void} [options.onChange] patch such as `{ category: 'rings' }`, `{ price: null }`, `{ stock: true }`
 * @returns {{ element: HTMLElement, update: (state: object, counts?: object) => void }}
 */
export function createFilterSidebar({
  idPrefix = 'filters',
  state = {},
  counts = {},
  showHeading = true,
  onChange = () => {},
} = {}) {
  const root = document.createElement('div');
  root.className = 'filter-sidebar';

  let clearBtn = null;

  if (showHeading) {
    const head = document.createElement('div');
    head.className = 'filter-sidebar__head';

    const title = document.createElement('h2');
    title.className = 'filter-sidebar__title';
    title.textContent = 'Filters';

    clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'filter-sidebar__clear';
    clearBtn.textContent = 'Clear all';
    clearBtn.addEventListener('click', () => {
      onChange({ category: null, price: null, rating: null, stock: false });
    });

    head.append(title, clearBtn);
    root.append(head);
  }

  // ---- Category ----
  const category = createGroup('Category', 'category');
  category.options.append(
    createOption({
      type: 'radio',
      value: 'all',
      label: 'All jewellery',
      countKey: 'all',
      filter: 'category',
      idPrefix,
    }),
  );
  CATEGORIES.forEach((cat) => {
    category.options.append(
      createOption({
        type: 'radio',
        value: cat.id,
        label: cat.name,
        countKey: cat.id,
        filter: 'category',
        idPrefix,
      }),
    );
  });

  // ---- Price ----
  const price = createGroup('Price', 'price');
  price.options.append(
    createOption({
      type: 'radio',
      value: 'any',
      label: 'Any price',
      filter: 'price',
      idPrefix,
    }),
  );
  PRICE_RANGES.forEach((range) => {
    price.options.append(
      createOption({
        type: 'radio',
        value: range.id,
        label: range.label,
        filter: 'price',
        idPrefix,
      }),
    );
  });

  // ---- Rating ----
  const rating = createGroup('Rating', 'rating');
  RATING_FILTERS.forEach((option) => {
    rating.options.append(
      createOption({
        type: 'checkbox',
        value: option.id,
        label: option.label,
        filter: 'rating',
        idPrefix,
      }),
    );
  });

  // ---- Availability ----
  const stock = createGroup('Availability', 'stock');
  stock.options.append(
    createOption({
      type: 'checkbox',
      value: 'in-stock',
      label: 'In stock only',
      filter: 'stock',
      idPrefix,
    }),
  );

  root.append(category.group, price.group, rating.group, stock.group);

  root.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    switch (input.dataset.filter) {
      case 'category':
        onChange({
          category: input.value === 'all' || !input.checked ? null : input.value,
        });
        break;
      case 'price':
        onChange({
          price: input.value === 'any' || !input.checked ? null : input.value,
        });
        break;
      case 'rating':
        onChange({ rating: input.checked ? input.value : null });
        break;
      case 'stock':
        onChange({ stock: input.checked });
        break;
      default:
        break;
    }
  });

  const inputs = [...root.querySelectorAll('input[data-filter]')];

  function update(nextState = {}, nextCounts = {}) {
    let anyChecked = false;

    inputs.forEach((input) => {
      const filter = input.dataset.filter;
      let checked = false;

      if (filter === 'category') {
        checked = input.value === 'all' ? !nextState.category : nextState.category === input.value;
      } else if (filter === 'price') {
        checked = input.value === 'any' ? !nextState.price : nextState.price === input.value;
      } else if (filter === 'rating') {
        checked = Boolean(nextState.rating) && nextState.rating === input.value;
      } else if (filter === 'stock') {
        checked = Boolean(nextState.stock);
      }

      input.checked = checked;
      if (checked && input.type === 'radio' && !isNeutral(input)) anyChecked = true;
    });

    root.querySelectorAll('[data-count]').forEach((el) => {
      const value = nextCounts?.[el.dataset.count];
      el.textContent = typeof value === 'number' ? String(value) : '';
    });

    if (clearBtn) clearBtn.hidden = !hasActiveFilters(nextState);
    else void anyChecked;
  }

  function isNeutral(input) {
    if (input.dataset.filter === 'category' && input.value === 'all') return true;
    if (input.dataset.filter === 'price' && input.value === 'any') return true;
    return false;
  }

  update(state, counts);

  return { element: root, update };
}
