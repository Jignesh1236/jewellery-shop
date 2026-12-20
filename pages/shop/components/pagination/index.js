import './pagination.css';
import { icon } from '@/lib/icons.js';

const ELLIPSIS = 'ellipsis';
const WINDOW_ALL = 7;

/** Page numbers with ellipses for long result sets; all numbers when totalPages <= 7. */
export function getPageItems(page, totalPages) {
  const total = Math.max(1, Math.floor(totalPages) || 1);
  const current = Math.min(Math.max(1, Math.floor(page) || 1), total);
  if (total <= WINDOW_ALL) return Array.from({ length: total }, (_, i) => i + 1);

  const wanted = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => wanted.add(n));
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((n) => wanted.add(n));

  const numbers = [...wanted].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const items = [];
  numbers.forEach((n, i) => {
    if (i > 0 && n - numbers[i - 1] > 1) items.push(ELLIPSIS);
    items.push(n);
  });
  return items;
}

/**
 * Result range summary + previous / numbered pages / next.
 * Numbered buttons re-render the results region via `onPage(nextPage)` (the page owns URL + scroll).
 *
 * @param {object} options
 * @param {number} [options.page] 1-based current page
 * @param {number} [options.pageSize]
 * @param {number} [options.total] total matching products
 * @param {(page: number) => void} [options.onPage]
 * @returns {HTMLElement}
 */
export function createPagination({
  page = 1,
  pageSize = 6,
  total = 0,
  onPage = () => {},
} = {}) {
  const count = Math.max(0, Math.floor(Number(total) || 0));
  const size = Math.max(1, Math.floor(Number(pageSize) || 6));
  const totalPages = Math.max(1, Math.ceil(count / size));
  const current = Math.min(Math.max(1, Math.floor(Number(page)) || 1), totalPages);

  const root = document.createElement('div');
  root.className = 'pagination';

  const start = count === 0 ? 0 : (current - 1) * size + 1;
  const end = Math.min(count, current * size);

  const range = document.createElement('p');
  range.className = 'pagination__range';
  if (count === 0) range.textContent = 'Showing 0 pieces';
  else if (count === 1) range.textContent = 'Showing 1 piece';
  else range.textContent = `Showing ${start}–${end} of ${count} pieces`;
  root.append(range);

  if (totalPages > 1) {
    const nav = document.createElement('nav');
    nav.className = 'pagination__nav';
    nav.setAttribute('aria-label', 'Pagination');

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'btn btn--outlined pagination__nav-btn';
    prev.setAttribute('aria-label', 'Previous page');
    prev.disabled = current <= 1;
    prev.innerHTML = `${icon('arrowLeft', { size: 18 })}<span class="pagination__nav-text">Prev</span>`;
    prev.addEventListener('click', () => {
      if (current > 1) onPage(current - 1);
    });

    const pages = document.createElement('ul');
    pages.className = 'pagination__pages';

    getPageItems(current, totalPages).forEach((item) => {
      const li = document.createElement('li');
      if (item === ELLIPSIS) {
        const dots = document.createElement('span');
        dots.className = 'pagination__ellipsis';
        dots.setAttribute('aria-hidden', 'true');
        dots.textContent = '…';
        li.append(dots);
      } else {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'pagination__page';
        button.textContent = String(item);
        if (item === current) {
          button.setAttribute('aria-current', 'page');
          button.setAttribute('aria-label', `Page ${item}`);
        } else {
          button.setAttribute('aria-label', `Go to page ${item}`);
          button.addEventListener('click', () => onPage(item));
        }
        li.append(button);
      }
      pages.append(li);
    });

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn btn--outlined pagination__nav-btn';
    next.setAttribute('aria-label', 'Next page');
    next.disabled = current >= totalPages;
    next.innerHTML = `<span class="pagination__nav-text">Next</span>${icon('arrowRight', { size: 18 })}`;
    next.addEventListener('click', () => {
      if (current < totalPages) onPage(current + 1);
    });

    nav.append(prev, pages, next);
    root.append(nav);
  }

  return root;
}
