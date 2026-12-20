import { createHeroBanner } from './components/hero-banner/index.js';
import { createCategoryGrid } from './components/category-grid/index.js';
import { createFeaturedProducts } from './components/featured-products/index.js';
import { createPromoBanner } from './components/promo-banner/index.js';
import { createTestimonials } from './components/testimonials/index.js';
import { createNewsletterSignup } from './components/newsletter-signup/index.js';

/**
 * Assemble the home page sections in reading order.
 * @returns {DocumentFragment}
 */
export function renderHomePage() {
  const fragment = document.createDocumentFragment();
  fragment.append(
    createHeroBanner(),
    createCategoryGrid(),
    createFeaturedProducts(),
    createPromoBanner(),
    createTestimonials(),
    createNewsletterSignup(),
  );
  return fragment;
}
