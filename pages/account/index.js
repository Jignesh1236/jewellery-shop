import './account.css';
import { createBreadcrumbs } from '@pages/shared/components/breadcrumbs/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';
import { createAccountNav } from './components/account-nav/index.js';
import { createProfileForm } from './components/profile-form/index.js';
import { createOrderHistory } from './components/order-history/index.js';
import { createAddressBook } from './components/address-book/index.js';

const USER_KEY = 'aurea.user';

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {
    return null;
  }
}

/** Account page. Requires a signed-in demo profile. @param {{ navigate: Function }} ctx */
export function renderAccountPage(ctx) {
  const user = readUser();
  if (!user?.email) {
    if (typeof ctx?.navigate === 'function') ctx.navigate('/login?next=/account', { replace: true });
    const redirecting = document.createElement('div');
    redirecting.className = 'container account-page__redirect';
    redirecting.innerHTML = '<p class="md-body-large">Please sign in to view your account…</p>';
    return redirecting;
  }

  const root = document.createElement('div');
  root.className = 'page page--account account-page';

  const crumbs = createBreadcrumbs([
    { label: 'Home', href: '/' },
    { label: 'Account' },
  ]);
  crumbs.classList.add('container', 'account-page__crumbs');

  let currentName = user.name || 'Friend';

  const hero = document.createElement('header');
  hero.className = 'container account-page__hero';

  function paintHero() {
    hero.innerHTML = `
      <p class="eyebrow">Your account</p>
      <h1 class="md-display-medium account-page__title">Welcome back, ${currentName.split(' ')[0]}.</h1>
      <p class="md-body-large account-page__lead">Manage your details, review past orders and keep your delivery addresses up to date.</p>`;
  }
  paintHero();

  const layout = document.createElement('div');
  layout.className = 'container account-page__layout';

  const content = document.createElement('div');
  content.className = 'account-page__content';

  let active = 'profile';

  const nav = createAccountNav({
    current: active,
    onSelect: (id) => select(id),
    onSignOut: () => {
      try {
        localStorage.removeItem(USER_KEY);
      } catch {
        /* storage unavailable */
      }
      showToast('You have been signed out.');
      ctx.navigate('/');
    },
  });

  function renderPanel() {
    content.replaceChildren();
    if (active === 'orders') content.append(createOrderHistory());
    else if (active === 'addresses') content.append(createAddressBook());
    else
      content.append(
        createProfileForm({
          onUserChange: (next) => {
            currentName = next.name || currentName;
            paintHero();
          },
        }),
      );
  }

  function select(id) {
    active = id;
    nav.setCurrent(id);
    renderPanel();
  }

  layout.append(nav.element, content);
  root.append(crumbs, hero, layout);
  renderPanel();

  return root;
}
