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
