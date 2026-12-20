import './site-footer.css';
import { brandMark, icon } from '@/lib/icons.js';

const COLUMNS = [
  {
    id: 'shop',
    title: 'Shop',
    links: [
      { label: 'All jewellery', href: '/shop' },
      { label: 'Rings', href: '/shop?category=rings' },
      { label: 'Necklaces', href: '/shop?category=necklaces' },
      { label: 'Earrings', href: '/shop?category=earrings' },
      { label: 'Bracelets', href: '/shop?category=bracelets' },
    ],
  },
  {
    id: 'care',
    title: 'Client care',
    links: [
      { label: 'Contact us', href: '/contact' },
      { label: 'FAQs', href: '/contact#faq' },
      { label: 'Shipping & returns', href: '/contact#shipping' },
      { label: 'Track your order', href: '/account' },
    ],
  },
  {
    id: 'maison',
    title: 'The maison',
    links: [
      { label: 'Our story', href: '/about' },
      { label: 'Our craft', href: '/about#craft' },
      { label: 'Wishlist', href: '/wishlist' },
      { label: 'Sign in', href: '/login' },
    ],
  },
];

const SOCIALS = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { name: 'Pinterest', icon: 'pinterest', href: 'https://www.pinterest.com/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
];

const PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'];

/** Global site footer. @returns {HTMLElement} */
export function createSiteFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <a class="brand" href="/" aria-label="Auréa — home">
            ${brandMark(true)}
          </a>
          <p class="site-footer__tagline md-body-medium">
            Fine jewellery in recycled 18k gold, hand-matched pearls and lab-grown
            diamonds — made in small batches, made to be kept.
          </p>
          <ul class="site-footer__social" aria-label="Social media">
            ${SOCIALS.map(
              (social) => `
              <li>
                <a class="icon-btn" href="${social.href}" target="_blank" rel="noopener noreferrer" aria-label="Auréa on ${social.name}">
                  ${icon(social.icon, { size: 20 })}
                </a>
              </li>`,
            ).join('')}
          </ul>
        </div>

        ${COLUMNS.map(
          (column) => `
          <nav class="site-footer__col" aria-labelledby="footer-${column.id}">
            <h2 class="site-footer__heading md-label-large" id="footer-${column.id}">${column.title}</h2>
            <ul class="site-footer__links">
              ${column.links
                .map(
                  (link) =>
                    `<li><a class="site-footer__link md-body-medium" href="${link.href}">${link.label}</a></li>`,
                )
                .join('')}
            </ul>
          </nav>`,
        ).join('')}
      </div>

      <div class="site-footer__bottom">
        <p class="site-footer__copy md-body-small">© 2026 Auréa Fine Jewellery. All rights reserved.</p>
        <ul class="site-footer__legal" aria-label="Legal">
          <li><a class="site-footer__legal-link md-body-small" href="/privacy">Privacy</a></li>
          <li><a class="site-footer__legal-link md-body-small" href="/terms">Terms</a></li>
          <li><a class="site-footer__legal-link md-body-small" href="/cookies">Cookies</a></li>
        </ul>
        <ul class="site-footer__pay" aria-label="Accepted payment methods">
          ${PAYMENTS.map((label) => `<li class="site-footer__pay-chip md-label-small">${label}</li>`).join('')}
        </ul>
      </div>
    </div>`;

  return footer;
}
