/**
 * Base-path helpers — keeps the app working both at `/` (local dev) and at a
 * sub-path such as `/jewellery-shop/` (GitHub Pages project site).
 */
const raw = import.meta.env.BASE_URL || '/';

/** App base without a trailing slash: '' in dev, '/jewellery-shop' on Pages. */
export const BASE = raw === '/' ? '' : raw.replace(/\/$/, '');

/** Turn an app-internal path (`/shop`) into a browser path (`/jewellery-shop/shop`). */
export function withBase(path = '/') {
  if (!path.startsWith('/')) return path;
  if (!BASE) return path;
  return path === '/' ? `${BASE}/` : `${BASE}${path}`;
}

/** Turn a browser pathname back into an app pathname. */
export function stripBase(pathname = '/') {
  const value = pathname || '/';
  if (!BASE) return value;
  if (value === BASE) return '/';
  if (value.startsWith(`${BASE}/`)) return value.slice(BASE.length) || '/';
  return value;
}

/** Prefix a public asset path (`/images/a.webp`) with the app base. */
export function asset(path = '') {
  return path && path.startsWith('/') ? withBase(path) : path;
}
