import './hero-banner.css';
import { icon } from '@/lib/icons.js';
import { productArt } from '@/lib/product-art.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';

/** Home hero: headline, CTAs, trust bar and a decorative product composition. */
export function createHeroBanner() {
  const section = document.createElement('section');
  section.className = 'hero';
  section.setAttribute('aria-labelledby', 'hero-title');
  section.innerHTML = `
    <div class="container">
      <div class="hero__panel">
        <div class="hero__content">
          <p class="hero__eyebrow md-label-large">
            <span class="hero__eyebrow-dot" aria-hidden="true"></span>
            New season · 2026 collection
          </p>
          <h1 class="hero__title md-display-large" id="hero-title">
            Everyday essentials,
            <span class="hero__title-accent">thoughtfully designed.</span>
          </h1>
          <p class="hero__copy md-body-large">
            Audio, wearables and home objects that feel as good as they look —
            made from durable materials and priced without the middlemen.
          </p>
          <div class="hero__actions">
            <a class="btn btn--filled btn--lg" href="#featured">
              Shop the collection
              ${icon('arrowRight', { size: 18 })}
            </a>
            <a class="btn btn--outlined btn--lg" href="#categories">Explore categories</a>
          </div>
          <ul class="hero__trust" aria-label="Store benefits">
            <li class="hero__trust-item">${icon('truck', { size: 20 })}<span>Free shipping over $75</span></li>
            <li class="hero__trust-item">${icon('returns', { size: 20 })}<span>30-day easy returns</span></li>
            <li class="hero__trust-item">${icon('shield', { size: 20 })}<span>2-year warranty</span></li>
          </ul>
        </div>

        <div class="hero__visual" aria-hidden="true">
          <div class="hero__disc">
            <span class="hero__ring hero__ring--one"></span>
            <span class="hero__ring hero__ring--two"></span>
            <div class="hero__product">${productArt('headphones')}</div>
          </div>

          <div class="hero__chip hero__chip--rating">
            ${renderRatingStars(4.8, 2400)}
            <span class="hero__chip-sub md-body-small">Loved by 2,400+ customers</span>
          </div>

          <div class="hero__chip hero__chip--product">
            <span class="hero__chip-thumb product-art-bg--peach">${productArt('watch')}</span>
            <span class="hero__chip-text">
              <span class="md-title-small">Pulse Smartwatch</span>
              <span class="hero__chip-sub md-body-small">$189.00 · New arrival</span>
            </span>
          </div>
        </div>
      </div>
    </div>`;
  return section;
}
