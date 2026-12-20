import{t as e}from"./breadcrumbs-DfW5zqp0.js";import{_ as t,a as n,r,t as i,u as a}from"./index-CUDcvy-e.js";var o=[{id:`profile`,label:`Profile`,icon:`user`},{id:`orders`,label:`Orders`,icon:`package`},{id:`addresses`,label:`Addresses`,icon:`pin`}];function s({current:e=`profile`,onSelect:n=()=>{},onSignOut:r=()=>{}}={}){let i=e,a=document.createElement(`nav`);a.className=`account-nav`,a.setAttribute(`aria-label`,`Account sections`);function s(){a.innerHTML=`
      <ul class="account-nav__list">
        ${o.map(e=>`
          <li>
            <button class="account-nav__btn${e.id===i?` is-active`:``}" type="button" data-tab="${e.id}" ${e.id===i?`aria-current="page"`:``}>
              ${t(e.icon,{size:18})}
              <span>${e.label}</span>
            </button>
          </li>`).join(``)}
        <li>
          <a class="account-nav__btn" href="/wishlist">
            ${t(`heart`,{size:18})}
            <span>Wishlist</span>
          </a>
        </li>
      </ul>
      <button class="account-nav__signout" type="button" data-signout>
        ${t(`arrowUpRight`,{size:18})}
        <span>Sign out</span>
      </button>`}return a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-tab]`);t?n(t.dataset.tab):e.target.closest(`[data-signout]`)&&r()}),s(),{element:a,setCurrent(e){i=e,s()}}}var c=`aurea.user`,l=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function u({onUserChange:e=()=>{}}={}){let t=document.createElement(`div`);t.className=`account-panel`;let n=function(){try{return JSON.parse(localStorage.getItem(c)||`null`)||{}}catch{return{}}}();t.innerHTML=`
    <div class="account-panel__head">
      <div>
        <p class="eyebrow">Your details</p>
        <h2 class="md-headline-medium account-panel__title">Profile</h2>
      </div>
    </div>

    <form class="account-form" data-profile novalidate>
      <div class="field-row field-row--2">
        <div class="field" data-field="name">
          <label class="field__label" for="account-name">Full name</label>
          <input id="account-name" name="name" type="text" autocomplete="name" value="${n.name||``}" aria-describedby="account-name-error" />
          <p class="field__error" id="account-name-error" role="alert"></p>
        </div>
        <div class="field" data-field="email">
          <label class="field__label" for="account-email">Email address</label>
          <input id="account-email" name="email" type="email" autocomplete="email" value="${n.email||``}" aria-describedby="account-email-error" />
          <p class="field__error" id="account-email-error" role="alert"></p>
        </div>
      </div>
      <div class="field" data-field="phone">
        <label class="field__label" for="account-phone">Phone <span class="field__optional">(optional)</span></label>
        <input id="account-phone" name="phone" type="tel" autocomplete="tel" value="${n.phone||``}" />
      </div>
      <div class="account-form__actions">
        <button class="btn btn--filled" type="submit">Save changes</button>
        <button class="btn btn--outlined" type="button" data-toggle-password aria-expanded="false" aria-controls="account-password-block">Change password</button>
      </div>
      <p class="account-form__status md-body-small" data-status role="status" aria-live="polite"></p>
    </form>

    <form class="account-form account-form--password" id="account-password-block" data-password hidden novalidate>
      <h3 class="md-title-large">Change password</h3>
      <div class="field-row field-row--2">
        <div class="field" data-field="newPassword">
          <label class="field__label" for="account-new-password">New password</label>
          <input id="account-new-password" name="newPassword" type="password" autocomplete="new-password" aria-describedby="account-newPassword-error" />
          <p class="field__error" id="account-newPassword-error" role="alert"></p>
        </div>
        <div class="field" data-field="confirmPassword">
          <label class="field__label" for="account-confirm-password">Confirm password</label>
          <input id="account-confirm-password" name="confirmPassword" type="password" autocomplete="new-password" aria-describedby="account-confirmPassword-error" />
          <p class="field__error" id="account-confirmPassword-error" role="alert"></p>
        </div>
      </div>
      <div class="account-form__actions">
        <button class="btn btn--filled btn--sm" type="submit">Update password</button>
        <button class="btn btn--text btn--sm" type="button" data-cancel-password>Cancel</button>
      </div>
    </form>`;let r=t.querySelector(`[data-profile]`),a=t.querySelector(`[data-password]`),o=t.querySelector(`[data-toggle-password]`),s=t.querySelector(`[data-status]`);function u(e,t,n){let r=e.querySelector(`[data-field="${t}"]`),i=r.querySelector(`input`);r.classList.toggle(`is-invalid`,!!n),i.setAttribute(`aria-invalid`,n?`true`:`false`),r.querySelector(`.field__error`).textContent=n||``}r.addEventListener(`submit`,t=>{t.preventDefault();let n=r.querySelector(`#account-name`),a=r.querySelector(`#account-email`),o=r.querySelector(`#account-phone`),d=!0;if(n.value.trim().length<2?(u(r,`name`,`Enter your full name.`),d=!1):u(r,`name`,``),l.test(a.value.trim())?u(r,`email`,``):(u(r,`email`,`Enter a valid email address.`),d=!1),!d){(r.querySelector(`.is-invalid input`)||n).focus();return}let f={name:n.value.trim(),email:a.value.trim().toLowerCase(),phone:o.value.trim()};try{localStorage.setItem(c,JSON.stringify(f))}catch{}e(f),s.textContent=`Profile saved.`,i(`Profile updated.`)});function d(e){a.hidden=!e,o.setAttribute(`aria-expanded`,String(e)),e&&a.querySelector(`#account-new-password`).focus()}return o.addEventListener(`click`,()=>d(a.hidden)),t.querySelector(`[data-cancel-password]`).addEventListener(`click`,()=>{a.reset(),u(a,`newPassword`,``),u(a,`confirmPassword`,``),d(!1),o.focus()}),a.addEventListener(`submit`,e=>{e.preventDefault();let t=a.querySelector(`#account-new-password`),n=a.querySelector(`#account-confirm-password`),r=!0;t.value.length<6?(u(a,`newPassword`,`Passwords are at least 6 characters.`),r=!1):u(a,`newPassword`,``),n.value!==t.value||!n.value?(u(a,`confirmPassword`,`Passwords do not match.`),r=!1):u(a,`confirmPassword`,``),r?(a.reset(),d(!1),i(`Password updated.`)):(a.querySelector(`.is-invalid input`)||t).focus()}),t}var d={Processing:`clock`,Shipped:`truck`,Delivered:`check`,Cancelled:`close`};function f(e){let n=document.createElement(`li`);n.className=`order-card`;let o=e.items.reduce((e,t)=>e+t.qty,0),s=new Date(e.date).toLocaleDateString(`en-US`,{day:`numeric`,month:`long`,year:`numeric`}),c=e.status===`Delivered`?`badge--gold`:`badge--primary`;n.innerHTML=`
    <div class="order-card__head">
      <div class="order-card__id">
        <span class="md-label-medium">Order</span>
        <span class="md-title-small">${e.id}</span>
      </div>
      <span class="badge ${c} order-card__status">
        ${t(d[e.status]||`clock`,{size:12})}
        ${e.status}
      </span>
    </div>

    <p class="order-card__meta md-body-small">Placed ${s} · ${o} ${o===1?`piece`:`pieces`}</p>

    <ul class="order-card__thumbs" aria-label="Items in this order">
      ${e.items.slice(0,4).map(e=>`<li><img src="${e.image}" alt="${e.name}" width="56" height="56" loading="lazy" decoding="async" /></li>`).join(``)}
      ${e.items.length>4?`<li class="order-card__more md-body-small">+${e.items.length-4}</li>`:``}
    </ul>

    <div class="order-card__details" data-details hidden>
      <ul class="order-card__lines">
        ${e.items.map(e=>`
          <li>
            <span>${e.name}${e.option?` <span class="order-card__option">(${e.option})</span>`:``} × ${e.qty}</span>
            <span>${r(e.price*e.qty)}</span>
          </li>`).join(``)}
      </ul>
    </div>

    <div class="order-card__foot">
      <span class="order-card__total md-title-medium">${r(e.total)}</span>
      <div class="order-card__actions">
        <button class="btn btn--text btn--sm" type="button" data-toggle aria-expanded="false">View details</button>
        <button class="btn btn--outlined btn--sm" type="button" data-reorder>Reorder</button>
      </div>
    </div>`;let l=n.querySelector(`[data-details]`),u=n.querySelector(`[data-toggle]`);return u.addEventListener(`click`,()=>{let e=l.hidden;l.hidden=!e,u.setAttribute(`aria-expanded`,String(e)),u.textContent=e?`Hide details`:`View details`}),n.querySelector(`[data-reorder]`).addEventListener(`click`,()=>{e.items.forEach(e=>a(e.id,e.qty,e.option||``)),i(`Items added to your bag`),document.dispatchEvent(new CustomEvent(`aurea:open-cart`))}),n}var p=`aurea.orders`,m=[`All`,`Processing`,`Delivered`];function h(){try{let e=JSON.parse(localStorage.getItem(p)||`[]`);return Array.isArray(e)?e:[]}catch{return[]}}function g(){let e=document.createElement(`div`);e.className=`account-panel`;let n=h(),r=`All`;function i(){let a=r===`All`?n:n.filter(e=>e.status===r);e.innerHTML=`
      <div class="account-panel__head">
        <div>
          <p class="eyebrow">Your purchases</p>
          <h2 class="md-headline-medium account-panel__title">Order history</h2>
        </div>
      </div>
      <div class="order-history__filters" role="group" aria-label="Filter orders by status">
        ${m.map(e=>`<button class="order-history__filter${e===r?` is-active`:``}" type="button" data-filter="${e}" aria-pressed="${e===r}">${e}</button>`).join(``)}
      </div>
      <div data-list></div>`;let o=e.querySelector(`[data-list]`);if(a.length===0)o.innerHTML=`
        <div class="order-history__empty">
          ${t(`package`,{size:28})}
          <p class="md-title-medium">${n.length===0?`No orders yet`:`No ${r.toLowerCase()} orders`}</p>
          <p class="md-body-medium">${n.length===0?`When you place an order, it will appear here so you can track and reorder it.`:`Try a different status filter.`}</p>
          ${n.length===0?`<a class="btn btn--filled" href="/shop">Explore the collection</a>`:``}
        </div>`;else{let e=document.createElement(`ul`);e.className=`order-history__list`,a.forEach(t=>e.append(f(t))),o.replaceChildren(e)}e.querySelectorAll(`[data-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.filter,i()})})}return i(),e}var _=[`United States`,`Canada`,`United Kingdom`,`Australia`,`India`,`France`,`Germany`,`Singapore`];function v({address:e=null,onSubmit:t=()=>{},onCancel:n=()=>{}}={}){let r=document.createElement(`form`);r.className=`address-form`,r.noValidate=!0;let i=(t,n=``)=>e?.[t]??n;r.innerHTML=`
    <div class="field-row field-row--2">
      <div class="field" data-field="label">
        <label class="field__label" for="addr-label">Label</label>
        <input id="addr-label" name="label" type="text" value="${i(`label`,`Home`)}" placeholder="Home, Work…" />
      </div>
      <div class="field" data-field="country">
        <label class="field__label" for="addr-country">Country</label>
        <select id="addr-country" name="country">
          ${_.map(e=>`<option value="${e}" ${e===i(`country`,`United States`)?`selected`:``}>${e}</option>`).join(``)}
        </select>
      </div>
    </div>
    <div class="field-row field-row--2">
      <div class="field" data-field="firstName">
        <label class="field__label" for="addr-first">First name</label>
        <input id="addr-first" name="firstName" type="text" autocomplete="given-name" value="${i(`firstName`)}" aria-describedby="addr-first-error" />
        <p class="field__error" id="addr-first-error" role="alert"></p>
      </div>
      <div class="field" data-field="lastName">
        <label class="field__label" for="addr-last">Last name</label>
        <input id="addr-last" name="lastName" type="text" autocomplete="family-name" value="${i(`lastName`)}" aria-describedby="addr-last-error" />
        <p class="field__error" id="addr-last-error" role="alert"></p>
      </div>
    </div>
    <div class="field" data-field="address1">
      <label class="field__label" for="addr-line1">Street address</label>
      <input id="addr-line1" name="address1" type="text" autocomplete="address-line1" value="${i(`address1`)}" aria-describedby="addr-line1-error" />
      <p class="field__error" id="addr-line1-error" role="alert"></p>
    </div>
    <div class="field">
      <label class="field__label" for="addr-line2">Apartment, suite, etc. <span class="field__optional">(optional)</span></label>
      <input id="addr-line2" name="address2" type="text" autocomplete="address-line2" value="${i(`address2`)}" />
    </div>
    <div class="field-row field-row--3">
      <div class="field" data-field="city">
        <label class="field__label" for="addr-city">City</label>
        <input id="addr-city" name="city" type="text" autocomplete="address-level2" value="${i(`city`)}" aria-describedby="addr-city-error" />
        <p class="field__error" id="addr-city-error" role="alert"></p>
      </div>
      <div class="field" data-field="state">
        <label class="field__label" for="addr-state">State / region</label>
        <input id="addr-state" name="state" type="text" autocomplete="address-level1" value="${i(`state`)}" aria-describedby="addr-state-error" />
        <p class="field__error" id="addr-state-error" role="alert"></p>
      </div>
      <div class="field" data-field="postalCode">
        <label class="field__label" for="addr-postal">Postal code</label>
        <input id="addr-postal" name="postalCode" type="text" autocomplete="postal-code" value="${i(`postalCode`)}" aria-describedby="addr-postal-error" />
        <p class="field__error" id="addr-postal-error" role="alert"></p>
      </div>
    </div>
    <label class="choice">
      <input type="checkbox" name="isDefault" ${i(`isDefault`,!1)?`checked`:``} />
      Set as default address
    </label>
    <div class="address-form__actions">
      <button class="btn btn--filled" type="submit">${e?`Save address`:`Add address`}</button>
      <button class="btn btn--text" type="button" data-cancel>Cancel</button>
    </div>`;let a={firstName:e=>e.trim().length>=2?``:`Required`,lastName:e=>e.trim().length>=2?``:`Required`,address1:e=>e.trim().length>=4?``:`Required`,city:e=>e.trim().length>=2?``:`Required`,state:e=>e.trim().length>=2?``:`Required`,postalCode:e=>/^[A-Za-z0-9 -]{3,10}$/.test(e.trim())?``:`Invalid code`};return r.querySelector(`[data-cancel]`).addEventListener(`click`,()=>n()),r.addEventListener(`submit`,e=>{e.preventDefault();let n=null;if(Object.entries(a).forEach(([e,t])=>{let i=r.querySelector(`[data-field="${e}"]`),a=r.querySelector(`[name="${e}"]`),o=i.querySelector(`.field__error`),s=t(a.value);i.classList.toggle(`is-invalid`,!!s),a.setAttribute(`aria-invalid`,s?`true`:`false`),o.textContent=s,s&&!n&&(n=a)}),n){n.focus();return}let i={};[`label`,`country`,`firstName`,`lastName`,`address1`,`address2`,`city`,`state`,`postalCode`].forEach(e=>{i[e]=r.querySelector(`[name="${e}"]`).value.trim()}),i.label=i.label||`Address`,i.isDefault=r.querySelector(`[name="isDefault"]`).checked,t(i)}),r}var y=`aurea.addresses`;function b(){try{let e=JSON.parse(localStorage.getItem(y)||`[]`);return Array.isArray(e)?e:[]}catch{return[]}}function x(e){try{localStorage.setItem(y,JSON.stringify(e.slice(0,5)))}catch{}}function S(){let e=document.createElement(`div`);e.className=`account-panel`;let r=b(),a=n({variant:`center`,label:`Address`,className:`address-modal`}),o=n({variant:`center`,label:`Confirm delete`,className:`confirm-modal`});function s(e=null){let t=v({address:e,onCancel:()=>a.close(),onSubmit:t=>{if(e)r=r.map(n=>n.id===e.id?{...n,...t}:t.isDefault?{...n,isDefault:!1}:n);else{let e={id:`addr-${Date.now()}`,...t,isDefault:t.isDefault||r.length===0};r=t.isDefault?r.map(e=>({...e,isDefault:!1})):r,r=[e,...r]}t.isDefault&&(r=r.map(t=>({...t,isDefault:t.id===(e?.id||r[0].id)}))),x(r),a.close(),l(),i(e?`Address updated.`:`Address added.`)}});a.setContent(t),a.open()}function c(e){let t=document.createElement(`div`);t.className=`confirm-dialog`,t.innerHTML=`
      <h2 class="md-headline-small">Delete this address?</h2>
      <p class="md-body-medium">${e.label} — ${e.address1}, ${e.city}. This cannot be undone.</p>
      <div class="confirm-dialog__actions">
        <button class="btn btn--outlined" type="button" data-cancel>Keep it</button>
        <button class="btn btn--filled confirm-dialog__danger" type="button" data-confirm>Delete address</button>
      </div>`,t.querySelector(`[data-cancel]`).addEventListener(`click`,()=>o.close()),t.querySelector(`[data-confirm]`).addEventListener(`click`,()=>{r=r.filter(t=>t.id!==e.id),r.length&&!r.some(e=>e.isDefault)&&(r[0].isDefault=!0),x(r),o.close(),l(),i(`Address deleted.`)}),o.setContent(t),o.open()}function l(){e.innerHTML=`
      <div class="account-panel__head">
        <div>
          <p class="eyebrow">Delivery</p>
          <h2 class="md-headline-medium account-panel__title">Saved addresses</h2>
        </div>
        <button class="btn btn--filled btn--sm" type="button" data-add>
          ${t(`plus`,{size:16})}
          Add address
        </button>
      </div>
      <div data-list></div>`;let n=e.querySelector(`[data-list]`);r.length===0?(n.innerHTML=`
        <div class="address-book__empty">
          ${t(`pin`,{size:26})}
          <p class="md-title-medium">No saved addresses</p>
          <p class="md-body-medium">Save an address to make future checkouts quicker.</p>
        </div>`,e.querySelector(`[data-add]`).addEventListener(`click`,()=>s(null))):(n.innerHTML=`<ul class="address-book__list">${r.map(e=>`
      <li class="address-card">
        <div class="address-card__head">
          <span class="md-title-small">${e.label||`Address`}</span>
          ${e.isDefault?`<span class="badge badge--gold">${t(`check`,{size:12})} Default</span>`:``}
        </div>
        <p class="md-body-medium address-card__lines">
          ${e.firstName} ${e.lastName}<br />
          ${e.address1}${e.address2?`, ${e.address2}`:``}<br />
          ${e.city}, ${e.state} ${e.postalCode}<br />
          ${e.country}
        </p>
        <div class="address-card__actions">
          <button class="btn btn--text btn--sm" type="button" data-edit="${e.id}">Edit</button>
          <button class="btn btn--text btn--sm address-card__delete" type="button" data-delete="${e.id}">Delete</button>
        </div>
      </li>`).join(``)}</ul>`,e.querySelector(`[data-add]`).addEventListener(`click`,()=>s(null)),n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-edit]`);if(t){s(r.find(e=>e.id===t.dataset.edit));return}let n=e.target.closest(`[data-delete]`);n&&c(r.find(e=>e.id===n.dataset.delete))}))}return l(),e.addEventListener(`aurea:destroy`,()=>{a.destroy(),o.destroy()}),e}var C=`aurea.user`;function w(t){let n=function(){try{return JSON.parse(localStorage.getItem(C)||`null`)}catch{return null}}();if(!n?.email){typeof t?.navigate==`function`&&t.navigate(`/login?next=/account`,{replace:!0});let e=document.createElement(`div`);return e.className=`container account-page__redirect`,e.innerHTML=`<p class="md-body-large">Please sign in to view your account…</p>`,e}let r=document.createElement(`div`);r.className=`page page--account account-page`;let a=e([{label:`Home`,href:`/`},{label:`Account`}]);a.classList.add(`container`,`account-page__crumbs`);let o=n.name||`Friend`,c=document.createElement(`header`);c.className=`container account-page__hero`;function l(){c.innerHTML=`
      <p class="eyebrow">Your account</p>
      <h1 class="md-display-medium account-page__title">Welcome back, ${o.split(` `)[0]}.</h1>
      <p class="md-body-large account-page__lead">Manage your details, review past orders and keep your delivery addresses up to date.</p>`}l();let d=document.createElement(`div`);d.className=`container account-page__layout`;let f=document.createElement(`div`);f.className=`account-page__content`;let p=`profile`,m=s({current:p,onSelect:e=>function(e){p=e,m.setCurrent(e),h()}(e),onSignOut:()=>{try{localStorage.removeItem(C)}catch{}i(`You have been signed out.`),t.navigate(`/`)}});function h(){f.replaceChildren(),p===`orders`?f.append(g()):p===`addresses`?f.append(S()):f.append(u({onUserChange:e=>{o=e.name||o,l()}}))}return d.append(m.element,f),r.append(a,c,d),h(),r}export{w as renderAccountPage};