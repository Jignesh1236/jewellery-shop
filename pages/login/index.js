import './login.css';
import { asset } from '@/lib/base.js';
import { createLoginForm } from './components/login-form/index.js';

/**
 * Sign-in page.
 * @param {{ navigate: Function }} ctx
 * @returns {HTMLElement}
 */
export function renderLoginPage(ctx = {}) {
  const root = document.createElement('div');
  root.className = 'page page--login auth-page';
  root.innerHTML = `
    <div class="container auth-page__grid">
      <div class="auth-page__form-col"></div>
      <aside class="auth-page__aside" aria-label="Auréa atelier">
        <img
          src="${asset('/images/editorial/gold-chains.webp')}"
          alt="A close-up of layered gold chains and heirloom jewellery"
          width="1000"
          height="1200"
          loading="lazy"
          decoding="async" />
        <div class="auth-page__aside-copy">
          <p class="eyebrow">The Auréa circle</p>
          <blockquote>“Fine jewellery should feel like a letter to your future self.”</blockquote>
        </div>
      </aside>
    </div>`;
  root.querySelector('.auth-page__form-col').append(createLoginForm(ctx));
  return root;
}
