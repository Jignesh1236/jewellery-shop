import './featured-products.css';
import { icon } from '@/lib/icons.js';
import { PRODUCTS } from '@/data/products.js';
import { createProductCard } from '@pages/shared/components/product-card/index.js';

/**
 * Featured shelf — swipeable scroll-snap rail on compact, grid from 600px.
 * @returns {HTMLElement}
 */
export function createFeaturedProducts(products = PRODUCTS) {
  const section = document.createElement('section');
  section.className = 'featured section';
  section.id = 'featured';
  section.setAttribute('aria-labelledby', 'featured-title');

  section.innerHTML = `
    <div class="container">
      <div class="section__head featured__head">
        <div>
          <p class="section__eyebrow md-label-large">Handpicked for you</p>
          <h2 class="section__title md-headline-large" id="featured-title">Featured this week</h2>
        </div>
        <div class="featured__controls">
          <div class="featured__pager" role="group" aria-label="Scroll featured products">
            <button class="icon-btn featured__pager-btn" type="button" data-prev aria-label="Previous products" disabled>
              ${icon('arrowRight', { size: 20, className: 'icon--flip' })}
            </button>
            <button class="icon-btn featured__pager-btn" type="button" data-next aria-label="Next products">
              ${icon('arrowRight', { size: 20 })}
            </button>
          </div>
          <a class="section__link md-label-large" href="/shop">
            View all
            ${icon('arrowRight', { size: 18 })}
          </a>
        </div>
      </div>
    </div>

    <div class="container featured__viewport">
      <div
        class="featured__track"
        data-track
        tabindex="0"
        role="region"
        aria-label="Featured products"
      ></div>
    </div>`;

  const track = section.querySelector('[data-track]');
  products.forEach((product) => track.append(createProductCard(product)));

  const prevBtn = section.querySelector('[data-prev]');
  const nextBtn = section.querySelector('[data-next]');
  const compact = window.matchMedia('(max-width: 599px)');

  function cardStep() {
    const card = track.querySelector('.product-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 12;
    return card ? card.getBoundingClientRect().width + gap : 280;
  }

  function updatePager() {
    if (!compact.matches) return;
    const max = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= max - 2;
  }

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -cardStep(), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: cardStep(), behavior: 'smooth' });
  });

  let rafId = 0;
  track.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePager);
    },
    { passive: true },
  );

  compact.addEventListener('change', updatePager);
  window.addEventListener('resize', updatePager, { passive: true });
  // Layout settles after fonts/SVGs paint; re-check once on the next frame.
  requestAnimationFrame(updatePager);

  return section;
}
