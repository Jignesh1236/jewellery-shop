import './product-info.css';
import { renderPriceTag } from '@pages/shared/components/price-tag/index.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';

/**
 * Product summary: collection, title, rating, price, blurb, material, stock and SKU.
 * @param {object} product
 * @returns {{ element: HTMLElement, update: (patch: { option?: string }) => void }}
 */
export function createProductInfo(product) {
  const root = document.createElement('div');
  root.className = 'product-info';

  root.innerHTML = `
    <p class="eyebrow">${product.collection}</p>
    <h1 class="md-display-small product-info__title">${product.name}</h1>
    <div class="product-info__rating">
      <a class="product-info__reviews-link" href="#reviews">${renderRatingStars(product.rating, product.reviews)}</a>
    </div>
    <div class="product-info__price" data-price>${renderPriceTag({ price: product.price, compareAt: product.compareAt, size: 'lg' })}</div>
    <p class="md-body-large product-info__blurb">${product.blurb}</p>
    <p class="product-info__material md-body-small">${product.material}</p>
    <div class="product-info__meta">
      <p class="product-info__stock md-body-small" data-stock>
        <span class="product-info__stock-dot" aria-hidden="true"></span>
        <span data-stock-text></span>
      </p>
      <span class="product-info__sep" aria-hidden="true">·</span>
      <p class="product-info__sku md-label-medium">SKU ${product.sku}</p>
    </div>
    <p class="visually-hidden" aria-live="polite" data-live></p>`;

  const stockText = root.querySelector('[data-stock-text]');
  const live = root.querySelector('[data-live]');

  function paintStock() {
    stockText.textContent =
      product.stock > 5
        ? 'In stock — ready to ship'
        : product.stock > 0
          ? `Only ${product.stock} left — made in small batches`
          : 'Currently unavailable';
  }

  function update({ option = '' } = {}) {
    if (!live) return;
    live.textContent = option ? `${product.name}, option ${option}. In stock, ${product.stock} available.` : '';
  }

  paintStock();
  return { element: root, update };
}
