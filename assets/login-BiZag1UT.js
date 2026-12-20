import{D as e,O as t,_ as n,t as r}from"./index-CUDcvy-e.js";var i=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,a=`aurea.user`;function o({navigate:e,toast:o=r}={}){let s=document.createElement(`div`);s.className=`auth-card card-surface`,s.innerHTML=`
    <p class="eyebrow">Welcome back</p>
    <h1 class="md-headline-large auth-card__title">Sign in to your account</h1>
    <p class="auth-card__lead md-body-medium">
      Track orders, save your ring size and keep your wishlist close.
    </p>

    <form class="auth-form" novalidate>
      <div class="field" data-field="email">
        <label class="field__label" for="login-email">Email address</label>
        <input id="login-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="login-email-error" />
        <p class="field__error" id="login-email-error" role="alert"></p>
      </div>

      <div class="field" data-field="password">
        <div class="auth-card__label-row">
          <label class="field__label" for="login-password">Password</label>
          <button class="auth-card__link" type="button" data-forgot>Forgot password?</button>
        </div>
        <div class="auth-card__password">
          <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Your password" aria-describedby="login-password-error" />
          <button class="icon-btn icon-btn--sm auth-card__reveal" type="button" data-reveal-password aria-label="Show password" aria-pressed="false">
            ${n(`sun`,{size:18})}
          </button>
        </div>
        <p class="field__error" id="login-password-error" role="alert"></p>
      </div>

      <button class="btn btn--filled btn--lg btn--block" type="submit">
        Sign in
        ${n(`arrowRight`,{size:18})}
      </button>
    </form>

    <p class="auth-card__switch md-body-medium">
      New to Auréa? <a href="/register">Create an account</a>
    </p>
    <p class="auth-card__demo md-body-small">
      This is a demonstration boutique — any valid email and a password of 6+ characters will sign you in.
    </p>`;let c=s.querySelector(`form`),l=s.querySelector(`#login-email`),u=s.querySelector(`#login-password`),d=s.querySelector(`[data-reveal-password]`);function f(e,t){let n=s.querySelector(`[data-field="${e}"]`),r=e===`email`?l:u,i=s.querySelector(`#login-${e}-error`);n.classList.toggle(`is-invalid`,!!t),r.setAttribute(`aria-invalid`,t?`true`:`false`),i.textContent=t}function p(){let e=!0;return l.value.trim()?i.test(l.value.trim())?f(`email`,``):(f(`email`,`That email doesn’t look right — check for typos.`),e=!1):(f(`email`,`Enter your email address.`),e=!1),u.value?u.value.length<6?(f(`password`,`Passwords are at least 6 characters.`),e=!1):f(`password`,``):(f(`password`,`Enter your password.`),e=!1),e}return[l,u].forEach(e=>{e.addEventListener(`input`,()=>{e.getAttribute(`aria-invalid`)===`true`&&p()})}),d.addEventListener(`click`,()=>{let e=u.type===`text`;u.type=e?`password`:`text`,d.setAttribute(`aria-pressed`,String(!e)),d.setAttribute(`aria-label`,e?`Show password`:`Hide password`),u.focus({preventScroll:!0})}),s.querySelector(`[data-forgot]`).addEventListener(`click`,()=>{o(`Password reset is not part of this demo — write to care@aurea.example for help.`)}),c.addEventListener(`submit`,n=>{if(n.preventDefault(),!p()){(s.querySelector(`.is-invalid input`)||l).focus();return}let r=l.value.trim().toLowerCase(),i=null;try{i=JSON.parse(localStorage.getItem(a)||`null`)}catch{i=null}let c=i&&i.email===r&&i.name?i.name:r.split(`@`)[0].replace(/[._-]+/g,` `).split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0].toUpperCase()+e.slice(1)).join(` `)||`Friend`;try{localStorage.setItem(a,JSON.stringify({name:c,email:r}))}catch{}o(`Welcome back, ${c.split(` `)[0]}.`),typeof e==`function`?e(`/account`):window.location.href=t(`/account`)}),s}function s(t={}){let n=document.createElement(`div`);return n.className=`page page--login auth-page`,n.innerHTML=`
    <div class="container auth-page__grid">
      <div class="auth-page__form-col"></div>
      <aside class="auth-page__aside" aria-label="Auréa atelier">
        <img
          src="${e(`/images/editorial/gold-chains.webp`)}"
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
    </div>`,n.querySelector(`.auth-page__form-col`).append(o(t)),n}export{s as renderLoginPage};