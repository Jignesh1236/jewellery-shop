import './related-products.css';
import { icon } from '@/lib/icons.js';
import { getRelatedProducts } from '@/data/products.js';
import { createProductCard } from '@pages/shared/components/product-card/index.js';

/**
 * "You may also like" shelf — composes shared product cards.
 * @param {object} product
 * @returns {HTMLElement}
 */
export function createRelatedProducts(product) {
  const items = getRelatedProducts(product, 4);
  const section = document.createElement('section');
  section.className = 'related';
  section.setAttribute('aria-labelledby', 'related-title');

  section.innerHTML = `
    <div class="container">
      <div class="related__head">
        <div>
          <p class="eyebrow">Complete the look</p>
          <h2 class="md-headline-large related__title" id="related-title">You may also like</h2>
        </div>
        <a class="text-link" href="/shop">
          View all jewellery
          ${icon('arrowRight', { size: 18 })}
        </a>
      </div>
      <div class="related__track" role="list"></div>
    </div>`;

  const track = section.querySelector('.related__track');
  items.forEach((item, index) => {
    const card = createProductCard(item);
    card.setAttribute('role', 'listitem');
    card.dataset.reveal = '';
    card.dataset.revealDelay = String(Math.min(index, 3));
    track.append(card);
  });

  return section;
}
