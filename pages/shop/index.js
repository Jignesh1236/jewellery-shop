import './shop.css';
import { icon } from '@/lib/icons.js';
import { PRODUCTS, CATEGORIES, getCategory } from '@/data/products.js';
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';
import { createModal } from '@pages/shared/components/modal/index.js';
import { createCategoryHeader } from './components/category-header/index.js';
import {
  createFilterSidebar,
  PRICE_RANGES,
  RATING_FILTERS,
} from './components/filter-sidebar/index.js';
import { createActiveFilters } from './components/active-filters/index.js';
import { createSortSelect, DEFAULT_SORT, isSortValue } from './components/sort-select/index.js';
import { createProductGrid } from './components/product-grid/index.js';
import { createPagination } from './components/pagination/index.js';

const PAGE_SIZE = 6;

function parseState(query) {
  const category = query.get('category');
  const price = query.get('price');
  const rating = query.get('rating');
  return {
    category: getCategory(category) ? category : null,
    price: PRICE_RANGES.some((range) => range.id === price) ? price : null,
    rating: RATING_FILTERS.some((item) => item.id === rating) ? rating : null,
    stock: query.get('stock') === '1',
    sort: isSortValue(query.get('sort')) ? query.get('sort') : DEFAULT_SORT,
    sale: query.get('sale') === '1',
    page: Math.max(1, Math.floor(Number(query.get('page')) || 1)),
  };
}

function matches(product, state, { ignore = null } = {}) {
  if (!ignore?.includes('category') && state.category && product.category !== state.category) return false;
  if (!ignore?.includes('price') && state.price) {
    const range = PRICE_RANGES.find((item) => item.id === state.price);
    if (range && !(product.price >= range.min && product.price < range.max)) return false;
  }
  if (!ignore?.includes('rating') && state.rating && product.rating < Number(state.rating)) return false;
  if (!ignore?.includes('stock') && state.stock && product.stock <= 0) return false;
  if (!ignore?.includes('sale') && state.sale && !(product.compareAt && product.compareAt > product.price)) return false;
  return true;
}

function sortProducts(list, sort) {
  const items = [...list];
  switch (sort) {
    case 'newest':
      return items.sort((a, b) => Number(b.badge === 'New') - Number(a.badge === 'New'));
    case 'price-asc':
      return items.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return items.sort((a, b) => b.price - a.price);
    case 'rating':
      return items.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    case 'featured':
    default:
      return items.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
  }
}

function buildUrl(state) {
  const params = new URLSearchParams();
  if (state.category) params.set('category', state.category);
  if (state.price) params.set('price', state.price);
  if (state.rating) params.set('rating', state.rating);
  if (state.stock) params.set('stock', '1');
  if (state.sale) params.set('sale', '1');
  if (state.sort && state.sort !== DEFAULT_SORT) params.set('sort', state.sort);
  if (state.page > 1) params.set('page', String(state.page));
  const search = params.toString();
  return `/shop${search ? `?${search}` : ''}`;
}

/** Shop / product listing page. @param {{ query: URLSearchParams, navigate: Function }} ctx */
export function renderShopPage(ctx) {
  const state = parseState(ctx.query);
  const root = document.createElement('div');
  root.className = 'page page--shop shop-page';

  root.innerHTML = `
    <div class="container shop-page__crumbs" data-crumbs></div>
    <div class="container" data-header></div>
    <div class="container shop-page__layout">
      <aside class="shop-page__aside" aria-label="Filter products" data-aside></aside>
      <div class="shop-page__main">
        <div class="shop-page__toolbar">
          <button class="btn btn--outlined btn--sm shop-page__filter-btn" type="button" data-open-filters>
            ${icon('filter', { size: 18 })}
            Filters
            <span class="shop-page__filter-count" data-filter-count hidden></span>
          </button>
          <div data-sort></div>
        </div>
        <div data-active></div>
        <div data-results aria-live="polite"></div>
        <div data-pagination></div>
      </div>
    </div>`;

  const crumbsEl = root.querySelector('[data-crumbs]');
  const headerEl = root.querySelector('[data-header]');
  const asideEl = root.querySelector('[data-aside]');
  const sortEl = root.querySelector('[data-sort]');
  const activeEl = root.querySelector('[data-active]');
  const resultsEl = root.querySelector('[data-results]');
  const paginationEl = root.querySelector('[data-pagination]');
  const filterCountEl = root.querySelector('[data-filter-count]');

  function paintCrumbs() {
    const category = state.category ? getCategory(state.category) : null;
    const items = [{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }];
    if (category) items.push({ label: category.name });
    crumbsEl.replaceChildren(createBreadcrumbs(items));
  }

  function counts() {
    const out = { all: 0 };
    CATEGORIES.forEach((category) => {
      out[category.id] = 0;
    });
    PRODUCTS.filter((product) => matches(product, state, { ignore: ['category'] })).forEach((product) => {
      out.all += 1;
      out[product.category] = (out[product.category] || 0) + 1;
    });
    return out;
  }

  function commit({ push = true } = {}) {
    const url = buildUrl(state);
    if (push) history.pushState({ scrollY: 0 }, '', url);
    paint();
  }

  function patch(next) {
    Object.assign(state, next);
    if (!('page' in next)) state.page = 1;
    commit();
  }

  function clearFilters() {
    Object.assign(state, { category: null, price: null, rating: null, stock: false, sale: false, page: 1 });
    commit();
  }

  const filters = createFilterSidebar({
    idPrefix: 'aside-filters',
    state,
    counts: counts(),
    onChange: patch,
  });
  asideEl.append(filters.element);

  const sort = createSortSelect({
    value: state.sort,
    onChange: (value) => patch({ sort: value }),
  });
  sortEl.append(sort.element);

  const active = createActiveFilters({
    state,
    onRemove: (key) => patch({ [key]: key === 'stock' ? false : null }),
    onClear: clearFilters,
  });
  activeEl.append(active.element);

  const header = createCategoryHeader({ category: state.category, count: 0 });
  headerEl.append(header.element);

  // ---- Compact filter drawer ----
  const drawerContent = document.createElement('div');
  drawerContent.className = 'shop-page__drawer';
  const drawerFilters = createFilterSidebar({
    idPrefix: 'drawer-filters',
    state,
    counts: counts(),
    onChange: (next) => {
      patch(next);
      drawer.close();
    },
  });
  drawerContent.append(drawerFilters.element);
  const drawer = createModal({
    variant: 'left',
    label: 'Filter products',
    className: 'shop-page__drawer-panel',
    content: drawerContent,
  });

  root.querySelector('[data-open-filters]').addEventListener('click', () => drawer.open());

  function paint() {
    const filtered = sortProducts(
      PRODUCTS.filter((product) => matches(product, state)),
      state.sort,
    );
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(start, start + PAGE_SIZE);

    paintCrumbs();
    header.update({ category: state.category, count: total });
    sort.setValue(state.sort);

    const filterState = { ...state };
    const countMap = counts();
    filters.update(filterState, countMap);
    drawerFilters.update(filterState, countMap);
    active.update(filterState);

    filterCountEl.hidden = !(state.category || state.price || state.rating || state.stock || state.sale);

    resultsEl.replaceChildren(createProductGrid(pageItems, { onClear: clearFilters }));
    paginationEl.replaceChildren(
      createPagination({
        page: state.page,
        pageSize: PAGE_SIZE,
        total,
        onPage: (page) => {
          state.page = page;
          commit();
          root.querySelector('.shop-page__toolbar')?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          });
        },
      }),
    );
  }

  paint();

  root.addEventListener('aurea:destroy', () => drawer.destroy());
  return root;
}
