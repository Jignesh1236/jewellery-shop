import './category-grid.css';
import { icon } from '@/lib/icons.js';
import { CATEGORIES } from '@/data/products.js';

/**
 * Top categories — 2 columns on compact, 4 from 900px up.
 * Each tile links to the shop listing filtered by category.
 * @returns {HTMLElement}
 */
export function createCategoryGrid() {
  const section = document.createElement('section');
  section.className = 'categories section';
  section.id = 'categories';
  section.setAttribute('aria-labelledby', 'categories-title');

  section.innerHTML = `
    <div class="container">
      <div class="categories__head">
        <div>
          <p class="eyebrow">Browse the maison</p>
          <h2 class="categories__title md-headline-large" id="categories-title">Find your next treasure</h2>
        </div>
        <a class="text-link" href="/shop">
          View all jewellery
          ${icon('arrowRight', { size: 18 })}
        </a>
      </div>

      <ul class="categories__grid">
        ${CATEGORIES.map(
          (category, index) => `
          <li data-reveal data-reveal-delay="${Math.min(index, 3)}">
            <a class="category-tile" href="/shop?category=${category.id}">
              <span class="category-tile__media">
                <img
                  class="category-tile__img"
                  src="${category.image}"
                  alt="${category.alt}"
                  width="600"
                  height="750"
                  loading="lazy"
                  decoding="async" />
              </span>
              <span class="category-tile__body">
                <span class="category-tile__name md-title-large">${category.name}</span>
                <span class="category-tile__blurb md-body-small">${category.tagline}</span>
                <span class="category-tile__foot md-label-medium">
                  <span>${category.count} pieces</span>
                  <span class="category-tile__arrow" aria-hidden="true">${icon('arrowUpRight', { size: 18 })}</span>
                </span>
              </span>
            </a>
          </li>`,
        ).join('')}
      </ul>
    </div>`;

  return section;
}
