import './search-overlay.css';
import { icon } from '@/lib/icons.js';
import { getProduct, PRODUCTS } from '@/data/products.js';
import { createModal } from '@pages/shared/components/modal/index.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import { addToCart } from '@/store/cart.js';
import { showToast } from '@pages/shared/components/toast/index.js';

const TRENDING = ['vera-solitaire-ring', 'perla-strand-necklace', 'dune-huggie-hoops', 'ariadne-pearl-bracelet'];

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

function resultTemplate(product) {
  const alt = esc(product.gallery?.[0]?.alt || product.name);
  return `
    <li class="search-result">
      <a class="search-result__main" href="/product/${esc(product.slug)}">
        <span class="search-result__thumb">
          <img src="${esc(product.image)}" alt="${alt}" width="52" height="52" loading="lazy" decoding="async" />
        </span>
        <span class="search-result__text">
          <span class="search-result__name md-title-small">${esc(product.name)}</span>
          <span class="search-result__meta md-body-small">${esc(product.categoryLabel)} · ${formatPrice(product.price)}</span>
        </span>
      </a>
      <button class="icon-btn icon-btn--sm search-result__add" type="button" data-add="${esc(product.id)}" aria-label="Add ${esc(product.name)} to bag">
        ${icon('plus', { size: 18 })}
      </button>
    </li>`;
}

/** Quick-search dialog (top sheet). @returns {{ open: () => void, close: () => void }} */
export function createSearchOverlay() {
  const content = document.createElement('div');
  content.className = 'search-panel';
  content.innerHTML = `
    <div class="search-panel__field">
      <span class="search-panel__icon">${icon('search', { size: 22 })}</span>
      <label class="visually-hidden" for="site-search-input">Search jewellery</label>
      <input
        class="search-panel__input md-body-large"
        id="site-search-input"
        type="search"
        placeholder="Search rings, pearls, diamonds…"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        enterkeyhint="search"
        data-autofocus />
      <button class="icon-btn icon-btn--sm search-panel__clear" type="button" data-clear aria-label="Clear search" hidden>
        ${icon('close', { size: 18 })}
      </button>
    </div>
    <p class="search-panel__status md-label-medium" data-status role="status" aria-live="polite"></p>
    <div class="search-panel__results" data-results></div>`;

  const modal = createModal({
    variant: 'top',
    label: 'Search jewellery',
    className: 'search-panel-modal',
    content,
    onClose: () => {
      input.value = '';
      render('');
    },
  });

  const input = content.querySelector('#site-search-input');
  const clearBtn = content.querySelector('[data-clear]');
  const statusEl = content.querySelector('[data-status]');
  const resultsEl = content.querySelector('[data-results]');

  function render(query) {
    const trimmed = query.trim();
    const q = trimmed.toLowerCase();
    let list;

    clearBtn.hidden = input.value.length === 0;

    if (!q) {
      list = TRENDING.map(getProduct).filter(Boolean);
      statusEl.textContent = 'Most loved pieces';
    } else {
      const tokens = q.split(/\s+/);
      list = PRODUCTS.filter((product) => {
        const haystack = `${product.name} ${product.categoryLabel} ${product.blurb} ${product.material} ${product.collection}`.toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      });
      statusEl.textContent = list.length
        ? `${list.length} result${list.length === 1 ? '' : 's'} for “${trimmed}”`
        : `No results for “${trimmed}”`;
    }

    if (list.length === 0) {
      resultsEl.innerHTML = `
        <div class="search-panel__empty">
          <span class="search-panel__empty-icon">${icon('search', { size: 24 })}</span>
          <p class="md-title-medium">No pieces found</p>
          <p class="md-body-medium">Try a different name, or browse categories like rings, necklaces, earrings or bracelets.</p>
        </div>`;
      return;
    }

    resultsEl.innerHTML = `<ul class="search-results">${list.map(resultTemplate).join('')}</ul>`;
  }

  input.addEventListener('input', () => render(input.value));

  clearBtn.addEventListener('click', () => {
    input.value = '';
    render('');
    input.focus();
  });

  resultsEl.addEventListener('click', (event) => {
    const addBtn = event.target.closest('[data-add]');
    if (addBtn) {
      const product = getProduct(addBtn.dataset.add);
      if (!product) return;
      addToCart(product.id, 1);
      showToast(`${product.name} added to your bag`);
      addBtn.classList.add('is-added');
      addBtn.innerHTML = icon('check', { size: 18 });
      addBtn.setAttribute('aria-label', `${product.name} added to bag`);
      setTimeout(() => {
        if (!addBtn.isConnected) return;
        addBtn.classList.remove('is-added');
        addBtn.innerHTML = icon('plus', { size: 18 });
        addBtn.setAttribute('aria-label', `Add ${product.name} to bag`);
      }, 1400);
      return;
    }
    if (event.target.closest('a[href]')) modal.close();
  });

  render('');

  return {
    open: () => modal.open(),
    close: () => modal.close(),
    modal,
  };
}
