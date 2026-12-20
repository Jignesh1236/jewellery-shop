import './product-gallery.css';
import { icon } from '@/lib/icons.js';

/**
 * Product gallery — main photograph + thumbnail strip with keyboard support.
 * @param {{ gallery: Array<{ src: string, alt: string }>, name: string }} options
 * @returns {HTMLElement}
 */
export function createProductGallery({ gallery = [], name = '' } = {}) {
  const root = document.createElement('div');
  root.className = 'product-gallery';

  let index = 0;

  root.innerHTML = `
    <div class="product-gallery__stage">
      <img class="product-gallery__img" data-main src="" alt="" width="1000" height="1250" fetchpriority="high" decoding="async" />
      <span class="badge badge--gold product-gallery__badge" data-badge hidden></span>
      ${gallery.length > 1 ? `
      <div class="product-gallery__nav">
        <button class="icon-btn icon-btn--bordered" type="button" data-prev aria-label="Previous image">
          ${icon('arrowLeft', { size: 20 })}
        </button>
        <button class="icon-btn icon-btn--bordered" type="button" data-next aria-label="Next image">
          ${icon('arrowRight', { size: 20 })}
        </button>
      </div>` : ''}
    </div>
    ${gallery.length > 1 ? `
    <div class="product-gallery__thumbs" role="group" aria-label="${name} images" data-thumbs></div>
    <p class="visually-hidden" aria-live="polite" data-live></p>` : ''}`;

  const main = root.querySelector('[data-main]');
  const live = root.querySelector('[data-live]');
  const thumbsEl = root.querySelector('[data-thumbs]');

  function paint() {
    const item = gallery[index] || { src: '', alt: name };
    main.src = item.src;
    main.alt = item.alt;
    if (live) live.textContent = `Image ${index + 1} of ${gallery.length}: ${item.alt}`;
    thumbsEl?.querySelectorAll('button').forEach((button, i) => {
      button.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function show(next, focusThumb = false) {
    index = (next + gallery.length) % gallery.length;
    paint();
    if (focusThumb) thumbsEl?.querySelectorAll('button')[index]?.focus();
  }

  if (gallery.length > 1) {
    gallery.forEach((item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'product-gallery__thumb';
      button.setAttribute('aria-label', `Show image ${i + 1}: ${item.alt}`);
      button.innerHTML = `<img src="${item.src}" alt="" width="96" height="96" loading="lazy" decoding="async" />`;
      button.addEventListener('click', () => show(i));
      thumbsEl.append(button);
    });

    root.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    root.querySelector('[data-next]').addEventListener('click', () => show(index + 1));

    thumbsEl.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        show(index + 1, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        show(index - 1, true);
      }
    });
  }

  paint();
  return root;
}
