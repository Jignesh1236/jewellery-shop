/**
 * Cart store — single source of truth for cart items.
 * Persists to localStorage, notifies subscribers, syncs across tabs.
 */
import { getProduct } from '@/data/products.js';

const STORAGE_KEY = 'lumen.cart.v1';
const MAX_QTY = 99;
const listeners = new Set();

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
    .map((item) => ({ id: item.id, qty: Math.min(MAX_QTY, Math.floor(item.qty)) }));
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

/** @param {(cart: Array<{product: object, qty: number}>) => void} fn */
export function onCartChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Cart lines joined with product data. */
export function getCart() {
  return items.map(({ id, qty }) => ({ product: getProduct(id), qty }));
}

export function getCartCount() {
  return items.reduce((total, item) => total + item.qty, 0);
}

export function getCartSubtotal() {
  return getCart().reduce((total, { product, qty }) => total + product.price * qty, 0);
}

export function addToCart(id, qty = 1) {
  if (!getProduct(id)) return;
  const amount = Math.max(1, Math.min(MAX_QTY, Math.floor(qty)));
  const existing = items.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + amount);
  } else {
    items.push({ id, qty: amount });
  }
  notify();
}

export function setQty(id, qty) {
  const next = Math.floor(qty);
  if (!Number.isFinite(next)) return;
  if (next <= 0) {
    removeFromCart(id);
    return;
  }
  const existing = items.find((item) => item.id === id);
  if (!existing) return;
  existing.qty = Math.min(MAX_QTY, next);
  notify();
}

export function removeFromCart(id) {
  const before = items.length;
  items = items.filter((item) => item.id !== id);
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
