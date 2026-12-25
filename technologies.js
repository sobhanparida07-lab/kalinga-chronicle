import { getCurrentLang } from './i18n.js';
import { ANCIENT_TECH_ITEMS } from './technologies-data.js';

const grid = document.getElementById('tech-grid');

function renderTech(lang) {
  if (!grid) return;
  grid.innerHTML = '';
  for (const item of ANCIENT_TECH_ITEMS) {
    const card = document.createElement('article');
    card.className = 'food-card';
    card.innerHTML = `<span class="food-badge"></span><h3></h3><p></p>`;
    card.querySelector('.food-badge').textContent = item.period[lang] || item.period.en;
    card.querySelector('h3').textContent = item.title[lang] || item.title.en;
    card.querySelector('p').textContent = item.desc[lang] || item.desc.en;
    grid.append(card);
  }
}

renderTech(getCurrentLang());
window.addEventListener('kalinga-lang-change', (e) => renderTech(e.detail.lang));

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
