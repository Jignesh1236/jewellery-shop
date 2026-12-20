import './testimonials.css';
import { TESTIMONIALS } from '@/data/products.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';

const AVATAR_TONES = ['lavender', 'peach', 'sage'];

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

/**
 * Customer quotes — static list, three columns from 840px, stacked below.
 * @returns {HTMLElement}
 */
export function createTestimonials(items = TESTIMONIALS) {
  const section = document.createElement('section');
  section.className = 'testimonials section';
  section.setAttribute('aria-labelledby', 'testimonials-title');

  section.innerHTML = `
    <div class="container">
      <div class="section__head">
        <div>
          <p class="section__eyebrow md-label-large">Customer stories</p>
          <h2 class="section__title md-headline-large" id="testimonials-title">Loved in thousands of homes</h2>
        </div>
        <p class="testimonials__summary md-body-medium">
          ${renderRatingStars(4.8)}
          <span>Average from 2,400+ verified reviews</span>
        </p>
      </div>

      <ul class="testimonials__grid">
        ${items
          .map(
            (item, index) => `
          <li>
            <figure class="testimonial">
              <div class="testimonial__top">
                ${renderRatingStars(item.rating)}
                <span class="testimonial__mark" aria-hidden="true">“</span>
              </div>
              <blockquote class="testimonial__quote md-body-large">
                <p>${item.quote}</p>
              </blockquote>
              <figcaption class="testimonial__person">
                <span class="testimonial__avatar product-art-bg--${AVATAR_TONES[index % AVATAR_TONES.length]}" aria-hidden="true">${initials(item.name)}</span>
                <span class="testimonial__meta">
                  <span class="testimonial__name md-title-small">${item.name}</span>
                  <span class="testimonial__sub md-body-small">${item.meta}</span>
                </span>
              </figcaption>
              <p class="testimonial__product md-label-medium">
                <span class="visually-hidden">Purchased: </span>${item.product}
              </p>
            </figure>
          </li>`,
          )
          .join('')}
      </ul>
    </div>`;

  return section;
}
