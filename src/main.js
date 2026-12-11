import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/caveat';
import '@fontsource/mrs-saint-delafield';
import 'lenis/dist/lenis.css';
import './styles.css';

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

import { letter, chapters, gifts, formatPrice } from './data.js';
import { waxSeal, stamp, postmark, arrow, doodles } from './sketches.js';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });
document.documentElement.classList.add('js');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const IMG = import.meta.env.BASE_URL + 'img/';

/* ───────────────────────── utilidades ───────────────────────── */

function rng(seed) {
  let a = seed * 9301 + 49297;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// borde de recorte "hecho con tijeras"
function jaggedEdge(seed) {
  const r = rng(seed);
  const j = () => (r() * 0.9).toFixed(2);
  const pts = [];
  const step = 2.5;
  for (let x = 0; x <= 100; x += step) pts.push(`${x}% ${j()}%`);
  for (let y = step; y <= 100; y += step) pts.push(`${(100 - j()).toFixed(2)}% ${y}%`);
  for (let x = 100 - step; x >= 0; x -= step) pts.push(`${x}% ${(100 - j()).toFixed(2)}%`);
  for (let y = 100 - step; y > 0; y -= step) pts.push(`${j()}% ${y}%`);
  return `polygon(${pts.join(',')})`;
}

const CUTOUT_RATIO = {
  'ugg-1': 1550 / 1200,
  'ugg-2': 1424 / 1028,
  'cloud-1': 1326 / 1378,
  'slc-1': 1374 / 1262,
  'proteina-1': 580 / 907,
};

const imgTag = (name, cls, alt, sizes, eager = false) =>
  `<img class="${cls}" src="${IMG}${name}.webp" srcset="${IMG}${name}-sm.webp 560w, ${IMG}${name}.webp 1000w" sizes="${sizes}" alt="${alt}" ${eager ? '' : 'loading="lazy"'} decoding="async" />`;

const ICON_OUT = '<svg viewBox="0 0 14 14"><path d="M3 11L11 3M5 3h6v6"/></svg>';
const ICON_PLUS = '<svg viewBox="0 0 14 14"><path d="M7 2v10M2 7h10"/></svg>';
const ICON_STAR = '<svg viewBox="0 0 14 14"><path d="M7 1l1.6 4.4L13 7l-4.4 1.6L7 13l-1.6-4.4L1 7l4.4-1.6z" fill="currentColor" stroke="none"/></svg>';

const giftNumber = (g) => String(gifts.indexOf(g) + 1).padStart(2, '0');
const giftAlt = (g) => `${g.name}${g.sub ? ' ' + g.sub : ''}, ${g.brand}`;

function swatchHtml(colors) {
  if (!colors) return '';
  return `<span class="swatch" aria-hidden="true">${colors.map((c) => `<i style="background:${c}"></i>`).join('')}</span>`;
}

function metaHtml(g) {
  const rows = [];
  if (g.size) rows.push(['Talla', g.size, 'm-size']);
  if (g.color) rows.push(['Color', swatchHtml(g.swatch) + `<span>${g.color}</span>`, 'm-color']);
  if (g.price) rows.push(['Precio', formatPrice(g.price), 'm-price']);
  if (!rows.length) return '';
  return `<dl class="gift-meta">${rows.map(([k, v, cls]) => `<div class="${cls}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

function actionsHtml(g, withDetails = true, short = false) {
  const label = g.search ? (short ? 'Dónde comprar' : 'Buscar dónde comprar') : 'Ver en la tienda';
  return `<div class="gift-actions">
      <a class="btn btn-primary" href="${g.url}" target="_blank" rel="noopener">${label}<span class="btn-ico">${ICON_OUT}</span></a>
      ${withDetails ? `<button class="btn btn-ghost" type="button" data-detail="${g.id}" aria-label="Ver más de ${g.name}">Ver más</button>` : ''}
    </div>`;
}

/* ───────────────────────── render: la carta ───────────────────────── */

function renderLetter() {
  const counts = Object.fromEntries(chapters.map((c) => [c.id, gifts.filter((g) => g.chapter === c.id).length]));
  const countLabel = (c) => (c.id === 'perfumes' ? '1 de 2' : counts[c.id]);
  $('[data-letter]').innerHTML = `
    <span class="letter-tape t1" aria-hidden="true"></span>
    <span class="letter-tape t2" aria-hidden="true"></span>
    <p class="letter-date write">${letter.date}</p>
    <h2 class="letter-greet write">${letter.greeting}</h2>
    <div class="letter-body">
      ${letter.paragraphs.map((p) => `<p class="write">${p}</p>`).join('')}
      <p class="letter-intro write">${letter.listIntro}</p>
    </div>
    <ol class="letter-list">
      ${chapters
        .map(
          (c) => `<li class="write-item"><a href="#${c.id}">
            <span class="ll-label">${c.listLabel}<span class="underline">${doodles.underline}</span></span>
            <span class="ll-dots" aria-hidden="true"></span>
            <span class="ll-count">${countLabel(c)}</span></a></li>`
        )
        .join('')}
    </ol>
    <span class="letter-doodle ld-star" aria-hidden="true">${doodles.star}</span>
    <span class="letter-doodle ld-heart" aria-hidden="true">${doodles.heart}</span>
    <span class="letter-doodle ld-sprig" aria-hidden="true">${doodles.sprig}</span>`;
}

function renderMarquee() {
  const words = ['aguinaldos', 'novena', 'natilla', 'buñuelos', 'pesebre', 'alumbrados', 'villancicos', 'estrenar'];
  const group = `<div class="marquee-group">${words.map((w) => `<span>${w}</span>${doodles.sparkle}`).join('')}</div>`;
  $('[data-marquee]').innerHTML = group + group + group;
}

/* ───────────────────────── render: regalos ───────────────────────── */

function figureHtml(g, i, opts = {}) {
  const seedR = rng(i * 13 + 7);
  const rot = ((seedR() * 1.8 + 1.2) * (i % 2 ? 1 : -1)).toFixed(2);
  const tapeRot = ((seedR() - 0.5) * 10).toFixed(1);
  const sizes = opts.sizes || '(max-width: 860px) 76vw, 430px';
  const [a, b] = g.images;
  const ar = CUTOUT_RATIO[a];
  const media = `<div class="fig-media" ${ar ? `style="--ar:${ar.toFixed(3)}"` : ''}>
      ${imgTag(a, 'img-a', giftAlt(g), sizes)}
      ${b ? imgTag(b, 'img-b', '', sizes) : ''}
    </div>`;
  const clip = g.kind === 'photo' && !opts.noClip ? `style="clip-path:${jaggedEdge(i + 3)}"` : '';
  const tape = g.kind !== 'cutout' ? `<span class="tape tape-${g.tape || 'gold'}" style="--tape-rot:${tapeRot}deg" aria-hidden="true"></span>` : '';
  const blob = g.kind === 'cutout' && !opts.noBlob ? `<span class="blob" aria-hidden="true" style="--blob:${opts.blob || 'rgba(220,192,124,.3)'}"></span>` : '';
  const note = g.note
    ? `<figcaption class="fig-note"><span class="note-text">${g.note}</span>${arrow(i)}</figcaption>`
    : '';
  return `
    <figure class="gift-fig" data-kind="${g.kind}" ${opts.figW ? `style="--fig-w:${opts.figW}"` : ''}>
      ${blob}
      <button class="fig-btn" type="button" data-detail="${g.id}" aria-label="Ver detalles: ${giftAlt(g)}">
        <div class="fig-shadow" style="--rot:${g.kind === 'cutout' ? 0 : rot}deg">
          <div class="fig-cut" ${clip}>${media}</div>
        </div>
        ${tape}
      </button>
      ${note}
    </figure>`;
}

function infoHtml(g) {
  return `
    <div class="gift-info">
      <p class="gift-no">N.º ${giftNumber(g)}</p>
      <h3 class="gift-name">${g.name}${g.sub ? `<span class="gift-sub">${g.sub}</span>` : ''}</h3>
      <p class="gift-brand">${g.brand}</p>
      <p class="gift-desc">${g.desc}</p>
      ${metaHtml(g)}
      ${g.flag ? `<p class="gift-flag"><b>!</b>${g.flag}</p>` : ''}
      ${actionsHtml(g)}
    </div>`;
}

function chapterHead(c, count) {
  const [a, b] = c.title;
  const countText = c.id === 'perfumes' ? 'uno de estos dos' : `${count} ${count === 1 ? 'regalo' : 'regalos'}`;
  return `
    <header class="chapter-head">
      <span class="chapter-num" aria-hidden="true">${c.numeral}</span>
      <p class="chapter-kicker">${c.kicker} <span class="ck-count">· ${countText}</span></p>
      <h2 class="chapter-title"><span class="t-line"><span class="t-inner">${a}</span></span><span class="t-line"><span class="t-inner"><em>${b}</em></span></span></h2>
      <p class="chapter-note">${c.note}</p>
    </header>`;
}

function renderChapters() {
  const root = $('[data-chapters]');
  let globalIndex = 0;
  root.innerHTML = chapters
    .map((c) => {
      const list = gifts.filter((g) => g.chapter === c.id);
      const head = chapterHead(c, list.length);

      if (c.theme === 'cloud') {
        const [g1, g2] = list;
        const scent = (g, k) => `
          <div class="scent gift" data-gift="${g.id}">
            ${figureHtml(g, globalIndex++, { noBlob: true, sizes: '(max-width: 860px) 72vw, 360px' })}
            <p class="gift-no">N.º ${giftNumber(g)}</p>
            <h3 class="gift-name">${g.name}</h3>
            <p class="gift-brand">${g.brand}</p>
            <p class="gift-desc">${g.desc}</p>
            <ul class="scent-notes" aria-label="Notas">${g.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
            ${actionsHtml(g, false, true)}
          </div>`;
        return `
          <section class="chapter cloud" id="${c.id}" data-chapter="${c.id}" aria-label="${c.kicker}">
            <span class="cloud-blob b1" aria-hidden="true"></span>
            <span class="cloud-blob b2" aria-hidden="true"></span>
            <span class="cloud-blob b3" aria-hidden="true"></span>
            ${head}
            <div class="duo">
              ${scent(g1, 0)}
              <div class="duo-or" aria-hidden="true">o<span class="circle">${doodles.circle}</span></div>
              ${scent(g2, 1)}
              <p class="duo-foot">No tiene que ser de Ariana: cualquiera que huela así, dulce y cremosito, me hace feliz.</p>
            </div>
          </section>`;
      }

      const items = list
        .map((g, k) => {
          const i = globalIndex++;
          const flip = k % 2 === 1;
          let opts = {};
          if (g.id === 'ugg') opts = { figW: '560px', blob: 'rgba(200,150,100,.22)' };
          if (g.id === 'proteina') opts = { figW: '360px', blob: 'rgba(170,190,120,.28)' };
          if (g.id === 'collar') opts = { figW: '430px', noClip: true };
          const sparkles =
            g.id === 'collar'
              ? [
                  [8, 14, 26, 0],
                  [84, 8, 18, 0.7],
                  [92, 46, 30, 1.3],
                  [4, 62, 16, 1.9],
                  [70, 88, 22, 0.4],
                ]
                  .map(([x, y, s, d]) => `<span class="sparkle" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;--delay:${d}s" aria-hidden="true">${doodles.sparkle}</span>`)
                  .join('')
              : '';
          const fig = figureHtml(g, i, opts).replace('</figure>', `${sparkles}</figure>`);
          return `<article class="gift ${flip ? 'is-flip' : ''}" data-gift="${g.id}">${fig}${infoHtml(g)}</article>`;
        })
        .join('');

      return `
        <section class="chapter ${c.theme}" id="${c.id}" data-chapter="${c.id}" aria-label="${c.kicker}">
          ${head}
          <div class="gifts">${items}</div>
        </section>`;
    })
    .join('');
}

function renderClosing() {
  const c = letter.closing;
  $('[data-closing]').innerHTML = `
    <div class="closing-card">
      <span class="closing-doodle cd-1" aria-hidden="true">${doodles.star}</span>
      <span class="closing-doodle cd-2" aria-hidden="true">${doodles.heart}</span>
      <span class="closing-doodle cd-3" aria-hidden="true">${doodles.sprig}</span>
      <h2 class="closing-title">Gracias,<br /><em>Niño Dios.</em></h2>
      <p class="closing-text">${c.text}</p>
      <p class="signoff">${c.signoff}<span class="signature">${c.signature}</span></p>
      <p class="ps">${c.ps}</p>
      <div class="closing-actions">
        <button class="btn btn-wine" type="button" data-send><span class="send-label">Dejar la carta en el pesebre</span><span class="btn-ico">${ICON_STAR}</span></button>
        <button class="btn btn-ghost" type="button" data-open-list>Ver la lista resumida</button>
      </div>
    </div>
    <footer class="site-foot"><span>Navidad 2026</span><span>✶</span><span>Hecha a mano, con cariño</span></footer>`;
}

/* ───────────────────────── render: lista ───────────────────────── */

const STORE_KEY = 'carta-nino-dios:apartados';
const loadDone = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    return new Set(ids.filter((id) => gifts.some((g) => g.id === id)));
  } catch {
    return new Set();
  }
};
const saveDone = (set) => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify([...set]));
  } catch {}
};

function thumbHtml(g) {
  return `<span class="dl-thumb ${g.kind === 'cutout' ? 'is-cutout' : ''}"><img src="${IMG}${g.images[0]}-sm.webp" alt="" loading="lazy" /></span>`;
}

function renderList() {
  const done = loadDone();
  $('[data-list-items]').innerHTML = chapters
    .map((c) => {
      const list = gifts.filter((g) => g.chapter === c.id);
      return `<p class="dl-group"><i>${c.numeral}</i>${c.kicker}${c.id === 'perfumes' ? ' · uno de los dos' : ''}</p>
        ${list
          .map((g) => {
            const detail = [g.brand, g.size && `talla ${g.size}`, formatPrice(g.price)].filter(Boolean).join(' · ');
            return `<div class="dl-item ${done.has(g.id) ? 'is-done' : ''}" data-item="${g.id}">
              ${thumbHtml(g)}
              <span><a class="dl-name" href="${g.url}" target="_blank" rel="noopener">${g.name}${g.sub ? ` <em>${g.sub}</em>` : ''}</a><span class="dl-detail">${detail}</span></span>
              <label class="dl-check" title="Marcar como apartado">
                <input type="checkbox" ${done.has(g.id) ? 'checked' : ''} data-check="${g.id}" aria-label="Marcar ${g.name} como apartado" />
                <svg viewBox="0 0 30 30" aria-hidden="true"><circle class="ring" cx="15" cy="15" r="13"/><path class="tick" d="M8.5 15.5l4.2 4.2L21.5 10"/></svg>
              </label>
            </div>`;
          })
          .join('')}`;
    })
    .join('');
  updateListProgress();
}

function updateListProgress() {
  const done = loadDone();
  $('[data-done]').textContent = done.size;
  $('[data-total]').textContent = gifts.length;
  $('.topbar-count').textContent = gifts.length;
  $('.dp-bar').style.setProperty('--done', done.size / gifts.length);
}

/* ───────────────────────── el sobre ───────────────────────── */

function buildEnvelope() {
  $('[data-stamp]').innerHTML = stamp();
  $('[data-postmark]').innerHTML = postmark();
  $('.env-seal').innerHTML = waxSeal();
  $('.flap-out').innerHTML = `<svg viewBox="0 0 155 58" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="flap-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e9d6"/><stop offset="1" stop-color="#e6d5b8"/></linearGradient></defs>
      <path d="M0 0 H155 L77.5 58 Z" fill="url(#flap-g)"/>
      <path d="M0 0 L77.5 58 L155 0" fill="none" stroke="#bfa77f" stroke-opacity=".55" stroke-width=".4"/></svg>`;
  $('.flap-in').innerHTML = `<svg viewBox="0 0 155 58" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="liner" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#6a1222"/><circle cx="1.5" cy="1.5" r=".5" fill="#dcc07c"/><circle cx="4.5" cy="4.5" r=".32" fill="#dcc07c" opacity=".6"/></pattern></defs>
      <path d="M77.5 0 L155 58 H0 Z" fill="url(#liner)"/>
      <path d="M77.5 0 L155 58 H0 Z" fill="none" stroke="#e8dcc6" stroke-width="1.6"/></svg>`;
}

function buildGarland() {
  const svg = $('.garland');
  const W = svg.clientWidth || window.innerWidth;
  const mobile = W < 700;
  const swoops = 2;
  const sag = mobile ? 46 : 70;
  const colors = ['#ffd77a', '#ff6b7f', '#6fe3b0', '#fff1c9', '#ffb347'];
  let d = `M -20 6`;
  const seg = (W + 40) / swoops;
  for (let s = 0; s < swoops; s++) {
    const x0 = -20 + seg * s;
    d += ` Q ${x0 + seg / 2} ${6 + sag * 2} ${x0 + seg} 6`;
  }
  svg.setAttribute('viewBox', `0 0 ${W} 170`);
  svg.innerHTML = `<defs>${colors
    .map((c, i) => `<radialGradient id="glow${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".35" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`)
    .join('')}</defs><path class="wire" d="${d}"/>`;
  const path = $('.wire', svg);
  const len = path.getTotalLength();
  const gap = mobile ? 46 : 62;
  const n = Math.floor(len / gap);
  const r = rng(42);
  let bulbs = '';
  for (let i = 1; i < n; i++) {
    const p = path.getPointAtLength(i * gap);
    const p2 = path.getPointAtLength(i * gap + 1);
    const ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
    const ci = i % colors.length;
    const tilt = ang * 0.35 + (r() - 0.5) * 18;
    bulbs += `<g class="bulb" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${tilt.toFixed(1)})" style="--d:${(2.4 + r() * 2.6).toFixed(2)}s;--delay:${(-r() * 4).toFixed(2)}s">
      <circle class="bulb-glow" cx="0" cy="13" r="22" fill="url(#glow${ci})"/>
      <rect class="bulb-cap" x="-2.6" y="0" width="5.2" height="5.5" rx="1"/>
      <ellipse class="bulb-body" cx="0" cy="12" rx="4.2" ry="7" fill="${colors[ci]}"/>
    </g>`;
  }
  svg.insertAdjacentHTML('beforeend', bulbs);
}

/* ───────────────────────── scroll suave ───────────────────────── */

let lenis = null;
function setupScroll() {
  if (reduceMotion) return;
  lenis = new Lenis({ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToTarget(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, { offset: -66, duration: 1.6, ...opts });
  else {
    const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - 66;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

/* ───────────────────────── animaciones ───────────────────────── */

let heroTrigger = null;

function heroTimeline() {
  const hero = $('.hero');
  const pin = $('.hero-pin');
  const env = $('.envelope');
  const front = $('.env-front');
  const back = $('.env-back');
  const flap = $('.env-flap');
  const seal = $('.env-seal');
  const sealL = $('.seal-left', seal);
  const sealR = $('.seal-right', seal);
  const letterCard = $('.env-letter');

  // entrada al cargar
  gsap.from('.scene', { y: -60, opacity: 0, rotate: -4, duration: 1.6, ease: 'power3.out', delay: 0.15 });
  gsap.from('.garland .bulb', { opacity: 0, duration: 0.4, stagger: 0.05, delay: 0.6 });
  gsap.from('.hero-head > *', { opacity: 0, y: 22, duration: 1.1, stagger: 0.12, delay: 0.7, ease: 'power3.out' });
  // la entrada anima a los hijos; el scroll anima a los contenedores (así no se pisan)
  gsap.from('.hint-btn, .hero-meta > *', { opacity: 0, y: 16, duration: 1, delay: 1.2, ease: 'power2.out' });

  // escala para que la hoja tape toda la pantalla, aunque el sobre no esté justo en el centro
  const coverScale = () => {
    const r = env.getBoundingClientRect();
    const w = letterCard.offsetWidth || r.width * 0.9;
    const h = letterCard.offsetHeight || r.height * 0.88;
    const dx = Math.abs(r.left + r.width / 2 - window.innerWidth / 2);
    const dy = Math.abs(r.top + r.height * 0.49 - window.innerHeight / 2);
    return Math.max((window.innerWidth + dx * 2) / w, (window.innerHeight + dy * 2) / h) * 1.08;
  };

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => '+=' + Math.round(window.innerHeight * (window.innerWidth <= 860 ? 2.2 : 2.7)),
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        hero.classList.toggle('is-opening', self.progress > 0.002);
        hero.classList.toggle('is-done', self.progress > 0.94);
      },
    },
  });
  heroTrigger = tl.scrollTrigger;

  tl.to('.hero-hint', { opacity: 0, y: 24, duration: 0.6, ease: 'power1.out' }, 0)
    .to('.hero-head', { opacity: 0, y: -30, duration: 0.8, ease: 'power1.in' }, 0)
    .to('.hero-meta', { opacity: 0, duration: 0.6 }, 0)
    // vuelta al sobre
    .to(front, { scaleX: 0, skewY: 5, duration: 1, ease: 'power2.in' }, 0.2)
    .to(env, { y: -18, duration: 1 }, 0.2)
    .fromTo(back, { scaleX: 0, skewY: -5 }, { scaleX: 1, skewY: 0, duration: 1, ease: 'power2.out', immediateRender: false }, 1.2)
    .to(env, { y: 0, duration: 1 }, 1.2)
    // se rompe el sello
    .to(seal, { scale: 1.12, duration: 0.35, ease: 'power1.out' }, 2.3)
    .to(sealL, { x: -26, y: 70, rotate: -38, opacity: 0, duration: 1, transformOrigin: '50% 50%', ease: 'power2.in' }, 2.65)
    .to(sealR, { x: 26, y: 80, rotate: 34, opacity: 0, duration: 1, transformOrigin: '50% 50%', ease: 'power2.in' }, 2.65)
    // se abre la solapa
    .to(flap, { rotateX: 180, duration: 1.4 }, 3.1)
    .set(flap, { zIndex: 1 }, 3.8)
    // sale la carta
    .to(letterCard, { yPercent: -62, duration: 1.7, ease: 'power2.out' }, 4.5)
    // la carta crece y el sobre se va
    .set(letterCard, { zIndex: 6 }, 6.3)
    .to(['.env-wall', '.env-pocket', flap], { y: () => window.innerHeight * 0.95, opacity: 0, duration: 1.6, ease: 'power2.in' }, 6.3)
    .to('.garland', { opacity: 0, y: -40, duration: 1 }, 6.3)
    .to(letterCard, { yPercent: 0, scale: coverScale, borderRadius: 0, duration: 2.2 }, 6.5)
    .to('.el-content', { opacity: 0, duration: 0.8 }, 6.9)
    .to('.el-lines', { opacity: 0, duration: 1 }, 7.2)
    .to(pin, { '--bg-o': 0, duration: 0.6, ease: 'none' }, 7.6)
    .to(letterCard, { opacity: 0, duration: 1, ease: 'power1.inOut' }, 7.95)
    .to({}, { duration: 0.25 });

  const open = () => scrollToTarget(heroTrigger.end + 2, { duration: 3.4, offset: 0, easing: (t) => 1 - Math.pow(1 - t, 2.2) });
  $$('[data-open-letter]').forEach((b) => b.addEventListener('click', open));
}

function letterWriting() {
  const lines = [];
  const splits = [];
  // la hoja va un poquito torcida: se endereza mientras se miden las líneas
  const sheet = $('.letter');
  sheet.style.transform = 'none';
  $$('.letter .write').forEach((el) => {
    const s = new SplitText(el, { type: 'lines', linesClass: 'write-line' });
    splits.push(s);
    lines.push(...s.lines);
  });
  sheet.style.transform = '';
  const items = $$('.letter .write-item');
  const wipeFrom = { clipPath: 'inset(-30% 100% -30% 0)' };
  const wipeTo = (el) => ({ clipPath: 'inset(-30% 0% -30% 0)', duration: Math.min(0.7, 0.2 + el.textContent.length * 0.0085), ease: 'power1.inOut' });

  gsap.set([...lines, ...items], wipeFrom);
  gsap.set('.letter-doodle .draw', { drawSVG: '0%' });

  const tl = gsap.timeline({
    paused: true,
    onComplete: () => {
      splits.forEach((s) => s.revert());
      gsap.set(items, { clearProps: 'clipPath' });
    },
  });
  lines.forEach((l) => tl.to(l, wipeTo(l), '>-0.06'));
  items.forEach((it, k) => tl.to(it, wipeTo(it), k === 0 ? '>+0.1' : '>-0.12'));
  tl.to('.ld-star .draw', { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut' }, 1.4)
    .to('.ld-heart .draw', { drawSVG: '100%', duration: 0.9 }, '>-0.2')
    .to('.ld-sprig .draw', { drawSVG: '100%', duration: 0.6, stagger: 0.1 }, '>-0.3');

  // se escribe solita, pero nunca más lento que el scroll
  ScrollTrigger.create({ trigger: '.letter', start: 'top 80%', once: true, onEnter: () => tl.play() });
  ScrollTrigger.create({
    trigger: '.letter',
    start: 'top 70%',
    end: 'bottom 75%',
    onUpdate: (self) => {
      if (tl.progress() < 1 && self.progress > tl.progress()) tl.progress(self.progress);
    },
  });
}

function chapterAnimations() {
  $$('.chapter').forEach((ch) => {
    const head = $('.chapter-head', ch);
    gsap
      .timeline({ scrollTrigger: { trigger: head, start: 'top 80%', once: true } })
      .from($('.chapter-num', head), { yPercent: 30, opacity: 0, rotate: -8, duration: 1.4, ease: 'power3.out' }, 0)
      .from($('.chapter-kicker', head), { x: -24, opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.15)
      .from($$('.t-inner', head), { yPercent: 110, duration: 1.25, stagger: 0.12, ease: 'power4.out' }, 0.1)
      .fromTo($('.chapter-note', head), { clipPath: 'inset(-30% 100% -30% 0)' }, { clipPath: 'inset(-30% 0% -30% 0)', duration: 1.1, ease: 'power1.inOut' }, 0.7);

    // numeral con un poquito de parallax
    gsap.to($('.chapter-num', head), {
      yPercent: -18,
      ease: 'none',
      scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  $$('.gift').forEach((gift, i) => {
    const fig = $('.gift-fig', gift);
    const btn = $('.fig-btn', gift);
    const tape = $('.tape', gift);
    const noteText = $('.note-text', gift);
    const draws = $$('.fig-note .draw', gift);
    const infoBits = $$('.gift-info > *, .scent > :not(.gift-fig)', gift);
    const flip = gift.classList.contains('is-flip');
    const cutout = fig.dataset.kind === 'cutout';

    if (draws.length) gsap.set(draws, { drawSVG: '0%' });

    const tl = gsap.timeline({ scrollTrigger: { trigger: gift, start: 'top 78%', once: true } });
    tl.from(btn, {
      y: cutout ? 60 : 110,
      x: cutout ? 0 : flip ? 40 : -40,
      rotate: cutout ? 0 : flip ? 9 : -9,
      scale: cutout ? 0.9 : 1.04,
      opacity: 0,
      duration: 1.3,
      ease: 'power3.out',
    });
    if (tape) tl.fromTo(tape, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'power2.out' }, 0.75);
    if (infoBits.length) tl.from(infoBits, { y: 34, opacity: 0, duration: 0.95, stagger: 0.07, ease: 'power3.out' }, 0.2);
    if (noteText) tl.fromTo(noteText, { clipPath: 'inset(-40% 100% -40% 0)' }, { clipPath: 'inset(-40% 0% -40% 0)', duration: 0.9, ease: 'power1.inOut' }, 1.05);
    if (draws.length) tl.to(draws, { drawSVG: '100%', duration: 0.5, stagger: 0.32, ease: 'power1.inOut' }, 1.35);

    // parallax suave de la foto (más corto en el celular, para que la nota no pise el texto)
    const amp = (cutout ? 50 : 30) * (window.innerWidth <= 860 ? 0.5 : 1);
    gsap.fromTo(
      fig,
      { y: amp },
      { y: -amp, ease: 'none', scrollTrigger: { trigger: gift, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  // perfumes flotando entre nubes
  $$('.cloud .fig-media').forEach((m, k) => {
    gsap.to(m, { y: -14, rotate: k ? 2 : -2, duration: 3.2 + k * 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  gsap.to('.cloud-blob.b1', { x: '8vw', y: -30, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.cloud-blob.b2', { x: '-6vw', y: 40, duration: 17, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.cloud-blob.b3', { x: '-10vw', duration: 12, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  const orDraw = $$('.duo-or .draw');
  gsap.set(orDraw, { drawSVG: '0%' });
  gsap.to(orDraw, { drawSVG: '100%', duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.duo-or', start: 'top 75%', once: true } });

  // despedida
  const closing = $('.closing');
  const cDraws = $$('.closing .draw');
  gsap.set(cDraws, { drawSVG: '0%' });
  gsap
    .timeline({ scrollTrigger: { trigger: closing, start: 'top 70%', once: true } })
    .from('.closing-title', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out' })
    .fromTo('.closing-text', { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% 0% -20% 0)', duration: 1.1, ease: 'power1.inOut' }, 0.35)
    .from('.signoff', { opacity: 0, duration: 0.5 }, 1.1)
    .fromTo('.signature', { clipPath: 'inset(-40% 100% -40% 0)' }, { clipPath: 'inset(-40% 0% -40% 0)', duration: 1.1, ease: 'power2.inOut' }, 1.25)
    .from('.ps', { opacity: 0, y: 20, duration: 0.7 }, 1.9)
    .from('.closing-actions > *', { opacity: 0, y: 24, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, 2)
    .to(cDraws, { drawSVG: '100%', duration: 0.9, stagger: 0.15 }, 0.8);
}

function marqueeMotion() {
  const track = $('[data-marquee]');
  const group = $('.marquee-group', track);
  let x = 0;
  let w = group.offsetWidth;
  window.addEventListener('resize', () => (w = group.offsetWidth));
  gsap.ticker.add((t, dt) => {
    const v = lenis ? Math.abs(lenis.velocity) : 0;
    x -= (0.045 + Math.min(v, 60) * 0.012) * dt;
    if (x <= -w) x += w;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}

function topbarState() {
  const bar = $('.topbar');
  const num = $('.tc-num', bar);
  const name = $('.tc-name', bar);
  const setChapter = (n, t) => {
    bar.classList.toggle('has-chapter', n !== '✶');
    if (name.textContent === t) return;
    num.textContent = n;
    name.textContent = t;
    gsap.fromTo([num, name], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
  };

  ScrollTrigger.create({
    trigger: '#carta',
    start: 'top 70%',
    onEnter: () => bar.classList.add('is-visible'),
    onLeaveBack: () => bar.classList.remove('is-visible'),
  });
  ScrollTrigger.create({
    trigger: '#carta',
    start: 'top 50%',
    end: 'bottom 50%',
    onToggle: (s) => s.isActive && setChapter('✶', 'La carta'),
  });
  chapters.forEach((c) => {
    ScrollTrigger.create({
      trigger: `#${c.id}`,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (s) => s.isActive && setChapter(c.numeral, c.kicker),
    });
  });
  ScrollTrigger.create({
    trigger: '.closing',
    start: 'top 50%',
    onToggle: (s) => s.isActive && setChapter('✶', 'La firma'),
  });
  ScrollTrigger.create({
    trigger: '.velvet',
    start: 'top 62px',
    end: 'bottom 62px',
    toggleClass: { targets: bar, className: 'is-dark' },
  });
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (s) => bar.style.setProperty('--p', s.progress.toFixed(4)),
  });
}

/* ───────────────────────── interacción ───────────────────────── */

function setupAnchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
  });
}

function openDialog(dlg, from) {
  dlg.showModal();
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  if (!reduceMotion) gsap.fromTo(dlg, from, { x: 0, y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform' });
}

function closeDialog(dlg, to) {
  const done = () => {
    dlg.close();
    lenis?.start();
    document.documentElement.style.overflow = '';
  };
  if (reduceMotion) return done();
  gsap.to(dlg, { ...to, duration: 0.35, ease: 'power2.in', onComplete: () => (gsap.set(dlg, { clearProps: 'all' }), done()) });
}

function wireDialog(dlg, to) {
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) closeDialog(dlg, to);
  });
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDialog(dlg, to);
  });
}

function setupModal() {
  const dlg = $('[data-modal]');
  const body = $('[data-modal-body]');
  const mobile = () => window.innerWidth <= 860;
  wireDialog(dlg, { y: 40, opacity: 0 });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-detail]');
    if (!t) return;
    const g = gifts.find((x) => x.id === t.dataset.detail);
    if (!g) return;
    const mainCls = g.kind === 'cutout' ? 'is-contain' : '';
    const main = `<img src="${IMG}${g.images[0]}.webp" alt="${giftAlt(g)}" data-main />`;
    const thumbs =
      g.images.length > 1
        ? `<div class="md-thumbs">${g.images
            .map((im, k) => `<button class="md-thumb ${k ? '' : 'is-active'}" type="button" data-thumb="${im}" aria-label="Foto ${k + 1}"><img src="${IMG}${im}-sm.webp" alt="" /></button>`)
            .join('')}</div>`
        : '';
    const notes = g.notes ? `<ul class="scent-notes">${g.notes.map((n) => `<li>${n}</li>`).join('')}</ul>` : '';
    body.innerHTML = `
      <div class="md-gallery"><div class="md-main ${mainCls}">${main}</div>${thumbs}</div>
      <div class="md-info">
        <button class="icon-btn" type="button" data-close aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <p class="gift-no">N.º ${giftNumber(g)}</p>
        <h2 class="gift-name">${g.name}${g.sub ? `<span class="gift-sub">${g.sub}</span>` : ''}</h2>
        <p class="gift-brand">${g.brand}</p>
        ${g.note ? `<p class="md-note">“${g.note}”</p>` : ''}
        <p class="gift-desc">${g.desc}</p>
        ${notes}
        ${metaHtml(g)}
        ${g.flag ? `<p class="gift-flag"><b>!</b>${g.flag}</p>` : ''}
        ${actionsHtml(g, false)}
      </div>`;
    openDialog(dlg, mobile() ? { y: '100%', opacity: 1 } : { y: 40, opacity: 0 });
  });

  body.addEventListener('click', (e) => {
    const th = e.target.closest('[data-thumb]');
    if (!th) return;
    const img = $('[data-main]', body);
    $$('.md-thumb', body).forEach((b) => b.classList.toggle('is-active', b === th));
    gsap.to(img, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        img.src = `${IMG}${th.dataset.thumb}.webp`;
        img.decode?.().catch(() => {}).finally(() => gsap.to(img, { opacity: 1, duration: 0.35 }));
      },
    });
  });
}

function setupList() {
  const dlg = $('[data-list]');
  wireDialog(dlg, { x: '100%' });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-open-list]')) return;
    renderList();
    openDialog(dlg, { x: '100%', opacity: 1 });
  });
  dlg.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-check]');
    if (!cb) return;
    const done = loadDone();
    cb.checked ? done.add(cb.dataset.check) : done.delete(cb.dataset.check);
    saveDone(done);
    cb.closest('.dl-item').classList.toggle('is-done', cb.checked);
    updateListProgress();
  });
}

let toastTimer;
function toast(msg) {
  const t = $('.toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 3400);
}

function setupShare() {
  document.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-share]')) return;
    const data = { title: 'Querido Niño Dios ✶', text: 'Mi carta al Niño Dios, con todo organizado:', url: location.origin + location.pathname };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(data.url);
      toast('Link copiado. Ya lo puedes mandar ✶');
    } catch {
      toast('Copia el link de arriba y mándalo ✶');
    }
  });
}

function setupCursor() {
  if (!finePointer) return;
  const label = $('.cursor-label');
  window.addEventListener(
    'pointermove',
    (e) => {
      label.style.setProperty('--x', e.clientX + 'px');
      label.style.setProperty('--y', e.clientY + 'px');
    },
    { passive: true }
  );
  document.addEventListener('pointerover', (e) => {
    const on = !!e.target.closest('.fig-btn');
    label.classList.toggle('is-on', on);
  });
}

/* ───────────────────────── confeti y envío ───────────────────────── */

function confetti(originX, originY) {
  if (reduceMotion) return;
  const c = $('.confetti');
  const ctx = c.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);
  const colors = ['#dcc07c', '#b48a35', '#8c1c2e', '#0f5b45', '#f6ecdb', '#f4d4dc'];
  const parts = Array.from({ length: 170 }, () => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
    const sp = 7 + Math.random() * 11;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      r: 3 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[(Math.random() * colors.length) | 0],
      star: Math.random() < 0.35,
      life: 1,
    };
  });
  const star = (r) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 ? r * 0.3 : r;
      const a = (Math.PI / 4) * i;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  };
  let frame;
  const tick = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.26;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.0055;
      if (p.life <= 0 || p.y > innerHeight + 40) continue;
      alive++;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.star) star(p.r * 1.3);
      else ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 1.8 * Math.abs(Math.cos(p.rot * 2)) + 1);
      ctx.restore();
    }
    if (alive) frame = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
  };
  cancelAnimationFrame(frame);
  tick();
}

function setupSend() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-send]');
    if (!btn || btn.classList.contains('is-sent')) return;
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    confetti(cx, cy);

    if (!reduceMotion) {
      const fly = document.createElement('div');
      fly.className = 'flying-env';
      fly.innerHTML = `<svg viewBox="0 0 74 48"><rect x="1" y="1" width="72" height="46" rx="3" fill="#f3e8d5" stroke="#bfa77f"/><path d="M1 3 L37 28 L73 3" fill="none" stroke="#bfa77f"/><circle cx="37" cy="27" r="6.5" fill="#8c1c2e"/></svg>`;
      fly.style.left = cx - 37 + 'px';
      fly.style.top = cy - 24 + 'px';
      document.body.appendChild(fly);
      gsap.to(fly, {
        keyframes: [
          { x: -60, y: -120, rotate: -14, scale: 1.1, duration: 0.6, ease: 'power2.out' },
          { x: 90, y: -innerHeight * 0.55, rotate: 16, scale: 0.7, duration: 0.8, ease: 'sine.inOut' },
          { x: 30, y: -innerHeight * 1.05, rotate: -8, scale: 0.35, opacity: 0, duration: 0.8, ease: 'power2.in' },
        ],
        onComplete: () => fly.remove(),
      });
    }
    btn.classList.add('is-sent');
    $('.send-label', btn).textContent = 'Carta entregada';
    toast('¡Listo! La carta ya quedó en el pesebre ✶');
  });
}

/* ───────────────────────── arranque ───────────────────────── */

if (finePointer) $('[data-hint-sub]').textContent = 'o baja con el scroll';

renderLetter();
renderMarquee();
renderChapters();
renderClosing();
buildEnvelope();
buildGarland();
setupScroll();
setupAnchors();
setupModal();
setupList();
setupShare();
setupCursor();
setupSend();
updateListProgress();

let lastW = window.innerWidth;
window.addEventListener('resize', () => {
  if (Math.abs(window.innerWidth - lastW) < 2) return;
  lastW = window.innerWidth;
  buildGarland();
});

// Espera las fuentes (máximo 2.5 s) para partir las líneas de la carta con la letra correcta
const fontsReady = () => {
  if (!document.fonts?.load) return Promise.resolve();
  const loads = [
    '400 1em "Caveat Variable"',
    '600 1em "Caveat Variable"',
    '400 1em "Fraunces Variable"',
    'italic 300 1em "Fraunces Variable"',
    '400 1em "Mrs Saint Delafield"',
  ].map((f) => document.fonts.load(f, 'Querido Niño Dios'));
  const timeout = new Promise((r) => setTimeout(r, 2500));
  return Promise.race([Promise.all(loads).then(() => document.fonts.ready), timeout]);
};

fontsReady().then(() => {
  if (reduceMotion) {
    $('.hero').classList.add('is-static');
    $$('[data-open-letter]').forEach((b) => b.addEventListener('click', () => scrollToTarget($('#carta'))));
    topbarState();
    return;
  }
  heroTimeline();
  letterWriting();
  chapterAnimations();
  marqueeMotion();
  topbarState();
  ScrollTrigger.refresh();
});
