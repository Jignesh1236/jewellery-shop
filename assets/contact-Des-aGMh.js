import{S as e,_ as t,b as n,t as r,v as i}from"./index-CUDcvy-e.js";function a(){let e=document.createElement(`aside`);return e.className=`contact-info card-surface`,e.setAttribute(`aria-labelledby`,`contact-info-title`),e.innerHTML=`
    <p class="eyebrow">Client care</p>
    <h2 class="md-headline-small contact-info__title" id="contact-info-title">We’re here to help</h2>
    <p class="md-body-medium contact-info__lead">
      Real people, not bots. Our care team answers every note within one business day.
    </p>

    <ul class="contact-info__list">
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${t(`mail`,{size:20})}</span>
        <div>
          <p class="md-label-medium contact-info__label">Email</p>
          <a class="contact-info__value" href="mailto:${i.email}">${i.email}</a>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${t(`phone`,{size:20})}</span>
        <div>
          <p class="md-label-medium contact-info__label">Telephone</p>
          <a class="contact-info__value" href="tel:+12125550148">${i.phone}</a>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${t(`pin`,{size:20})}</span>
        <div>
          <p class="md-label-medium contact-info__label">The atelier</p>
          <p class="contact-info__value">${i.address}</p>
        </div>
      </li>
      <li class="contact-info__item">
        <span class="contact-info__icon" aria-hidden="true">${t(`clock`,{size:20})}</span>
        <div>
          <p class="md-label-medium contact-info__label">Hours</p>
          <p class="contact-info__value">Monday – Saturday, 9am – 6pm ET</p>
        </div>
      </li>
    </ul>

    <p class="contact-info__note md-body-small">
      Visiting the atelier is by appointment — private viewings and ring fittings take about 45 minutes.
    </p>`,e}var o=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,s=[`Order enquiry`,`Repairs, resizing or polishing`,`Ring size or styling advice`,`Press or partnership`,`Something else`];function c({id:e,label:t,type:n=`text`,autocomplete:r,optional:i=!1,control:a}){return`
    <div class="field" data-field="${e}">
      <label class="field__label" for="${e}">
        ${t}${i?` <span class="field__optional">(optional)</span>`:``}
      </label>
      ${a||`<input id="${e}" name="${e}" type="${n}" autocomplete="${r||`on`}" aria-describedby="${e}-error" />`}
      <p class="field__error" id="${e}-error" data-error role="alert"></p>
    </div>`}function l(){let e=document.createElement(`div`);e.className=`contact-form card-surface`,e.innerHTML=`
    <p class="eyebrow">Write to us</p>
    <h2 class="md-headline-small contact-form__title">Send a message</h2>
    <form class="contact-form__form" novalidate>
      <div class="field-row field-row--2">
        ${c({id:`contact-name`,label:`Full name`,autocomplete:`name`})}
        ${c({id:`contact-email`,label:`Email address`,type:`email`,autocomplete:`email`})}
      </div>
      <div class="field-row field-row--2">
        ${c({id:`contact-subject`,label:`What can we help with?`,control:`<select id="contact-subject" name="contact-subject" aria-describedby="contact-subject-error">
            <option value="">Choose a topic…</option>
            ${s.map(e=>`<option value="${e}">${e}</option>`).join(``)}
          </select>`})}
        ${c({id:`contact-order`,label:`Order number`,autocomplete:`off`,optional:!0,control:`<input id="contact-order" name="contact-order" type="text" placeholder="e.g. AU-482913" autocomplete="off" aria-describedby="contact-order-error" />`})}
      </div>
      ${c({id:`contact-message`,label:`Your message`,control:`<textarea id="contact-message" name="contact-message" rows="5" placeholder="Tell us a little about how we can help…" aria-describedby="contact-message-error"></textarea>`})}
      <p class="contact-form__privacy md-body-small">
        We only use your details to reply to this enquiry. Read our
        <a href="/privacy">privacy policy</a>.
      </p>
      <button class="btn btn--filled btn--lg" type="submit">
        Send message
        ${t(`arrowRight`,{size:18})}
      </button>
    </form>
    <div class="contact-form__success" role="status" aria-live="polite" hidden></div>`;let n=e.querySelector(`form`),i=e.querySelector(`.contact-form__success`),a={"contact-name":e=>e.trim().length>=2?``:`Please tell us your name so we know how to address you.`,"contact-email":e=>{let t=e.trim();return t?o.test(t)?``:`That email doesn’t look right — check for typos.`:`Enter your email address so we can reply.`},"contact-subject":e=>e?``:`Please choose a topic.`,"contact-order":()=>``,"contact-message":e=>e.trim().length>=10?``:`Please add a few more details (at least 10 characters).`};function l(e,t){let r=n.querySelector(`[data-field="${e}"]`),i=n.querySelector(`#${e}`),a=n.querySelector(`#${e}-error`);r&&i&&a&&(r.classList.toggle(`is-invalid`,!!t),i.setAttribute(`aria-invalid`,t?`true`:`false`),a.textContent=t)}function u(e){let t=n.querySelector(`#${e}`),r=a[e](t.value);return l(e,r),!r}return Object.keys(a).forEach(e=>{let t=n.querySelector(`#${e}`);t.addEventListener(`blur`,()=>{t.value.trim()&&u(e)}),t.addEventListener(`input`,()=>{n.querySelector(`[data-field="${e}"]`)?.classList.contains(`is-invalid`)&&u(e)}),t.addEventListener(`change`,()=>{t.tagName===`SELECT`&&u(e)})}),n.addEventListener(`submit`,e=>{e.preventDefault();let o=null;if(Object.keys(a).forEach(e=>{!u(e)&&!o&&(o=n.querySelector(`#${e}`))}),o){o.focus();return}let s=n.querySelector(`#contact-name`).value.trim().split(/\s+/)[0];n.hidden=!0,i.hidden=!1,i.innerHTML=`
      <span class="contact-form__success-icon" aria-hidden="true">${t(`check`,{size:26})}</span>
      <h3 class="md-headline-small">Thank you, ${s}.</h3>
      <p class="md-body-medium">
        Your message is with our client care team. We reply to every note within one business day,
        Monday to Saturday.
      </p>
      <button class="btn btn--outlined" type="button" data-reset>Send another message</button>`,i.querySelector(`[data-reset]`).addEventListener(`click`,()=>{n.reset(),Object.keys(a).forEach(e=>l(e,``)),n.hidden=!1,i.hidden=!0,n.querySelector(`#contact-name`).focus()}),r(`Message sent — we’ll be in touch within one business day.`)}),e}function u(e=n){let r=document.createElement(`section`);return r.className=`faq`,r.id=`faq`,r.setAttribute(`aria-labelledby`,`faq-title`),r.innerHTML=`
    <div class="faq__head" data-reveal>
      <p class="eyebrow">Good to know</p>
      <h2 class="md-headline-medium" id="faq-title">Frequently asked questions</h2>
    </div>
    <div class="faq__list" data-reveal>
      ${e.map((e,n)=>`
        <details class="faq__item" ${n===0?`open`:``}>
          <summary class="faq__question">
            <span class="md-title-large">${e.q}</span>
            <span class="faq__chevron" aria-hidden="true">${t(`chevronDown`,{size:20})}</span>
          </summary>
          <div class="faq__answer">
            <p class="md-body-medium">${e.a}</p>
          </div>
        </details>`).join(``)}
    </div>`,r}function d(){let n=document.createElement(`div`);n.className=`page page--contact contact-page`;let r=document.createElement(`header`);r.className=`page-hero`,r.innerHTML=`
    <div class="container">
      <p class="eyebrow">Client care</p>
      <h1 class="md-display-medium page-hero__title">We’d love to hear from you.</h1>
      <p class="md-body-large page-hero__lead">
        Questions about a piece, a ring size or an order on its way? Write to us, call the atelier,
        or browse the answers below.
      </p>
    </div>`;let i=document.createElement(`div`);i.className=`container contact-page__main`;let o=document.createElement(`div`);o.className=`contact-page__grid`,o.append(l(),a()),i.append(o);let s=document.createElement(`section`);return s.className=`contact-shipping`,s.id=`shipping`,s.setAttribute(`aria-labelledby`,`shipping-title`),s.innerHTML=`
    <div class="contact-shipping__head" data-reveal>
      <p class="eyebrow">Shipping & returns</p>
      <h2 class="md-headline-medium" id="shipping-title">From our atelier to your door</h2>
    </div>
    <ul class="contact-shipping__cards">
      ${e.map((e,n)=>`
        <li class="contact-shipping__card card-surface" data-reveal data-reveal-delay="${n}">
          <span class="contact-shipping__icon" aria-hidden="true">${t(e.icon,{size:22})}</span>
          <h3 class="md-title-large">${e.label}</h3>
        </li>`).join(``)}
    </ul>
    <div class="contact-shipping__copy" data-reveal>
      <p class="md-body-large">
        In-stock pieces leave our New York atelier within 1–2 business days; made-to-order rings
        are dispatched within 10 business days. Standard delivery takes 3–5 business days and
        express arrives in 1–2. Orders over $250 ship complimentary, fully insured and requiring a
        signature.
      </p>
      <p class="md-body-large">
        Changed your mind? Unworn pieces can be returned or exchanged within 30 days of delivery in
        their original packaging. Made-to-order rings can be exchanged for another size, and
        complimentary resizing is available within 60 days.
      </p>
    </div>`,i.append(s,u()),n.append(r,i),n}export{d as renderContactPage};