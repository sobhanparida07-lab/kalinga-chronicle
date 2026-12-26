import {
  WAR_SOCIETY_PILLARS,
  EXPANDED_WARS,
  PAIKA_BRANCHES,
  PAIKA_HEROES,
  PAIKA_REVOLT_TIMELINE,
  ODISHA_FOOD_ITEMS,
  FOOD_CULTURE_HIGHLIGHTS
} from './data.js';

const dialog = document.getElementById('detail-dialog');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogTitle = document.getElementById('detail-dialog-title');
const dialogMeta = document.getElementById('dialog-meta');
const dialogParagraphs = document.getElementById('dialog-paragraphs');
const dialogLegacy = document.getElementById('dialog-legacy');

function openDetailDialog({ kicker, title, metaItems, paragraphs, legacy }) {
  if (!dialog) return;
  dialogKicker.textContent = kicker;
  dialogTitle.textContent = title;
  dialogMeta.innerHTML = '';
  for (const item of metaItems) {
    const span = document.createElement('span');
    span.textContent = item;
    dialogMeta.append(span);
  }
  dialogParagraphs.innerHTML = '';
  for (const text of paragraphs) {
    const p = document.createElement('p');
    p.textContent = text;
    dialogParagraphs.append(p);
  }
  dialogLegacy.textContent = legacy;
  dialog.showModal();
}

if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  });
}

dialog?.addEventListener('close', () => {
  dialog.returnValue = '';
});

/* Scroll-reveal fallback */
const supportsScrollTimeline =
  CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver = null;

function observeReveals() {
  if (supportsScrollTimeline || prefersReducedMotion) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
  }
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    el.classList.add('is-pre-reveal');
    revealObserver.observe(el);
  });
}

/* WARS PAGE RENDERERS */
const warSocietyGrid = document.getElementById('war-society-grid');
if (warSocietyGrid) {
  for (const item of WAR_SOCIETY_PILLARS) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<div class="card-num"></div><h3></h3><p></p>`;
    card.querySelector('.card-num').textContent = item.icon;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('p').textContent = item.text;
    warSocietyGrid.append(card);
  }
}

const expandedWarsGrid = document.getElementById('expanded-wars-grid');
let activeWarEra = 'all';

function renderExpandedWars() {
  if (!expandedWarsGrid) return;
  expandedWarsGrid.innerHTML = '';
  const list =
    activeWarEra === 'all'
      ? EXPANDED_WARS
      : EXPANDED_WARS.filter((w) => w.era === activeWarEra);

  for (const war of list) {
    const card = document.createElement('article');
    card.className = 'war-card reveal';

    const tag = document.createElement('span');
    tag.className = 'war-tag';
    tag.textContent = war.tag;

    const h3 = document.createElement('h3');
    h3.textContent = war.title;

    const p = document.createElement('p');
    p.textContent = war.excerpt;

    const footer = document.createElement('div');
    footer.className = 'war-footer';

    const metric = document.createElement('span');
    metric.className = 'war-metric';
    metric.textContent = war.metric;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.textContent = 'Full Account →';
    btn.addEventListener('click', () => {
      openDetailDialog({
        kicker: war.tag,
        title: war.title,
        metaItems: [`⚔️ Opponent: ${war.opponent}`, `🏛️ Outcome: ${war.outcome}`],
        paragraphs: war.details,
        legacy: war.legacy
      });
    });

    footer.append(metric, btn);
    card.append(tag, h3, p, footer);
    expandedWarsGrid.append(card);
  }
  observeReveals();
}

document.querySelectorAll('[data-war-era]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeWarEra = btn.dataset.warEra;
    document.querySelectorAll('[data-war-era]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderExpandedWars();
  });
});

renderExpandedWars();

/* PAIKA PAGE RENDERERS */
const paikaBranchesGrid = document.getElementById('paika-branches-grid');
if (paikaBranchesGrid) {
  for (const branch of PAIKA_BRANCHES) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = branch.weapon;
    card.querySelector('h3').textContent = branch.name;
    card.querySelector('p').textContent = branch.role;
    paikaBranchesGrid.append(card);
  }
}

const paikaHeroesGrid = document.getElementById('paika-heroes-grid');
if (paikaHeroesGrid) {
  for (const hero of PAIKA_HEROES) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = hero.role;
    card.querySelector('h3').textContent = hero.name;
    card.querySelector('p').textContent = hero.summary;
    paikaHeroesGrid.append(card);
  }
}

const paikaTimeline = document.getElementById('paika-timeline');
if (paikaTimeline) {
  for (const step of PAIKA_REVOLT_TIMELINE) {
    const article = document.createElement('article');
    article.className = 'timeline-item reveal';
    article.style.gridTemplateColumns = 'minmax(150px, 185px) 1fr';
    article.innerHTML = `
      <div class="timeline-meta"><span class="timeline-year"></span><span class="timeline-tag">Paika Resistance</span></div>
      <div class="timeline-body"><h3></h3><p></p></div>
    `;
    article.querySelector('.timeline-year').textContent = step.year;
    article.querySelector('h3').textContent = step.title;
    article.querySelector('p').textContent = step.text;
    paikaTimeline.append(article);
  }
}

/* FOOD & CULTURE PAGE RENDERERS */
const foodGrid = document.getElementById('food-grid');
if (foodGrid) {
  for (const dish of ODISHA_FOOD_ITEMS) {
    const card = document.createElement('article');
    card.className = 'food-card reveal';
    card.innerHTML = `
      <span class="food-badge"></span>
      <h3></h3>
      <div class="food-origin"></div>
      <p></p>
      <div class="food-note"></div>
    `;
    card.querySelector('.food-badge').textContent = dish.category;
    card.querySelector('h3').textContent = dish.name;
    card.querySelector('.food-origin').textContent = dish.origin;
    card.querySelector('p').textContent = dish.description;
    card.querySelector('.food-note').textContent = dish.culturalNote;
    foodGrid.append(card);
  }
}

const foodCultureHighlights = document.getElementById('food-culture-highlights');
if (foodCultureHighlights) {
  for (const item of FOOD_CULTURE_HIGHLIGHTS) {
    const card = document.createElement('div');
    card.className = 'mini-card reveal';
    card.innerHTML = `<h3></h3><p></p>`;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('p').textContent = item.text;
    foodCultureHighlights.append(card);
  }
}

observeReveals();

import { ODISHA_FIRSTS, ODIA_LEGENDS, FESTIVALS_CALENDAR } from './data.js';

/* Firsts ribbon (if present) */
const firstsRibbon = document.getElementById('legend-ribbon');
if (firstsRibbon) {
  for (const f of ODISHA_FIRSTS) {
    const item = document.createElement('div');
    item.className = 'legend-ribbon-item';
    item.innerHTML = '<strong></strong><span></span>';
    item.querySelector('strong').textContent = f.stat;
    item.querySelector('span').textContent = f.label;
    firstsRibbon.append(item);
  }
}

/* Legends Grid + Era Filter */
const legendsGrid = document.getElementById('legends-grid');
let activeLegendEra = 'all';

function renderLegends() {
  if (!legendsGrid) return;
  legendsGrid.innerHTML = '';
  const list =
    activeLegendEra === 'all'
      ? ODIA_LEGENDS
      : ODIA_LEGENDS.filter((l) => l.era === activeLegendEra);
  for (const legend of list) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = legend.role;
    card.querySelector('h3').textContent = legend.title;
    card.querySelector('p').textContent = legend.summary;
    legendsGrid.append(card);
  }
  observeReveals();
}

document.querySelectorAll('[data-legend-era]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLegendEra = btn.dataset.legendEra;
    document.querySelectorAll('[data-legend-era]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderLegends();
  });
});

renderLegends();

/* Festivals Grid */
const festivalsGrid = document.getElementById('festivals-grid');
if (festivalsGrid) {
  for (const fest of FESTIVALS_CALENDAR) {
    const card = document.createElement('article');
    card.className = 'festival-card reveal';
    card.innerHTML = `<div class="festival-season"></div><h3></h3><p></p>`;
    card.querySelector('.festival-season').textContent = fest.season;
    card.querySelector('h3').textContent = fest.name;
    card.querySelector('p').textContent = fest.desc;
    festivalsGrid.append(card);
  }
}

observeReveals();

/* Offline PWA Service Worker */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

import {
  ANCIENT_PORTS,
  MARITIME_DESTINATIONS,
  MARITIME_TRADE_CARGO,
  TEMPLE_ARCHITECTURE_PARTS,
  MONUMENTAL_WONDERS,
  LIVING_ARTS_LIST
} from './data.js';

/* Maritime Page */
const portsGrid = document.getElementById('ancient-ports-grid');
if (portsGrid) {
  for (const port of ANCIENT_PORTS) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = port.era;
    card.querySelector('h3').textContent = port.name;
    card.querySelector('p').textContent = port.desc;
    portsGrid.append(card);
  }
}

const maritimeDestGrid = document.getElementById('maritime-dest-grid');
if (maritimeDestGrid) {
  for (const dest of MARITIME_DESTINATIONS) {
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = dest.exchange;
    card.querySelector('h3').textContent = dest.region;
    card.querySelector('p').textContent = dest.detail;
    maritimeDestGrid.append(card);
  }
}

const cargoGrid = document.getElementById('maritime-cargo-grid');
if (cargoGrid) {
  for (const c of MARITIME_TRADE_CARGO) {
    const card = document.createElement('div');
    card.className = 'mini-card reveal';
    card.innerHTML = `<h3></h3><p></p>`;
    card.querySelector('h3').textContent = c.type;
    card.querySelector('p').textContent = c.items;
    cargoGrid.append(card);
  }
}

/* Temples Page */
const WONDER_REAL_PHOTOS = {
  'Konark Sun Temple': { src: './assets/real/konark-sun.jpg', alt: 'Real photograph of Konark Sun Temple, Odisha' },
  'Shree Jagannath Temple': { src: './assets/real/jagannath-puri.jpg', alt: 'Real full wide-view photograph of Shree Jagannath Temple, Puri' },
  'Lingaraj Temple': { src: './assets/real/lingaraj.jpg', alt: 'Real photograph of Lingaraj Temple, Bhubaneswar' },
  'Mukteshwar Temple': { src: './assets/real/mukteshwar.jpg', alt: 'Real photograph of Mukteshwar Temple, Bhubaneswar' },
  'Rajarani Temple': { src: './assets/real/rajarani.jpg', alt: 'Real photograph of Rajarani Temple, Bhubaneswar' },
  'Udayagiri & Khandagiri Caves': { src: './assets/real/udayagiri-caves.jpg', alt: 'Real photograph of Udayagiri & Khandagiri Caves (Rani Gumpha)' }
};

const ARCH_PART_PHOTOS = {
  'Rekha Deula': { src: './assets/real/lingaraj.jpg', alt: 'Real photograph of Lingaraj Temple Rekha Deula curvilinear spire' },
  'Pidha Deula (Jagamohana)': { src: './assets/real/konark-sun.jpg', alt: 'Real photograph of Konark Sun Temple Pidha Deula pyramid roof' },
  'Khakhara Deula': { src: './assets/real/vaital-deula.jpg', alt: 'Real photograph of Vaital Deula barrel-vaulted Khakhara Deula shrine' },
  'Amalaka, Kalasa & Nilachakra': { src: './assets/real/jagannath-puri.jpg', alt: 'Real photograph showing Amalaka, Kalasa and Nilachakra crowning Shree Jagannath Temple' }
};

const archPartsGrid = document.getElementById('arch-parts-grid');
if (archPartsGrid) {
  for (const part of TEMPLE_ARCHITECTURE_PARTS) {
    const photo = ARCH_PART_PHOTOS[part.term];
    const card = document.createElement('article');
    card.className = 'feature-card reveal';
    card.style.overflow = 'hidden';

    if (photo) {
      const wrap = document.createElement('div');
      wrap.className = 'story-card-visual';
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      wrap.append(img);
      card.append(wrap);
    }

    const meta = document.createElement('span');
    meta.className = 'card-meta';
    meta.textContent = part.role;

    const h3 = document.createElement('h3');
    h3.textContent = part.term;

    const p = document.createElement('p');
    p.textContent = part.detail;

    card.append(meta, h3, p);
    archPartsGrid.append(card);
  }
}

const wondersGrid = document.getElementById('monumental-wonders-grid');
if (wondersGrid) {
  for (const w of MONUMENTAL_WONDERS) {
    const photo = WONDER_REAL_PHOTOS[w.name];
    const card = document.createElement('article');
    card.className = 'food-card reveal';
    card.style.overflow = 'hidden';

    if (photo) {
      const wrap = document.createElement('div');
      wrap.className = 'story-card-visual';
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      wrap.append(img);
      card.append(wrap);
    }

    const badge = document.createElement('span');
    badge.className = 'food-badge';
    badge.textContent = w.period;

    const h3 = document.createElement('h3');
    h3.textContent = w.name;

    const loc = document.createElement('div');
    loc.className = 'food-origin';
    loc.textContent = w.location;

    const p = document.createElement('p');
    p.textContent = w.desc;

    const note = document.createElement('div');
    note.className = 'food-note';
    note.textContent = w.highlight;

    card.append(badge, h3, loc, p, note);
    wondersGrid.append(card);
  }
}

/* Arts Heritage Page */
const livingArtsGrid = document.getElementById('living-arts-grid');
if (livingArtsGrid) {
  for (const art of LIVING_ARTS_LIST) {
    const card = document.createElement('article');
    card.className = 'food-card reveal';
    card.innerHTML = `<span class="food-badge"></span><h3></h3><div class="food-origin"></div><p></p>`;
    card.querySelector('.food-badge').textContent = art.category;
    card.querySelector('h3').textContent = art.name;
    card.querySelector('.food-origin').textContent = art.origin;
    card.querySelector('p').textContent = art.desc;
    livingArtsGrid.append(card);
  }
}

observeReveals();

import { GLOBAL_TRADE_MATRIX } from './data.js';

const tradeTbody = document.getElementById('global-trade-tbody');
if (tradeTbody) {
  for (const row of GLOBAL_TRADE_MATRIX) {
    const tr = document.createElement('tr');
    for (const val of [row.region, row.ports, row.exports, row.imports, row.evidence]) {
      const td = document.createElement('td');
      td.textContent = val;
      tr.append(td);
    }
    tradeTbody.append(tr);
  }
}
