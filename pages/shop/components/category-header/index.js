import './category-header.css';
import { getCategory } from '@/data/products.js';

/**
 * Shop page header: eyebrow, title, description and live result count.
 * Updates with the active category.
 * @param {{ category?: string|null, count?: number }} [options]
 * @returns {{ element: HTMLElement, update: (options: { category?: string|null, count?: number }) => void }}
 */
export function createCategoryHeader({ category = null, count = 0 } = {}) {
  const root = document.createElement('header');
  root.className = 'shop-header';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';

  const title = document.createElement('h1');
  title.className = 'md-display-medium shop-header__title';

  const lead = document.createElement('p');
  lead.className = 'md-body-large shop-header__lead';

  const meta = document.createElement('p');
  meta.className = 'shop-header__meta md-label-large';
  meta.setAttribute('aria-live', 'polite');

  root.append(eyebrow, title, lead, meta);

  const COPY = {
    all: {
      eyebrow: 'The collection',
      title: 'All fine jewellery',
      lead: 'Every piece is made by hand in our New York atelier from recycled 18k gold, hand-matched pearls and lab-grown diamonds.',
    },
  };

  function update({ category: nextCategory = null, count: nextCount = 0 } = {}) {
    const record = nextCategory ? getCategory(nextCategory) : null;
    const copy = record
      ? {
          eyebrow: 'Shop by category',
          title: record.name,
          lead: `${record.tagline}. Every piece is made by hand in our New York atelier.`,
        }
      : COPY.all;

    eyebrow.textContent = copy.eyebrow;
    title.textContent = copy.title;
    lead.textContent = copy.lead;
    meta.textContent =
      nextCount === 0
        ? 'No pieces found'
        : `${nextCount} ${nextCount === 1 ? 'piece' : 'pieces'}`;
  }

  update({ category, count });
  return { element: root, update };
}
