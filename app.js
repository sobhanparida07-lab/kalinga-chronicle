import {
  TIMELINE_EVENTS,
  WAR_CHRONICLES,
  GOLDEN_AGE_TABS,
  GREATER_INDIA_PILLARS,
  JAGANNATH_FACTS
} from './data.js';

const dialog = document.getElementById('detail-dialog');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogTitle = document.getElementById('detail-dialog-title');
const dialogMeta = document.getElementById('dialog-meta');
const dialogParagraphs = document.getElementById('dialog-paragraphs');
const dialogLegacy = document.getElementById('dialog-legacy');

function openDetailDialog({ kicker, title, metaItems, paragraphs, legacy }) {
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

/* Light dismiss fallback where <dialog closedby="any"> is unsupported */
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

/* Render Timeline */
const timelineList = document.getElementById('timeline-list');
let activeEra = 'all';

function renderTimeline() {
  if (!timelineList) return;
  timelineList.innerHTML = '';

  const filtered =
    activeEra === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((item) => item.era === activeEra);

  for (const item of filtered) {
    const article = document.createElement('article');
    article.className = 'timeline-item reveal';

    const meta = document.createElement('div');
    meta.className = 'timeline-meta';
    meta.innerHTML = `<span class="timeline-year"></span><span class="timeline-tag"></span>`;
    meta.querySelector('.timeline-year').textContent = item.year;
    meta.querySelector('.timeline-tag').textContent = item.label;

    const body = document.createElement('div');
    body.className = 'timeline-body';
    const h3 = document.createElement('h3');
    h3.textContent = item.title;
    const p = document.createElement('p');
    p.textContent = item.summary;
    body.append(h3, p);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.textContent = 'Read Story →';
    btn.addEventListener('click', () => {
      openDetailDialog({
        kicker: `${item.year} · ${item.label}`,
        title: item.title,
        metaItems: [`📍 ${item.location}`, `👑 ${item.keyFigure}`],
        paragraphs: item.details,
        legacy: item.legacy
      });
    });

    article.append(meta, body, btn);
    timelineList.append(article);
  }

  observeFallbackReveals();
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeEra = btn.dataset.era;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderTimeline();
  });
});

/* Render Wars & Defense Cards */
const warsGrid = document.getElementById('wars-grid');
if (warsGrid) {
  for (const war of WAR_CHRONICLES) {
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
    btn.textContent = 'Full Account';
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
    warsGrid.append(card);
  }
}

/* Render Jagannath Facts */
const jagannathFactsGrid = document.getElementById('jagannath-facts');
if (jagannathFactsGrid) {
  for (const fact of JAGANNATH_FACTS) {
    const card = document.createElement('div');
    card.className = 'mini-card reveal';
    const h3 = document.createElement('h3');
    h3.textContent = fact.title;
    const p = document.createElement('p');
    p.textContent = fact.text;
    card.append(h3, p);
    jagannathFactsGrid.append(card);
  }
}

/* Render Greater India Pillars */
const pillarsGrid = document.getElementById('pillars-grid');
if (pillarsGrid) {
  for (const pillar of GREATER_INDIA_PILLARS) {
    const card = document.createElement('article');
    card.className = 'pillar-card reveal';
    const num = document.createElement('div');
    num.className = 'pillar-num';
    num.textContent = pillar.number;
    const h3 = document.createElement('h3');
    h3.textContent = pillar.title;
    const p = document.createElement('p');
    p.textContent = pillar.text;
    card.append(num, h3, p);
    pillarsGrid.append(card);
  }
}

/* Accessible Golden Age Tabs (Modern Web Guidance pattern) */
const tablist = document.getElementById('golden-tablist');
const tabPanels = document.getElementById('golden-panels');
const tabButtons = [];
const panelElements = [];

const TAB_IMAGES = {
  architecture: { src: './assets/real/konark-sun-zoom.jpg', alt: 'Real HD zoomed full view photograph of the 13th-century Konark Sun Temple, Odisha' },
  maritime: { src: './assets/hero-kalinga.jpg', alt: 'Ancient Kalinga Boita ships sailing across the Bay of Bengal at dawn' },
  literature: { src: './assets/real/jagannath-puri.jpg', alt: 'Real wide-view photograph of Shree Jagannath Temple in Puri' },
  arts: { src: './assets/real/konark-sun-zoom.jpg', alt: 'Real HD zoomed full view photograph of Konark Sun Temple representing Odisha classical arts and sculpture' }
};

function selectTab(index, shouldFocus = false) {
  tabButtons.forEach((tab, i) => {
    const isSelected = i === index;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    const panel = panelElements[i];
    if (isSelected) {
      panel.hidden = false;
      panel.tabIndex = 0;
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      panel.hidden = 'until-found';
      panel.removeAttribute('tabindex');
    }
  });
  if (shouldFocus) tabButtons[index].focus();
}

if (tablist && tabPanels) {
  GOLDEN_AGE_TABS.forEach((tabData, idx) => {
    const tabId = `tab-${tabData.id}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.id = tabId;
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.tabIndex = idx === 0 ? 0 : -1;
    btn.textContent = tabData.label;

    btn.addEventListener('click', () => selectTab(idx));
    btn.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (idx + 1) % GOLDEN_AGE_TABS.length;
      if (e.key === 'ArrowLeft') nextIndex = (idx - 1 + GOLDEN_AGE_TABS.length) % GOLDEN_AGE_TABS.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = GOLDEN_AGE_TABS.length - 1;
      if (nextIndex !== null) {
        e.preventDefault();
        selectTab(nextIndex, true);
      }
    });

    const panel = document.createElement('div');
    panel.role = 'tabpanel';
    panel.setAttribute('aria-labelledby', tabId);
    if (idx === 0) {
      panel.tabIndex = 0;
    } else {
      panel.hidden = 'until-found';
    }
    panel.addEventListener('beforematch', () => selectTab(idx));

    const inner = document.createElement('div');
    inner.className = 'tab-panel-inner';

    const copy = document.createElement('div');
    const eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = tabData.eyebrow;

    const h3 = document.createElement('h3');
    h3.textContent = tabData.title;

    const desc = document.createElement('p');
    desc.className = 'tab-panel-desc';
    desc.textContent = tabData.description;

    const body = document.createElement('p');
    body.className = 'tab-panel-body';
    body.textContent = tabData.body;

    const stats = document.createElement('div');
    stats.className = 'tab-stats';
    for (const st of tabData.highlights) {
      const box = document.createElement('div');
      box.className = 'tab-stat';
      box.innerHTML = '<strong></strong><span></span>';
      box.querySelector('strong').textContent = st.stat;
      box.querySelector('span').textContent = st.label;
      stats.append(box);
    }

    copy.append(eyebrow, h3, desc, body, stats);

    const visual = document.createElement('div');
    visual.className = 'tab-visual';
    const imgInfo = TAB_IMAGES[tabData.id];
    const img = document.createElement('img');
    img.src = imgInfo.src;
    img.alt = imgInfo.alt;
    img.loading = 'lazy';
    visual.append(img);

    inner.append(copy, visual);
    panel.append(inner);

    tablist.append(btn);
    tabPanels.append(panel);
    tabButtons.push(btn);
    panelElements.push(panel);
  });
}

/* Scrollspy aria-current sync + IntersectionObserver fallback */
if (CSS.supports('scroll-target-group: auto')) {
  const syncAriaCurrent = () => {
    const current = document.querySelector('.site-nav a:target-current');
    document.querySelectorAll('.site-nav a').forEach((link) => {
      link.setAttribute('aria-current', link === current ? 'true' : 'false');
    });
  };
  syncAriaCurrent();
  document.addEventListener('scrollend', syncAriaCurrent);
} else {
  const navLinks = document.querySelectorAll('.site-nav a');
  const sections = document.querySelectorAll('main section[id]');
  const spyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('target-current', isActive);
            link.setAttribute('aria-current', String(isActive));
          });
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((s) => spyObserver.observe(s));
}

/* Scroll-reveal fallback when view() timeline isn't supported */
const supportsScrollTimeline =
  CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver = null;

function observeFallbackReveals() {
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
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    el.classList.add('is-pre-reveal');
    revealObserver.observe(el);
  });
}

/* Initial render */
renderTimeline();
observeFallbackReveals();

import { ODISHA_FIRSTS } from './data.js';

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

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
