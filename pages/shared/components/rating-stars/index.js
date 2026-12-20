import './rating-stars.css';
import { icon } from '@/lib/icons.js';

const STAR = icon('star', { size: 16 });

/**
 * Star rating with fractional fill. Accessible name carries the rating;
 * the visual layers are hidden from assistive tech.
 *
 * @param {number} rating 0–5
 * @param {number} [count] number of reviews
 * @returns {string} HTML markup
 */
export function renderRatingStars(rating, count = 0) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  const pct = (value / 5) * 100;
  const reviewsLabel = count
    ? ` from ${count} review${count === 1 ? '' : 's'}`
    : '';
  const ariaLabel = `Rated ${value.toFixed(1)} out of 5${reviewsLabel}`;

  return `
    <span class="rating" role="img" aria-label="${ariaLabel}">
      <span class="rating__stars" aria-hidden="true">
        <span class="rating__layer">${STAR.repeat(5)}</span>
        <span class="rating__layer rating__layer--filled" style="width:${pct}%">${STAR.repeat(5)}</span>
      </span>
      <span class="rating__value" aria-hidden="true">${value.toFixed(1)}</span>
      ${count ? `<span class="rating__count" aria-hidden="true">(${count})</span>` : ''}
    </span>`;
}
