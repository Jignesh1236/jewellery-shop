import './breadcrumbs.css';
import { icon } from '@/lib/icons.js';

const CHEVRON = icon('chevronRight', { size: 14 });

/**
 * Breadcrumb trail.
 *
 * @param {Array<{ label: string, href?: string }>} items
 *   Ordered trail, e.g. `[{ label: 'Home', href: '/' }, { label: 'Rings', href: '/shop?category=rings' }, { label: 'Vera Solitaire Ring' }]`.
 *   The last item is always rendered as the current page (no link, `aria-current="page"`),
 *   even if an `href` was supplied. Any earlier item without an `href` renders as plain text.
 * @returns {HTMLElement} `<nav class="breadcrumbs" aria-label="Breadcrumb">`
 */
export function createBreadcrumbs(items = []) {
  const list = (Array.isArray(items) ? items : []).filter(
    (item) => item && typeof item.label === 'string' && item.label.trim() !== '',
  );

  const nav = document.createElement('nav');
  nav.className = 'breadcrumbs';
  nav.setAttribute('aria-label', 'Breadcrumb');

  if (list.length === 0) return nav;

  const ol = document.createElement('ol');
  ol.className = 'breadcrumbs__list';

  list.forEach((item, index) => {
    const isLast = index === list.length - 1;

    const li = document.createElement('li');
    li.className = 'breadcrumbs__item';

    if (isLast) {
      const current = document.createElement('span');
      current.className = 'breadcrumbs__current';
      current.setAttribute('aria-current', 'page');
      current.textContent = item.label;
      li.append(current);
    } else if (item.href) {
      const link = document.createElement('a');
      link.className = 'breadcrumbs__link';
      link.href = item.href;
      link.textContent = item.label;
      li.append(link);
    } else {
      const text = document.createElement('span');
      text.className = 'breadcrumbs__text';
      text.textContent = item.label;
      li.append(text);
    }

    ol.append(li);

    if (!isLast) {
      const sep = document.createElement('li');
      sep.className = 'breadcrumbs__sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.innerHTML = CHEVRON;
      ol.append(sep);
    }
  });

  nav.append(ol);
  return nav;
}
