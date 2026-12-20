import './promo-banner.css';
import { icon } from '@/lib/icons.js';

const END_KEY = 'lumen.promo.end';
const DISMISS_KEY = 'lumen.promo.dismissed';
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Next Sunday 23:59:59 local time, at least 12 hours out. */
function nextDeadline(now) {
  const date = new Date(now);
  const daysUntilSunday = (7 - date.getDay()) % 7;
  date.setDate(date.getDate() + daysUntilSunday);
  date.setHours(23, 59, 59, 999);
  if (date.getTime() - now < 12 * HOUR) date.setDate(date.getDate() + 7);
  return date.getTime();
}

function readDeadline() {
  const now = Date.now();
  let end = NaN;
  try {
    end = Number(localStorage.getItem(END_KEY));
  } catch {
    /* storage unavailable */
  }
  if (!Number.isFinite(end) || end <= now) {
    end = nextDeadline(now);
    try {
      localStorage.setItem(END_KEY, String(end));
    } catch {
      /* storage unavailable */
    }
  }
  return end;
}

function isDismissed() {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

function formatEndsAt(timestamp) {
  const date = new Date(timestamp);
  const day = date.toLocaleDateString('en-US', { weekday: 'long' });
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `${day} at ${time}`;
}

function units(remaining) {
  const clamped = Math.max(0, remaining);
  return {
    days: Math.floor(clamped / DAY),
    hours: Math.floor((clamped % DAY) / HOUR),
    minutes: Math.floor((clamped % HOUR) / MINUTE),
    seconds: Math.floor((clamped % MINUTE) / SECOND),
  };
}

const pad = (value) => String(value).padStart(2, '0');

/**
 * Time-boxed sale callout with live countdown. Dismissal is remembered for
 * the browser session; the deadline is shared across visits.
 * @returns {HTMLElement}
 */
export function createPromoBanner() {
  const section = document.createElement('section');
  section.className = 'promo';
  section.setAttribute('aria-labelledby', 'promo-title');

  if (isDismissed()) {
    section.hidden = true;
    return section;
  }

  let deadline = readDeadline();

  section.innerHTML = `
    <div class="container">
      <div class="promo__panel">
        <button class="icon-btn promo__dismiss" type="button" data-dismiss aria-label="Dismiss sale banner">
          ${icon('close', { size: 20 })}
        </button>

        <div class="promo__content">
          <p class="promo__eyebrow md-label-large">
            ${icon('star', { size: 14 })}
            Mid-season sale
          </p>
          <h2 class="promo__title md-headline-large" id="promo-title">
            Up to 30% off audio &amp; home essentials
          </h2>
          <p class="promo__copy md-body-medium">
            Limited-time savings on selected headphones, speakers and desk lamps.
            No code needed — prices are already reduced.
          </p>
          <a class="btn btn--filled btn--lg promo__cta" href="/shop?sale=1">
            Shop the sale
            ${icon('arrowRight', { size: 18 })}
          </a>
        </div>

        <div class="promo__timer">
          <p class="promo__timer-label md-label-large">Offer ends in</p>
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
    </div>`;

  const refs = {
    days: section.querySelector('[data-days]'),
    hours: section.querySelector('[data-hours]'),
    minutes: section.querySelector('[data-minutes]'),
    seconds: section.querySelector('[data-seconds]'),
  };
  section.querySelector('[data-sr-deadline]').textContent =
    `Offer ends ${formatEndsAt(deadline)}.`;

  let timerId = null;

  function paint() {
    const now = Date.now();
    if (now >= deadline) {
      deadline = readDeadline();
    }
    const parts = units(deadline - now);
    const next = {
      days: pad(parts.days),
      hours: pad(parts.hours),
      minutes: pad(parts.minutes),
      seconds: pad(parts.seconds),
    };
    for (const key of Object.keys(refs)) {
      if (refs[key].textContent !== next[key]) refs[key].textContent = next[key];
    }
  }

  paint();
  timerId = setInterval(paint, SECOND);

  // Pause the interval while the tab is hidden; resync on return.
  const onVisibility = () => {
    if (document.hidden) {
      clearInterval(timerId);
      timerId = null;
    } else if (!timerId && !section.hidden) {
      paint();
      timerId = setInterval(paint, SECOND);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  section.querySelector('[data-dismiss]').addEventListener('click', () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* storage unavailable */
    }
    clearInterval(timerId);
    timerId = null;
    document.removeEventListener('visibilitychange', onVisibility);
    section.hidden = true;

    // Move focus to the next landmark so keyboard users are not dropped at the top.
    const next = section.nextElementSibling;
    if (next instanceof HTMLElement) {
      next.setAttribute('tabindex', '-1');
      next.focus({ preventScroll: true });
      next.addEventListener('blur', () => next.removeAttribute('tabindex'), { once: true });
    }
  });

  section.addEventListener('lumen:destroy', () => {
    clearInterval(timerId);
    document.removeEventListener('visibilitychange', onVisibility);
  });

  return section;
}
