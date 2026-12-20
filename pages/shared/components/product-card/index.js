import './product-card.css';
import { icon } from '@/lib/icons.js';
import { discountPercent, renderPriceTag } from '@pages/shared/components/price-tag/index.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';
import { addToCart } from '@/store/cart.js';
import { isWishlisted, onWishlistChange, toggleWishlist } from '@/store/wishlist.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

function badgeFor(product, off) {
  if (off > 0) {
    return `<span class="badge badge--sale">-${off}%<span class="visually-hidden"> sale</span></span>`;
  }
  if (!product.badge) return '';
  const tone = product.badge === 'New' ? 'badge--neutral' : 'badge--primary';
  return `<span class="badge ${tone}">${esc(product.badge)}</span>`;
}

/**
 * Shared product tile — used by home (featured rail/grid), shop (grid) and
 * product (related shelf). Real photography, quiet editorial styling.
 *
 * @param {object} product product record from src/data/products.js
 * @returns {HTMLElement}
 */
export function createProductCard(product) {
  const titleId = `product-title-${product.id}`;
  const href = `/product/${esc(product.slug)}`;
  const off = discountPercent(product.price, product.compareAt);
  const badge = badgeFor(product, off);

  const primaryImage = product.gallery?.[0];
  const imgSrc = esc(product.image || primaryImage?.src || '');
  const imgAlt = esc(primaryImage?.alt || product.name);

  const article = document.createElement('article');
  article.className = 'product-card';
  article.setAttribute('aria-labelledby', titleId);
  article.innerHTML = `
    <a class="product-card__media" href="${href}" tabindex="-1" aria-hidden="true">
      <img
        class="product-card__img"
        src="${imgSrc}"
        alt="${imgAlt}"
        width="600"
        height="750"
        loading="lazy"
        decoding="async" />
    </a>
    ${badge ? `<div class="product-card__badge">${badge}</div>` : ''}
    <button class="icon-btn product-card__wish" type="button" data-wish aria-pressed="false">
      ${icon('heart', { size: 20 })}
    </button>
    <div class="product-card__body">
      <p class="product-card__category md-label-medium">${esc(product.categoryLabel || '')}</p>
      <h3 class="product-card__title" id="${esc(titleId)}">
        <a class="product-card__link" href="${href}">${esc(product.name)}</a>
      </h3>
      <div class="product-card__rating">${renderRatingStars(product.rating, product.reviews)}</div>
      <div class="product-card__footer">
        ${renderPriceTag({ price: product.price, compareAt: product.compareAt })}
        <button class="icon-btn product-card__add" type="button" data-add aria-label="Add ${esc(product.name)} to cart">
          ${icon('plus', { size: 20 })}
        </button>
      </div>
    </div>`;

  const wishBtn = article.querySelector('[data-wish]');
  const addBtn = article.querySelector('[data-add]');

  // ---- Wishlist ----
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
        ? `${product.name} saved to your wishlist`
        : `${product.name} removed from your wishlist`,
    );
  });

  // ---- Quick add (default variant) ----
  let addResetTimer = null;
  addBtn.addEventListener('click', () => {
    addToCart(product.id, 1);
    document.dispatchEvent(new CustomEvent('aurea:open-cart'));

    // Brief confirmation state on the add button
    addBtn.classList.add('is-added');
    addBtn.innerHTML = icon('check', { size: 20 });
    addBtn.setAttribute('aria-label', `${product.name} added to your bag`);
    clearTimeout(addResetTimer);
    addResetTimer = setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.innerHTML = icon('plus', { size: 20 });
      addBtn.setAttribute('aria-label', `Add ${product.name} to cart`);
    }, 1600);
  });

  article.addEventListener('aurea:destroy', () => {
    unsubscribe();
    clearTimeout(addResetTimer);
  });

  return article;
}
