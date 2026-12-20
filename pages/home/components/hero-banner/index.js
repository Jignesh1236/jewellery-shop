import './hero-banner.css';
import { icon } from '@/lib/icons.js';
import { BRAND } from '@/data/products.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';

/** Home hero: editorial headline + portrait photography, CTAs and trust bar. */
export function createHeroBanner() {
  const threshold = Number(BRAND?.freeShippingThreshold) || 250;
  const section = document.createElement('section');
  section.className = 'hero';
  section.setAttribute('aria-labelledby', 'hero-title');
  section.innerHTML = `
    <div class="container hero__grid">
      <div class="hero__content" data-reveal>
        <p class="eyebrow">Fine jewellery · New York atelier</p>
        <h1 class="hero__title md-display-large" id="hero-title">
          Pieces made
          <em class="hero__title-accent">to be kept.</em>
        </h1>
        <p class="hero__copy md-body-large">
          Recycled 18k gold, hand-matched pearls and lab-grown diamonds — set by
          hand in small batches and made to live with you for years.
        </p>
        <div class="hero__actions">
          <a class="btn btn--filled btn--lg" href="/shop">
            Explore the collection
            ${icon('arrowRight', { size: 18 })}
          </a>
          <a class="btn btn--outlined btn--lg" href="/about">Our story</a>
        </div>
        <ul class="hero__trust" aria-label="Maison benefits">
          <li class="hero__trust-item">${icon('truck', { size: 20 })}<span>Complimentary shipping over $${threshold}</span></li>
          <li class="hero__trust-item">${icon('returns', { size: 20 })}<span>30-day returns &amp; exchanges</span></li>
          <li class="hero__trust-item">${icon('shield', { size: 20 })}<span>Two-year craftsmanship warranty</span></li>
        </ul>
      </div>

      <div class="hero__visual" data-reveal data-reveal-delay="1">
        <figure class="hero__figure">
          <div class="hero__frame">
            <img
              class="hero__img"
              src="/images/hero/hero-editorial.webp"
              alt="Model in an emerald satin gown wearing emerald and diamond jewellery"
              width="1200"
              height="1500"
              fetchpriority="high"
              decoding="async"
              data-parallax="0.45" />
          </div>
          <figcaption class="hero__caption md-body-small">
            The Solitaire Edit — 18k recycled gold, 0.5ct brilliant diamonds.
          </figcaption>
        </figure>

        <div class="hero__chip hero__chip--rating">
          ${renderRatingStars(4.8, 620)}
          <span class="hero__chip-sub md-body-small">Loved by 2,400+ clients</span>
        </div>

        <div class="hero__chip hero__chip--product">
          <span class="hero__chip-thumb">
            <img src="/images/products/vera-solitaire-ring-1.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
          </span>
          <span class="hero__chip-text">
            <span class="md-title-small">Vera Solitaire Ring</span>
            <span class="hero__chip-sub md-body-small">$1,480 · Bestseller</span>
          </span>
        </div>
      </div>
    </div>`;
  return section;
}
