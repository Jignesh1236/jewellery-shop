import './cart.css';
import {
  getCart,
  getCartSubtotal,
  onCartChange,
  removeFromCart,
  setQty,
  addToCart,
} from '@/store/cart.js';
import { computeTotals } from '@/lib/totals.js';
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';
import { createEmptyCart } from './components/empty-cart/index.js';
import { createCartItemList } from './components/cart-item-list/index.js';
import { createCartSummary } from './components/cart-summary/index.js';
import { createCouponForm, getCoupon, COUPON_RATE } from './components/coupon-form/index.js';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** Shopping bag page. */
export function renderCartPage() {
  const root = document.createElement('div');
  root.className = 'page page--cart cart-page';

  const crumbs = createBreadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Your bag' },
  ]);
  crumbs.classList.add('container', 'cart-page__crumbs');

  const hero = document.createElement('header');
  hero.className = 'container cart-page__hero';
  hero.innerHTML = `
    <p class="eyebrow">Your selection</p>
    <h1 class="md-display-medium">Your bag</h1>
    <p class="md-body-large cart-page__lead">Review your pieces, adjust quantities and apply a promo code before checkout.</p>`;

  const body = document.createElement('div');
  body.className = 'container cart-page__body';

  const list = createCartItemList({
    onQty: (key, qty) => setQty(key, qty),
    onRemove: (key) => {
      const line = getCart().find((item) => item.key === key);
      removeFromCart(key);
      if (line) {
        showToast(`${line.product.name} removed from your bag`, {
          actionLabel: 'Undo',
          onAction: () => addToCart(line.product.id, line.qty, line.option),
        });
      }
    },
  });

  const summaryWrap = document.createElement('div');
  summaryWrap.className = 'cart-page__summary';

  const coupon = createCouponForm({
    onChange: () => paint(),
  });

  function paint() {
    const lines = getCart();
    const empty = lines.length === 0;
    body.classList.toggle('cart-page__body--empty', empty);

    if (empty) {
      body.replaceChildren(createEmptyCart());
      return;
    }

    const rate = getCoupon() ? COUPON_RATE : 0;
    const totals = computeTotals({ subtotal: getCartSubtotal(), discountRate: rate });
    list.update(lines);

    summaryWrap.replaceChildren(
      coupon,
      createCartSummary({ totals, hasDiscount: rate > 0 }),
    );

    const left = document.createElement('div');
    left.className = 'cart-page__list';
    left.append(list.element);
    body.replaceChildren(left, summaryWrap);
  }

  root.append(crumbs, hero, body);
  paint();

  const unsubscribe = onCartChange(paint);
  root.addEventListener('aurea:destroy', unsubscribe);
  void escapeHtml;
  return root;
}
