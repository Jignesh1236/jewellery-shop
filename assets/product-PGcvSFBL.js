import{E as e,T as t,_ as n,b as r,c as i,i as a,l as o,s,t as c,u as l}from"./index-CUDcvy-e.js";import{t as u}from"./breadcrumbs-DfW5zqp0.js";import{n as d,t as f}from"./product-card-X9_dThnZ.js";function p({gallery:e=[],name:t=``}={}){let r=document.createElement(`div`);r.className=`product-gallery`;let i=0;r.innerHTML=`
    <div class="product-gallery__stage">
      <img class="product-gallery__img" data-main src="" alt="" width="1000" height="1250" fetchpriority="high" decoding="async" />
      <span class="badge badge--gold product-gallery__badge" data-badge hidden></span>
      ${e.length>1?`
      <div class="product-gallery__nav">
        <button class="icon-btn icon-btn--bordered" type="button" data-prev aria-label="Previous image">
          ${n(`arrowLeft`,{size:20})}
        </button>
        <button class="icon-btn icon-btn--bordered" type="button" data-next aria-label="Next image">
          ${n(`arrowRight`,{size:20})}
        </button>
      </div>`:``}
    </div>
    ${e.length>1?`
    <div class="product-gallery__thumbs" role="group" aria-label="${t} images" data-thumbs></div>
    <p class="visually-hidden" aria-live="polite" data-live></p>`:``}`;let a=r.querySelector(`[data-main]`),o=r.querySelector(`[data-live]`),s=r.querySelector(`[data-thumbs]`);function c(){let n=e[i]||{src:``,alt:t};a.src=n.src,a.alt=n.alt,o&&(o.textContent=`Image ${i+1} of ${e.length}: ${n.alt}`),s?.querySelectorAll(`button`).forEach((e,t)=>{e.setAttribute(`aria-current`,t===i?`true`:`false`)})}function l(t,n=!1){i=(t+e.length)%e.length,c(),n&&s?.querySelectorAll(`button`)[i]?.focus()}return e.length>1&&(e.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.className=`product-gallery__thumb`,n.setAttribute(`aria-label`,`Show image ${t+1}: ${e.alt}`),n.innerHTML=`<img src="${e.src}" alt="" width="96" height="96" loading="lazy" decoding="async" />`,n.addEventListener(`click`,()=>l(t)),s.append(n)}),r.querySelector(`[data-prev]`).addEventListener(`click`,()=>l(i-1)),r.querySelector(`[data-next]`).addEventListener(`click`,()=>l(i+1)),s.addEventListener(`keydown`,e=>{e.key===`ArrowRight`?(e.preventDefault(),l(i+1,!0)):e.key===`ArrowLeft`&&(e.preventDefault(),l(i-1,!0))})),c(),r}function m(e){let t=document.createElement(`div`);t.className=`product-info`,t.innerHTML=`
    <p class="eyebrow">${e.collection}</p>
    <h1 class="md-display-small product-info__title">${e.name}</h1>
    <div class="product-info__rating">
      <a class="product-info__reviews-link" href="#reviews">${d(e.rating,e.reviews)}</a>
    </div>
    <div class="product-info__price" data-price>${a({price:e.price,compareAt:e.compareAt,size:`lg`})}</div>
    <p class="md-body-large product-info__blurb">${e.blurb}</p>
    <p class="product-info__material md-body-small">${e.material}</p>
    <div class="product-info__meta">
      <p class="product-info__stock md-body-small" data-stock>
        <span class="product-info__stock-dot" aria-hidden="true"></span>
        <span data-stock-text></span>
      </p>
      <span class="product-info__sep" aria-hidden="true">·</span>
      <p class="product-info__sku md-label-medium">SKU ${e.sku}</p>
    </div>
    <p class="visually-hidden" aria-live="polite" data-live></p>`;let n=t.querySelector(`[data-stock-text]`),r=t.querySelector(`[data-live]`);return n.textContent=e.stock>5?`In stock — ready to ship`:e.stock>0?`Only ${e.stock} left — made in small batches`:`Currently unavailable`,{element:t,update:function({option:t=``}={}){r&&(r.textContent=t?`${e.name}, option ${t}. In stock, ${e.stock} available.`:``)}}}function h({label:e=`Option`,values:t=[],value:n=``,name:r=`variant`,onChange:i=()=>{}}={}){let a=document.createElement(`fieldset`);a.className=`variant-selector`;let o=document.createElement(`legend`);o.className=`variant-selector__legend md-label-large`,o.innerHTML=`${e} <span class="variant-selector__chosen" data-chosen></span>`;let s=document.createElement(`div`);s.className=`variant-selector__options`;let c=t.includes(n)?n:t[0]||``;t.forEach((e,t)=>{let n=`${r}-${t}`,i=document.createElement(`label`);i.className=`variant-option`,i.htmlFor=n,i.innerHTML=`
      <input class="variant-option__input" type="radio" id="${n}" name="${r}" value="${e}" />
      <span class="variant-option__chip">${e}</span>`,s.append(i)}),a.append(o,s);let l=a.querySelector(`[data-chosen]`),u=[...a.querySelectorAll(`input`)];function d(){u.forEach(e=>{e.checked=e.value===c}),l.textContent=c?`· ${c}`:``}return s.addEventListener(`change`,e=>{e.target instanceof HTMLInputElement&&(c=e.target.value,d(),i(c))}),d(),{element:a,getValue:()=>c,setValue(e){t.includes(e)&&(c=e,d())}}}function g({value:e=1,min:t=1,max:r=10,onChange:i=()=>{}}={}){let a=Math.max(t,Math.min(99,r||10)),o=Math.min(a,Math.max(t,e)),s=document.createElement(`div`);s.className=`quantity-selector`,s.innerHTML=`
    <label class="quantity-selector__label md-label-large" for="product-qty">Quantity</label>
    <div class="quantity-selector__control">
      <button class="icon-btn icon-btn--sm quantity-selector__btn" type="button" data-dec aria-label="Decrease quantity">
        ${n(`minus`,{size:18})}
      </button>
      <input class="quantity-selector__input" id="product-qty" data-input type="text" inputmode="numeric" pattern="[0-9]*" value="${o}" aria-describedby="product-qty-note" />
      <button class="icon-btn icon-btn--sm quantity-selector__btn" type="button" data-inc aria-label="Increase quantity">
        ${n(`plus`,{size:18})}
      </button>
    </div>
    <p class="quantity-selector__note md-body-small" id="product-qty-note" data-note aria-live="polite"></p>`;let c=s.querySelector(`[data-input]`),l=s.querySelector(`[data-dec]`),u=s.querySelector(`[data-inc]`),d=s.querySelector(`[data-note]`);function f(e=!1){c.value=String(o),l.disabled=o<=t,u.disabled=o>=a,d.textContent=o>=a?`Maximum ${a} per order for this piece.`:``,e&&i(o)}function p(e,n=!0){let r=Math.floor(Number(e));Number.isFinite(r)?(o=Math.min(a,Math.max(t,r)),f(n)):f()}return l.addEventListener(`click`,()=>p(o-1)),u.addEventListener(`click`,()=>p(o+1)),c.addEventListener(`change`,()=>p(c.value)),c.addEventListener(`keydown`,e=>{e.key===`ArrowUp`?(e.preventDefault(),p(o+1)):e.key===`ArrowDown`&&(e.preventDefault(),p(o-1))}),f(),{element:s,getValue:()=>o,setValue:e=>p(e,!1)}}function _({product:e,onSubmit:t=()=>{}}={}){let r=document.createElement(`div`);r.className=`add-to-cart`;let a=e.stock<=0;r.innerHTML=`
    <div class="add-to-cart__row">
      <button class="btn btn--filled btn--lg add-to-cart__primary" type="button" data-add ${a?`disabled`:``}>
        ${n(`bag`,{size:18})}
        <span data-add-label>${a?`Currently unavailable`:`Add to bag`}</span>
      </button>
      <button class="icon-btn icon-btn--bordered add-to-cart__wish" type="button" data-wish aria-pressed="false" aria-label="Add ${e.name} to wishlist">
        ${n(`heart`,{size:20})}
      </button>
    </div>
    <button class="btn btn--outlined btn--lg btn--block" type="button" data-buy ${a?`disabled`:``}>
      Buy it now
    </button>
    <p class="add-to-cart__note md-body-small">
      ${n(`shield`,{size:16})}
      Complimentary shipping over $250 · 30-day returns · Two-year warranty
    </p>`;let l=r.querySelector(`[data-add]`),u=r.querySelector(`[data-add-label]`),d=r.querySelector(`[data-buy]`),f=r.querySelector(`[data-wish]`);function p(t){f.classList.toggle(`is-active`,t),f.setAttribute(`aria-pressed`,String(t)),f.setAttribute(`aria-label`,t?`Remove ${e.name} from wishlist`:`Add ${e.name} to wishlist`)}p(s(e.id));let m=i(t=>p(t.includes(e.id)));f.addEventListener(`click`,()=>{let t=o(e.id);c(t?`${e.name} saved to your wishlist`:`${e.name} removed from your wishlist`)});let h=null;return l.addEventListener(`click`,()=>{a||(t(`add`),l.classList.add(`is-added`),u.textContent=`Added to bag`,l.querySelector(`.icon`).outerHTML=n(`check`,{size:18}),clearTimeout(h),h=setTimeout(()=>{l.isConnected&&(l.classList.remove(`is-added`),u.textContent=`Add to bag`,l.querySelector(`.icon`).outerHTML=n(`bag`,{size:18}))},1800))}),d.addEventListener(`click`,()=>{a||t(`buy`)}),r.addEventListener(`aurea:destroy`,()=>{m(),clearTimeout(h)}),r}function v(e){let t=document.createElement(`section`);t.className=`product-tabs`,t.setAttribute(`aria-label`,`Piece information`);let n=r.find(e=>e.q.includes(`delivery`)),i=r.find(e=>e.q.includes(`return`)),a=r.find(e=>e.q.includes(`gift`)),o=[{id:`details`,label:`Details`,html:`<p class="md-body-large product-tabs__lead">${e.description}</p>`},{id:`specs`,label:`Specifications`,html:`
        <dl class="product-tabs__specs">
          ${e.specs.map(([e,t])=>`<div><dt class="md-label-medium">${e}</dt><dd class="md-body-medium">${t}</dd></div>`).join(``)}
          <div><dt class="md-label-medium">Reference</dt><dd class="md-body-medium">${e.sku}</dd></div>
        </dl>`},{id:`shipping`,label:`Shipping &amp; returns`,html:`
        <div class="product-tabs__stack">
          <p class="md-body-medium">${n?n.a:``}</p>
          <p class="md-body-medium">${i?i.a:``}</p>
          <p class="md-body-medium">${a?a.a:``}</p>
        </div>`}];t.innerHTML=`
    <div class="product-tabs__list" role="tablist" aria-label="Piece information">
      ${o.map((e,t)=>`
        <button
          class="product-tabs__tab md-label-large"
          type="button"
          role="tab"
          id="tab-${e.id}"
          aria-controls="panel-${e.id}"
          aria-selected="${t===0}"
          tabindex="${t===0?`0`:`-1`}">${e.label}</button>`).join(``)}
    </div>
    ${o.map((e,t)=>`
      <div
        class="product-tabs__panel"
        role="tabpanel"
        id="panel-${e.id}"
        aria-labelledby="tab-${e.id}"
        tabindex="0"
        ${t===0?``:`hidden`}>${e.html}</div>`).join(``)}`;let s=[...t.querySelectorAll(`[role="tab"]`)],c=[...t.querySelectorAll(`[role="tabpanel"]`)];function l(e,t=!1){s.forEach((t,n)=>{let r=n===e;t.setAttribute(`aria-selected`,String(r)),t.tabIndex=r?0:-1,c[n].hidden=!r}),t&&s[e].focus()}return s.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,e=>{e.key===`ArrowRight`?(e.preventDefault(),l((t+1)%s.length,!0)):e.key===`ArrowLeft`?(e.preventDefault(),l((t-1+s.length)%s.length,!0)):e.key===`Home`?(e.preventDefault(),l(0,!0)):e.key===`End`&&(e.preventDefault(),l(s.length-1,!0))})}),t}var y=[{name:`Ananya M.`,date:`12 November 2026`,rating:5,title:`More beautiful in person`,body:`The finish is flawless and the weight feels just right. It arrived in the loveliest box with a care card and a handwritten note.`},{name:`Claire D.`,date:`28 October 2026`,rating:5,title:`An instant heirloom`,body:`I have worn it every day since it arrived and it still catches the light like the first morning. Client care was so helpful with sizing.`}];function b(e){let t=document.createElement(`section`);t.className=`product-reviews`,t.id=`reviews`,t.setAttribute(`aria-labelledby`,`reviews-title`);let r=Math.max(1,e.reviews);t.innerHTML=`
    <div class="container--narrow">
      <p class="eyebrow">Client reviews</p>
      <h2 class="md-headline-large product-reviews__title" id="reviews-title">What clients say</h2>

      <div class="product-reviews__summary">
        <div class="product-reviews__score">
          <span class="product-reviews__number">${e.rating.toFixed(1)}</span>
          ${d(e.rating)}
          <span class="md-body-small">${r} verified review${r===1?``:`s`}</span>
        </div>
        <ul class="product-reviews__dist" aria-label="Rating distribution">
          ${[{stars:5,pct:84},{stars:4,pct:11},{stars:3,pct:3},{stars:2,pct:1},{stars:1,pct:1}].map(e=>`
            <li class="product-reviews__dist-row">
              <span class="md-body-small">${e.stars} star${e.stars===1?``:`s`}</span>
              <span class="product-reviews__bar" aria-hidden="true"><span style="width:${e.pct}%"></span></span>
              <span class="md-body-small product-reviews__pct">${e.pct}%</span>
            </li>`).join(``)}
        </ul>
      </div>

      <ul class="product-reviews__list" data-list></ul>

      <div class="product-reviews__write">
        <button class="btn btn--outlined" type="button" data-toggle-review aria-expanded="false" aria-controls="review-form">
          Write a review
        </button>
        <form class="product-reviews__form card-surface" id="review-form" data-form hidden novalidate>
          <h3 class="md-title-large">Share your thoughts</h3>
          <div class="field-row field-row--2">
            <div class="field">
              <label class="field__label" for="review-name">Your name</label>
              <input id="review-name" name="name" type="text" autocomplete="name" />
            </div>
            <div class="field">
              <label class="field__label" for="review-rating">Rating</label>
              <select id="review-rating" name="rating">
                <option value="5">5 — Exceptional</option>
                <option value="4">4 — Lovely</option>
                <option value="3">3 — Good</option>
                <option value="2">2 — Fair</option>
                <option value="1">1 — Poor</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field__label" for="review-body">Your review</label>
            <textarea id="review-body" name="body" rows="4" placeholder="Tell others about the piece, fit and finish…"></textarea>
          </div>
          <p class="field__error" data-error role="alert"></p>
          <div class="product-reviews__form-actions">
            <button class="btn btn--filled" type="submit">Submit review</button>
            <button class="btn btn--text" type="button" data-cancel-review>Cancel</button>
          </div>
        </form>
      </div>
    </div>`;let i=t.querySelector(`[data-list]`),a=t.querySelector(`[data-toggle-review]`),o=t.querySelector(`[data-form]`),s=t.querySelector(`[data-error]`);function l(e){let t=document.createElement(`li`);return t.className=`product-review`,t.innerHTML=`
      <div class="product-review__top">
        <span class="product-review__stars" aria-label="Rated ${e.rating} out of 5">${function(e){return Array.from({length:e},()=>n(`star`,{size:16})).join(``)}(e.rating)}</span>
        <span class="badge badge--gold">Verified buyer</span>
      </div>
      <h3 class="product-review__title md-title-small">${e.title}</h3>
      <p class="product-review__body md-body-medium">${e.body}</p>
      <p class="product-review__meta md-body-small">${e.name} · ${e.date}</p>`,t}y.forEach(e=>i.append(l(e)));function u(e){o.hidden=!e,a.setAttribute(`aria-expanded`,String(e)),e?o.querySelector(`#review-name`).focus():a.focus()}return a.addEventListener(`click`,()=>u(o.hidden)),t.querySelector(`[data-cancel-review]`).addEventListener(`click`,()=>{s.textContent=``,u(!1)}),o.addEventListener(`submit`,e=>{e.preventDefault();let t=o.querySelector(`#review-name`).value.trim(),n=o.querySelector(`#review-body`).value.trim(),r=Number(o.querySelector(`#review-rating`).value);if(!t){s.textContent=`Please tell us your name.`,o.querySelector(`#review-name`).focus();return}if(n.length<10){s.textContent=`Please write at least 10 characters.`,o.querySelector(`#review-body`).focus();return}s.textContent=``;let a={name:t,date:new Date().toLocaleDateString(`en-US`,{day:`numeric`,month:`long`,year:`numeric`}),rating:r,title:`Verified client review`,body:n.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])};i.prepend(l(a)),o.reset(),u(!1),c(`Thank you — your review has been posted.`)}),t}function x(t){let r=e(t,4),i=document.createElement(`section`);i.className=`related`,i.setAttribute(`aria-labelledby`,`related-title`),i.innerHTML=`
    <div class="container">
      <div class="related__head">
        <div>
          <p class="eyebrow">Complete the look</p>
          <h2 class="md-headline-large related__title" id="related-title">You may also like</h2>
        </div>
        <a class="text-link" href="/shop">
          View all jewellery
          ${n(`arrowRight`,{size:18})}
        </a>
      </div>
      <div class="related__track" role="list"></div>
    </div>`;let a=i.querySelector(`.related__track`);return r.forEach((e,t)=>{let n=f(e);n.setAttribute(`role`,`listitem`),n.dataset.reveal=``,n.dataset.revealDelay=String(Math.min(t,3)),a.append(n)}),i}function S(e){let n=t(e.params.slug);if(!n){let e=document.createElement(`section`);return e.className=`container product-missing`,e.dataset.notFound=`true`,e.innerHTML=`
      <p class="eyebrow">Piece not found</p>
      <h1 class="md-display-small">We couldn’t find that piece.</h1>
      <p class="md-body-large">It may have been renamed or retired from the collection. Explore the shop for current pieces.</p>
      <a class="btn btn--filled" href="/shop">Explore the collection</a>`,e}let r=document.createElement(`div`);r.className=`page page--product product-page`;let i=n.options?.values?.includes(e.query.get(`option`))?e.query.get(`option`):n.options?.values?.[0]||``,a=u([{label:`Home`,href:`/`},{label:`Shop`,href:`/shop`},{label:n.categoryLabel,href:`/shop?category=${n.category}`},{label:n.name}]);a.classList.add(`container`,`product-page__crumbs`);let o=document.createElement(`div`);o.className=`container product-page__main`;let s=p({gallery:n.gallery||[{src:n.image,alt:n.name}],name:n.name}),d=s.querySelector(`[data-badge]`);d&&(n.badge?(d.textContent=n.badge,d.hidden=!1):n.compareAt>n.price&&(d.textContent=`Sale`,d.hidden=!1,d.className=`badge badge--sale product-gallery__badge`));let f=m(n),y=n.options?h({label:n.options.label,values:n.options.values,value:i,name:`product-option-${n.id}`,onChange:C}):null,S=g({value:1,min:1,max:Math.min(10,Math.max(1,n.stock)),onChange:()=>{}});function C(e){f.update({option:e});let t=new URL(window.location.href);e?t.searchParams.set(`option`,e):t.searchParams.delete(`option`),history.replaceState(history.state,``,t)}let w=document.createElement(`div`);w.className=`product-page__buybox`;let T=document.createElement(`div`);T.className=`product-page__sticky`;let E=_({product:n,onSubmit:t=>{if(n.stock<=0)return;let r=y?y.getValue():``,i=S.getValue();l(n.id,i,r),t===`buy`?e.navigate(`/checkout`):(c(`${n.name} added to your bag`),document.dispatchEvent(new CustomEvent(`aurea:open-cart`)))}});T.append(y?y.element:``,S.element,E),w.append(f.element,T),o.append(s,w),C(i);let D=document.createElement(`div`);return D.className=`container product-page__tabs`,D.append(v(n)),r.append(a,o,D,b(n),x(n)),r}export{S as renderProductPage};