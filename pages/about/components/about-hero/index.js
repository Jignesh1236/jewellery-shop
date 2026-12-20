import './about-hero.css';
import { icon } from '@/lib/icons.js';
import { asset } from '@/lib/base.js';

/**
 * Editorial about hero — headline left, portrait photography right.
 * @returns {HTMLElement}
 */
export function createAboutHero() {
  const section = document.createElement('section');
  section.className = 'about-hero';
  section.setAttribute('aria-labelledby', 'about-title');
  section.innerHTML = `
    <div class="container about-hero__grid">
      <div class="about-hero__copy" data-reveal>
        <p class="eyebrow">The maison · Est. 2014</p>
        <h1 class="md-display-large about-hero__title" id="about-title">
          Jewellery made to be <em>kept.</em>
        </h1>
        <p class="md-body-large about-hero__lead">
          Auréa began with a single gold band and a promise: fine jewellery that is honest about
          where it comes from, gentle on the people who make it, and beautiful enough to pass on.
        </p>
        <div class="about-hero__actions">
          <a class="btn btn--filled btn--lg" href="/shop">
            Explore the collection
            ${icon('arrowRight', { size: 18 })}
          </a>
          <a class="btn btn--outlined btn--lg" href="#story">Read our story</a>
        </div>
        <dl class="about-hero__facts">
          <div>
            <dt class="md-label-medium">Recycled gold</dt>
            <dd class="md-headline-small">100%</dd>
          </div>
          <div>
            <dt class="md-label-medium">Atelier artisans</dt>
            <dd class="md-headline-small">14</dd>
          </div>
          <div>
            <dt class="md-label-medium">Pieces kept</dt>
            <dd class="md-headline-small">12k+</dd>
          </div>
        </dl>
      </div>

      <figure class="about-hero__figure" data-reveal data-reveal-delay="1">
        <div class="about-hero__frame">
          <img
            class="about-hero__img"
            src="${asset('/images/hero/hero-editorial.webp')}"
            alt="Model in an emerald satin gown wearing emerald and diamond jewellery"
            width="1200"
            height="1500"
            fetchpriority="high"
            decoding="async"
            data-parallax="0.5" />
        </div>
        <figcaption class="about-hero__caption md-body-small">
          The Solitaire Edit — photographed in our New York atelier.
        </figcaption>
      </figure>
    </div>`;
  return section;
}
