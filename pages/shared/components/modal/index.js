import './modal.css';
import { icon } from '@/lib/icons.js';

/**
 * Generic dialog primitive: scrim, focus trap, Esc close, scroll lock,
 * focus restore. Used as the base for drawers, sheets and overlays.
 * Dispatches `aurea:modal-opened` on `document` each time it opens.
 *
 * @param {object} options
 * @param {'center'|'left'|'right'|'top'} [options.variant]
 * @param {string} [options.className] extra class on the panel
 * @param {string} [options.labelledBy] id of the dialog title element
 * @param {string} [options.label] aria-label when no visible title exists
 * @param {Node|string} [options.content]
 * @param {() => void} [options.onClose]
 */
export function createModal({
  variant = 'center',
  className = '',
  labelledBy,
  label,
  content,
  onClose,
} = {}) {
  const root = document.createElement('div');
  root.className = `modal modal--${variant}`;
  root.hidden = true;

  const panel = document.createElement('div');
  panel.className = `modal__panel ${className}`.trim();
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.tabIndex = -1;
  if (labelledBy) panel.setAttribute('aria-labelledby', labelledBy);
  else if (label) panel.setAttribute('aria-label', label);

  const scrim = document.createElement('div');
  scrim.className = 'modal__scrim';
  scrim.dataset.modalClose = '';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'icon-btn modal__close';
  closeBtn.setAttribute('aria-label', 'Close dialog');
  closeBtn.dataset.modalClose = '';
  closeBtn.innerHTML = icon('close', { size: 22 });

  const contentEl = document.createElement('div');
  contentEl.className = 'modal__content';
  if (content) contentEl.append(content);

  panel.append(closeBtn, contentEl);
  root.append(scrim, panel);
  document.body.append(root);

  let isOpen = false;
  let lastFocus = null;
  let closeTimer = null;
  let openCount = 0;

  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function getFocusable() {
    return [...panel.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.getClientRects().length > 0 && !el.hasAttribute('inert'),
    );
  }

  function onKeydown(event) {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab') return;

    const items = getFocusable();
    if (items.length === 0) {
      event.preventDefault();
      panel.focus({ preventScroll: true });
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || active === panel || !panel.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !panel.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function onRootClick(event) {
    if (event.target.closest('[data-modal-close]')) close();
  }

  function open() {
    if (isOpen) return;
    clearTimeout(closeTimer);
    isOpen = true;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    root.hidden = false;
    void root.offsetWidth; // commit the closed state so the enter transition plays
    root.classList.add('is-open');

    openCount = (openCount || 0) + 1;
    document.documentElement.classList.add('modal-open');
    document.addEventListener('keydown', onKeydown, true);
    document.dispatchEvent(new CustomEvent('aurea:modal-opened'));

    const target =
      panel.querySelector('[data-autofocus]') || getFocusable()[0] || panel;
    requestAnimationFrame(() => {
      if (isOpen) target.focus({ preventScroll: true });
    });
  }

  function close({ restoreFocus = true } = {}) {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-open');
    document.removeEventListener('keydown', onKeydown, true);

    openCount = Math.max(0, openCount - 1);
    if (openCount === 0) document.documentElement.classList.remove('modal-open');

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!isOpen) root.hidden = true;
    }, reduce ? 0 : 260);

    if (restoreFocus && lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
    if (typeof onClose === 'function') onClose();
  }

  root.addEventListener('click', onRootClick);

  return {
    root,
    panel,
    content: contentEl,
    open,
    close,
    get isOpen() {
      return isOpen;
    },
    setContent(node) {
      contentEl.replaceChildren(node);
    },
    destroy() {
      close({ restoreFocus: false });
      clearTimeout(closeTimer);
      root.removeEventListener('click', onRootClick);
      root.remove();
    },
  };
}
