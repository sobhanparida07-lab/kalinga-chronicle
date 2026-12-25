import { DEEP_ORIGINS, DEEP_TIME_ADDITIONS, FOUR_ANCIENT_REGIONS } from './origins-data.js';

const ALL_ORIGINS = [...DEEP_TIME_ADDITIONS, ...DEEP_ORIGINS];
const grid = document.getElementById('origins-grid');
const regionsGrid = document.getElementById('regions-grid');
let activeEra = 'all';

function renderOrigins() {
  if (!grid) return;
  grid.innerHTML = '';
  const list =
    activeEra === 'all'
      ? ALL_ORIGINS
      : ALL_ORIGINS.filter((item) => item.era === activeEra);

  for (const item of list) {
    const card = document.createElement('article');
    card.className = 'food-card';
    card.innerHTML = `<span class="food-badge"></span><h3></h3><div class="food-origin"></div><p></p><div class="food-note"></div>`;
    card.querySelector('.food-badge').textContent = item.period;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('.food-origin').textContent = `📍 ${item.site}`;
    card.querySelector('p').textContent = item.summary;
    card.querySelector('.food-note').textContent = item.details[0];
    grid.append(card);
  }
}

document.querySelectorAll('[data-orig-era]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeEra = btn.dataset.origEra;
    document.querySelectorAll('[data-orig-era]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderOrigins();
  });
});

if (regionsGrid) {
  for (const r of FOUR_ANCIENT_REGIONS) {
    const card = document.createElement('article');
    card.className = 'feature-card';
    card.innerHTML = `<span class="card-meta"></span><h3></h3><p></p>`;
    card.querySelector('.card-meta').textContent = r.span;
    card.querySelector('h3').textContent = r.name;
    card.querySelector('p').textContent = r.note;
    regionsGrid.append(card);
  }
}

renderOrigins();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
