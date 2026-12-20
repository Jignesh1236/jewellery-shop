import './product-tabs.css';
import { FAQS } from '@/data/products.js';

/**
 * Details / Specifications / Shipping & returns tabs (ARIA tabs pattern).
 * @param {object} product
 * @returns {HTMLElement}
 */
export function createProductTabs(product) {
  const root = document.createElement('section');
  root.className = 'product-tabs';
  root.setAttribute('aria-label', 'Piece information');

  const ship = FAQS.find((item) => item.q.includes('delivery'));
  const returns = FAQS.find((item) => item.q.includes('return'));
  const care = FAQS.find((item) => item.q.includes('gift'));

  const tabs = [
    {
      id: 'details',
      label: 'Details',
      html: `<p class="md-body-large product-tabs__lead">${product.description}</p>`,
    },
    {
      id: 'specs',
      label: 'Specifications',
      html: `
        <dl class="product-tabs__specs">
          ${product.specs.map(([term, value]) => `<div><dt class="md-label-medium">${term}</dt><dd class="md-body-medium">${value}</dd></div>`).join('')}
          <div><dt class="md-label-medium">Reference</dt><dd class="md-body-medium">${product.sku}</dd></div>
        </dl>`,
    },
    {
      id: 'shipping',
      label: 'Shipping &amp; returns',
      html: `
        <div class="product-tabs__stack">
          <p class="md-body-medium">${ship ? ship.a : ''}</p>
          <p class="md-body-medium">${returns ? returns.a : ''}</p>
          <p class="md-body-medium">${care ? care.a : ''}</p>
        </div>`,
    },
  ];

  root.innerHTML = `
    <div class="product-tabs__list" role="tablist" aria-label="Piece information">
      ${tabs
        .map(
          (tab, index) => `
        <button
          class="product-tabs__tab md-label-large"
          type="button"
          role="tab"
          id="tab-${tab.id}"
          aria-controls="panel-${tab.id}"
          aria-selected="${index === 0}"
          tabindex="${index === 0 ? '0' : '-1'}">${tab.label}</button>`,
        )
        .join('')}
    </div>
    ${tabs
      .map(
        (tab, index) => `
      <div
        class="product-tabs__panel"
        role="tabpanel"
        id="panel-${tab.id}"
        aria-labelledby="tab-${tab.id}"
        tabindex="0"
        ${index === 0 ? '' : 'hidden'}>${tab.html}</div>`,
      )
      .join('')}`;

  const buttons = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];

  function select(index, focus = false) {
    buttons.forEach((button, i) => {
      const active = i === index;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) buttons[index].focus();
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        select((index + 1) % buttons.length, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        select((index - 1 + buttons.length) % buttons.length, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        select(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        select(buttons.length - 1, true);
      }
    });
  });

  return root;
}
