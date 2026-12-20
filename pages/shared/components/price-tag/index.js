import './price-tag.css';

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatPrice(value) {
  return formatter.format(value);
}

/** Whole-number discount percentage, or 0 when there is no valid compare-at price. */
export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round((1 - price / compareAt) * 100);
}

/**
 * Price display in the maison's display serif. On sale, the current price takes
 * the error colour (AA in both themes) and the compare-at price is struck through
 * with a screen-reader note.
 *
 * @param {{ price: number, compareAt?: number | null, size?: 'md' | 'lg' }} options
 * @returns {string} HTML markup
 */
export function renderPriceTag({ price, compareAt = null, size = 'md' } = {}) {
  const off = discountPercent(price, compareAt);
  const sizeClass = size === 'lg' ? 'price-tag--lg' : 'price-tag--md';

  return `
    <span class="price-tag ${sizeClass}${off ? ' price-tag--sale' : ''}">
      <span class="price-tag__current">${formatPrice(price)}${
        off ? `<span class="visually-hidden"> (sale price, ${off}% off)</span>` : ''
      }</span>
      ${
        off
          ? `<s class="price-tag__compare"><span class="visually-hidden">Original price </span>${formatPrice(compareAt)}</s>`
          : ''
      }
    </span>`;
}
