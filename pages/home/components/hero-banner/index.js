import './hero-banner.css';
import { icon } from '@/lib/icons.js';
import { asset } from '@/lib/base.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';

/** Home hero: editorial headline + arched portrait, CTAs, rating proof and a linked bestseller card. */
export function createHeroBanner() {
  const section = document.createElement('section');
  section.className = 'hero';
  section.setAttribute('aria-labelledby', 'hero-title');
  section.innerHTML = `
    <div class="container hero__grid">
      <div class="hero__content" data-reveal>
        <p class="eyebrow">Fine jewellery · New York atelier</p>
        <h1 class="hero__title md-display-large" id="hero-title">
          Pieces made
          <span class="hero__title-accent">to be kept.</span>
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
        <p class="hero__proof">
          ${renderRatingStars(4.8, 620)}
          <span class="hero__proof-text">Loved by 2,400+ clients</span>
        </p>
      </div>

      <div class="hero__visual" data-reveal data-reveal-delay="1">
        <figure class="hero__figure">
          <div class="hero__frame">
            <img
              class="hero__img"
              src="${asset('/images/hero/hero-editorial.webp')}"
              alt="Model in an emerald satin gown wearing emerald and diamond jewellery"
              width="1200"
              height="1500"
              fetchpriority="high"
              decoding="async"
              data-parallax="0.45" />
          </div>
        </figure>

        <a class="hero__product" href="/product/vera-solitaire-ring">
          <span class="hero__product-thumb">
            <img src="${asset('/images/products/vera-solitaire-ring-1.webp')}" alt="" width="56" height="56" decoding="async" />
          </span>
          <span class="hero__product-text">
            <span class="hero__product-name md-title-small">Vera Solitaire Ring</span>
            <span class="hero__product-meta md-body-small">$1,480 · Bestseller</span>
          </span>
          <span class="hero__product-go" aria-hidden="true">
            ${icon('arrowRight', { size: 16 })}
          </span>
        </a>
      </div>
    </div>`;
  return section;
}
