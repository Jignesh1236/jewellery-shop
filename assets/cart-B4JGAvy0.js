import{_ as e,f as t,g as n,h as r,m as i,p as a,r as o,t as s,u as c}from"./index-CUDcvy-e.js";import{n as l}from"./totals-CsDY0_ln.js";import{t as u}from"./breadcrumbs-DfW5zqp0.js";import{n as d,r as f,t as p}from"./coupon-form-DhQ9J9Ak.js";var m={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},h=e=>String(e??``).replace(/[&<>"']/g,e=>m[e]);function g({line:t,maxQty:n=99,onQty:r,onRemove:i}){let{key:a,product:s,qty:c,option:l}=t,u=Math.min(99,Math.max(c,Math.min(n,99))),d=document.createElement(`li`);return d.className=`cart-item`,d.dataset.key=a,d.innerHTML=`
    <a class="cart-item__media" href="/product/${h(s.slug)}" tabindex="-1" aria-hidden="true">
      <img src="${h(s.image)}" alt="" width="160" height="160" loading="lazy" decoding="async" />
    </a>
    <div class="cart-item__info">
      <div class="cart-item__head">
        <div>
          <p class="eyebrow cart-item__collection">${h(s.collection||s.categoryLabel)}</p>
          <h3 class="md-title-large cart-item__name">
            <a href="/product/${h(s.slug)}">${h(s.name)}</a>
          </h3>
          ${l?`<p class="cart-item__option md-body-small">${h(s.options?.label||`Option`)}: ${h(l)}</p>`:``}
        </div>
        <button class="icon-btn cart-item__remove" type="button" data-remove aria-label="Remove ${h(s.name)} from bag">
          ${e(`trash`,{size:18})}
        </button>
      </div>
      <p class="cart-item__unit md-body-small">${o(s.price)} each</p>
      <div class="cart-item__controls">
        <div class="qty-stepper" role="group" aria-label="Quantity for ${h(s.name)}">
          <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-dec aria-label="Decrease quantity of ${h(s.name)}" ${c<=1?`disabled`:``}>
            ${e(`minus`,{size:18})}
          </button>
          <span class="qty-stepper__value md-label-large" data-qty aria-live="polite">${c}</span>
          <button class="icon-btn icon-btn--sm qty-stepper__btn" type="button" data-inc aria-label="Increase quantity of ${h(s.name)}" ${c>=u?`disabled`:``}>
            ${e(`plus`,{size:18})}
          </button>
        </div>
        <span class="cart-item__total md-title-large">${o(s.price*c)}</span>
      </div>
      <p class="cart-item__note md-body-small" data-note ${c>=u?``:`hidden`}>
        ${c>=u?`You can order up to ${u} of this piece.`:``}
      </p>
    </div>`,d.querySelector(`[data-inc]`).addEventListener(`click`,()=>r?.(a,c+1)),d.querySelector(`[data-dec]`).addEventListener(`click`,()=>r?.(a,c-1)),d.querySelector(`[data-remove]`).addEventListener(`click`,()=>i?.(a)),d}function _({lines:t=[],onQty:n,onRemove:r}={}){let i=document.createElement(`section`);i.className=`cart-list`,i.setAttribute(`aria-label`,`Items in your bag`);function a(t=[]){let a=`cart-list-count`,o=t.reduce((e,t)=>e+t.qty,0);i.innerHTML=`
      <p class="cart-list__count md-label-large" id="${a}" aria-live="polite">
        ${o} ${o===1?`piece`:`pieces`} in your bag
      </p>
      <ul class="cart-list__items" aria-labelledby="${a}"></ul>
      <a class="text-link cart-list__continue" href="/shop">
        ${e(`arrowLeft`,{size:16})}
        Continue shopping
      </a>`;let s=i.querySelector(`.cart-list__items`);t.forEach(e=>{let t=Math.min(10,Math.max(e.qty,e.product.stock||10));s.append(g({line:e,maxQty:t,onQty:n,onRemove:r}))})}return a(t),{element:i,update:a}}function v({totals:t,hasDiscount:n=!1,checkoutHref:r=`/checkout`}={}){let i=document.createElement(`aside`);return i.className=`cart-summary`,i.setAttribute(`aria-labelledby`,`cart-summary-title`),i.innerHTML=`
    <h2 class="md-headline-small cart-summary__title" id="cart-summary-title">Order summary</h2>
    <dl class="cart-summary__rows" aria-live="polite">
      <div><dt>Subtotal</dt><dd>${o(t.subtotal)}</dd></div>
      ${n||t.discount>0?`<div class="cart-summary__discount"><dt>Promo discount</dt><dd>−${o(t.discount)}</dd></div>`:``}
      <div><dt>Shipping estimate</dt><dd>${t.shipping===0?`Complimentary`:o(t.shipping)}</dd></div>
      <div><dt>Estimated tax</dt><dd>${o(t.tax)}</dd></div>
    </dl>
    <div class="cart-summary__total" aria-live="polite">
      <span class="md-title-medium">Total</span>
      <span class="md-headline-small cart-summary__total-value">${o(t.total)}</span>
    </div>
    <a class="btn btn--filled btn--lg btn--block" href="${r}">
      ${e(`lock`,{size:16})}
      Proceed to checkout
    </a>
    <p class="cart-summary__note md-body-small">
      Secure checkout · Taxes calculated at checkout · 30-day returns on every order.
    </p>`,i}function y(){let o=document.createElement(`div`);o.className=`page page--cart cart-page`;let m=u([{label:`Home`,href:`/`},{label:`Your bag`}]);m.classList.add(`container`,`cart-page__crumbs`);let h=document.createElement(`header`);h.className=`container cart-page__hero`,h.innerHTML=`
    <p class="eyebrow">Your selection</p>
    <h1 class="md-display-medium">Your bag</h1>
    <p class="md-body-large cart-page__lead">Review your pieces, adjust quantities and apply a promo code before checkout.</p>`;let g=document.createElement(`div`);g.className=`container cart-page__body`;let y=_({onQty:(e,t)=>n(e,t),onRemove:e=>{let n=t().find(t=>t.key===e);r(e),n&&s(`${n.product.name} removed from your bag`,{actionLabel:`Undo`,onAction:()=>c(n.product.id,n.qty,n.option)})}}),b=document.createElement(`div`);b.className=`cart-page__summary`;let x=d({onChange:()=>S()});function S(){let n=t(),r=n.length===0;if(g.classList.toggle(`cart-page__body--empty`,r),r){g.replaceChildren(function(){let t=document.createElement(`div`);return t.className=`empty-cart`,t.innerHTML=`
    <span class="empty-cart__icon" aria-hidden="true">${e(`bag`,{size:32})}</span>
    <h2 class="md-headline-medium empty-cart__title">Your bag is empty</h2>
    <p class="md-body-large empty-cart__copy">
      Nothing here yet. Explore our rings, necklaces, earrings and bracelets —
      each piece is made by hand in small batches.
    </p>
    <div class="empty-cart__actions">
      <a class="btn btn--filled btn--lg" href="/shop">
        Explore the collection
        ${e(`arrowRight`,{size:18})}
      </a>
      <a class="btn btn--outlined btn--lg" href="/wishlist">View your wishlist</a>
    </div>`,t}());return}let i=f()?p:0,o=l({subtotal:a(),discountRate:i});y.update(n),b.replaceChildren(x,v({totals:o,hasDiscount:i>0}));let s=document.createElement(`div`);s.className=`cart-page__list`,s.append(y.element),g.replaceChildren(s,b)}o.append(m,h,g),S();let C=i(S);return o.addEventListener(`aurea:destroy`,C),o}export{y as renderCartPage};