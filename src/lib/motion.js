/**
 * Page motion — powered by `motion` (motion.dev).
 * Hooks are opt-in data attributes so components stay visible without JS:
 *   data-reveal            fade + rise into view once (optional data-reveal-delay="1".."4")
 *   data-parallax="0.6"    gentle vertical parallax on a media element (0.4–1)
 * Everything is skipped under prefers-reduced-motion, and every animation is
 * ≤400ms total for reveals. Only transform/opacity are animated.
 */
import { animate, inView, scroll } from 'motion';

const EASE = [0.2, 0, 0, 1];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function inViewport(el) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh * 0.94 && rect.bottom > 0;
}

function delayFor(el, index) {
  const step = Math.min(3, Math.max(0, Number(el.dataset.revealDelay) || 0));
  return Math.min(0.1, step * 0.05 + Math.min(index, 3) * 0.025);
}

function reveal(el, index, delayCap = 0.1) {
  const delay = Math.min(delayCap, delayFor(el, index));
  animate(
    el,
    { opacity: [0, 1], y: [16, 0] },
    { duration: 0.32, delay, easing: EASE },
  );
}

/**
 * Attach reveal + parallax animations to a rendered page root.
 * @param {HTMLElement} root
 * @returns {() => void} cleanup — stops observers and scroll-linked animations
 */
export function initPageMotion(root) {
  if (!root || reduceMotion.matches) return () => {};

  const stops = [];

  // ---- Scroll reveals ----
  const revealEls = [...root.querySelectorAll('[data-reveal]')].filter(
    (el) => !el.hasAttribute('data-reveal-self') || el.dataset.reveal !== 'manual',
  );
  const inViewNow = [];
  const belowFold = [];

  revealEls.forEach((el) => {
    if (inViewport(el)) inViewNow.push(el);
    else belowFold.push(el);
  });

  // Elements already on screen at route mount play immediately, lightly staggered.
  inViewNow.forEach((el, index) => reveal(el, index, 0.06));

  // Below-the-fold elements wait for inView, hidden up-front so there is no flash.
  belowFold.forEach((el) => {
    animate(el, { opacity: 0, y: 16 }, { duration: 0 });
    let stop = null;
    stop = inView(
      el,
      () => {
        if (stop) stop();
        reveal(el, 0, 0.1);
      },
      { amount: 0.08, margin: '0px 0px -6% 0px' },
    );
    stops.push(() => {
      if (stop) stop();
    });
  });

  // Failsafe: never leave content hidden if an observer misses (e.g. print / resize).
  const failsafe = window.setTimeout(() => {
    revealEls.forEach((el) => {
      const style = getComputedStyle(el);
      if (Number(style.opacity) < 0.05) {
        animate(el, { opacity: 1, y: 0 }, { duration: 0.2, easing: EASE });
      }
    });
  }, 4000);
  stops.push(() => window.clearTimeout(failsafe));

  // ---- Hero / media parallax ----
  root.querySelectorAll('[data-parallax]').forEach((el) => {
    const strength = Math.min(1, Math.max(0.2, Number(el.dataset.parallax) || 0.6));
    const target = el.parentElement || el;
    const shift = 3 * strength;
    const stop = scroll(
      animate(
        el,
        { y: [`${-shift}%`, `${shift}%`], scale: 1.1 },
        { easing: 'linear' },
      ),
      { target, offset: ['start end', 'end start'] },
    );
    if (typeof stop === 'function') stops.push(stop);
  });

  return () => {
    stops.forEach((stop) => {
      try {
        stop();
      } catch {
        /* already stopped */
      }
    });
  };
}
