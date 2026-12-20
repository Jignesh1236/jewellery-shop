import './featured-products.css';
import { icon } from '@/lib/icons.js';
import { PRODUCTS } from '@/data/products.js';
import { createProductCard } from '@pages/shared/components/product-card/index.js';

/**
 * Featured pieces — swipeable scroll-snap rail on compact, grid from 900px.
 * @returns {HTMLElement}
 */
export function createFeaturedProducts(products = PRODUCTS.filter((product) => product.featured)) {
  const section = document.createElement('section');
  section.className = 'featured section';
  section.id = 'featured';
  section.setAttribute('aria-labelledby', 'featured-title');

  section.innerHTML = `
    <div class="container">
      <div class="featured__head">
        <div>
          <p class="eyebrow">The collection</p>
          <h2 class="featured__title md-headline-large" id="featured-title">Pieces to treasure</h2>
        </div>
        <div class="featured__controls">
          <div class="featured__pager" role="group" aria-label="Scroll featured pieces">
            <button class="icon-btn icon-btn--bordered featured__pager-btn" type="button" data-prev aria-label="Previous pieces" disabled>
              ${icon('arrowRight', { size: 20, className: 'icon--flip' })}
            </button>
            <button class="icon-btn icon-btn--bordered featured__pager-btn" type="button" data-next aria-label="Next pieces">
              ${icon('arrowRight', { size: 20 })}
            </button>
          </div>
          <a class="text-link" href="/shop">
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
        aria-label="Featured pieces"
      ></div>
    </div>`;

  const track = section.querySelector('[data-track]');
  products.forEach((product, index) => {
    const card = createProductCard(product);
    card.dataset.reveal = '';
    card.dataset.revealDelay = String(Math.min(index, 3));
    track.append(card);
  });

  const prevBtn = section.querySelector('[data-prev]');
  const nextBtn = section.querySelector('[data-next]');
  const compact = window.matchMedia('(max-width: 899px)');

  function cardStep() {
    const card = track.querySelector('.product-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 12;
    return card ? card.getBoundingClientRect().width + gap : 260;
  }

  function updatePager() {
    if (!compact.matches) {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }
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
  const onScroll = () => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(updatePager);
  };
  track.addEventListener('scroll', onScroll, { passive: true });

  compact.addEventListener('change', updatePager);
  window.addEventListener('resize', updatePager, { passive: true });
  requestAnimationFrame(updatePager);

  section.addEventListener('aurea:destroy', () => {
    cancelAnimationFrame(rafId);
    track.removeEventListener('scroll', onScroll);
    compact.removeEventListener('change', updatePager);
    window.removeEventListener('resize', updatePager);
  });

  return section;
}
