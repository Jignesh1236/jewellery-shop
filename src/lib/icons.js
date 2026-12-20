/**
 * Inline SVG icon set — one consistent stroke style (24px grid, 1.8 stroke).
 * Decorative by default (aria-hidden). Icon-only buttons must carry aria-label.
 */

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  bag: '<path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
  heart:
    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash:
    '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M10 11v5M14 11v5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  truck:
    '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/>',
  returns:
    '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 4v4h-4"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 20v-4h4"/>',
  shield:
    '<path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.4 4.5-5 8-5s6.4 1.6 8 5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  phone:
    '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>',
  pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  gift: '<rect x="4" y="8" width="16" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8c-1.5-3.5-5.5-4-5.5-1.5C6.5 8 9 8 12 8Zm0 0c1.5-3.5 5.5-4 5.5-1.5C17.5 8 15 8 12 8Z"/>',
  sparkle:
    '<path d="M12 3c1 5.4 3.6 8 9 9-5.4 1-8 3.6-9 9-1-5.4-3.6-8-9-9 5.4-1 8-3.6 9-9Z"/>',
  gem: '<path d="M7 4h10l4 5-9 11L3 9l4-5Z"/><path d="M3 9h18M9 4l-2 5 5 11 5-11-2-5"/>',
  ring: '<circle cx="12" cy="14.5" r="6"/><path d="m9 6.5 3-3 3 3-3 3.2-3-3.2Z"/>',
  necklace:
    '<path d="M5 3.5c0 5.2 2.4 9.3 7 10.8 4.6-1.5 7-5.6 7-10.8"/><path d="M12 14.3v2.2"/><path d="M12 16.5c1.3 0 2.3 1.2 2.3 2.5S13.3 22 12 22s-2.3-1.7-2.3-3 1-2.5 2.3-2.5Z"/>',
  earrings:
    '<path d="M8 4a4 4 0 0 1 4 4c0 2-1.5 3.4-1.5 5.5V15"/><path d="M10.5 17.2 8 22l-2.5-4.8L8 15l2.5 2.2Z"/><path d="M16 4a4 4 0 0 1 4 4c0 2-1.5 3.4-1.5 5.5V15"/><path d="M18.5 17.2 16 22l-2.5-4.8L16 15l2.5 2.2Z"/>',
  bracelet:
    '<ellipse cx="12" cy="12" rx="8.5" ry="6.5" transform="rotate(-24 12 12)"/><path d="M15.5 4.8 16.8 7M5.5 15.6l-1 2.4"/><circle cx="16.2" cy="7.6" r="1.6"/>',
  ruler: '<rect x="3" y="8" width="18" height="8" rx="1.5" transform="rotate(-8 12 12)"/><path d="m7.5 8.6.5 2.4M11 8l.5 3M14.5 7.5l.5 2.4M18 7l.5 2.6"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4M11 8.5v5M8.5 11h5"/>',
  package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  creditCard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  leaf: '<path d="M20 4c-9 0-15 4.5-15 11 0 2 .6 3.6 1.6 5C13 20 20 14 20 4Z"/><path d="M4.5 20c2-6 6-9.5 11-12"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/>',
  pinterest:
    '<circle cx="12" cy="12" r="9"/><path d="M10 18.5c.6-2.3 1.3-4.8 1.8-7.2M8.6 10.4c0-2.2 1.7-4 4-4 2.2 0 3.6 1.4 3.6 3.4 0 2.4-1.4 4.3-3.3 4.3-1 0-1.8-.8-1.5-1.8"/>',
  facebook:
    '<path d="M14.5 8.5H17V5h-2.5A4.5 4.5 0 0 0 10 9.5V12H7.5v3.5H10V21h3.5v-5.5h2.6l.4-3.5h-3V9.8c0-.8.4-1.3 1-1.3Z"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  youtube:
    '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
};

/**
 * @param {keyof typeof ICONS} name
 * @param {{ size?: number, className?: string }} [options]
 * @returns {string} SVG markup
 */
export function icon(name, { size = 20, className = '' } = {}) {
  const body = ICONS[name] ?? '';
  const cls = className ? `icon ${className}` : 'icon';
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** Brand emblem + wordmark used by header, footer and drawers. */
export function brandMark(showName = true) {
  return `
    <svg class="brand__mark" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" focusable="false">
      <circle cx="17" cy="17" r="16" fill="var(--md-sys-color-primary)"/>
      <circle cx="17" cy="17" r="12.5" fill="none" stroke="var(--md-sys-color-on-primary)" stroke-opacity="0.55" stroke-width="0.9"/>
      <path d="M17 8.5c1 4 2.8 5.8 6.8 6.8-4 1-5.8 2.8-6.8 6.8-1-4-2.8-5.8-6.8-6.8 4-1 5.8-2.8 6.8-6.8Z" fill="var(--md-sys-color-on-primary)"/>
    </svg>
    ${showName ? '<span class="brand__name">Auréa</span>' : ''}`;
}
