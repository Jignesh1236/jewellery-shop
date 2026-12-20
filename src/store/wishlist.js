/**
 * Wishlist store — saved product ids, persisted to localStorage.
 */
import { getProduct } from '@/data/products.js';

const STORAGE_KEY = 'aurea.wishlist.v1';
const listeners = new Set();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw)
      ? [...new Set(raw.filter((id) => typeof id === 'string' && getProduct(id)))]
      : [];
  } catch {
    return [];
  }
}

let ids = load();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

function notify() {
  persist();
  const snapshot = [...ids];
  listeners.forEach((fn) => fn(snapshot));
}

export function onWishlistChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getWishlist() {
  return [...ids];
}

export function isWishlisted(id) {
  return ids.includes(id);
}

/** @returns {boolean} true if the product was added, false if it was removed */
export function toggleWishlist(id) {
  if (!getProduct(id)) return false;
  const added = !ids.includes(id);
  ids = added ? [...ids, id] : ids.filter((existing) => existing !== id);
  notify();
  return added;
}

export function removeFromWishlist(id) {
  if (!ids.includes(id)) return;
  ids = ids.filter((existing) => existing !== id);
  notify();
}

// Keep multiple open tabs in sync.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  ids = load();
  const snapshot = [...ids];
  listeners.forEach((fn) => fn(snapshot));
});
