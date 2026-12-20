import './contact.css';
import { icon } from '@/lib/icons.js';
import { SHIPPING_SUMMARY } from '@/data/products.js';
import { createContactInfo } from './components/contact-info/index.js';
import { createContactForm } from './components/contact-form/index.js';
import { createFaqAccordion } from './components/faq-accordion/index.js';

/**
 * Contact & client care page. Anchors: #shipping, #faq.
 * @returns {HTMLElement}
 */
export function renderContactPage() {
  const root = document.createElement('div');
  root.className = 'page page--contact contact-page';

  const hero = document.createElement('header');
  hero.className = 'page-hero';
  hero.innerHTML = `
    <div class="container">
      <p class="eyebrow">Client care</p>
      <h1 class="md-display-medium page-hero__title">We’d love to hear from you.</h1>
      <p class="md-body-large page-hero__lead">
        Questions about a piece, a ring size or an order on its way? Write to us, call the atelier,
        or browse the answers below.
      </p>
    </div>`;

  const main = document.createElement('div');
  main.className = 'container contact-page__main';
  const grid = document.createElement('div');
  grid.className = 'contact-page__grid';
  grid.append(createContactForm(), createContactInfo());
  main.append(grid);

  const shipping = document.createElement('section');
  shipping.className = 'contact-shipping';
  shipping.id = 'shipping';
  shipping.setAttribute('aria-labelledby', 'shipping-title');
  shipping.innerHTML = `
    <div class="contact-shipping__head" data-reveal>
      <p class="eyebrow">Shipping & returns</p>
      <h2 class="md-headline-medium" id="shipping-title">From our atelier to your door</h2>
    </div>
    <ul class="contact-shipping__cards">
      ${SHIPPING_SUMMARY.map(
        (item, index) => `
        <li class="contact-shipping__card card-surface" data-reveal data-reveal-delay="${index}">
          <span class="contact-shipping__icon" aria-hidden="true">${icon(item.icon, { size: 22 })}</span>
          <h3 class="md-title-large">${item.label}</h3>
        </li>`,
      ).join('')}
    </ul>
    <div class="contact-shipping__copy" data-reveal>
      <p class="md-body-large">
        In-stock pieces leave our New York atelier within 1–2 business days; made-to-order rings
        are dispatched within 10 business days. Standard delivery takes 3–5 business days and
        express arrives in 1–2. Orders over $250 ship complimentary, fully insured and requiring a
        signature.
      </p>
      <p class="md-body-large">
        Changed your mind? Unworn pieces can be returned or exchanged within 30 days of delivery in
        their original packaging. Made-to-order rings can be exchanged for another size, and
        complimentary resizing is available within 60 days.
      </p>
    </div>`;

  main.append(shipping, createFaqAccordion());
  root.append(hero, main);
  return root;
}
