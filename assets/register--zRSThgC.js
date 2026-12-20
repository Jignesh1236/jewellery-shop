import{D as e,O as t,_ as n,t as r}from"./index-CUDcvy-e.js";var i=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,a=`aurea.user`;function o({navigate:e,toast:o=r}={}){let s=document.createElement(`div`);s.className=`auth-card register-card card-surface`,s.innerHTML=`
    <p class="eyebrow">Join the maison</p>
    <h1 class="md-headline-large auth-card__title">Create your account</h1>
    <p class="auth-card__lead md-body-medium">
      Save your ring size, keep your wishlist in one place and follow every order from atelier to
      door.
    </p>

    <form class="auth-form" novalidate>
      <div class="field" data-field="name">
        <label class="field__label" for="register-name">Full name</label>
        <input id="register-name" name="name" type="text" autocomplete="name" placeholder="Ananya Mehta" aria-describedby="register-name-error" />
        <p class="field__error" id="register-name-error" role="alert"></p>
      </div>

      <div class="field" data-field="email">
        <label class="field__label" for="register-email">Email address</label>
        <input id="register-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="register-email-error" />
        <p class="field__error" id="register-email-error" role="alert"></p>
      </div>

      <div class="field-row field-row--2">
        <div class="field" data-field="password">
          <label class="field__label" for="register-password">Password</label>
          <input id="register-password" name="password" type="password" autocomplete="new-password" placeholder="At least 8 characters" aria-describedby="register-password-hint register-password-error" />
          <p class="field__hint" id="register-password-hint">Use 8+ characters with a number.</p>
          <p class="field__error" id="register-password-error" role="alert"></p>
        </div>
        <div class="field" data-field="confirm">
          <label class="field__label" for="register-confirm">Confirm password</label>
          <input id="register-confirm" name="confirm" type="password" autocomplete="new-password" placeholder="Repeat your password" aria-describedby="register-confirm-error" />
          <p class="field__error" id="register-confirm-error" role="alert"></p>
        </div>
      </div>

      <div class="field" data-field="terms">
        <label class="choice register-card__terms">
          <input id="register-terms" name="terms" type="checkbox" aria-describedby="register-terms-error" />
          <span class="md-body-medium">
            I agree to the <a href="/terms">Terms of service</a> and <a href="/privacy">Privacy policy</a>.
          </span>
        </label>
        <p class="field__error" id="register-terms-error" role="alert"></p>
      </div>

      <button class="btn btn--filled btn--lg btn--block" type="submit">
        Create account
        ${n(`arrowRight`,{size:18})}
      </button>
    </form>

    <p class="auth-card__switch md-body-medium">
      Already have an account? <a href="/login">Sign in</a>
    </p>
    <p class="auth-card__demo md-body-small">
      This is a demonstration boutique — your details stay in this browser and no password is stored.
    </p>`;let c=s.querySelector(`form`),l={name:s.querySelector(`#register-name`),email:s.querySelector(`#register-email`),password:s.querySelector(`#register-password`),confirm:s.querySelector(`#register-confirm`),terms:s.querySelector(`#register-terms`)},u={name:()=>l.name.value.trim().length>=2?``:`Please enter your full name.`,email:()=>{let e=l.email.value.trim();return e?i.test(e)?``:`That email doesn’t look right — check for typos.`:`Enter your email address.`},password:()=>{let e=l.password.value;return e.length<8?`Use at least 8 characters.`:/\d/.test(e)?``:`Include at least one number.`},confirm:()=>l.confirm.value===l.password.value?``:`Passwords don’t match yet.`,terms:()=>l.terms.checked?``:`Please accept the terms to create an account.`};function d(e){let t=u[e](),n=s.querySelector(`[data-field="${e}"]`),r=l[e],i=s.querySelector(`#register-${e}-error`);return n.classList.toggle(`is-invalid`,!!t),r.setAttribute(`aria-invalid`,t?`true`:`false`),i.textContent=t,!t}return Object.keys(l).forEach(e=>{let t=l[e],n=t.type===`checkbox`?`change`:`input`;t.addEventListener(n,()=>{s.querySelector(`[data-field="${e}"]`).classList.contains(`is-invalid`)&&d(e),e===`password`&&l.confirm.value&&s.querySelector(`[data-field="confirm"]`).classList.contains(`is-invalid`)&&d(`confirm`)}),t.addEventListener(`blur`,()=>{t.type===`checkbox`&&!t.checked||t.type!==`checkbox`&&!t.value||d(e)})}),c.addEventListener(`submit`,n=>{n.preventDefault();let r=null;if(Object.keys(u).forEach(e=>{!d(e)&&!r&&(r=l[e])}),r){r.focus();return}let i=l.name.value.trim().replace(/\s+/g,` `),s=l.email.value.trim().toLowerCase();try{localStorage.setItem(a,JSON.stringify({name:i,email:s}))}catch{}o(`Welcome to Auréa, ${i.split(` `)[0]}.`),typeof e==`function`?e(`/account`):window.location.href=t(`/account`)}),s}function s(t={}){let n=document.createElement(`div`);return n.className=`page page--register auth-page`,n.innerHTML=`
    <div class="container auth-page__grid">
      <div class="auth-page__form-col"></div>
      <aside class="auth-page__aside" aria-label="Auréa atelier">
        <img
          src="${e(`/images/editorial/bridal-flatlay.webp`)}"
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
    </div>`,n.querySelector(`.auth-page__form-col`).append(o(t)),n}export{s as renderRegisterPage};