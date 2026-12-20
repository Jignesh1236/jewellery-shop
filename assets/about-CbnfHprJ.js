import{D as e,_ as t}from"./index-CUDcvy-e.js";var n=[{icon:`leaf`,title:`Recycled gold, always`,text:`Every gram of solid gold and vermeil we use is refined from reclaimed metal — no newly mined gold, ever.`},{icon:`gem`,title:`Stones we can trace`,text:`Lab-grown diamonds graded by IGI, hand-matched freshwater pearls and responsibly sourced coloured stones.`},{icon:`sparkle`,title:`Made in small batches`,text:`Our fourteen artisans shape, set and polish each piece by hand in our New York atelier. Nothing is rushed.`},{icon:`shield`,title:`Kept for a lifetime`,text:`Hallmarked, warranted for two years and cared for by us for as long as you own it — resizing and polishing included.`}];function r(){let e=document.createElement(`section`);return e.className=`about-story section-pad`,e.id=`story`,e.setAttribute(`aria-labelledby`,`story-title`),e.innerHTML=`
    <div class="container">
      <div class="about-story__grid">
        <div class="about-story__intro" data-reveal>
          <p class="eyebrow">Our story</p>
          <h2 class="md-headline-large" id="story-title">A quiet rebellion against throwaway things.</h2>
        </div>
        <div class="about-story__prose" data-reveal data-reveal-delay="1">
          <p class="md-body-large">
            In 2014 our founder, a bench jeweller tired of seeing beautiful stones set into pieces
            designed to be replaced, opened a small studio on Marlow Street with one rule: make
            only what deserves to be kept.
          </p>
          <p class="md-body-large">
            A decade later, that rule still shapes every decision. We release a handful of
            collections a year instead of chasing seasons. We repair, resize and re-polish for
            life. And we photograph every piece as it truly is — warm gold, real pearls, honest
            light.
          </p>
          <p class="about-story__signature">— The Auréa atelier</p>
        </div>
      </div>

      <ul class="about-story__values">
        ${n.map((e,n)=>`
          <li class="about-story__value" data-reveal data-reveal-delay="${n}">
            <span class="about-story__icon" aria-hidden="true">${t(e.icon,{size:22})}</span>
            <h3 class="md-title-large">${e.title}</h3>
            <p class="md-body-medium">${e.text}</p>
          </li>`).join(``)}
      </ul>
    </div>`,e}var i=[{title:`Traceable gold`,text:`Reclaimed 18k gold is refined in small batches and alloyed for a warm, lasting colour.`},{title:`Shaped by hand`,text:`Wax models are carved, cast and filed at the bench — never stamped out in volume.`},{title:`Set and polished`,text:`Stones are hand-set under magnification, then polished and hallmarked by our artisans.`},{title:`Kept for life`,text:`Your piece arrives in a keepsake box with its certificate and our lifetime care promise.`}];function a(){let n=document.createElement(`section`);return n.className=`about-craft section-pad`,n.id=`craft`,n.setAttribute(`aria-labelledby`,`craft-title`),n.innerHTML=`
    <div class="container about-craft__grid">
      <figure class="about-craft__figure" data-reveal>
        <div class="about-craft__frame">
          <img
            src="${e(`/images/editorial/atelier-showcase.webp`)}"
            alt="A softly lit jewellery showcase displaying a necklace and rings in the Auréa atelier"
            width="1100"
            height="1300"
            loading="lazy"
            decoding="async" />
        </div>
        <figcaption class="about-craft__badge">
          <span class="md-label-medium">Hand-finished in</span>
          <strong class="md-headline-small">New York</strong>
        </figcaption>
      </figure>

      <div class="about-craft__content" data-reveal data-reveal-delay="1">
        <p class="eyebrow">The craft</p>
        <h2 class="md-headline-large about-craft__title" id="craft-title">
          Four pairs of hands, one piece at a time.
        </h2>
        <p class="md-body-large about-craft__lead">
          From the first sketch to the final polish, every Auréa piece passes through the hands of
          our atelier. It takes longer. We think you can feel the difference.
        </p>

        <ol class="about-craft__steps">
          ${i.map((e,t)=>`
            <li class="about-craft__step">
              <span class="about-craft__num md-label-medium" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
              <div>
                <h3 class="md-title-large">${e.title}</h3>
                <p class="md-body-medium">${e.text}</p>
              </div>
            </li>`).join(``)}
        </ol>

        <a class="btn btn--filled btn--lg" href="/shop">
          Discover the collection
          ${t(`arrowRight`,{size:18})}
        </a>
      </div>
    </div>`,n}function o(){let n=document.createElement(`div`);return n.className=`page page--about about-page`,n.append(function(){let n=document.createElement(`section`);return n.className=`about-hero`,n.setAttribute(`aria-labelledby`,`about-title`),n.innerHTML=`
    <div class="container about-hero__grid">
      <div class="about-hero__copy" data-reveal>
        <p class="eyebrow">The maison · Est. 2014</p>
        <h1 class="md-display-large about-hero__title" id="about-title">
          Jewellery made to be <em>kept.</em>
        </h1>
        <p class="md-body-large about-hero__lead">
          Auréa began with a single gold band and a promise: fine jewellery that is honest about
          where it comes from, gentle on the people who make it, and beautiful enough to pass on.
        </p>
        <div class="about-hero__actions">
          <a class="btn btn--filled btn--lg" href="/shop">
            Explore the collection
            ${t(`arrowRight`,{size:18})}
          </a>
          <a class="btn btn--outlined btn--lg" href="#story">Read our story</a>
        </div>
        <dl class="about-hero__facts">
          <div>
            <dt class="md-label-medium">Recycled gold</dt>
            <dd class="md-headline-small">100%</dd>
          </div>
          <div>
            <dt class="md-label-medium">Atelier artisans</dt>
            <dd class="md-headline-small">14</dd>
          </div>
          <div>
            <dt class="md-label-medium">Pieces kept</dt>
            <dd class="md-headline-small">12k+</dd>
          </div>
        </dl>
      </div>

      <figure class="about-hero__figure" data-reveal data-reveal-delay="1">
        <div class="about-hero__frame">
          <img
            class="about-hero__img"
            src="${e(`/images/hero/hero-editorial.webp`)}"
            alt="Model in an emerald satin gown wearing emerald and diamond jewellery"
            width="1200"
            height="1500"
            fetchpriority="high"
            decoding="async"
            data-parallax="0.5" />
        </div>
        <figcaption class="about-hero__caption md-body-small">
          The Solitaire Edit — photographed in our New York atelier.
        </figcaption>
      </figure>
    </div>`,n}(),r(),a()),n}export{o as renderAboutPage};