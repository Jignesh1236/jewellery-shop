import './address-book.css';
import { icon } from '@/lib/icons.js';
import { createModal } from '@pages/shared/components/modal/index.js';
import { showToast } from '@pages/shared/components/toast/index.js';
import { createAddressForm } from '../address-form/index.js';

const STORAGE_KEY = 'aurea.addresses';

function loadAddresses() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveAddresses(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 5)));
  } catch {
    /* storage unavailable */
  }
}

/** Saved addresses with add / edit / delete and a default badge. */
export function createAddressBook() {
  const root = document.createElement('div');
  root.className = 'account-panel';

  let addresses = loadAddresses();

  const modal = createModal({ variant: 'center', label: 'Address', className: 'address-modal' });
  const confirmModal = createModal({ variant: 'center', label: 'Confirm delete', className: 'confirm-modal' });

  function openForm(existing = null) {
    const form = createAddressForm({
      address: existing,
      onCancel: () => modal.close(),
      onSubmit: (data) => {
        if (existing) {
          addresses = addresses.map((item) =>
            item.id === existing.id ? { ...item, ...data } : data.isDefault ? { ...item, isDefault: false } : item,
          );
        } else {
          const next = { id: `addr-${Date.now()}`, ...data, isDefault: data.isDefault || addresses.length === 0 };
          addresses = data.isDefault ? addresses.map((item) => ({ ...item, isDefault: false })) : addresses;
          addresses = [next, ...addresses];
        }
        if (data.isDefault) addresses = addresses.map((item) => ({ ...item, isDefault: item.id === (existing?.id || addresses[0].id) }));
        saveAddresses(addresses);
        modal.close();
        paint();
        showToast(existing ? 'Address updated.' : 'Address added.');
      },
    });
    modal.setContent(form);
    modal.open();
  }

  function openDelete(address) {
    const content = document.createElement('div');
    content.className = 'confirm-dialog';
    content.innerHTML = `
      <h2 class="md-headline-small">Delete this address?</h2>
      <p class="md-body-medium">${address.label} — ${address.address1}, ${address.city}. This cannot be undone.</p>
      <div class="confirm-dialog__actions">
        <button class="btn btn--outlined" type="button" data-cancel>Keep it</button>
        <button class="btn btn--filled confirm-dialog__danger" type="button" data-confirm>Delete address</button>
      </div>`;
    content.querySelector('[data-cancel]').addEventListener('click', () => confirmModal.close());
    content.querySelector('[data-confirm]').addEventListener('click', () => {
      addresses = addresses.filter((item) => item.id !== address.id);
      if (addresses.length && !addresses.some((item) => item.isDefault)) addresses[0].isDefault = true;
      saveAddresses(addresses);
      confirmModal.close();
      paint();
      showToast('Address deleted.');
    });
    confirmModal.setContent(content);
    confirmModal.open();
  }

  function paint() {
    root.innerHTML = `
      <div class="account-panel__head">
        <div>
          <p class="eyebrow">Delivery</p>
          <h2 class="md-headline-medium account-panel__title">Saved addresses</h2>
        </div>
        <button class="btn btn--filled btn--sm" type="button" data-add>
          ${icon('plus', { size: 16 })}
          Add address
        </button>
      </div>
      <div data-list></div>`;

    const list = root.querySelector('[data-list]');

    if (addresses.length === 0) {
      list.innerHTML = `
        <div class="address-book__empty">
          ${icon('pin', { size: 26 })}
          <p class="md-title-medium">No saved addresses</p>
          <p class="md-body-medium">Save an address to make future checkouts quicker.</p>
        </div>`;
      root.querySelector('[data-add]').addEventListener('click', () => openForm(null));
      return;
    }

    list.innerHTML = `<ul class="address-book__list">${addresses
      .map(
        (address) => `
      <li class="address-card">
        <div class="address-card__head">
          <span class="md-title-small">${address.label || 'Address'}</span>
          ${address.isDefault ? `<span class="badge badge--gold">${icon('check', { size: 12 })} Default</span>` : ''}
        </div>
        <p class="md-body-medium address-card__lines">
          ${address.firstName} ${address.lastName}<br />
          ${address.address1}${address.address2 ? `, ${address.address2}` : ''}<br />
          ${address.city}, ${address.state} ${address.postalCode}<br />
          ${address.country}
        </p>
        <div class="address-card__actions">
          <button class="btn btn--text btn--sm" type="button" data-edit="${address.id}">Edit</button>
          <button class="btn btn--text btn--sm address-card__delete" type="button" data-delete="${address.id}">Delete</button>
        </div>
      </li>`,
      )
      .join('')}</ul>`;

    root.querySelector('[data-add]').addEventListener('click', () => openForm(null));
    list.addEventListener('click', (event) => {
      const edit = event.target.closest('[data-edit]');
      if (edit) {
        openForm(addresses.find((item) => item.id === edit.dataset.edit));
        return;
      }
      const remove = event.target.closest('[data-delete]');
      if (remove) openDelete(addresses.find((item) => item.id === remove.dataset.delete));
    });
  }

  paint();
  root.addEventListener('aurea:destroy', () => {
    modal.destroy();
    confirmModal.destroy();
  });
  return root;
}
