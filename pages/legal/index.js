import './legal.css';
import { BRAND } from '@/data/products.js';

const UPDATED = '1 December 2026';

const DOCS = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy policy',
    lead: 'How Auréa collects, uses and protects your personal information — in plain language.',
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          `Auréa Fine Jewellery (“Auréa”, “we”, “us”) only asks for the information we need to fulfil your order, care for your pieces and — if you choose — send you occasional letters about new collections. This demo storefront keeps your bag, wishlist, theme choice and any demo order history in your own browser using local storage; nothing is sent to a server.`,
        ],
      },
      {
        heading: 'Information we collect',
        list: [
          'Order details: name, delivery and billing address, email address and telephone number.',
          'Order history: the pieces you have purchased, engraving requests and repair notes.',
          'Account preferences: saved addresses, wishlist items and marketing choices.',
          'Technical data: browser type, device type and pages visited, used only to keep the site secure and reliable.',
        ],
      },
      {
        heading: 'How we use it',
        list: [
          'To process, pack, insure and deliver your order, and to handle returns or resizing.',
          'To provide client care and respond to enquiries.',
          'To send newsletters and private previews where you have opted in — every email includes an unsubscribe link.',
          'To prevent fraud and meet our legal and tax obligations.',
        ],
      },
      {
        heading: 'Sharing and retention',
        paragraphs: [
          'We share information only with partners who help us run the maison — delivery couriers, insured shippers, payment processors and our email provider — under strict confidentiality terms. We never sell your personal information.',
          'Order records are kept for as long as required by tax and consumer-protection law. Newsletter data is kept until you unsubscribe.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          `Depending on where you live, you may request access to, correction of, or deletion of your personal information, object to certain processing, or ask for a portable copy. Contact us at ${BRAND.email} and we will respond within 30 days.`,
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'We use a small amount of browser storage to remember your theme, bag and wishlist. See our Cookie policy for details.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of service',
    lead: 'The terms that apply when you browse or order from the Auréa online boutique.',
    sections: [
      {
        heading: 'About these terms',
        paragraphs: [
          `These terms govern your use of the Auréa website and any order placed through it. By placing an order you agree to them. This is a demonstration storefront; products, prices and availability are fictional.`,
        ],
      },
      {
        heading: 'Orders and pricing',
        list: [
          'All prices are shown in US dollars and include applicable taxes where noted.',
          'An order is accepted when we send your order confirmation email. We may decline an order if an item is unavailable or a payment cannot be verified.',
          'Every piece is finished by hand; small natural variations in pearls, gemstones and hand-polished gold are part of its character, not a defect.',
          'We reserve the right to correct pricing errors before dispatch and will always contact you first.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'We accept major credit cards, debit cards and digital wallets. Your card is charged when your order is confirmed. This demo does not process real payments: card details entered at checkout are validated in the browser and never stored or transmitted.',
        ],
      },
      {
        heading: 'Shipping, returns and warranty',
        list: [
          'In-stock pieces leave our atelier within 1–2 business days; made-to-order pieces are dispatched within 10 business days.',
          'Orders over $250 ship complimentary. Express delivery is available at checkout.',
          'Unworn pieces may be returned or exchanged within 30 days of delivery in their original packaging. Made-to-order rings can be exchanged for another size.',
          'Every piece is covered by our two-year craftsmanship warranty against manufacturing faults.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The Auréa name, designs, photography, text and this website are protected by copyright and trademark law. You may not reproduce them without our written permission.',
        ],
      },
      {
        heading: 'Liability and governing law',
        paragraphs: [
          'Nothing in these terms limits rights you have under mandatory consumer law. Otherwise, our liability for any order is limited to the price paid for the piece concerned. These terms are governed by the laws of New York, without affecting your local consumer protections.',
        ],
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal',
    title: 'Cookie policy',
    lead: 'What we store in your browser, why, and how to stay in control.',
    sections: [
      {
        heading: 'A light touch',
        paragraphs: [
          'Auréa does not run advertising trackers. We use strictly necessary browser storage so the boutique works smoothly — your bag, wishlist, theme and any demo order history stay on your device.',
        ],
      },
      {
        heading: 'What we store',
        list: [
          'Theme preference (auréa.theme) — remembers whether you prefer light or dark.',
          'Bag (aurea.cart.v1) — keeps your selected pieces between visits.',
          'Wishlist (aurea.wishlist.v1) — remembers your saved pieces.',
          'Newsletter and promo state (aurea.newsletter, aurea.promo.*) — remembers your subscription and countdown dismissal.',
          'Demo account and orders (aurea.user, aurea.orders, aurea.last-order) — samples the account area; sessionStorage holds the current order confirmation and applied code.',
        ],
      },
      {
        heading: 'Managing storage',
        paragraphs: [
          'You can clear this data at any time from your browser settings. Clearing it will empty your bag and wishlist on this device. Because we do not use optional analytics or advertising cookies, there is no consent banner to dismiss.',
        ],
      },
      {
        heading: 'More information',
        paragraphs: [
          `Questions about privacy or cookies? Write to ${BRAND.email} and our client care team will be glad to help.`,
        ],
      },
    ],
  },
};

/**
 * Legal document page (privacy, terms, cookies).
 * @param {{ params?: { doc?: string }, doc?: string }} ctx
 * @returns {HTMLElement}
 */
export function renderLegalPage({ params = {}, doc: directDoc } = {}) {
  const doc = params.doc || directDoc || 'privacy';
  const content = DOCS[doc] || DOCS.privacy;
  const root = document.createElement('div');
  root.className = 'page page--legal legal-page';

  const article = document.createElement('article');
  article.className = 'legal';
  article.innerHTML = `
    <header class="page-hero">
      <div class="container container--narrow">
        <p class="eyebrow">${content.eyebrow}</p>
        <h1 class="md-display-medium page-hero__title">${content.title}</h1>
        <p class="md-body-large page-hero__lead">${content.lead}</p>
        <p class="legal__updated md-body-small">
          Last updated ${UPDATED} · ${BRAND.name} Fine Jewellery
        </p>
      </div>
    </header>
    <div class="container container--narrow legal__body">
      ${content.sections
        .map(
          (section, index) => `
        <section class="legal__section" ${index === 0 ? 'data-reveal' : ''}>
          <h2 class="md-headline-small legal__heading">${section.heading}</h2>
          ${(section.paragraphs || [])
            .map((text) => `<p class="md-body-large legal__text">${text}</p>`)
            .join('')}
          ${
            section.list
              ? `<ul class="legal__list">${section.list
                  .map((item) => `<li class="md-body-large">${item}</li>`)
                  .join('')}</ul>`
              : ''
          }
        </section>`,
        )
        .join('')}
      <aside class="legal__aside card-surface" data-reveal>
        <p class="eyebrow">Questions?</p>
        <p class="md-body-medium">
          Our client care team is here Monday to Saturday, 9am–6pm ET.
        </p>
        <a class="text-link" href="/contact">Contact client care</a>
      </aside>
      <nav class="legal__related" aria-label="Legal documents">
        ${Object.entries(DOCS)
          .map(
            ([key, item]) =>
              `<a href="/${key}" ${key === doc ? 'aria-current="page"' : ''}>${item.title}</a>`,
          )
          .join('')}
      </nav>
    </div>`;

  root.append(article);
  return root;
}
