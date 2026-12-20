import './not-found-message.css';
import { icon } from '@/lib/icons.js';

/**
 * 404 message with a graceful way back into the collection.
 * @returns {HTMLElement}
 */
export function createNotFoundMessage() {
  const section = document.createElement('section');
  section.className = 'not-found';
  section.setAttribute('aria-labelledby', 'not-found-title');
  section.innerHTML = `
    <div class="container container--narrow">
      <div class="not-found__panel panel-surface" data-reveal>
        <p class="not-found__code" aria-hidden="true">404</p>
        <span class="not-found__emblem" aria-hidden="true">${icon('gem', { size: 34 })}</span>
        <p class="eyebrow">Page not found</p>
        <h1 class="md-display-small not-found__title" id="not-found-title">This piece seems to have slipped away.</h1>
        <p class="not-found__text md-body-large">
          The page you were looking for may have moved, or the link may be out of date.
          Let us guide you back to something beautiful.
        </p>
        <div class="not-found__actions">
          <a class="btn btn--filled btn--lg" href="/shop">
            Explore the collection
            ${icon('arrowRight', { size: 18 })}
          </a>
          <a class="btn btn--outlined btn--lg" href="/">Return home</a>
        </div>
        <div class="not-found__links">
          <span class="md-body-small">Popular right now:</span>
          <a href="/shop?category=rings">Rings</a>
          <a href="/shop?category=necklaces">Necklaces</a>
          <a href="/shop?category=earrings">Earrings</a>
          <a href="/shop?category=bracelets">Bracelets</a>
        </div>
      </div>
    </div>`;
  return section;
}
