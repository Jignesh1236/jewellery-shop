/**
 * Cart store — single source of truth for cart lines.
 * A line is identified by product id + chosen option (e.g. ring size).
 * Persists to localStorage, notifies subscribers, syncs across tabs.
 */
import { getProduct } from '@/data/products.js';

const STORAGE_KEY = 'aurea.cart.v1';
const MAX_QTY = 99;
const listeners = new Set();

/** Stable line key for a product + option pair. */
export function lineKey(id, option = '') {
  return option ? `${id}::${option}` : id;
}

function sanitize(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        Number.isFinite(item.qty) &&
        item.qty > 0 &&
        getProduct(item.id),
    )
    .map((item) => ({
      id: item.id,
      qty: Math.min(MAX_QTY, Math.floor(item.qty)),
      option: typeof item.option === 'string' ? item.option : '',
    }));
}

function load() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  } catch {
    return [];
  }
}

let items = load();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable — cart still works for this session */
  }
}

function notify() {
  persist();
  const snapshot = getCart();
  listeners.forEach((fn) => fn(snapshot));
}

/**
 * Subscribe to cart changes.
 * @param {(lines: Array<{key: string, product: object, qty: number, option: string}>) => void} fn
 */
export function onCartChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Cart lines joined with product data. */
export function getCart() {
  return items.map(({ id, qty, option }) => ({
    key: lineKey(id, option),
    product: getProduct(id),
    qty,
    option,
  }));
}

export function getCartCount() {
  return items.reduce((total, item) => total + item.qty, 0);
}

export function getCartSubtotal() {
  return getCart().reduce((total, { product, qty }) => total + product.price * qty, 0);
}

/** Add a product (optionally with a chosen variant such as a ring size). */
export function addToCart(id, qty = 1, option = '') {
  if (!getProduct(id)) return;
  const amount = Math.max(1, Math.min(MAX_QTY, Math.floor(qty)));
  const cleanOption = typeof option === 'string' ? option.trim() : '';
  const existing = items.find((item) => item.id === id && item.option === cleanOption);
  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + amount);
  } else {
    items.push({ id, qty: amount, option: cleanOption });
  }
  notify();
}

/** Update quantity for a cart line (key from getCart(); product id also accepted). */
export function setQty(key, qty) {
  const next = Math.floor(qty);
  if (!Number.isFinite(next)) return;
  if (next <= 0) {
    removeFromCart(key);
    return;
  }
  const existing = items.find((item) => lineKey(item.id, item.option) === key) ??
    items.find((item) => item.id === key);
  if (!existing) return;
  existing.qty = Math.min(MAX_QTY, next);
  notify();
}

/** Remove a cart line (key from getCart(); product id also accepted). */
export function removeFromCart(key) {
  const before = items.length;
  items = items.filter(
    (item) => lineKey(item.id, item.option) !== key && item.id !== key,
  );
  if (items.length !== before) notify();
}

export function clearCart() {
  if (items.length === 0) return;
  items = [];
  notify();
}

// Keep multiple open tabs in sync.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  items = load();
  const snapshot = getCart();
  listeners.forEach((fn) => fn(snapshot));
});
