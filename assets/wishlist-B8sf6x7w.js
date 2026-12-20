import{T as e,_ as t,c as n,o as r}from"./index-CUDcvy-e.js";import{t as i}from"./product-card-X9_dThnZ.js";function a({onCountChange:a}={}){let o=document.createElement(`div`);o.className=`wishlist-grid`;let s=null,c=!1;function l(){let n=r(),l=n.join(`|`);if(c&&l===s)return;s=l,c=!0;let u=n.map(t=>e(t)).filter(Boolean);if(typeof a==`function`&&a(u.length),u.length===0){o.replaceChildren(function(){let e=document.createElement(`div`);return e.className=`empty-wishlist panel-surface`,e.setAttribute(`role`,`status`),e.innerHTML=`
    <span class="empty-wishlist__icon" aria-hidden="true">${t(`heart`,{size:30})}</span>
    <h2 class="md-headline-medium">Nothing saved just yet</h2>
    <p class="md-body-large">
      Tap the heart on any piece to keep it here while you decide. Your wishlist stays on this
      device, ready when you are.
    </p>
    <a class="btn btn--filled btn--lg" href="/shop">
      Discover the collection
      ${t(`arrowRight`,{size:18})}
    </a>`,e}());return}let d=document.createElement(`ul`);d.className=`wishlist-grid__list`,u.forEach(e=>{let t=document.createElement(`li`);t.className=`wishlist-grid__item`,t.dataset.reveal=``,t.append(i(e)),d.append(t)});let f=document.createElement(`p`);f.className=`wishlist-grid__note md-body-small`,f.textContent=`Tap the heart on a piece to remove it. Saved pieces stay on this device.`,o.replaceChildren(d,f)}l();let u=n(()=>{if(l(),o.querySelector(`.empty-wishlist`)){let e=o.querySelector(`.empty-wishlist h2`);e&&(e.tabIndex=-1,e.focus({preventScroll:!0}))}});return o.addEventListener(`aurea:destroy`,()=>u()),o}function o(){let e=document.createElement(`div`);e.className=`page page--wishlist wishlist-page`;let t=document.createElement(`span`);t.className=`wishlist-page__count md-label-large`,t.setAttribute(`aria-live`,`polite`);let n=document.createElement(`header`);n.className=`page-hero`,n.innerHTML=`
    <div class="container">
      <p class="eyebrow">Saved for later</p>
      <h1 class="md-display-medium page-hero__title">Your wishlist</h1>
      <p class="md-body-large page-hero__lead">
        Pieces you’re dreaming about, kept in one quiet place until the moment feels right.
      </p>
    </div>`,n.querySelector(`.container`).append(t);let r=document.createElement(`div`);return r.className=`container wishlist-page__body`,r.append(a({onCountChange:e=>{t.textContent=e===0?``:`${e} ${e===1?`piece`:`pieces`} saved`}})),e.append(n,r),e}export{o as renderWishlistPage};