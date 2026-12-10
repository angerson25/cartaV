// Ilustraciones dibujadas a mano (SVG): bocetos, sello de cera, estampilla, flechas y garabatos.

let uid = 0;
const id = (p) => `${p}-${++uid}`;

const roughFilter = (fid, scale = 2, seed = 3) => `
  <filter id="${fid}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>
  </filter>`;

const washFilter = (fid, seed = 8) => `
  <filter id="${fid}" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="${seed}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="0.8"/>
  </filter>`;

/* ───────────────────────── Boceto: chaleco ───────────────────────── */
export function vestSketch() {
  const r = id('r'), w = id('w'), k = id('k'), c = id('c');
  const body =
    'M128 52 Q96 54 70 68 L64 78 C66 120 96 150 88 178 L84 318 L84 346 L236 346 L236 318 L232 178 C224 150 254 120 256 78 L250 68 Q224 54 192 52 Q160 88 128 52 Z';
  let teeth = '';
  for (let y = 78; y < 342; y += 5) {
    const left = (y / 5) % 2 === 0;
    teeth += `M${left ? 156.5 : 160} ${y} h3.5 `;
  }
  let rib = '';
  for (let x = 90; x <= 230; x += 5.5) rib += `M${x} 321 V343 `;
  return `
  <svg class="sketch sketch-vest" viewBox="0 0 320 380" role="img" aria-label="Dibujo de un chaleco de punto con hombreras y cremallera">
    <defs>
      ${roughFilter(r, 2.2, 4)}
      ${washFilter(w, 11)}
      <pattern id="${k}" width="9" height="10" patternUnits="userSpaceOnUse">
        <path d="M1.5 1.5 L4.5 8 L7.5 1.5" fill="none" stroke="#6d5a4b" stroke-width=".7" stroke-linecap="round"/>
      </pattern>
      <clipPath id="${c}"><path d="${body}"/></clipPath>
    </defs>
    <g class="wash">
      <path d="${body}" transform="translate(5 4)" fill="#cbbda8" opacity=".75" filter="url(#${w})"/>
      <path d="${body}" transform="translate(-3 -2)" fill="#d8ccb9" opacity=".55" filter="url(#${w})"/>
    </g>
    <g clip-path="url(#${c})" opacity=".42"><rect x="60" y="40" width="200" height="310" fill="url(#${k})"/></g>
    <g class="ink" fill="none" stroke="#2b1d17" stroke-linecap="round" stroke-linejoin="round" filter="url(#${r})">
      <path class="draw" d="${body}" stroke-width="2.2"/>
      <path class="draw" d="M136 56 Q160 80 184 56" stroke-width="1.4"/>
      <path class="draw" d="M72 80 C74 122 100 150 94 178" stroke-width="1.2"/>
      <path class="draw" d="M248 80 C246 122 220 150 226 178" stroke-width="1.2"/>
      <path class="draw" d="M84 318 L236 318" stroke-width="1.4"/>
      <path d="${rib}" stroke-width=".8" opacity=".55"/>
      <path class="draw" d="M160 72 L160 346" stroke-width="1.3"/>
      <path d="${teeth}" stroke-width=".9" opacity=".8"/>
      <rect x="155.5" y="70" width="9" height="16" rx="2.5" fill="#efe6d8" stroke-width="1.3"/>
      <circle cx="160" cy="81" r="1.8" stroke-width="1"/>
      <path d="M76 76 Q94 64 116 61" stroke-width="1" stroke-dasharray="3 3.5" opacity=".7"/>
      <path d="M244 76 Q226 64 204 61" stroke-width="1" stroke-dasharray="3 3.5" opacity=".7"/>
    </g>
    <g class="labels" fill="none" stroke="#6E1423" stroke-width="1.3" stroke-linecap="round">
      <path class="draw" d="M30 30 C44 36 52 46 62 60"/>
      <path d="M54 56 L62 61 L60 51"/>
      <path class="draw" d="M292 236 C266 230 196 230 168 226"/>
      <path d="M176 221 L167 226 L176 232"/>
    </g>
    <text x="6" y="24" class="sk-label">hombreras</text>
    <text x="236" y="256" class="sk-label">cremallera</text>
  </svg>`;
}

/* ───────────────────────── Boceto: topos de esmeralda ───────────────────────── */
export function studsSketch() {
  const r = id('r'), w = id('w'), g = id('g'), s = id('s'), g2 = id('g');
  const facets = (cx, cy, R, rx = 1, ry = 1) => {
    const inner = [], outer = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i + Math.PI / 8;
      inner.push([cx + Math.cos(a) * R * 0.52 * rx, cy + Math.sin(a) * R * 0.52 * ry]);
      outer.push([cx + Math.cos(a) * R * rx, cy + Math.sin(a) * R * ry]);
    }
    let d = 'M' + inner.map((p) => p.join(' ')).join(' L') + ' Z ';
    inner.forEach((p, i) => (d += `M${p[0]} ${p[1]} L${outer[i][0]} ${outer[i][1]} `));
    return d;
  };
  const prongs = (cx, cy, R) =>
    [45, 135, 225, 315]
      .map((deg) => {
        const a = (deg * Math.PI) / 180;
        return `<ellipse cx="${cx + Math.cos(a) * R}" cy="${cy + Math.sin(a) * R}" rx="6" ry="7.5" transform="rotate(${deg + 90} ${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R})"/>`;
      })
      .join('');
  return `
  <svg class="sketch sketch-studs" viewBox="0 0 340 280" role="img" aria-label="Dibujo de unos topos de plata con esmeralda">
    <defs>
      ${roughFilter(r, 1.6, 6)}
      ${washFilter(w, 21)}
      <radialGradient id="${g}" cx="38%" cy="34%" r="70%">
        <stop offset="0" stop-color="#6fd3a2"/>
        <stop offset=".35" stop-color="#1d8a5c"/>
        <stop offset=".8" stop-color="#0a5236"/>
        <stop offset="1" stop-color="#053322"/>
      </radialGradient>
      <radialGradient id="${g2}" cx="40%" cy="30%" r="75%">
        <stop offset="0" stop-color="#5cc394"/>
        <stop offset=".45" stop-color="#16774f"/>
        <stop offset="1" stop-color="#04301f"/>
      </radialGradient>
      <linearGradient id="${s}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f4f5f6"/>
        <stop offset=".5" stop-color="#b9c0c4"/>
        <stop offset="1" stop-color="#8b9397"/>
      </linearGradient>
    </defs>
    <ellipse cx="170" cy="150" rx="140" ry="92" fill="#cfe6d9" opacity=".7" filter="url(#${w})"/>

    <!-- topo de frente -->
    <g class="stud stud-front">
      <circle cx="108" cy="150" r="44" fill="url(#${s})" stroke="#2b1d17" stroke-width="1.6" filter="url(#${r})"/>
      <g fill="url(#${s})" stroke="#2b1d17" stroke-width="1.3">${prongs(108, 150, 37)}</g>
      <circle cx="108" cy="150" r="34" fill="url(#${g})"/>
      <path d="${facets(108, 150, 34)}" fill="none" stroke="#e8fff3" stroke-opacity=".38" stroke-width=".9"/>
      <ellipse cx="96" cy="137" rx="9" ry="5" fill="#fff" opacity=".7" transform="rotate(-30 96 137)"/>
      <circle cx="108" cy="150" r="34" fill="none" stroke="#2b1d17" stroke-width="1.4" filter="url(#${r})"/>
    </g>

    <!-- topo de lado, con el broche -->
    <g class="stud stud-side">
      <path d="M244 160 L244 238" stroke="#7d868b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M244 160 L244 238" stroke="#2b1d17" stroke-width="1.2" fill="none" filter="url(#${r})"/>
      <path d="M226 224 C214 214 214 240 226 232 L244 228 L262 232 C274 240 274 214 262 224 L244 228 Z" fill="url(#${s})" stroke="#2b1d17" stroke-width="1.3" stroke-linejoin="round" filter="url(#${r})"/>
      <path d="M214 132 Q244 182 274 132" fill="url(#${s})" stroke="#2b1d17" stroke-width="1.4" filter="url(#${r})"/>
      <path d="M222 134 L230 160 M266 134 L258 160" stroke="#2b1d17" stroke-width="1.1"/>
      <ellipse cx="244" cy="128" rx="32" ry="20" fill="url(#${g2})"/>
      <path d="${facets(244, 128, 32, 1, 0.62)}" fill="none" stroke="#e8fff3" stroke-opacity=".35" stroke-width=".9"/>
      <ellipse cx="233" cy="120" rx="8" ry="3.5" fill="#fff" opacity=".65" transform="rotate(-12 233 120)"/>
      <ellipse cx="244" cy="128" rx="32" ry="20" fill="none" stroke="#2b1d17" stroke-width="1.4" filter="url(#${r})"/>
    </g>

    <!-- cota de 4 mm -->
    <g fill="none" stroke="#6E1423" stroke-width="1.3" stroke-linecap="round">
      <path d="M74 88 L142 88 M74 82 L74 94 M142 82 L142 94"/>
      <path class="draw" d="M108 88 L108 106" stroke-dasharray="2 3"/>
    </g>
    <text x="108" y="74" text-anchor="middle" class="sk-label">4 mm</text>
    <text x="244" y="270" text-anchor="middle" class="sk-label sk-small">plata 925</text>
  </svg>`;
}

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

export const sketches = { vest: vestSketch, studs: studsSketch };
