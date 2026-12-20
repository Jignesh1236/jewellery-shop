import './product-reviews.css';
import { icon } from '@/lib/icons.js';
import { renderRatingStars } from '@pages/shared/components/rating-stars/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const SAMPLE_REVIEWS = [
  {
    name: 'Ananya M.',
    date: '12 November 2026',
    rating: 5,
    title: 'More beautiful in person',
    body: 'The finish is flawless and the weight feels just right. It arrived in the loveliest box with a care card and a handwritten note.',
  },
  {
    name: 'Claire D.',
    date: '28 October 2026',
    rating: 5,
    title: 'An instant heirloom',
    body: 'I have worn it every day since it arrived and it still catches the light like the first morning. Client care was so helpful with sizing.',
  },
];

function stars(rating) {
  return Array.from({ length: rating }, () => icon('star', { size: 16 })).join('');
}

/**
 * Reviews summary, rating distribution, review list and a write-review form.
 * @param {object} product
 * @returns {HTMLElement}
 */
export function createProductReviews(product) {
  const root = document.createElement('section');
  root.className = 'product-reviews';
  root.id = 'reviews';
  root.setAttribute('aria-labelledby', 'reviews-title');

  const total = Math.max(1, product.reviews);
  const distribution = [
    { stars: 5, pct: 84 },
    { stars: 4, pct: 11 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ];

  root.innerHTML = `
    <div class="container--narrow">
      <p class="eyebrow">Client reviews</p>
      <h2 class="md-headline-large product-reviews__title" id="reviews-title">What clients say</h2>

      <div class="product-reviews__summary">
        <div class="product-reviews__score">
          <span class="product-reviews__number">${product.rating.toFixed(1)}</span>
          ${renderRatingStars(product.rating)}
          <span class="md-body-small">${total} verified review${total === 1 ? '' : 's'}</span>
        </div>
        <ul class="product-reviews__dist" aria-label="Rating distribution">
          ${distribution
            .map(
              (row) => `
            <li class="product-reviews__dist-row">
              <span class="md-body-small">${row.stars} star${row.stars === 1 ? '' : 's'}</span>
              <span class="product-reviews__bar" aria-hidden="true"><span style="width:${row.pct}%"></span></span>
              <span class="md-body-small product-reviews__pct">${row.pct}%</span>
            </li>`,
            )
            .join('')}
        </ul>
      </div>

      <ul class="product-reviews__list" data-list></ul>

      <div class="product-reviews__write">
        <button class="btn btn--outlined" type="button" data-toggle-review aria-expanded="false" aria-controls="review-form">
          Write a review
        </button>
        <form class="product-reviews__form card-surface" id="review-form" data-form hidden novalidate>
          <h3 class="md-title-large">Share your thoughts</h3>
          <div class="field-row field-row--2">
            <div class="field">
              <label class="field__label" for="review-name">Your name</label>
              <input id="review-name" name="name" type="text" autocomplete="name" />
            </div>
            <div class="field">
              <label class="field__label" for="review-rating">Rating</label>
              <select id="review-rating" name="rating">
                <option value="5">5 — Exceptional</option>
                <option value="4">4 — Lovely</option>
                <option value="3">3 — Good</option>
                <option value="2">2 — Fair</option>
                <option value="1">1 — Poor</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field__label" for="review-body">Your review</label>
            <textarea id="review-body" name="body" rows="4" placeholder="Tell others about the piece, fit and finish…"></textarea>
          </div>
          <p class="field__error" data-error role="alert"></p>
          <div class="product-reviews__form-actions">
            <button class="btn btn--filled" type="submit">Submit review</button>
            <button class="btn btn--text" type="button" data-cancel-review>Cancel</button>
          </div>
        </form>
      </div>
    </div>`;

  const list = root.querySelector('[data-list]');
  const toggle = root.querySelector('[data-toggle-review]');
  const form = root.querySelector('[data-form]');
  const errorEl = root.querySelector('[data-error]');

  function reviewTemplate(review) {
    const item = document.createElement('li');
    item.className = 'product-review';
    item.innerHTML = `
      <div class="product-review__top">
        <span class="product-review__stars" aria-label="Rated ${review.rating} out of 5">${stars(review.rating)}</span>
        <span class="badge badge--gold">Verified buyer</span>
      </div>
      <h3 class="product-review__title md-title-small">${review.title}</h3>
      <p class="product-review__body md-body-medium">${review.body}</p>
      <p class="product-review__meta md-body-small">${review.name} · ${review.date}</p>`;
    return item;
  }

  SAMPLE_REVIEWS.forEach((review) => list.append(reviewTemplate(review)));

  function setOpen(open) {
    form.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) form.querySelector('#review-name').focus();
    else toggle.focus();
  }

  toggle.addEventListener('click', () => setOpen(form.hidden));
  root.querySelector('[data-cancel-review]').addEventListener('click', () => {
    errorEl.textContent = '';
    setOpen(false);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.querySelector('#review-name').value.trim();
    const body = form.querySelector('#review-body').value.trim();
    const rating = Number(form.querySelector('#review-rating').value);

    if (!name) {
      errorEl.textContent = 'Please tell us your name.';
      form.querySelector('#review-name').focus();
      return;
    }
    if (body.length < 10) {
      errorEl.textContent = 'Please write at least 10 characters.';
      form.querySelector('#review-body').focus();
      return;
    }
    errorEl.textContent = '';

    const date = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    const review = {
      name,
      date,
      rating,
      title: 'Verified client review',
      body: body.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]),
    };
    list.prepend(reviewTemplate(review));
    form.reset();
    setOpen(false);
    showToast('Thank you — your review has been posted.');
  });

  return root;
}
