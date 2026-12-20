import './register.css';
import { asset } from '@/lib/base.js';
import { createRegisterForm } from './components/register-form/index.js';

/**
 * Create-account page.
 * @param {{ navigate: Function }} ctx
 * @returns {HTMLElement}
 */
export function renderRegisterPage(ctx = {}) {
  const root = document.createElement('div');
  root.className = 'page page--register auth-page';
  root.innerHTML = `
    <div class="container auth-page__grid">
      <div class="auth-page__form-col"></div>
      <aside class="auth-page__aside" aria-label="Auréa atelier">
        <img
          src="${asset('/images/editorial/bridal-flatlay.webp')}"
          alt="Gold necklaces, rings and pearl hairpins arranged on an ivory surface"
          width="1300"
          height="1000"
          loading="lazy"
          decoding="async" />
        <div class="auth-page__aside-copy">
          <p class="eyebrow">A place to keep</p>
          <blockquote>“Every piece begins with a name, a date, and someone it is meant for.”</blockquote>
        </div>
      </aside>
    </div>`;
  root.querySelector('.auth-page__form-col').append(createRegisterForm(ctx));
  return root;
}
