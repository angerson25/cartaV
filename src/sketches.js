// Ilustraciones dibujadas a mano (SVG): sello de cera, estampilla, matasellos, flechas y garabatos.

let uid = 0;
const id = (p) => `${p}-${++uid}`;

/* ───────────────────────── Sello de cera ───────────────────────── */
export function waxSeal() {
  const g = id('wax'), h = id('wh'), c1 = id('c'), c2 = id('c');
  const blob =
    'M60 4 C76 2 86 10 96 16 C110 24 118 40 116 58 C118 76 110 92 98 102 C86 114 72 118 58 116 C42 118 26 112 16 100 C4 88 2 72 4 58 C2 42 8 28 20 18 C32 8 44 6 60 4 Z';
  const star =
    'M60 34 L64.5 51 L81 46 L69 58 L81 70 L64.5 65 L60 82 L55.5 65 L39 70 L51 58 L39 46 L55.5 51 Z';
  const half = (clip, cls) => `
    <g class="${cls}" clip-path="url(#${clip})">
      <path d="${blob}" fill="url(#${g})"/>
      <circle cx="60" cy="60" r="36" fill="none" stroke="#3d0710" stroke-opacity=".5" stroke-width="3"/>
      <circle cx="60" cy="60" r="36" fill="none" stroke="#ffb3bf" stroke-opacity=".18" stroke-width="1" transform="translate(-1 -1)"/>
      <path d="${star}" fill="#4a0a14" opacity=".55" transform="translate(1.2 1.6)"/>
      <path d="${star}" fill="url(#${h})"/>
    </g>`;
  return `
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="${g}" cx="36%" cy="30%" r="80%">
        <stop offset="0" stop-color="#b8394c"/>
        <stop offset=".45" stop-color="#871a2c"/>
        <stop offset="1" stop-color="#4e0a16"/>
      </radialGradient>
      <linearGradient id="${h}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#c8485b"/>
        <stop offset="1" stop-color="#6c1222"/>
      </linearGradient>
      <clipPath id="${c1}"><path d="M0 0 H62 L56 22 L66 40 L54 58 L64 76 L55 96 L60 120 H0 Z"/></clipPath>
      <clipPath id="${c2}"><path d="M120 0 H62 L56 22 L66 40 L54 58 L64 76 L55 96 L60 120 H120 Z"/></clipPath>
    </defs>
    ${half(c1, 'seal-half seal-left')}
    ${half(c2, 'seal-half seal-right')}
  </svg>`;
}

/* ───────────────────────── Estampilla y matasellos ───────────────────────── */
export function stamp() {
  const m = id('m');
  let holes = '';
  const W = 100, H = 124, step = 8.6, rr = 3.1;
  for (let x = step / 2; x < W; x += step) holes += `<circle cx="${x}" cy="0" r="${rr}"/><circle cx="${x}" cy="${H}" r="${rr}"/>`;
  for (let y = step / 2; y < H; y += step) holes += `<circle cx="0" cy="${y}" r="${rr}"/><circle cx="${W}" cy="${y}" r="${rr}"/>`;
  return `
  <svg viewBox="0 0 100 124" aria-hidden="true">
    <defs><mask id="${m}"><rect width="100" height="124" fill="#fff"/><g fill="#000">${holes}</g></mask></defs>
    <g mask="url(#${m})">
      <rect width="100" height="124" fill="#fbf6ec"/>
      <rect x="8" y="8" width="84" height="108" fill="#6E1423"/>
      <path d="M8 92 C26 80 40 86 54 80 C68 74 80 80 92 74 V116 H8 Z" fill="#4c0d18"/>
      <path d="M8 102 C30 94 52 100 92 90 V116 H8 Z" fill="#0F5B45"/>
      <path d="M50 22 L52.4 40 L64 36 L54.6 45 L64 54 L52.4 50 L50 68 L47.6 50 L36 54 L45.4 45 L36 36 L47.6 40 Z" fill="#E8C877"/>
      <path d="M50 45 L22 86 M50 45 L78 86" stroke="#E8C877" stroke-width=".6" opacity=".6"/>
      <text x="50" y="19" text-anchor="middle" class="stamp-t">COLOMBIA</text>
      <text x="50" y="111" text-anchor="middle" class="stamp-t stamp-t-l">NAVIDAD 2026</text>
    </g>
  </svg>`;
}

export function postmark() {
  const p = id('pm');
  return `
  <svg viewBox="0 0 210 110" aria-hidden="true">
    <defs><path id="${p}" d="M55 55 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0"/></defs>
    <g fill="none" stroke="currentColor" stroke-width="1.6">
      <circle cx="55" cy="55" r="48"/>
      <circle cx="55" cy="55" r="31"/>
      <path d="M108 30 C122 22 136 38 150 30 S178 22 206 30"/>
      <path d="M108 46 C122 38 136 54 150 46 S178 38 206 46"/>
      <path d="M108 62 C122 54 136 70 150 62 S178 54 206 62"/>
      <path d="M108 78 C122 70 136 86 150 78 S178 70 206 78"/>
    </g>
    <text class="pm-t"><textPath href="#${p}" startOffset="0">PESEBRE DE LA SALA · BELÉN ·</textPath></text>
    <text x="55" y="52" text-anchor="middle" class="pm-d">24 DIC</text>
    <text x="55" y="66" text-anchor="middle" class="pm-d">2026</text>
  </svg>`;
}

/* ───────────────────────── Flechas y garabatos ───────────────────────── */
const ARROWS = [
  { vb: '0 0 120 70', shaft: 'M6 58 C26 18 70 6 110 24', head: 'M96 12 L111 24 L94 32' },
  { vb: '0 0 120 90', shaft: 'M8 10 C50 8 92 26 98 78', head: 'M86 66 L98 80 L108 64' },
  { vb: '0 0 110 80', shaft: 'M100 70 C70 74 26 60 14 16', head: 'M6 30 L13 14 L28 24' },
  { vb: '0 0 140 60', shaft: 'M6 30 C30 52 60 4 88 30 S120 40 132 22', head: 'M118 18 L133 21 L128 36' },
];

export function arrow(i = 0) {
  const a = ARROWS[i % ARROWS.length];
  return `<svg class="arrow" viewBox="${a.vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="draw" d="${a.shaft}"/><path class="draw draw-head" d="${a.head}"/></svg>`;
}

export const doodles = {
  star: `<svg viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="draw" d="M30 6 L36 24 L54 25 L40 36 L45 54 L30 43 L15 54 L20 36 L6 25 L24 24 Z"/></svg>`,
  sparkle: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0 C21 13 27 19 40 20 C27 21 21 27 20 40 C19 27 13 21 0 20 C13 19 19 13 20 0 Z" fill="currentColor"/></svg>`,
  heart: `<svg viewBox="0 0 60 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="draw" d="M30 50 C8 34 2 22 6 13 C10 4 24 2 30 15 C35 3 50 3 55 12 C60 22 50 36 30 50"/></svg>`,
  sprig: `<svg viewBox="0 0 90 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path class="draw" d="M6 52 C30 40 54 26 84 8"/><path class="draw" d="M22 44 L16 30 M22 44 L34 46 M38 35 L33 20 M38 35 L52 36 M54 25 L51 11 M54 25 L68 25 M70 16 L70 4 M70 16 L82 15"/><circle cx="18" cy="50" r="3.2" fill="#8C1C2E" stroke="none"/><circle cx="25" cy="53" r="3" fill="#8C1C2E" stroke="none"/></svg>`,
  underline: `<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path class="draw" d="M4 12 C60 4 140 16 200 8 S280 10 296 6"/></svg>`,
  circle: `<svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="draw" d="M120 8 C60 2 8 16 6 40 C4 66 70 76 120 72 C170 68 196 54 194 36 C192 16 150 6 96 10"/></svg>`,
};

