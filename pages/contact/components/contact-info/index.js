import './contact-info.css';
import { icon } from '@/lib/icons.js';
import { BRAND } from '@/data/products.js';

/**
 * Client care contact details — email, telephone, atelier address and hours.
 * @returns {HTMLElement}
 */
export function createContactInfo() {
  const root = document.createElement('aside');
  root.className = 'contact-info card-surface';
  root.setAttribute('aria-labelledby', 'contact-info-title');
  root.innerHTML = `
    <p class="eyebrow">Client care</p>
    <h2 class="md-headline-small contact-info__title" id="contact-info-title">We’re here to help</h2>
    <p class="md-body-medium contact-info__lead">
      Real people, not bots. Our care team answers every note within one business day.
    </p>

    <ul class="contact-info__list">
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${icon('mail', { size: 20 })}</span>
        <div>
          <p class="md-label-medium contact-info__label">Email</p>
          <a class="contact-info__value" href="mailto:${BRAND.email}">${BRAND.email}</a>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${icon('phone', { size: 20 })}</span>
        <div>
          <p class="md-label-medium contact-info__label">Telephone</p>
          <a class="contact-info__value" href="tel:+12125550148">${BRAND.phone}</a>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${icon('pin', { size: 20 })}</span>
        <div>
          <p class="md-label-medium contact-info__label">The atelier</p>
          <p class="contact-info__value">${BRAND.address}</p>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${icon('clock', { size: 20 })}</span>
        <div>
          <p class="md-label-medium contact-info__label">Hours</p>
          <p class="contact-info__value">Monday – Saturday, 9am – 6pm ET</p>
        </div>
      </li>
    </ul>

    <p class="contact-info__note md-body-small">
      Visiting the atelier is by appointment — private viewings and ring fittings take about 45 minutes.
    </p>`;
  return root;
}
