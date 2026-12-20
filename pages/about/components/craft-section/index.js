import './craft-section.css';
import { icon } from '@/lib/icons.js';
import { asset } from '@/lib/base.js';

const STEPS = [
  {
    title: 'Traceable gold',
    text: 'Reclaimed 18k gold is refined in small batches and alloyed for a warm, lasting colour.',
  },
  {
    title: 'Shaped by hand',
    text: 'Wax models are carved, cast and filed at the bench — never stamped out in volume.',
  },
  {
    title: 'Set and polished',
    text: 'Stones are hand-set under magnification, then polished and hallmarked by our artisans.',
  },
  {
    title: 'Kept for life',
    text: 'Your piece arrives in a keepsake box with its certificate and our lifetime care promise.',
  },
];

/**
 * Craft section (#craft) — atelier photo beside the four-step process.
 * @returns {HTMLElement}
 */
export function createCraftSection() {
  const section = document.createElement('section');
  section.className = 'about-craft section-pad';
  section.id = 'craft';
  section.setAttribute('aria-labelledby', 'craft-title');
  section.innerHTML = `
    <div class="container about-craft__grid">
      <figure class="about-craft__figure" data-reveal>
        <div class="about-craft__frame">
          <img
            src="${asset('/images/editorial/atelier-showcase.webp')}"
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
          ${STEPS.map(
            (step, index) => `
            <li class="about-craft__step">
              <span class="about-craft__num md-label-medium" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 class="md-title-large">${step.title}</h3>
                <p class="md-body-medium">${step.text}</p>
              </div>
            </li>`,
          ).join('')}
        </ol>

        <a class="btn btn--filled btn--lg" href="/shop">
          Discover the collection
          ${icon('arrowRight', { size: 18 })}
        </a>
      </div>
    </div>`;
  return section;
}
