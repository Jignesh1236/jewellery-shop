import './checkout.css';
import { icon } from '@/lib/icons.js';
import { getCart, getCartSubtotal, clearCart } from '@/store/cart.js';
import { computeTotals, shippingCostFor } from '@/lib/totals.js';
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';
import { formatPrice } from '@pages/shared/components/price-tag/index.js';
import { createCheckoutStepper } from './components/checkout-stepper/index.js';
import { createContactDetailsForm } from './components/contact-details-form/index.js';
import { createShippingAddressForm } from './components/shipping-address-form/index.js';
import { createShippingMethod } from './components/shipping-method/index.js';
import { createPaymentForm } from './components/payment-form/index.js';
import { createCheckoutSummary } from './components/checkout-summary/index.js';
import { getCoupon, COUPON_RATE } from '@pages/cart/components/coupon-form/index.js';

const ORDERS_KEY = 'aurea.orders';
const LAST_ORDER_KEY = 'aurea.lastOrder';

function generateOrderId() {
  return `AU-${Math.floor(100000 + Math.random() * 900000)}`;
}

/** Checkout page. @param {{ navigate: Function }} ctx */
export function renderCheckoutPage(ctx) {
  const root = document.createElement('div');
  root.className = 'page page--checkout checkout-page';

  const crumbs = createBreadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Bag', href: '/cart' },
    { label: 'Checkout' },
  ]);
  crumbs.classList.add('container', 'checkout-page__crumbs');

  const lines = getCart();
  if (lines.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'container checkout-page__empty';
    empty.innerHTML = `
      <span class="checkout-page__empty-icon" aria-hidden="true">${icon('bag', { size: 30 })}</span>
      <h1 class="md-headline-large">Your bag is empty</h1>
      <p class="md-body-large">Add a piece to your bag before checking out.</p>
      <a class="btn btn--filled btn--lg" href="/shop">Explore the collection ${icon('arrowRight', { size: 18 })}</a>`;
    root.append(crumbs, empty);
    return root;
  }

  let discountRate = getCoupon() ? COUPON_RATE : 0;
  let shippingMethod = 'standard';
  const subtotal = getCartSubtotal();

  function currentTotals(methodId = shippingMethod) {
    const base = computeTotals({ subtotal, discountRate, shippingCost: 0 });
    const shipping = shippingCostFor(methodId, Math.max(0, subtotal - base.discount));
    return computeTotals({ subtotal, discountRate, shippingCost: shipping });
  }

  const stepper = createCheckoutStepper({ current: 'details' });
  const header = document.createElement('header');
  header.className = 'container checkout-page__hero';
  header.innerHTML = `
    <p class="eyebrow">Secure checkout</p>
    <h1 class="md-display-medium checkout-page__title">Complete your order</h1>`;
  header.append(stepper.element);

  const layout = document.createElement('div');
  layout.className = 'container checkout-page__layout';

  const form = document.createElement('form');
  form.id = 'checkout-form';
  form.className = 'checkout-form';
  form.noValidate = true;

  const errorSummary = document.createElement('div');
  errorSummary.className = 'checkout-form__summary';
  errorSummary.setAttribute('role', 'alert');
  errorSummary.tabIndex = -1;
  errorSummary.hidden = true;

  const meaningfulErrors = [
    'Please correct the highlighted fields before placing your order:',
  ];

  const contact = createContactDetailsForm();
  const address = createShippingAddressForm();
  const method = createShippingMethod({
    value: shippingMethod,
    prices: {
      standard: shippingCostFor('standard', Math.max(0, subtotal - currentTotals().discount)),
      express: shippingCostFor('express', 0),
    },
    onChange: (value) => {
      shippingMethod = value;
      paintSummary();
    },
  });
  const payment = createPaymentForm();

  form.append(errorSummary, contact.element, address.element, method.element, payment.element);

  const summaryWrap = document.createElement('div');

  function paintSummary() {
    const totals = currentTotals();
    const summary = createCheckoutSummary({ lines, totals });
    summaryWrap.replaceChildren(summary);
  }

  // Prefill contact email and name if a user profile exists.
  try {
    const user = JSON.parse(localStorage.getItem('aurea.user') || 'null');
    if (user?.email) {
      const emailInput = contact.element.querySelector('#checkout-email');
      emailInput.value = user.email;
      if (user.name) {
        const [first = '', ...rest] = String(user.name).split(' ');
        address.element.querySelector('#checkout-first-name').value = first;
        address.element.querySelector('#checkout-last-name').value = rest.join(' ');
        payment.element.querySelector('#checkout-card-name').value = user.name;
      }
    }
  } catch {
    /* ignore corrupt profile */
  }

  layout.append(form, summaryWrap);
  root.append(crumbs, header, layout);
  paintSummary();

  // Subtle error clearing from the summary
  form.addEventListener('input', () => {
    if (!errorSummary.hidden && !form.querySelector('.field.is-invalid')) {
      errorSummary.hidden = true;
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderErrors = {
      ...contact.validate(),
      ...address.validate(),
      ...payment.validate(),
    };
    const names = Object.keys(orderErrors);

    if (names.length > 0) {
      errorSummary.hidden = false;
      errorSummary.innerHTML = `
        <p class="md-title-small">${meaningfulErrors[0]}</p>
        <ul>${names.map((name) => `<li><a href="#${fieldIdFor(name)}">${orderErrors[name]}</a></li>`).join('')}</ul>`;
      errorSummary.focus();
      return;
    }

    errorSummary.hidden = true;
    stepper.setCurrent('payment');

    const placeBtn = root.querySelector('[data-place-order]');
    const label = placeBtn.querySelector('[data-place-label]');
    placeBtn.classList.add('is-loading');
    placeBtn.disabled = true;
    label.textContent = 'Placing order…';

    // Simulate a payment round-trip, then save the order locally.
    window.setTimeout(() => {
      const totals = currentTotals();
      const contactValues = contact.getValues();
      const addressValues = address.getValues();
      const paymentValues = payment.getValues();
      const order = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        email: contactValues.email,
        phone: contactValues.phone,
        address: addressValues,
        shippingMethod,
        payment: { brand: paymentValues.brand, last4: paymentValues.last4, name: paymentValues.cardName },
        items: getCart().map((line) => ({
          id: line.product.id,
          slug: line.product.slug,
          name: line.product.name,
          image: line.product.image,
          option: line.option,
          qty: line.qty,
          price: line.product.price,
        })),
        totals,
      };

      try {
        sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
        const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
        const list = Array.isArray(existing) ? existing : [];
        list.unshift({
          id: order.id,
          date: order.date,
          status: 'Processing',
          total: order.totals.total,
          items: order.items,
        });
        localStorage.setItem(ORDERS_KEY, JSON.stringify(list.slice(0, 20)));
        if (addressValues.saveAddress) {
          const saved = JSON.parse(localStorage.getItem('aurea.addresses') || '[]');
          const addresses = Array.isArray(saved) ? saved : [];
          addresses.unshift({ id: `addr-${Date.now()}`, label: 'Home', isDefault: addresses.length === 0, ...addressValues });
          localStorage.setItem('aurea.addresses', JSON.stringify(addresses.slice(0, 5)));
        }
        localStorage.removeItem('aurea.coupon');
      } catch {
        /* storage unavailable — confirmation still reads session copy */
      }

      clearCart();
      ctx.navigate('/order/confirmation');
    }, 700);
  });

  return root;
}

function fieldIdFor(name) {
  const map = {
    email: 'checkout-email',
    phone: 'checkout-phone',
    firstName: 'checkout-first-name',
    lastName: 'checkout-last-name',
    address1: 'checkout-address1',
    city: 'checkout-city',
    state: 'checkout-state',
    postalCode: 'checkout-postal',
    cardName: 'checkout-card-name',
    cardNumber: 'checkout-card-number',
    cardExpiry: 'checkout-card-expiry',
    cardCvc: 'checkout-card-cvc',
  };
  return map[name] || 'checkout-form';
}

void formatPrice;
