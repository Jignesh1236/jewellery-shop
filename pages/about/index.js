import { createAboutHero } from './components/about-hero/index.js';
import { createStorySection } from './components/story-section/index.js';
import { createCraftSection } from './components/craft-section/index.js';

/**
 * About page — brand story, values and craft process.
 * @returns {HTMLElement}
 */
export function renderAboutPage() {
  const root = document.createElement('div');
  root.className = 'page page--about about-page';
  root.append(createAboutHero(), createStorySection(), createCraftSection());
  return root;
}
