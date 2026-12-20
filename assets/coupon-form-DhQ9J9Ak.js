import{_ as e,t,v as n}from"./index-CUDcvy-e.js";var r=`aurea.coupon`,i=(n?.promoCode||`AUREA10`).toUpperCase(),a=.1;function o(){try{let e=localStorage.getItem(r);return e&&e.toUpperCase()===i?i:null}catch{return null}}function s(e){try{e?localStorage.setItem(r,e):localStorage.removeItem(r)}catch{}}function c({onChange:n=()=>{}}={}){let r=document.createElement(`div`);r.className=`coupon-form`;let c=o();function l(){r.innerHTML=`
      <p class="coupon-form__applied" role="status">
        <span class="coupon-form__applied-chip md-label-large">
          ${e(`check`,{size:16})}
          ${c} applied — 10% off
        </span>
        <button class="coupon-form__remove md-body-small" type="button" data-remove>Remove code</button>
      </p>`,r.querySelector(`[data-remove]`).addEventListener(`click`,()=>{c=null,s(null),u(),n(0),t(`Promo code removed.`)})}function u(){r.innerHTML=`
      <form class="coupon-form__form" novalidate>
        <label class="field__label" for="cart-coupon">Promo code</label>
        <div class="coupon-form__row">
          <input class="coupon-form__input md-body-medium" id="cart-coupon" name="coupon" type="text" autocomplete="off" autocapitalize="characters" placeholder="e.g. ${i}" aria-describedby="cart-coupon-error" />
          <button class="btn btn--outlined btn--sm coupon-form__apply" type="submit">Apply</button>
        </div>
        <p class="field__error" id="cart-coupon-error" data-error role="alert"></p>
      </form>`;let e=r.querySelector(`form`),o=r.querySelector(`#cart-coupon`),u=r.querySelector(`[data-error]`);e.addEventListener(`submit`,e=>{e.preventDefault();let r=o.value.trim().toUpperCase();r?r===i?(o.removeAttribute(`aria-invalid`),u.textContent=``,c=i,s(c),l(),n(a),t(`Code ${i} applied — 10% off your order.`)):(u.textContent=`“${r}” isn’t a valid code. Check the spelling and try again.`,o.setAttribute(`aria-invalid`,`true`),o.focus()):(u.textContent=`Enter a promo code first.`,o.focus())}),o.addEventListener(`input`,()=>{o.getAttribute(`aria-invalid`)===`true`&&(o.removeAttribute(`aria-invalid`),u.textContent=``)})}return c?l():u(),r}export{c as n,o as r,a as t};