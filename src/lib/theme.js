/**
 * Theme controller — light/dark via <html data-theme="...">.
 * Precedence: saved choice > prefers-color-scheme. Persists to localStorage.
 */

const STORAGE_KEY = 'aurea.theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set();

const THEME_COLORS = { light: '#fdf9fa', dark: '#150f11' };

function getSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function apply(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[next]);
  listeners.forEach((fn) => fn(next));
}

export function initTheme() {
  const current = document.documentElement.dataset.theme;
  apply(current === 'dark' ? 'dark' : 'light');
  media.addEventListener('change', (event) => {
    if (!getSaved()) apply(event.matches ? 'dark' : 'light');
  });
}

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable — theme still applies for this session */
  }
  apply(theme);
}

export function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

export function onThemeChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
