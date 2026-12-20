import './sort-select.css';
import { icon } from '@/lib/icons.js';

/** Sort options accepted in `?sort=` (first entry is the default, omitted from URLs). */
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest arrivals' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
];

export const DEFAULT_SORT = 'featured';

export function isSortValue(value) {
  return SORT_OPTIONS.some((option) => option.value === value);
}

/**
 * Native `<select>` with a visible label; keyboard + screen reader behaviour comes free.
 *
 * @param {object} [options]
 * @param {string} [options.value]
 * @param {string} [options.id]
 * @param {(value: string) => void} [options.onChange]
 * @returns {{ element: HTMLElement, setValue: (value: string) => void }}
 */
export function createSortSelect({
  value = DEFAULT_SORT,
  id = 'shop-sort',
  onChange = () => {},
} = {}) {
  const root = document.createElement('div');
  root.className = 'sort-select';

  const label = document.createElement('label');
  label.className = 'sort-select__label';
  label.htmlFor = id;
  label.textContent = 'Sort by';

  const control = document.createElement('div');
  control.className = 'sort-select__control';

  const select = document.createElement('select');
  select.className = 'sort-select__input';
  select.id = id;

  SORT_OPTIONS.forEach((option) => {
    const el = document.createElement('option');
    el.value = option.value;
    el.textContent = option.label;
    select.append(el);
  });

  select.value = isSortValue(value) ? value : DEFAULT_SORT;

  const chevron = document.createElement('span');
  chevron.className = 'sort-select__chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.innerHTML = icon('chevronDown', { size: 16 });

  control.append(select, chevron);
  root.append(label, control);

  select.addEventListener('change', () => {
    onChange(isSortValue(select.value) ? select.value : DEFAULT_SORT);
  });

  return {
    element: root,
    setValue(next) {
      select.value = isSortValue(next) ? next : DEFAULT_SORT;
    },
  };
}
