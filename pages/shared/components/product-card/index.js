import './product-card.css';
import { icon } from '@/lib/icons.js';
import { productArt } from '@/lib/product-art.js';
import { discountPercent, renderPriceTag } from '@pages/shared/components/price-tag/index.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';
import { addToCart } from '@/store/cart.js';
import { isWishlisted, onWishlistChange, toggleWishlist } from '@/store/wishlist.js';
import { showToast } from '@pages/shared/components/toast/index.js';

/**
 * Shared product tile — used by home (featured), shop (grid), product (related).
 * @param {object} product product record from src/data/products.js
 * @returns {HTMLElement}
 */
export function createProductCard(product) {
  const titleId = `product-title-${product.id}`;
  const href = `/product/${product.slug}`;
  const off = discountPercent(product.price, product.compareAt);

  let badge = '';
  if (off > 0) {
    badge = `<span class="badge badge--sale">-${off}%<span class="visually-hidden"> sale</span></span>`;
  } else if (product.badge) {
    const tone = product.badge === 'New' ? 'badge--neutral' : 'badge--primary';
    badge = `<span class="badge ${tone}">${product.badge}</span>`;
  }

  const article = document.createElement('article');
  article.className = 'product-card';
  article.setAttribute('aria-labelledby', titleId);
  article.innerHTML = `
    <div class="product-card__media product-art-bg--${product.bg}">
      <a class="product-card__media-link" href="${href}" tabindex="-1" aria-hidden="true">
        ${productArt(product.art)}
      </a>
      ${badge ? `<div class="product-card__badge">${badge}</div>` : ''}
      <button class="icon-btn icon-btn--sm product-card__wish" type="button" data-wish>
        ${icon('heart', { size: 20 })}
      </button>
    </div>
    <div class="product-card__body">
      <p class="product-card__category md-label-medium">${product.categoryLabel}</p>
      <h3 class="product-card__title md-title-medium" id="${titleId}">
        <a class="product-card__link" href="${href}">${product.name}</a>
      </h3>
      ${renderRatingStars(product.rating, product.reviews)}
      <div class="product-card__footer">
        ${renderPriceTag({ price: product.price, compareAt: product.compareAt })}
        <button class="icon-btn icon-btn--sm product-card__add" type="button" data-add>
          ${icon('plus', { size: 20 })}
        </button>
      </div>
    </div>`;

  const wishBtn = article.querySelector('[data-wish]');
  const addBtn = article.querySelector('[data-add]');

  function paintWishlist(active) {
    wishBtn.classList.toggle('is-active', active);
    wishBtn.setAttribute('aria-pressed', String(active));
    wishBtn.setAttribute(
      'aria-label',
      active
        ? `Remove ${product.name} from wishlist`
        : `Add ${product.name} to wishlist`,
    );
  }
  paintWishlist(isWishlisted(product.id));

  const unsubscribe = onWishlistChange((ids) => paintWishlist(ids.includes(product.id)));

  wishBtn.addEventListener('click', () => {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `${product.name} added to wishlist`
        : `${product.name} removed from wishlist`,
    );
  });

  let addResetTimer = null;
  addBtn.addEventListener('click', () => {
    addToCart(product.id, 1);
    showToast(`${product.name} added to cart`, {
      actionLabel: 'View cart',
      onAction: () => document.dispatchEvent(new CustomEvent('lumen:open-cart')),
    });

    // Brief confirmation state on the add button
    addBtn.classList.add('is-added');
    addBtn.innerHTML = icon('check', { size: 20 });
    addBtn.setAttribute('aria-label', `${product.name} added to cart`);
    clearTimeout(addResetTimer);
    addResetTimer = setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.innerHTML = icon('plus', { size: 20 });
      addBtn.setAttribute('aria-label', `Add ${product.name} to cart`);
    }, 1500);
  });

  addBtn.setAttribute('aria-label', `Add ${product.name} to cart`);

  article.addEventListener('lumen:destroy', () => {
    unsubscribe();
    clearTimeout(addResetTimer);
  });

  return article;
}
