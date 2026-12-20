import './site-footer.css';
import { brandMark, icon } from '@/lib/icons.js';

const COLUMNS = [
  {
    id: 'shop',
    title: 'Shop',
    links: [
      { label: 'All products', href: '/shop' },
      { label: 'Audio', href: '/shop?category=audio' },
      { label: 'Wearables', href: '/shop?category=wearables' },
      { label: 'Home', href: '/shop?category=home' },
      { label: 'Accessories', href: '/shop?category=accessories' },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    links: [
      { label: 'Contact us', href: '/contact' },
      { label: 'Shipping & returns', href: '/contact#shipping' },
      { label: 'FAQs', href: '/contact#faq' },
      { label: 'Track your order', href: '/account' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Our story', href: '/about#story' },
      { label: 'Careers', href: '/about#team' },
      { label: 'Store locator', href: '/contact' },
    ],
  },
];

const SOCIALS = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { name: 'X', icon: 'x', href: 'https://x.com/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
];

const PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'PayPal', 'UPI'];

/** Global site footer. @returns {HTMLElement} */
export function createSiteFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <a class="brand" href="/" aria-label="Lumen — home">
            ${brandMark(true)}
          </a>
          <p class="site-footer__tagline md-body-medium">
            Thoughtfully designed everyday essentials for your home, desk and
            everywhere in between.
          </p>
          <ul class="site-footer__social" aria-label="Social media">
            ${SOCIALS.map(
              (social) => `
              <li>
                <a class="icon-btn" href="${social.href}" target="_blank" rel="noopener noreferrer" aria-label="Lumen on ${social.name}">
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
        <p class="site-footer__copy md-body-small">© 2026 Lumen Goods Co. All rights reserved.</p>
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
