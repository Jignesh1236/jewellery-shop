/**
 * Hand-drawn inline SVG product illustrations (200 × 160 viewBox).
 * Decorative only — product cards carry the accessible product name.
 * Flat duotone style designed to sit on the pastel media gradients.
 */

const SHADOW = '<ellipse cx="100" cy="142" rx="48" ry="7" fill="#1b1530" opacity=".1"/>';

const ART = {
  headphones: `
    ${SHADOW}
    <path d="M54 94V80a46 46 0 0 1 92 0v14" fill="none" stroke="#2c2340" stroke-width="12" stroke-linecap="round"/>
    <path d="M65 82v-2a35 35 0 0 1 70 0v2" fill="none" stroke="#8f7ae8" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <rect x="36" y="84" width="34" height="50" rx="16" fill="#2c2340"/>
    <rect x="130" y="84" width="34" height="50" rx="16" fill="#2c2340"/>
    <rect x="57" y="90" width="12" height="38" rx="6" fill="#8f7ae8"/>
    <rect x="131" y="90" width="12" height="38" rx="6" fill="#8f7ae8"/>
    <circle cx="46" cy="99" r="4" fill="#fff" opacity=".22"/>
    <circle cx="154" cy="99" r="4" fill="#fff" opacity=".22"/>`,

  watch: `
    <ellipse cx="100" cy="141" rx="42" ry="7" fill="#1b1530" opacity=".1"/>
    <rect x="84" y="16" width="32" height="48" rx="9" fill="#3a2a22"/>
    <rect x="84" y="96" width="32" height="48" rx="9" fill="#3a2a22"/>
    <path d="M92 30h16M92 38h16M92 118h16M92 126h16" stroke="#f0b68a" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
    <rect x="68" y="44" width="64" height="72" rx="20" fill="#1f1917"/>
    <rect x="130" y="68" width="6" height="16" rx="3" fill="#1f1917"/>
    <rect x="75" y="51" width="50" height="58" rx="13" fill="#171210"/>
    <circle cx="100" cy="80" r="16" fill="none" stroke="#e8794a" stroke-width="4" stroke-linecap="round" stroke-dasharray="80 100"/>
    <circle cx="100" cy="80" r="10" fill="none" stroke="#f4c15d" stroke-width="4" stroke-linecap="round" stroke-dasharray="45 63"/>
    <circle cx="100" cy="80" r="4.5" fill="none" stroke="#7ac7a0" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="20 28"/>`,

  speaker: `
    <ellipse cx="100" cy="142" rx="46" ry="7" fill="#1b1530" opacity=".1"/>
    <rect x="64" y="30" width="72" height="104" rx="32" fill="#2c2340"/>
    <rect x="74" y="42" width="52" height="80" rx="24" fill="#423763"/>
    <g fill="#b3a6dc" opacity=".75">
      <circle cx="88" cy="58" r="2.4"/><circle cx="100" cy="58" r="2.4"/><circle cx="112" cy="58" r="2.4"/>
      <circle cx="88" cy="71" r="2.4"/><circle cx="100" cy="71" r="2.4"/><circle cx="112" cy="71" r="2.4"/>
      <circle cx="88" cy="84" r="2.4"/><circle cx="100" cy="84" r="2.4"/><circle cx="112" cy="84" r="2.4"/>
      <circle cx="88" cy="97" r="2.4"/><circle cx="100" cy="97" r="2.4"/><circle cx="112" cy="97" r="2.4"/>
      <circle cx="88" cy="110" r="2.4"/><circle cx="100" cy="110" r="2.4"/><circle cx="112" cy="110" r="2.4"/>
    </g>
    <ellipse cx="92" cy="39" rx="14" ry="4" fill="#fff" opacity=".2"/>
    <circle cx="100" cy="128" r="2.4" fill="#cdbffb"/>`,

  lamp: `
    <ellipse cx="100" cy="142" rx="52" ry="7" fill="#1b1530" opacity=".1"/>
    <path d="M82 72 146 72 170 122 58 122Z" fill="#f7c95e" opacity=".26"/>
    <rect x="62" y="124" width="76" height="12" rx="6" fill="#1f3a2e"/>
    <path d="M100 124V64a14 14 0 0 1 14-14" fill="none" stroke="#1f3a2e" stroke-width="7" stroke-linecap="round"/>
    <path d="M90 44h48l12 26H78z" fill="#2f7d5b"/>
    <ellipse cx="114" cy="70" rx="36" ry="6" fill="#ffe08a"/>
    <circle cx="114" cy="74" r="6" fill="#ffd35c"/>
    <path d="M90 48h50" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".22"/>`,

  earbuds: `
    <ellipse cx="100" cy="142" rx="46" ry="7" fill="#1b1530" opacity=".1"/>
    <rect x="69" y="58" width="11" height="30" rx="5.5" fill="#fbf8ff" stroke="#2c2340" stroke-width="4"/>
    <circle cx="76" cy="48" r="15" fill="#fbf8ff" stroke="#2c2340" stroke-width="4"/>
    <circle cx="76" cy="48" r="5" fill="#6750a4"/>
    <rect x="120" y="58" width="11" height="30" rx="5.5" fill="#fbf8ff" stroke="#2c2340" stroke-width="4"/>
    <circle cx="124" cy="48" r="15" fill="#fbf8ff" stroke="#2c2340" stroke-width="4"/>
    <circle cx="124" cy="48" r="5" fill="#6750a4"/>
    <rect x="56" y="84" width="88" height="54" rx="24" fill="#2c2340"/>
    <path d="M58 104h84" stroke="#51467a" stroke-width="2.5"/>
    <ellipse cx="80" cy="94" rx="14" ry="4" fill="#fff" opacity=".16"/>
    <circle cx="100" cy="120" r="3" fill="#cdbffb"/>`,

  backpack: `
    <ellipse cx="100" cy="142" rx="46" ry="7" fill="#1b1530" opacity=".1"/>
    <path d="M74 50Q58 64 62 90" fill="none" stroke="#22304d" stroke-width="6" stroke-linecap="round"/>
    <path d="M126 50Q142 64 138 90" fill="none" stroke="#22304d" stroke-width="6" stroke-linecap="round"/>
    <path d="M88 42q12-16 24 0" fill="none" stroke="#22304d" stroke-width="6" stroke-linecap="round"/>
    <rect x="56" y="40" width="88" height="96" rx="28" fill="#3f63d8"/>
    <path d="M62 66Q100 86 138 66" fill="none" stroke="#22304d" stroke-width="4" opacity=".35"/>
    <rect x="76" y="86" width="48" height="38" rx="15" fill="#2f4fb8"/>
    <path d="M86 100h28" stroke="#d7e1ff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="121" cy="100" r="3.5" fill="#ffd76a"/>
    <circle cx="100" cy="70" r="4" fill="#ffd76a"/>
    <path d="M67 52q6-6 12-8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25" fill="none"/>`,

  keyboard: `
    <ellipse cx="100" cy="136" rx="66" ry="8" fill="#1b1530" opacity=".1"/>
    <rect x="20" y="52" width="160" height="70" rx="15" fill="#2b2540"/>
    <g fill="#f3effc">
      <rect x="39" y="61" width="14" height="12" rx="3"/><rect x="57" y="61" width="14" height="12" rx="3"/><rect x="75" y="61" width="14" height="12" rx="3"/><rect x="93" y="61" width="14" height="12" rx="3"/><rect x="111" y="61" width="14" height="12" rx="3"/><rect x="129" y="61" width="14" height="12" rx="3"/><rect x="147" y="61" width="14" height="12" rx="3"/>
      <rect x="39" y="80" width="14" height="12" rx="3"/><rect x="57" y="80" width="14" height="12" rx="3"/><rect x="75" y="80" width="14" height="12" rx="3"/><rect x="93" y="80" width="14" height="12" rx="3"/><rect x="111" y="80" width="14" height="12" rx="3"/><rect x="129" y="80" width="14" height="12" rx="3"/><rect x="147" y="80" width="14" height="12" rx="3"/>
      <rect x="39" y="99" width="14" height="12" rx="3"/><rect x="57" y="99" width="14" height="12" rx="3"/><rect x="75" y="99" width="14" height="12" rx="3"/><rect x="93" y="99" width="50" height="12" rx="3"/><rect x="147" y="99" width="14" height="12" rx="3"/>
    </g>
    <g fill="#a893f5">
      <rect x="39" y="61" width="14" height="12" rx="3"/>
      <rect x="129" y="80" width="14" height="12" rx="3"/>
    </g>`,

  diffuser: `
    <ellipse cx="100" cy="140" rx="46" ry="7" fill="#1b1530" opacity=".1"/>
    <path d="M88 58q-7-9 0-17t0-13" fill="none" stroke="#8fb0c9" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
    <path d="M100 54q-7-10 0-19t0-14" fill="none" stroke="#8fb0c9" stroke-width="3.5" stroke-linecap="round" opacity=".95"/>
    <path d="M112 58q7-9 0-17t0-13" fill="none" stroke="#8fb0c9" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
    <rect x="88" y="64" width="24" height="14" rx="6" fill="#e6d3c4"/>
    <rect x="66" y="118" width="68" height="14" rx="7" fill="#8a5a3c"/>
    <rect x="70" y="74" width="60" height="52" rx="24" fill="#f7ebe2"/>
    <path d="M100 90c7 6 9 12 0 20-9-8-7-14 0-20Z" fill="#7f9c86"/>
    <ellipse cx="84" cy="84" rx="10" ry="4" fill="#fff" opacity=".5"/>`,
};

/**
 * @param {string} kind — one of the ART keys
 * @returns {string} SVG markup (decorative)
 */
export function productArt(kind) {
  return `<svg class="product-art" viewBox="0 0 200 160" aria-hidden="true" focusable="false">${ART[kind] ?? ''}</svg>`;
}
