import{_ as e,r as t,t as n}from"./index-CUDcvy-e.js";import{t as r}from"./totals-CsDY0_ln.js";var i=[{title:`Order confirmed`,text:`We’ve received your order and payment.`},{title:`Hand-finished in our atelier`,text:`Your piece is checked, polished and packed within 1–2 business days.`},{title:`On its way`,text:`You’ll receive a tracking link by email as soon as it ships.`}];function a(t){let r=document.createElement(`header`);r.className=`confirm-header`;let a=t.address?.firstName||`Friend`;r.innerHTML=`
    <div class="container--narrow confirm-header__inner">
      <span class="confirm-header__icon" aria-hidden="true">${e(`check`,{size:30})}</span>
      <p class="eyebrow">Order confirmed</p>
      <h1 class="md-display-medium confirm-header__title">Thank you, ${a}!</h1>
      <p class="md-body-large confirm-header__lead">
        Your order is confirmed. A receipt and your order details are on their way to
        <strong>${t.email}</strong>.
      </p>

      <div class="confirm-header__number-row">
        <span class="md-label-medium">Order number</span>
        <code class="confirm-header__number md-title-medium" data-order-number>${t.id}</code>
        <button class="icon-btn icon-btn--sm" type="button" data-copy aria-label="Copy order number">
          ${e(`copy`,{size:18})}
        </button>
      </div>

      <ol class="confirm-header__steps">
        ${i.map((t,n)=>`
          <li class="confirm-header__step${n===0?` is-done`:``}">
            <span class="confirm-header__step-num" aria-hidden="true">${n===0?e(`check`,{size:14}):n+1}</span>
            <span>
              <span class="confirm-header__step-title md-title-small">${t.title}</span>
              <span class="confirm-header__step-text md-body-small">${t.text}</span>
            </span>
          </li>`).join(``)}
      </ol>
    </div>`;let o=r.querySelector(`[data-copy]`);return o.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(t.id),n(`Order number ${t.id} copied`),o.innerHTML=e(`check`,{size:18}),setTimeout(()=>{o.isConnected&&(o.innerHTML=e(`copy`,{size:18}))},1600)}catch{n(`Your order number is ${t.id}`)}}),r}var o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=e=>String(e??``).replace(/[&<>"']/g,e=>o[e]);function c(e){let n=document.createElement(`section`);n.className=`order-items`,n.setAttribute(`aria-labelledby`,`order-items-title`);let i=r.find(t=>t.id===e.shippingMethod)||r[0],a=new Date(e.date),o=new Date(a.getTime()+(e.shippingMethod===`express`?2:5)*864e5).toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`}),c=e.address||{};return n.innerHTML=`
    <h2 class="md-headline-small order-items__title" id="order-items-title">Your order</h2>
    <ul class="order-items__list">
      ${e.items.map(e=>`
        <li class="order-item">
          <a class="order-item__media" href="/product/${s(e.slug)}" tabindex="-1" aria-hidden="true">
            <img src="${s(e.image)}" alt="" width="96" height="96" loading="lazy" decoding="async" />
            <span class="order-item__qty">${e.qty}</span>
          </a>
          <div class="order-item__text">
            <a class="order-item__name md-title-small" href="/product/${s(e.slug)}">${s(e.name)}</a>
            <span class="order-item__meta md-body-small">${s(e.option||`Standard`)} · Qty ${e.qty}</span>
          </div>
          <span class="order-item__price md-title-small">${t(e.price*e.qty)}</span>
        </li>`).join(``)}
    </ul>

    <div class="order-items__meta">
      <div>
        <h3 class="md-label-large order-items__meta-title">Delivery to</h3>
        <p class="md-body-medium">${s(c.firstName)} ${s(c.lastName)}<br />
        ${s(c.address1)}${c.address2?`<br />${s(c.address2)}`:``}<br />
        ${s(c.city)}, ${s(c.state)} ${s(c.postalCode)}<br />
        ${s(c.country)}</p>
      </div>
      <div>
        <h3 class="md-label-large order-items__meta-title">Estimated delivery</h3>
        <p class="md-body-medium">${s(i.label)} — ${s(i.eta)}</p>
        <p class="md-body-small order-items__eta">Arriving by ${o}</p>
      </div>
    </div>`,n}function l(n){let{totals:r}=n,i=document.createElement(`section`);return i.className=`order-totals`,i.setAttribute(`aria-labelledby`,`order-totals-title`),i.innerHTML=`
    <h2 class="md-headline-small order-totals__title" id="order-totals-title">Payment summary</h2>
    <dl class="order-totals__rows">
      <div><dt>Subtotal</dt><dd>${t(r.subtotal)}</dd></div>
      ${r.discount>0?`<div class="order-totals__discount"><dt>Promo discount</dt><dd>−${t(r.discount)}</dd></div>`:``}
      <div><dt>Shipping</dt><dd>${r.shipping===0?`Complimentary`:t(r.shipping)}</dd></div>
      <div><dt>Tax</dt><dd>${t(r.tax)}</dd></div>
    </dl>
    <div class="order-totals__paid">
      <span class="md-title-medium">Total paid</span>
      <span class="md-headline-small order-totals__paid-value">${t(r.total)}</span>
    </div>
    <p class="order-totals__method md-body-small">
      ${e(`creditCard`,{size:16})}
      Paid with ${n.payment?.brand||`Card`} ending in ${n.payment?.last4||`••••`}
    </p>`,i}var u=`aurea.lastOrder`;function d(){try{let e=JSON.parse(sessionStorage.getItem(u)||`null`);return e&&e.id&&Array.isArray(e.items)&&e.totals?e:null}catch{return null}}function f(){let t=document.createElement(`div`);t.className=`page page--order-confirmation confirm-page`;let n=d();if(!n)return t.innerHTML=`
      <div class="container--narrow confirm-page__missing">
        <span class="confirm-page__missing-icon" aria-hidden="true">${e(`package`,{size:30})}</span>
        <p class="eyebrow">Order not found</p>
        <h1 class="md-display-small">We couldn’t find that order.</h1>
        <p class="md-body-large">
          This link may have expired, or the order was placed in another browser. Our client care team
          can help you track it — write to <a href="mailto:care@aurea.example">care@aurea.example</a>.
        </p>
        <div class="confirm-page__missing-actions">
          <a class="btn btn--filled" href="/shop">Continue shopping ${e(`arrowRight`,{size:18})}</a>
          <a class="btn btn--outlined" href="/contact">Contact client care</a>
        </div>
      </div>`,t;let r=document.createElement(`div`);r.className=`container confirm-page__body`,r.append(c(n),l(n));let i=document.createElement(`div`);return i.className=`container confirm-page__actions`,i.innerHTML=`
    <a class="btn btn--filled btn--lg" href="/shop">Continue shopping ${e(`arrowRight`,{size:18})}</a>
    <a class="btn btn--outlined btn--lg" href="/account">View your account</a>
    <button class="btn btn--text confirm-page__print" type="button" data-print>${e(`package`,{size:16})} Print order</button>`,i.querySelector(`[data-print]`).addEventListener(`click`,()=>window.print()),t.append(a(n),r,i),t}export{f as renderOrderConfirmationPage};