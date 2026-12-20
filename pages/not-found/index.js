import { createNotFoundMessage } from './components/not-found-message/index.js';

/**
 * 404 page — rendered for unknown routes and missing products.
 * @returns {HTMLElement}
 */
export function renderNotFoundPage() {
  return createNotFoundMessage();
}
