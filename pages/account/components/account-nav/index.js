import './account-nav.css';
import { icon } from '@/lib/icons.js';

const TABS = [
  { id: 'profile', label: 'Profile', icon: 'user' },
  { id: 'orders', label: 'Orders', icon: 'package' },
  { id: 'addresses', label: 'Addresses', icon: 'pin' },
];

/**
 * Account section navigation (Profile, Orders, Addresses) + wishlist link + sign out.
 * @param {{ current?: string, onSelect: (id: string) => void, onSignOut: () => void }} options
 * @returns {{ element: HTMLElement, setCurrent: (id: string) => void }}
 */
export function createAccountNav({ current = 'profile', onSelect = () => {}, onSignOut = () => {} } = {}) {
  let active = current;
  const root = document.createElement('nav');
  root.className = 'account-nav';
  root.setAttribute('aria-label', 'Account sections');

  function paint() {
    root.innerHTML = `
      <ul class="account-nav__list">
        ${TABS.map(
          (tab) => `
          <li>
            <button class="account-nav__btn${tab.id === active ? ' is-active' : ''}" type="button" data-tab="${tab.id}" ${tab.id === active ? 'aria-current="page"' : ''}>
              ${icon(tab.icon, { size: 18 })}
              <span>${tab.label}</span>
            </button>
          </li>`,
        ).join('')}
        <li>
          <a class="account-nav__btn" href="/wishlist">
            ${icon('heart', { size: 18 })}
            <span>Wishlist</span>
          </a>
        </li>
      </ul>
      <button class="account-nav__signout" type="button" data-signout>
        ${icon('arrowUpRight', { size: 18 })}
        <span>Sign out</span>
      </button>`;
  }

  root.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab]');
    if (tab) {
      onSelect(tab.dataset.tab);
      return;
    }
    if (event.target.closest('[data-signout]')) onSignOut();
  });

  paint();
  return {
    element: root,
    setCurrent(id) {
      active = id;
      paint();
    },
  };
}
