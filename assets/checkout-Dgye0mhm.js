import{_ as e,d as t,f as n,p as r,r as i}from"./index-CUDcvy-e.js";import{n as a,r as o,t as s}from"./totals-CsDY0_ln.js";import{t as c}from"./breadcrumbs-DfW5zqp0.js";import{r as l,t as u}from"./coupon-form-DhQ9J9Ak.js";var d=[{id:`bag`,label:`Bag`},{id:`details`,label:`Details`},{id:`shipping`,label:`Shipping`},{id:`payment`,label:`Payment`}];function f({current:t=`details`}={}){let n=t,r=document.createElement(`nav`);r.className=`checkout-stepper`,r.setAttribute(`aria-label`,`Checkout progress`);function i(){let t=d.findIndex(e=>e.id===n);r.innerHTML=`<ol class="checkout-stepper__list">${d.map((n,r)=>{let i=r<t,a=r===t;return`
        <li class="checkout-stepper__item${i?` is-done`:``}${a?` is-current`:``}" ${a?`aria-current="step"`:``}>
          <span class="checkout-stepper__marker" aria-hidden="true">${i?e(`check`,{size:16}):r+1}</span>
          <span class="checkout-stepper__label md-label-large">${n.label}</span>
        </li>`}).join(``)}</ol>`}return i(),{element:r,setCurrent(e){n=e,i()}}}var p=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function m(){let e=document.createElement(`fieldset`);e.className=`checkout-fieldset`,e.innerHTML=`
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">01</span>
      Contact details
    </legend>
    <p class="checkout-fieldset__hint md-body-small">
      We’ll send your order confirmation and delivery updates here. Guest checkout is always available.
    </p>
    <div class="field-row field-row--2">
      <div class="field" data-field="email">
        <label class="field__label" for="checkout-email">Email address</label>
        <input id="checkout-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" aria-describedby="checkout-email-error" />
        <p class="field__error" id="checkout-email-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="phone">
        <label class="field__label" for="checkout-phone">Phone <span class="field__optional">(optional)</span></label>
        <input id="checkout-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+1 212 555 0100" aria-describedby="checkout-phone-error" />
        <p class="field__error" id="checkout-phone-error" data-error role="alert"></p>
      </div>
    </div>`;let t=e.querySelector(`#checkout-email`),n=e.querySelector(`#checkout-phone`);function r(t,n){let r=e.querySelector(`[data-field="${t}"]`),i=r.querySelector(`input`),a=r.querySelector(`[data-error]`);return r.classList.toggle(`is-invalid`,!!n),i.setAttribute(`aria-invalid`,n?`true`:`false`),a.textContent=n||``,!n}function i(e){if(e===`email`){let e=t.value.trim();return e?p.test(e)?r(`email`,``):r(`email`,`That email doesn’t look right — check for typos.`):r(`email`,`Enter your email address for order updates.`)}return n.value.trim()&&n.value.trim().replace(/\D/g,``).length<7?r(`phone`,`Enter a full phone number, or leave it blank.`):r(`phone`,``)}return[t,n].forEach(e=>{e.addEventListener(`blur`,()=>{(e.value.trim()||e===t)&&i(e.name)}),e.addEventListener(`input`,()=>{e.closest(`.field`).classList.contains(`is-invalid`)&&i(e.name)})}),{element:e,validate(){let t={};return i(`email`)||(t.email=e.querySelector(`#checkout-email-error`).textContent),i(`phone`)||(t.phone=e.querySelector(`#checkout-phone-error`).textContent),t},getValues:()=>({email:t.value.trim().toLowerCase(),phone:n.value.trim()})}}var h=[`United States`,`Canada`,`United Kingdom`,`Australia`,`India`,`France`,`Germany`,`Singapore`];function g(){let e=document.createElement(`fieldset`);e.className=`checkout-fieldset`,e.innerHTML=`
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">02</span>
      Shipping address
    </legend>
    <div class="field-row field-row--2">
      <div class="field" data-field="firstName">
        <label class="field__label" for="checkout-first-name">First name</label>
        <input id="checkout-first-name" name="firstName" type="text" autocomplete="given-name" aria-describedby="checkout-firstName-error" />
        <p class="field__error" id="checkout-firstName-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="lastName">
        <label class="field__label" for="checkout-last-name">Last name</label>
        <input id="checkout-last-name" name="lastName" type="text" autocomplete="family-name" aria-describedby="checkout-lastName-error" />
        <p class="field__error" id="checkout-lastName-error" data-error role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="address1">
      <label class="field__label" for="checkout-address1">Street address</label>
      <input id="checkout-address1" name="address1" type="text" autocomplete="address-line1" aria-describedby="checkout-address1-error" />
      <p class="field__error" id="checkout-address1-error" data-error role="alert"></p>
    </div>
    <div class="field" data-field="address2">
      <label class="field__label" for="checkout-address2">Apartment, suite, etc. <span class="field__optional">(optional)</span></label>
      <input id="checkout-address2" name="address2" type="text" autocomplete="address-line2" />
    </div>
    <div class="field-row field-row--3">
      <div class="field" data-field="city">
        <label class="field__label" for="checkout-city">City</label>
        <input id="checkout-city" name="city" type="text" autocomplete="address-level2" aria-describedby="checkout-city-error" />
        <p class="field__error" id="checkout-city-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="state">
        <label class="field__label" for="checkout-state">State / region</label>
        <input id="checkout-state" name="state" type="text" autocomplete="address-level1" aria-describedby="checkout-state-error" />
        <p class="field__error" id="checkout-state-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="postalCode">
        <label class="field__label" for="checkout-postal">Postal code</label>
        <input id="checkout-postal" name="postalCode" type="text" autocomplete="postal-code" inputmode="numeric" aria-describedby="checkout-postalCode-error" />
        <p class="field__error" id="checkout-postalCode-error" data-error role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="country">
      <label class="field__label" for="checkout-country">Country</label>
      <select id="checkout-country" name="country" autocomplete="country-name">
        ${h.map(e=>`<option value="${e}">${e}</option>`).join(``)}
      </select>
    </div>
    <div class="checkout-checks">
      <label class="choice">
        <input type="checkbox" name="billingSame" checked />
        Billing address is the same as shipping
      </label>
      <label class="choice">
        <input type="checkbox" name="saveAddress" />
        Save this address to my account
      </label>
    </div>`;let t={firstName:e=>e.trim().length>=2?``:`Enter your first name.`,lastName:e=>e.trim().length>=2?``:`Enter your last name.`,address1:e=>e.trim().length>=4?``:`Enter your street address.`,city:e=>e.trim().length>=2?``:`Enter your city.`,state:e=>e.trim().length>=2?``:`Enter your state or region.`,postalCode:e=>/^[A-Za-z0-9 -]{3,10}$/.test(e.trim())?``:`Enter a valid postal code.`};function n(t){return e.querySelector(`[name="${t}"]`)}function r(t,r){let i=e.querySelector(`[data-field="${t}"]`);if(!i)return!0;let a=n(t),o=i.querySelector(`[data-error]`);return i.classList.toggle(`is-invalid`,!!r),a.setAttribute(`aria-invalid`,r?`true`:`false`),o&&(o.textContent=r||``),!r}function i(e){return!t[e]||r(e,t[e](n(e).value))}return Object.keys(t).forEach(e=>{let t=n(e);t.addEventListener(`blur`,()=>i(e)),t.addEventListener(`input`,()=>{t.closest(`.field`).classList.contains(`is-invalid`)&&i(e)})}),{element:e,validate(){let n={};return Object.keys(t).forEach(t=>{i(t)||(n[t]=e.querySelector(`#checkout-${t}-error`)?.textContent||`Required`)}),n},getValues(){let t={};return[...e.querySelectorAll(`input[type="text"], select`)].forEach(e=>{t[e.name]=e.value.trim()}),t.billingSame=e.querySelector(`[name="billingSame"]`).checked,t.saveAddress=e.querySelector(`[name="saveAddress"]`).checked,t}}}function _({value:e=`standard`,prices:t={},onChange:n=()=>{}}={}){let r=e,a=document.createElement(`fieldset`);return a.className=`checkout-fieldset`,a.innerHTML=`
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">03</span>
      Delivery method
    </legend>
    <div class="shipping-methods">
      ${s.map((e,n)=>{let a=t[e.id]??e.cost;return`
        <label class="shipping-method" for="ship-${e.id}">
          <input type="radio" id="ship-${e.id}" name="shipping-method" value="${e.id}" ${e.id===r?`checked`:``} ${n===0?`data-autofocus-skip`:``} />
          <span class="shipping-method__body">
            <span class="shipping-method__name md-title-small">${e.label}</span>
            <span class="shipping-method__eta md-body-small">${e.eta}</span>
          </span>
          <span class="shipping-method__cost md-title-small">${a===0?`Complimentary`:i(a)}</span>
        </label>`}).join(``)}
    </div>`,a.addEventListener(`change`,e=>{e.target instanceof HTMLInputElement&&(r=e.target.value,n(r))}),{element:a,getValue:()=>r}}function v(){let t=document.createElement(`fieldset`);t.className=`checkout-fieldset`,t.innerHTML=`
    <legend class="checkout-fieldset__legend md-headline-small">
      <span class="checkout-fieldset__step md-label-medium">04</span>
      Payment
    </legend>
    <p class="checkout-fieldset__secure md-body-small">
      ${e(`lock`,{size:16})}
      Secure payment · This is a demonstration boutique — no real card is charged.
    </p>
    <div class="field" data-field="cardName">
      <label class="field__label" for="checkout-card-name">Name on card</label>
      <input id="checkout-card-name" name="cardName" type="text" autocomplete="cc-name" aria-describedby="checkout-cardName-error" />
      <p class="field__error" id="checkout-cardName-error" data-error role="alert"></p>
    </div>
    <div class="field" data-field="cardNumber">
      <label class="field__label" for="checkout-card-number">Card number</label>
      <input id="checkout-card-number" name="cardNumber" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="23" aria-describedby="checkout-cardNumber-error" />
      <p class="field__error" id="checkout-cardNumber-error" data-error role="alert"></p>
    </div>
    <div class="field-row field-row--2">
      <div class="field" data-field="cardExpiry">
        <label class="field__label" for="checkout-card-expiry">Expiry (MM/YY)</label>
        <input id="checkout-card-expiry" name="cardExpiry" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="12/28" maxlength="5" aria-describedby="checkout-cardExpiry-error" />
        <p class="field__error" id="checkout-cardExpiry-error" data-error role="alert"></p>
      </div>
      <div class="field" data-field="cardCvc">
        <label class="field__label" for="checkout-card-cvc">Security code</label>
        <input id="checkout-card-cvc" name="cardCvc" type="text" inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4" aria-describedby="checkout-cardCvc-error" />
        <p class="field__error" id="checkout-cardCvc-error" data-error role="alert"></p>
      </div>
    </div>`;let n={cardName:t.querySelector(`#checkout-card-name`),cardNumber:t.querySelector(`#checkout-card-number`),cardExpiry:t.querySelector(`#checkout-card-expiry`),cardCvc:t.querySelector(`#checkout-card-cvc`)};n.cardNumber.addEventListener(`input`,()=>{n.cardNumber.value=n.cardNumber.value.replace(/\D/g,``).slice(0,19).replace(/(.{4})/g,`$1 `).trim()}),n.cardExpiry.addEventListener(`input`,()=>{let e=n.cardExpiry.value.replace(/\D/g,``).slice(0,4);n.cardExpiry.value=e.length>2?`${e.slice(0,2)}/${e.slice(2)}`:e}),n.cardCvc.addEventListener(`input`,()=>{n.cardCvc.value=n.cardCvc.value.replace(/\D/g,``).slice(0,4)});function r(e,r){let i=t.querySelector(`[data-field="${e}"]`),a=n[e];return i.classList.toggle(`is-invalid`,!!r),a.setAttribute(`aria-invalid`,r?`true`:`false`),i.querySelector(`[data-error]`).textContent=r||``,!r}function i(e){switch(e){case`cardName`:return r(e,n.cardName.value.trim().length>=2?``:`Enter the name printed on your card.`);case`cardNumber`:{let t=n.cardNumber.value.replace(/\D/g,``);return r(e,t.length>=13&&t.length<=19&&/^[0-9 ]+$/.test(n.cardNumber.value)?``:`Enter a valid card number (13–19 digits).`)}case`cardExpiry`:{let t=n.cardExpiry.value.match(/^(\d{2})\/(\d{2})$/);if(!t)return r(e,`Use the MM/YY format.`);let i=Number(t[1]),a=2e3+Number(t[2]),o=new Date,s=a<o.getFullYear()||a===o.getFullYear()&&i<o.getMonth()+1;return r(e,i>=1&&i<=12&&!s?``:s?`This card has expired.`:`Enter a valid month (01–12).`)}case`cardCvc`:return r(e,/^\d{3,4}$/.test(n.cardCvc.value)?``:`Enter the 3 or 4 digit security code.`);default:return!0}}return Object.entries(n).forEach(([e,t])=>{t.addEventListener(`blur`,()=>i(e)),t.addEventListener(`input`,()=>{t.closest(`.field`).classList.contains(`is-invalid`)&&e!==`cardExpiry`&&i(e)})}),{element:t,validate(){let e={};return Object.keys(n).forEach(n=>{i(n)||(e[n]=t.querySelector(`#checkout-${n.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`).replace(`card-name`,`card-name`)}-error`)?.textContent||`Check this field`)}),e},getValues(){let e=n.cardNumber.value.replace(/\D/g,``);return{cardName:n.cardName.value.trim(),last4:e.slice(-4),brand:e.startsWith(`4`)?`Visa`:e.startsWith(`5`)?`Mastercard`:e.startsWith(`3`)?`Amex`:`Card`}}}}function y({lines:t=[],totals:n}){let r=document.createElement(`aside`);r.className=`checkout-summary`,r.setAttribute(`aria-labelledby`,`checkout-summary-title`);let a=t.reduce((e,t)=>e+t.qty,0);return r.innerHTML=`
    <details class="checkout-summary__details" open>
      <summary class="checkout-summary__toggle md-label-large">
        <span class="checkout-summary__toggle-label">Order summary</span>
        <span class="checkout-summary__toggle-total md-title-small">${i(n.total)}</span>
        <span class="checkout-summary__toggle-icon" aria-hidden="true">${e(`chevronDown`,{size:18})}</span>
      </summary>

      <div class="checkout-summary__body">
        <h2 class="md-title-large checkout-summary__title" id="checkout-summary-title">
          ${a} ${a===1?`piece`:`pieces`}
        </h2>
        <ul class="checkout-summary__lines">
          ${t.map(e=>`
            <li class="checkout-summary__line">
              <span class="checkout-summary__thumb">
                <img src="${e.product.image}" alt="" width="56" height="56" loading="lazy" decoding="async" />
                <span class="checkout-summary__qty" aria-hidden="true">${e.qty}</span>
              </span>
              <span class="checkout-summary__line-text">
                <span class="md-title-small">${e.product.name}</span>
                <span class="md-body-small checkout-summary__line-meta">${e.option||e.product.categoryLabel}</span>
              </span>
              <span class="checkout-summary__line-price md-title-small">${i(e.product.price*e.qty)}</span>
            </li>`).join(``)}
        </ul>

        <dl class="checkout-summary__totals">
          <div><dt>Subtotal</dt><dd>${i(n.subtotal)}</dd></div>
          ${n.discount>0?`<div class="checkout-summary__discount"><dt>Promo discount</dt><dd>−${i(n.discount)}</dd></div>`:``}
          <div><dt>Shipping</dt><dd>${n.shipping===0?`Complimentary`:i(n.shipping)}</dd></div>
          <div><dt>Tax</dt><dd>${i(n.tax)}</dd></div>
        </dl>
        <div class="checkout-summary__total">
          <span class="md-title-medium">Total</span>
          <span class="md-headline-small checkout-summary__total-value" data-total>${i(n.total)}</span>
        </div>
      </div>
    </details>

    <div class="checkout-summary__submit">
      <button class="btn btn--filled btn--lg btn--block" type="submit" form="checkout-form" data-place-order>
        ${e(`lock`,{size:16})}
        <span data-place-label>Place order · ${i(n.total)}</span>
      </button>
      <p class="checkout-summary__note md-body-small">
        By placing your order you agree to our <a href="/terms">terms</a> and <a href="/privacy">privacy policy</a>.
      </p>
    </div>`,r}var b=`aurea.orders`,x=`aurea.lastOrder`;function S(i){let s=document.createElement(`div`);s.className=`page page--checkout checkout-page`;let d=c([{label:`Home`,href:`/`},{label:`Bag`,href:`/cart`},{label:`Checkout`}]);d.classList.add(`container`,`checkout-page__crumbs`);let p=n();if(p.length===0){let t=document.createElement(`div`);return t.className=`container checkout-page__empty`,t.innerHTML=`
      <span class="checkout-page__empty-icon" aria-hidden="true">${e(`bag`,{size:30})}</span>
      <h1 class="md-headline-large">Your bag is empty</h1>
      <p class="md-body-large">Add a piece to your bag before checking out.</p>
      <a class="btn btn--filled btn--lg" href="/shop">Explore the collection ${e(`arrowRight`,{size:18})}</a>`,s.append(d,t),s}let h=l()?u:0,S=`standard`,C=r();function w(e=S){let t=a({subtotal:C,discountRate:h,shippingCost:0}),n=o(e,Math.max(0,C-t.discount));return a({subtotal:C,discountRate:h,shippingCost:n})}let T=f({current:`details`}),E=document.createElement(`header`);E.className=`container checkout-page__hero`,E.innerHTML=`
    <p class="eyebrow">Secure checkout</p>
    <h1 class="md-display-medium checkout-page__title">Complete your order</h1>`,E.append(T.element);let D=document.createElement(`div`);D.className=`container checkout-page__layout`;let O=document.createElement(`form`);O.id=`checkout-form`,O.className=`checkout-form`,O.noValidate=!0;let k=document.createElement(`div`);k.className=`checkout-form__summary`,k.setAttribute(`role`,`alert`),k.tabIndex=-1,k.hidden=!0;let A=[`Please correct the highlighted fields before placing your order:`],j=m(),M=g(),N=_({value:S,prices:{standard:o(`standard`,Math.max(0,C-w().discount)),express:o(`express`,0)},onChange:e=>{S=e,I()}}),P=v();O.append(k,j.element,M.element,N.element,P.element);let F=document.createElement(`div`);function I(){let e=w(),t=y({lines:p,totals:e});F.replaceChildren(t)}try{let e=JSON.parse(localStorage.getItem(`aurea.user`)||`null`);if(e?.email){let t=j.element.querySelector(`#checkout-email`);if(t.value=e.email,e.name){let[t=``,...n]=String(e.name).split(` `);M.element.querySelector(`#checkout-first-name`).value=t,M.element.querySelector(`#checkout-last-name`).value=n.join(` `),P.element.querySelector(`#checkout-card-name`).value=e.name}}}catch{}return D.append(O,F),s.append(d,E,D),I(),O.addEventListener(`input`,()=>{!k.hidden&&!O.querySelector(`.field.is-invalid`)&&(k.hidden=!0)}),O.addEventListener(`submit`,e=>{e.preventDefault();let r={...j.validate(),...M.validate(),...P.validate()},a=Object.keys(r);if(a.length>0){k.hidden=!1,k.innerHTML=`
        <p class="md-title-small">${A[0]}</p>
        <ul>${a.map(e=>`<li><a href="#${function(e){return{email:`checkout-email`,phone:`checkout-phone`,firstName:`checkout-first-name`,lastName:`checkout-last-name`,address1:`checkout-address1`,city:`checkout-city`,state:`checkout-state`,postalCode:`checkout-postal`,cardName:`checkout-card-name`,cardNumber:`checkout-card-number`,cardExpiry:`checkout-card-expiry`,cardCvc:`checkout-card-cvc`}[e]||`checkout-form`}(e)}">${r[e]}</a></li>`).join(``)}</ul>`,k.focus();return}k.hidden=!0,T.setCurrent(`payment`);let o=s.querySelector(`[data-place-order]`),c=o.querySelector(`[data-place-label]`);o.classList.add(`is-loading`),o.disabled=!0,c.textContent=`Placing order…`,window.setTimeout(()=>{let e=w(),r=j.getValues(),a=M.getValues(),o=P.getValues(),s={id:`AU-${Math.floor(1e5+Math.random()*9e5)}`,date:new Date().toISOString(),email:r.email,phone:r.phone,address:a,shippingMethod:S,payment:{brand:o.brand,last4:o.last4,name:o.cardName},items:n().map(e=>({id:e.product.id,slug:e.product.slug,name:e.product.name,image:e.product.image,option:e.option,qty:e.qty,price:e.product.price})),totals:e};try{sessionStorage.setItem(x,JSON.stringify(s));let e=JSON.parse(localStorage.getItem(b)||`[]`),t=Array.isArray(e)?e:[];if(t.unshift({id:s.id,date:s.date,status:`Processing`,total:s.totals.total,items:s.items}),localStorage.setItem(b,JSON.stringify(t.slice(0,20))),a.saveAddress){let e=JSON.parse(localStorage.getItem(`aurea.addresses`)||`[]`),t=Array.isArray(e)?e:[];t.unshift({id:`addr-${Date.now()}`,label:`Home`,isDefault:t.length===0,...a}),localStorage.setItem(`aurea.addresses`,JSON.stringify(t.slice(0,5)))}localStorage.removeItem(`aurea.coupon`)}catch{}t(),i.navigate(`/order/confirmation`)},700)}),s}export{S as renderCheckoutPage};