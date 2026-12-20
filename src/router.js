/**
 * Client-side router — History API with scroll restoration, focus management,
 * teardown events for page components and view transitions.
 *
 * Page modules export `render<Name>Page(ctx)` returning an HTMLElement (home
 * returns a DocumentFragment). `ctx` = { path, params, query, hash, navigate,
 * routeName }. Query-only state changes (filters, sort) are handled inside the
 * page with history.replaceState/pushState; the router re-renders on popstate.
 */
import { getProduct, getCategory } from '@/data/products.js';
import { initPageMotion } from '@/lib/motion.js';
import { withBase, stripBase } from '@/lib/base.js';

const DEFAULT_TITLE = 'Auréa — Fine jewellery, made to be kept';

const loader = (load, exportName) => async () => {
  const mod = await load();
  return mod[exportName];
};

/** Route table — order matters: static routes before parameterised ones. */
const ROUTES = [
  {
    name: 'home',
    test: (p) => p === '/',
    title: () => DEFAULT_TITLE,
    load: loader(() => import('@pages/home/index.js'), 'renderHomePage'),
  },
  {
    name: 'shop',
    test: (p) => p === '/shop',
    title: () => 'Shop fine jewellery — Auréa',
    load: loader(() => import('@pages/shop/index.js'), 'renderShopPage'),
  },
  {
    name: 'product',
    test: (p) => /^\/product\/[^/]+$/.test(p),
    params: (p) => ({ slug: decodeURIComponent(p.split('/')[2] || '') }),
    title: (params) => {
      const product = getProduct(params.slug);
      return product ? `${product.name} — Auréa` : 'Piece not found — Auréa';
    },
    load: loader(() => import('@pages/product/index.js'), 'renderProductPage'),
  },
  {
    name: 'cart',
    test: (p) => p === '/cart',
    title: () => 'Your bag — Auréa',
    load: loader(() => import('@pages/cart/index.js'), 'renderCartPage'),
  },
  {
    name: 'checkout',
    test: (p) => p === '/checkout',
    title: () => 'Secure checkout — Auréa',
    load: loader(() => import('@pages/checkout/index.js'), 'renderCheckoutPage'),
  },
  {
    name: 'order-confirmation',
    test: (p) => p === '/order/confirmation',
    title: () => 'Order confirmed — Auréa',
    load: loader(() => import('@pages/order-confirmation/index.js'), 'renderOrderConfirmationPage'),
  },
  {
    name: 'wishlist',
    test: (p) => p === '/wishlist',
    title: () => 'Your wishlist — Auréa',
    load: loader(() => import('@pages/wishlist/index.js'), 'renderWishlistPage'),
  },
  {
    name: 'account',
    test: (p) => p === '/account',
    title: () => 'Your account — Auréa',
    load: loader(() => import('@pages/account/index.js'), 'renderAccountPage'),
  },
  {
    name: 'login',
    test: (p) => p === '/login',
    title: () => 'Sign in — Auréa',
    load: loader(() => import('@pages/login/index.js'), 'renderLoginPage'),
  },
  {
    name: 'register',
    test: (p) => p === '/register',
    title: () => 'Create an account — Auréa',
    load: loader(() => import('@pages/register/index.js'), 'renderRegisterPage'),
  },
  {
    name: 'about',
    test: (p) => p === '/about',
    title: () => 'Our story — Auréa',
    load: loader(() => import('@pages/about/index.js'), 'renderAboutPage'),
  },
  {
    name: 'contact',
    test: (p) => p === '/contact',
    title: () => 'Contact & client care — Auréa',
    load: loader(() => import('@pages/contact/index.js'), 'renderContactPage'),
  },
  {
    name: 'legal',
    test: (p) => ['/privacy', '/terms', '/cookies'].includes(p),
    params: (p) => ({ doc: p.slice(1) }),
    title: (params) =>
      ({
        privacy: 'Privacy policy — Auréa',
        terms: 'Terms of service — Auréa',
        cookies: 'Cookie policy — Auréa',
      })[params.doc] || `Legal — Auréa`,
    load: loader(() => import('@pages/legal/index.js'), 'renderLegalPage'),
  },
];

const NOT_FOUND_TITLE = 'Page not found — Auréa';

let mainEl = null;
let currentRoot = null;
let currentCleanup = null;
let navToken = 0;
let notFoundRenderer = null;

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Normalise a same-origin URL to an app path: strips the deploy base, trailing slash and maps /index.html → /. */
export function normalizeUrl(input) {
  const url = input instanceof URL ? new URL(input.href) : new URL(String(input), window.location.href);
  url.pathname = stripBase(url.pathname);
  if (url.pathname === '/index.html') url.pathname = '/';
  if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '') || '/';
  return url;
}

function matchRoute(pathname) {
  const route = ROUTES.find((candidate) => candidate.test(pathname));
  if (!route) return null;
  const params = route.params ? route.params(pathname) : {};
  return { route, params };
}

async function getNotFoundRenderer() {
  if (!notFoundRenderer) {
    const mod = await import('@pages/not-found/index.js');
    notFoundRenderer = mod.renderNotFoundPage;
  }
  return notFoundRenderer;
}

function destroyPage(root) {
  if (!root) return;
  // Existing components clean up on a non-bubbling `aurea:destroy` on their own node.
  root.dispatchEvent(new CustomEvent('aurea:destroy'));
  root.querySelectorAll('*').forEach((el) => {
    el.dispatchEvent(new CustomEvent('aurea:destroy'));
  });
}

function scrollToHash(hash) {
  if (!hash) return false;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep raw */
  }
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
  return true;
}

async function renderLocation({ mode = 'top' } = {}) {
  const token = ++navToken;
  const url = new URL(window.location.href);
  const appPath = stripBase(url.pathname);
  const match = matchRoute(appPath);
  const params = match ? match.params : {};
  const routeName = match ? match.route.name : 'not-found';

  const ctx = {
    path: appPath,
    params,
    query: url.searchParams,
    hash: url.hash,
    routeName,
    navigate,
  };

  let node = null;
  let title = NOT_FOUND_TITLE;

  try {
    if (match) {
      const render = await match.route.load();
      if (token !== navToken) return;
      title = match.route.title(params);
      node = await render(ctx);
    }
    if (!match || (node instanceof HTMLElement && node.dataset.notFound === 'true')) {
      const renderNotFound = await getNotFoundRenderer();
      if (token !== navToken) return;
      title = NOT_FOUND_TITLE;
      node = renderNotFound({ ...ctx, routeName: 'not-found' });
    }
  } catch (error) {
    console.error('[router] Failed to render', appPath, error);
    node = fallbackError();
    title = 'Something went wrong — Auréa';
  }

  if (token !== navToken || !mainEl) return;

  const swap = () => {
    if (currentCleanup) {
      currentCleanup();
      currentCleanup = null;
    }
    destroyPage(currentRoot);
    document.dispatchEvent(new CustomEvent('aurea:route-leave'));

    const wrapper = document.createElement('div');
    wrapper.className = 'page-root';
    wrapper.dataset.page = routeName;
    if (node instanceof DocumentFragment) wrapper.append(node);
    else if (node) wrapper.append(node);

    mainEl.replaceChildren(wrapper);
    currentRoot = wrapper;
    document.title = title;

    // Move focus to the new view for screen-reader / keyboard users.
    mainEl.focus({ preventScroll: true });

    currentCleanup = initPageMotion(wrapper);

    if (mode === 'restore' && !url.hash) {
      const saved = Number(history.state?.scrollY);
      window.scrollTo({ top: Number.isFinite(saved) ? saved : 0, left: 0, behavior: 'instant' });
    } else if (!scrollToHash(url.hash)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    document.dispatchEvent(
      new CustomEvent('aurea:route-changed', {
        detail: { path: appPath, search: url.search, routeName },
      }),
    );
  };

  const supportsTransition = typeof document.startViewTransition === 'function';
  const shouldTransition = supportsTransition && !reduceMotion() && mode !== 'restore';

  if (shouldTransition) {
    try {
      const transition = document.startViewTransition(swap);
      await transition.finished.catch(() => {});
    } catch {
      /* swap already ran or transition skipped */
    }
  } else {
    swap();
    if (mode === 'top' && !reduceMotion()) {
      currentRoot?.classList.add('is-entering');
    }
  }
}

function fallbackError() {
  const wrap = document.createElement('section');
  wrap.className = 'container';
  wrap.style.paddingBlock = '4rem';
  wrap.innerHTML = `
    <p class="eyebrow">Something went wrong</p>
    <h1 class="md-display-small" style="margin-bottom:1rem">We couldn’t open this page.</h1>
    <p class="md-body-large" style="margin-bottom:1.5rem;color:var(--md-sys-color-on-surface-variant)">
      Please try again, or return to the shop to keep browsing.
    </p>
    <a class="btn btn--filled" href="/shop">Back to the shop</a>`;
  return wrap;
}

/**
 * Navigate to an internal URL without a page reload.
 * @param {string|URL} href
 * @param {{ replace?: boolean, scroll?: 'top' | 'keep' }} [options]
 */
export async function navigate(href, { replace = false, scroll: scrollMode = 'top' } = {}) {
  const url = normalizeUrl(href);
  if (url.origin !== window.location.origin) {
    window.location.href = url.href;
    return;
  }
  const current = normalizeUrl(window.location.href);
  if (current.href === url.href) {
    if (scrollMode === 'top') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return;
  }

  const browserPath = (appUrl) => `${withBase(appUrl.pathname)}${appUrl.search}${appUrl.hash}`;

  if (replace) {
    history.replaceState(
      { ...(history.state || {}), scrollY: scrollMode === 'keep' ? window.scrollY : 0 },
      '',
      browserPath(url),
    );
  } else {
    history.replaceState(
      { ...(history.state || {}), scrollY: window.scrollY },
      '',
      browserPath(current),
    );
    history.pushState({ scrollY: 0 }, '', browserPath(url));
  }

  await renderLocation({ mode: scrollMode === 'keep' ? 'keep' : 'top' });
}

/** Boot the router into a <main> element. */
export function initRouter(main) {
  mainEl = main;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  window.addEventListener('popstate', () => {
    renderLocation({ mode: 'restore' });
  });

  return renderLocation({ mode: 'top' });
}

/** Re-render the current location (used after external state changes). */
export function refreshRoute() {
  return renderLocation({ mode: 'keep' });
}

export { ROUTES };
