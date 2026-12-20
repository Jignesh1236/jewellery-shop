import './category-grid.css';
import { icon } from '@/lib/icons.js';
import { CATEGORIES } from '@/data/products.js';

/**
 * Top categories — 2 columns on compact, 4 from 840px up.
 * Each tile links to the future shop listing filtered by category.
 * @returns {HTMLElement}
 */
export function createCategoryGrid() {
  const section = document.createElement('section');
  section.className = 'categories section';
  section.id = 'categories';
  section.setAttribute('aria-labelledby', 'categories-title');

  section.innerHTML = `
    <div class="container">
      <div class="section__head">
        <div>
          <p class="section__eyebrow md-label-large">Browse by category</p>
          <h2 class="section__title md-headline-large" id="categories-title">Find your next favourite</h2>
        </div>
        <a class="section__link md-label-large" href="/shop">
          View all products
          ${icon('arrowRight', { size: 18 })}
        </a>
      </div>

      <ul class="categories__grid">
        ${CATEGORIES.map(
          (category) => `
          <li>
            <a class="category-tile product-art-bg--${category.bg}" href="/shop?category=${category.id}">
              <span class="category-tile__icon" aria-hidden="true">
                ${icon(category.icon, { size: 28 })}
              </span>
              <span class="category-tile__body">
                <span class="category-tile__name md-title-large">${category.name}</span>
                <span class="category-tile__blurb md-body-small">${category.blurb}</span>
              </span>
              <span class="category-tile__foot">
                <span class="category-tile__count md-label-medium">${category.count} items</span>
                <span class="category-tile__arrow" aria-hidden="true">${icon('arrowUpRight', { size: 20 })}</span>
              </span>
            </a>
          </li>`,
        ).join('')}
      </ul>
    </div>`;

  return section;
}
