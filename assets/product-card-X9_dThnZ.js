import{_ as e,c as t,i as n,l as r,n as i,s as a,t as o,u as s}from"./index-CUDcvy-e.js";var c=e(`star`,{size:16});function l(e,t=0){let n=Math.max(0,Math.min(5,Number(e)||0)),r=n/5*100,i=t?` from ${t} review${t===1?``:`s`}`:``;return`
    <span class="rating" role="img" aria-label="Rated ${n.toFixed(1)} out of 5${i}">
      <span class="rating__stars" aria-hidden="true">
        <span class="rating__layer">${c.repeat(5)}</span>
        <span class="rating__layer rating__layer--filled" style="width:${r}%">${c.repeat(5)}</span>
      </span>
      <span class="rating__value" aria-hidden="true">${n.toFixed(1)}</span>
      ${t?`<span class="rating__count" aria-hidden="true">(${t})</span>`:``}
    </span>`}var u={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function d(e){return String(e??``).replace(/[&<>"']/g,e=>u[e])}function f(c){let u=`product-title-${c.id}`,f=`/product/${d(c.slug)}`,p=function(e,t){return t>0?`<span class="badge badge--sale">-${t}%<span class="visually-hidden"> sale</span></span>`:e.badge?`<span class="badge ${e.badge===`New`?`badge--neutral`:`badge--primary`}">${d(e.badge)}</span>`:``}(c,i(c.price,c.compareAt)),m=c.gallery?.[0],h=d(c.image||m?.src||``),g=d(m?.alt||c.name),_=document.createElement(`article`);_.className=`product-card`,_.setAttribute(`aria-labelledby`,u),_.innerHTML=`
    <a class="product-card__media" href="${f}" tabindex="-1" aria-hidden="true">
      <img
        class="product-card__img"
        src="${h}"
        alt="${g}"
        width="600"
        height="750"
        loading="lazy"
        decoding="async" />
    </a>
    ${p?`<div class="product-card__badge">${p}</div>`:``}
    <button class="icon-btn product-card__wish" type="button" data-wish aria-pressed="false">
      ${e(`heart`,{size:20})}
    </button>
    <div class="product-card__body">
      <p class="product-card__category md-label-medium">${d(c.categoryLabel||``)}</p>
      <h3 class="product-card__title" id="${d(u)}">
        <a class="product-card__link" href="${f}">${d(c.name)}</a>
      </h3>
      <div class="product-card__rating">${l(c.rating,c.reviews)}</div>
      <div class="product-card__footer">
        ${n({price:c.price,compareAt:c.compareAt})}
        <button class="icon-btn product-card__add" type="button" data-add aria-label="Add ${d(c.name)} to cart">
          ${e(`plus`,{size:20})}
        </button>
      </div>
    </div>`;let v=_.querySelector(`[data-wish]`),y=_.querySelector(`[data-add]`);function b(e){v.classList.toggle(`is-active`,e),v.setAttribute(`aria-pressed`,String(e)),v.setAttribute(`aria-label`,e?`Remove ${c.name} from wishlist`:`Add ${c.name} to wishlist`)}b(a(c.id));let x=t(e=>b(e.includes(c.id)));v.addEventListener(`click`,()=>{let e=r(c.id);o(e?`${c.name} saved to your wishlist`:`${c.name} removed from your wishlist`)});let S=null;return y.addEventListener(`click`,()=>{s(c.id,1),document.dispatchEvent(new CustomEvent(`aurea:open-cart`)),y.classList.add(`is-added`),y.innerHTML=e(`check`,{size:20}),y.setAttribute(`aria-label`,`${c.name} added to your bag`),clearTimeout(S),S=setTimeout(()=>{y.classList.remove(`is-added`),y.innerHTML=e(`plus`,{size:20}),y.setAttribute(`aria-label`,`Add ${c.name} to cart`)},1600)}),_.addEventListener(`aurea:destroy`,()=>{x(),clearTimeout(S)}),_}export{l as n,f as t};