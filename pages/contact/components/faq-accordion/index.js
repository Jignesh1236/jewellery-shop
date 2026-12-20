import './faq-accordion.css';
import { icon } from '@/lib/icons.js';
import { FAQS } from '@/data/products.js';

/**
 * Frequently asked questions as native <details> disclosures.
 * @param {Array<{q: string, a: string}>} [items]
 * @returns {HTMLElement}
 */
export function createFaqAccordion(items = FAQS) {
  const section = document.createElement('section');
  section.className = 'faq';
  section.id = 'faq';
  section.setAttribute('aria-labelledby', 'faq-title');
  section.innerHTML = `
    <div class="faq__head" data-reveal>
      <p class="eyebrow">Good to know</p>
      <h2 class="md-headline-medium" id="faq-title">Frequently asked questions</h2>
    </div>
    <div class="faq__list" data-reveal>
      ${items
        .map(
          (item, index) => `
        <details class="faq__item" ${index === 0 ? 'open' : ''}>
          <summary class="faq__question">
            <span class="md-title-large">${item.q}</span>
            <span class="faq__chevron" aria-hidden="true">${icon('chevronDown', { size: 20 })}</span>
          </summary>
          <div class="faq__answer">
            <p class="md-body-medium">${item.a}</p>
          </div>
        </details>`,
        )
        .join('')}
    </div>`;
  return section;
}
