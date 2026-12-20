import './story-section.css';
import { icon } from '@/lib/icons.js';

const VALUES = [
  {
    icon: 'leaf',
    title: 'Recycled gold, always',
    text: 'Every gram of solid gold and vermeil we use is refined from reclaimed metal — no newly mined gold, ever.',
  },
  {
    icon: 'gem',
    title: 'Stones we can trace',
    text: 'Lab-grown diamonds graded by IGI, hand-matched freshwater pearls and responsibly sourced coloured stones.',
  },
  {
    icon: 'sparkle',
    title: 'Made in small batches',
    text: 'Our fourteen artisans shape, set and polish each piece by hand in our New York atelier. Nothing is rushed.',
  },
  {
    icon: 'shield',
    title: 'Kept for a lifetime',
    text: 'Hallmarked, warranted for two years and cared for by us for as long as you own it — resizing and polishing included.',
  },
];

/**
 * Brand story with an anchor target for #story and the values grid.
 * @returns {HTMLElement}
 */
export function createStorySection() {
  const section = document.createElement('section');
  section.className = 'about-story section-pad';
  section.id = 'story';
  section.setAttribute('aria-labelledby', 'story-title');
  section.innerHTML = `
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
        ${VALUES.map(
          (value, index) => `
          <li class="about-story__value" data-reveal data-reveal-delay="${index}">
            <span class="about-story__icon" aria-hidden="true">${icon(value.icon, { size: 22 })}</span>
            <h3 class="md-title-large">${value.title}</h3>
            <p class="md-body-medium">${value.text}</p>
          </li>`,
        ).join('')}
      </ul>
    </div>`;
  return section;
}
