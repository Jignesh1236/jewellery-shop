import{C as e,D as t,_ as n,t as r,v as i,x as a,y as o}from"./index-CUDcvy-e.js";import{n as s,t as c}from"./product-card-X9_dThnZ.js";function l(){let e=document.createElement(`section`);return e.className=`hero`,e.setAttribute(`aria-labelledby`,`hero-title`),e.innerHTML=`
    <div class="container hero__grid">
      <div class="hero__content" data-reveal>
        <p class="eyebrow">Fine jewellery · New York atelier</p>
        <h1 class="hero__title md-display-large" id="hero-title">
          Pieces made
          <span class="hero__title-accent">to be kept.</span>
        </h1>
        <p class="hero__copy md-body-large">
          Recycled 18k gold, hand-matched pearls and lab-grown diamonds — set by
          hand in small batches and made to live with you for years.
        </p>
        <div class="hero__actions">
          <a class="btn btn--filled btn--lg" href="/shop">
            Explore the collection
            ${n(`arrowRight`,{size:18})}
          </a>
          <a class="btn btn--outlined btn--lg" href="/about">Our story</a>
        </div>
        <p class="hero__proof">
          ${s(4.8,620)}
          <span class="hero__proof-text">Loved by 2,400+ clients</span>
        </p>
      </div>

      <div class="hero__visual" data-reveal data-reveal-delay="1">
        <figure class="hero__figure">
          <div class="hero__frame">
            <img
              class="hero__img"
              src="${t(`/images/hero/hero-editorial.webp`)}"
              alt="Model in an emerald satin gown wearing emerald and diamond jewellery"
              width="1200"
              height="1500"
              fetchpriority="high"
              decoding="async"
              data-parallax="0.45" />
          </div>
        </figure>

        <a class="hero__product" href="/product/vera-solitaire-ring">
          <span class="hero__product-thumb">
            <img src="${t(`/images/products/vera-solitaire-ring-1.webp`)}" alt="" width="56" height="56" decoding="async" />
          </span>
          <span class="hero__product-text">
            <span class="hero__product-name md-title-small">Vera Solitaire Ring</span>
            <span class="hero__product-meta md-body-small">$1,480 · Bestseller</span>
          </span>
          <span class="hero__product-go" aria-hidden="true">
            ${n(`arrowRight`,{size:16})}
          </span>
        </a>
      </div>
    </div>`,e}function u(){let e=document.createElement(`section`);return e.className=`categories section`,e.id=`categories`,e.setAttribute(`aria-labelledby`,`categories-title`),e.innerHTML=`
    <div class="container">
      <div class="categories__head">
        <div>
          <p class="eyebrow">Browse the maison</p>
          <h2 class="categories__title md-headline-large" id="categories-title">Find your next treasure</h2>
        </div>
        <a class="text-link" href="/shop">
          View all jewellery
          ${n(`arrowRight`,{size:18})}
        </a>
      </div>

      <ul class="categories__grid">
        ${o.map((e,t)=>`
          <li data-reveal data-reveal-delay="${Math.min(t,3)}">
            <a class="category-tile" href="/shop?category=${e.id}">
              <span class="category-tile__media">
                <img
                  class="category-tile__img"
                  src="${e.image}"
                  alt="${e.alt}"
                  width="600"
                  height="750"
                  loading="lazy"
                  decoding="async" />
              </span>
              <span class="category-tile__body">
                <span class="category-tile__name md-title-large">${e.name}</span>
                <span class="category-tile__blurb md-body-small">${e.tagline}</span>
                <span class="category-tile__foot md-label-medium">
                  <span>${e.count} pieces</span>
                  <span class="category-tile__arrow" aria-hidden="true">${n(`arrowUpRight`,{size:18})}</span>
                </span>
              </span>
            </a>
          </li>`).join(``)}
      </ul>
    </div>`,e}function d(e=a.filter(e=>e.featured)){let t=document.createElement(`section`);t.className=`featured section`,t.id=`featured`,t.setAttribute(`aria-labelledby`,`featured-title`),t.innerHTML=`
    <div class="container">
      <div class="featured__head">
        <div>
          <p class="eyebrow">The collection</p>
          <h2 class="featured__title md-headline-large" id="featured-title">Pieces to treasure</h2>
        </div>
        <div class="featured__controls">
          <div class="featured__pager" role="group" aria-label="Scroll featured pieces">
            <button class="icon-btn icon-btn--bordered featured__pager-btn" type="button" data-prev aria-label="Previous pieces" disabled>
              ${n(`arrowRight`,{size:20,className:`icon--flip`})}
            </button>
            <button class="icon-btn icon-btn--bordered featured__pager-btn" type="button" data-next aria-label="Next pieces">
              ${n(`arrowRight`,{size:20})}
            </button>
          </div>
          <a class="text-link" href="/shop">
            View all
            ${n(`arrowRight`,{size:18})}
          </a>
        </div>
      </div>
    </div>

    <div class="container featured__viewport">
      <div
        class="featured__track"
        data-track
        tabindex="0"
        role="region"
        aria-label="Featured pieces"
      ></div>
    </div>`;let r=t.querySelector(`[data-track]`);e.forEach((e,t)=>{let n=c(e);n.dataset.reveal=``,n.dataset.revealDelay=String(Math.min(t,3)),r.append(n)});let i=t.querySelector(`[data-prev]`),o=t.querySelector(`[data-next]`),s=window.matchMedia(`(max-width: 899px)`);function l(){let e=r.querySelector(`.product-card`),t=parseFloat(getComputedStyle(r).columnGap)||12;return e?e.getBoundingClientRect().width+t:260}function u(){if(!s.matches){i.disabled=!0,o.disabled=!0;return}let e=r.scrollWidth-r.clientWidth;i.disabled=r.scrollLeft<=2,o.disabled=r.scrollLeft>=e-2}i.addEventListener(`click`,()=>{r.scrollBy({left:-l(),behavior:`smooth`})}),o.addEventListener(`click`,()=>{r.scrollBy({left:l(),behavior:`smooth`})});let d=0,f=()=>{cancelAnimationFrame(d),d=requestAnimationFrame(u)};return r.addEventListener(`scroll`,f,{passive:!0}),s.addEventListener(`change`,u),window.addEventListener(`resize`,u,{passive:!0}),requestAnimationFrame(u),t.addEventListener(`aurea:destroy`,()=>{cancelAnimationFrame(d),r.removeEventListener(`scroll`,f),s.removeEventListener(`change`,u),window.removeEventListener(`resize`,u)}),t}var f=`aurea.promo.end`,p=`aurea.promo.dismissed`,m=1e3,h=60*m,g=60*h,_=24*g;function v(e){let t=new Date(e),n=(7-t.getDay())%7;return t.setDate(t.getDate()+n),t.setHours(23,59,59,999),t.getTime()-e<12*g&&t.setDate(t.getDate()+7),t.getTime()}function y(){let e=Date.now(),t=NaN;try{t=Number(localStorage.getItem(f))}catch{}if(!Number.isFinite(t)||t<=e){t=v(e);try{localStorage.setItem(f,String(t))}catch{}}return t}var b=e=>String(e).padStart(2,`0`);function x(){let e=i?.promoCode||`AUREA10`,r=document.createElement(`section`);if(r.className=`promo`,r.setAttribute(`aria-labelledby`,`promo-title`),function(){try{return sessionStorage.getItem(p)===`1`}catch{return!1}}())return r.hidden=!0,r;let a=y();r.innerHTML=`
    <div class="container">
      <div class="promo__panel">
        <button class="icon-btn promo__dismiss" type="button" data-dismiss aria-label="Dismiss offer banner">
          ${n(`close`,{size:20})}
        </button>

        <div class="promo__media" aria-hidden="true">
          <img
            src="${t(`/images/editorial/gold-chains.webp`)}"
            alt=""
            width="900"
            height="900"
            decoding="async" />
        </div>

        <div class="promo__content">
          <p class="promo__eyebrow md-label-large">
            ${n(`sparkle`,{size:14})}
            The Bridal Edit · Limited time
          </p>
          <h2 class="promo__title md-headline-large" id="promo-title">
            Take 10% off your first piece with code <span class="promo__code">${e}</span>
          </h2>
          <p class="promo__copy md-body-medium">
            Complimentary engraving and keepsake presentation on every order from
            the Bridal Edit. Offer ends Sunday.
          </p>
          <div class="promo__actions">
            <a class="btn btn--light btn--lg promo__cta" href="/shop">
              Shop the edit
              ${n(`arrowRight`,{size:18})}
            </a>
            <div class="promo__timer">
              <p class="promo__timer-label md-label-medium">Offer ends in</p>
              <div class="promo__clock" aria-hidden="true">
                <div class="promo__unit">
                  <span class="promo__num" data-days>00</span>
                  <span class="promo__unit-label">Days</span>
                </div>
                <span class="promo__colon" aria-hidden="true">:</span>
                <div class="promo__unit">
                  <span class="promo__num" data-hours>00</span>
                  <span class="promo__unit-label">Hours</span>
                </div>
                <span class="promo__colon" aria-hidden="true">:</span>
                <div class="promo__unit">
                  <span class="promo__num" data-minutes>00</span>
                  <span class="promo__unit-label">Mins</span>
                </div>
                <span class="promo__colon" aria-hidden="true">:</span>
                <div class="promo__unit">
                  <span class="promo__num" data-seconds>00</span>
                  <span class="promo__unit-label">Secs</span>
                </div>
              </div>
              <p class="visually-hidden" data-sr-deadline></p>
            </div>
          </div>
        </div>
      </div>
    </div>`;let o={days:r.querySelector(`[data-days]`),hours:r.querySelector(`[data-hours]`),minutes:r.querySelector(`[data-minutes]`),seconds:r.querySelector(`[data-seconds]`)};r.querySelector(`[data-sr-deadline]`).textContent=`Offer ends ${function(e){let t=new Date(e);return`${t.toLocaleDateString(`en-US`,{weekday:`long`})} at ${t.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`})}`}(a)}.`;let s=null;function c(){let e=Date.now();e>=a&&(a=y());let t=function(e){let t=Math.max(0,e);return{days:Math.floor(t/_),hours:Math.floor(t%_/g),minutes:Math.floor(t%g/h),seconds:Math.floor(t%h/m)}}(a-e),n={days:b(t.days),hours:b(t.hours),minutes:b(t.minutes),seconds:b(t.seconds)};for(let e of Object.keys(o))o[e].textContent!==n[e]&&(o[e].textContent=n[e])}c(),s=setInterval(c,m);let l=()=>{document.hidden?(clearInterval(s),s=null):!s&&!r.hidden&&(c(),s=setInterval(c,m))};return document.addEventListener(`visibilitychange`,l),r.querySelector(`[data-dismiss]`).addEventListener(`click`,()=>{try{sessionStorage.setItem(p,`1`)}catch{}clearInterval(s),s=null,document.removeEventListener(`visibilitychange`,l),r.hidden=!0}),r.addEventListener(`aurea:destroy`,()=>{clearInterval(s),document.removeEventListener(`visibilitychange`,l)}),r}var S=[`lavender`,`peach`,`sage`];function C(t=e){let n=document.createElement(`section`);return n.className=`testimonials section`,n.setAttribute(`aria-labelledby`,`testimonials-title`),n.innerHTML=`
    <div class="container">
      <div class="testimonials__head">
        <div>
          <p class="eyebrow">Client stories</p>
          <h2 class="testimonials__title md-headline-large" id="testimonials-title">Kept, worn and loved</h2>
        </div>
        <p class="testimonials__summary md-body-medium">
          ${s(4.8)}
          <span>Average from 620+ verified reviews</span>
        </p>
      </div>

      <ul class="testimonials__grid">
        ${t.map((e,t)=>`
          <li data-reveal data-reveal-delay="${Math.min(t,3)}">
            <figure class="testimonial">
              <div class="testimonial__top">
                ${s(e.rating)}
                <span class="testimonial__mark" aria-hidden="true">“</span>
              </div>
              <blockquote class="testimonial__quote">
                <p>${e.quote}</p>
              </blockquote>
              <figcaption class="testimonial__person">
                <span class="testimonial__avatar testimonial__avatar--${S[t%S.length]}" aria-hidden="true">${e.name.split(/\s+/).slice(0,2).map(e=>e[0]).join(``).toUpperCase()}</span>
                <span class="testimonial__meta">
                  <span class="testimonial__name md-title-small">${e.name}</span>
                  <span class="testimonial__sub md-body-small">${e.meta}</span>
                </span>
              </figcaption>
              <p class="testimonial__product md-label-medium">
                <span class="visually-hidden">Purchased: </span>${e.product}
              </p>
            </figure>
          </li>`).join(``)}
      </ul>
    </div>`,n}var w=`aurea.newsletter`,T=i?.promoCode||`AUREA10`,E=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function D(){try{let e=JSON.parse(localStorage.getItem(w)||`null`);if(e&&typeof e.email==`string`&&E.test(e.email))return e}catch{}return null}function O(e){let t=e.trim();return t?E.test(t)?{email:t,error:``}:{email:t,error:`That email doesn’t look right. Check for typos and try again.`}:{email:t,error:`Enter your email address to subscribe.`}}function k(){let e=document.createElement(`section`);e.className=`newsletter section`,e.setAttribute(`aria-labelledby`,`newsletter-title`),e.innerHTML=`
    <div class="container">
      <div class="newsletter__panel">
        <span class="newsletter__watermark" aria-hidden="true">${n(`gem`,{size:200})}</span>
        <div class="newsletter__intro">
          <p class="eyebrow">The Auréa circle</p>
          <h2 class="newsletter__title md-headline-large" id="newsletter-title">
            Get 10% off your first piece
          </h2>
          <p class="newsletter__copy md-body-medium">
            Join our list for first looks at new collections, limited editions and
            private atelier events. One considered letter a week — leave anytime.
          </p>
          <ul class="newsletter__perks md-body-small">
            <li>${n(`check`,{size:16})}First access to limited editions</li>
            <li>${n(`check`,{size:16})}Care notes from our goldsmiths</li>
            <li>${n(`check`,{size:16})}No noise, ever</li>
          </ul>
        </div>
        <div class="newsletter__area" data-area></div>
      </div>
    </div>`;let t=e.querySelector(`[data-area]`),i=D();function a(e){t.innerHTML=`
      <div class="newsletter__card newsletter__success" role="status">
        <span class="newsletter__success-icon" aria-hidden="true">${n(`check`,{size:22})}</span>
        <p class="newsletter__success-title md-title-large">You’re on the list</p>
        <p class="newsletter__success-copy md-body-medium">
          Your welcome code is ready. Apply it at checkout on your first order —
          we also saved it for you at <strong>${e}</strong>.
        </p>
        <div class="newsletter__code-row">
          <code class="newsletter__code md-title-medium">${T}</code>
          <button class="icon-btn icon-btn--sm newsletter__copy" type="button" data-copy aria-label="Copy discount code ${T}">
            ${n(`copy`,{size:18})}
          </button>
        </div>
      </div>`;let i=t.querySelector(`[data-copy]`);i.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(T),r(`Code ${T} copied to clipboard`),i.innerHTML=n(`check`,{size:18}),setTimeout(()=>{i.isConnected&&(i.innerHTML=n(`copy`,{size:18}))},1600)}catch{r(`Couldn’t copy automatically — your code is ${T}`)}})}return i?a(i.email):function(){t.innerHTML=`
      <form class="newsletter__card newsletter__form" novalidate>
        <label class="newsletter__label md-label-large" for="newsletter-email">Email address</label>
        <div class="newsletter__row">
          <input
            class="newsletter__input md-body-large"
            id="newsletter-email"
            name="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="you@example.com"
            required
            aria-describedby="newsletter-hint newsletter-error"
            aria-invalid="false" />
          <button class="btn btn--filled btn--lg newsletter__submit" type="submit">
            Subscribe
            ${n(`arrowRight`,{size:18})}
          </button>
        </div>
        <p class="newsletter__hint md-body-small" id="newsletter-hint">
          By subscribing you agree to receive emails from Auréa. Read our
          <a href="/privacy">privacy policy</a>.
        </p>
        <p class="newsletter__error md-body-small" id="newsletter-error" data-error hidden>
          <span class="newsletter__error-icon" aria-hidden="true">${n(`alert`,{size:16})}</span>
          <span data-error-text></span>
        </p>
      </form>`;let e=t.querySelector(`form`),r=t.querySelector(`#newsletter-email`),o=t.querySelector(`[data-error]`),s=t.querySelector(`[data-error-text]`);function c(e){let t=!!e;o.hidden=!t,s.textContent=e||``,r.setAttribute(`aria-invalid`,String(t)),r.classList.toggle(`is-invalid`,t)}e.addEventListener(`submit`,e=>{e.preventDefault();let{email:t,error:n}=O(r.value);n?(c(n),r.focus()):(c(``),function(e){try{localStorage.setItem(w,JSON.stringify({email:e,code:T}))}catch{}}(t),i={email:t,code:T},a(t))}),r.addEventListener(`input`,()=>{if(r.getAttribute(`aria-invalid`)!==`true`)return;let{error:e}=O(r.value);e&&r.value.trim()!==``||c(``)}),r.addEventListener(`blur`,()=>{if(r.value.trim()===``)return;let{error:e}=O(r.value);c(e)})}(),e}function A(){let e=document.createDocumentFragment();return e.append(l(),u(),d(),x(),C(),k()),e}export{A as renderHomePage};