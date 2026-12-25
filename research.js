import { PRIMARY_SOURCES, WARFARE_DOCTRINES, DYNASTIC_CHRONOLOGY } from './research-data.js';

const searchInput = document.getElementById('research-search');
const sourcesGrid = document.getElementById('sources-grid');
const doctrinesGrid = document.getElementById('doctrines-grid');
const dynastyBody = document.getElementById('dynasty-tbody');
const resultsMeta = document.getElementById('search-results-meta');

function renderResearch(query = '') {
  const q = query.trim().toLowerCase();

  const filteredSources = PRIMARY_SOURCES.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q) ||
      s.details.toLowerCase().includes(q)
  );

  const filteredDoctrines = WARFARE_DOCTRINES.filter(
    (d) =>
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.principle.toLowerCase().includes(q) ||
      d.analysis.toLowerCase().includes(q)
  );

  const filteredDynasties = DYNASTIC_CHRONOLOGY.filter(
    (r) =>
      !q ||
      r.dynasty.toLowerCase().includes(q) ||
      r.keyRuler.toLowerCase().includes(q) ||
      r.hallmark.toLowerCase().includes(q) ||
      r.period.toLowerCase().includes(q)
  );

  if (resultsMeta) {
    resultsMeta.textContent = q
      ? `Showing ${filteredSources.length} primary sources, ${filteredDoctrines.length} warfare doctrines, and ${filteredDynasties.length} dynastic eras for "${query.trim()}"`
      : `Full archive: ${PRIMARY_SOURCES.length} primary sources · ${WARFARE_DOCTRINES.length} warfare doctrines · ${DYNASTIC_CHRONOLOGY.length} dynastic eras`;
  }

  if (sourcesGrid) {
    sourcesGrid.innerHTML = '';
    for (const src of filteredSources) {
      const card = document.createElement('article');
      card.className = 'food-card';
      card.innerHTML = `
        <span class="food-badge"></span>
        <h3></h3>
        <div class="food-origin"></div>
        <p></p>
        <div class="food-note"></div>
      `;
      card.querySelector('.food-badge').textContent = `${src.category} · ${src.date}`;
      card.querySelector('h3').textContent = src.title;
      card.querySelector('.food-origin').textContent = `${src.location} — ${src.script}`;
      card.querySelector('p').textContent = src.details;
      card.querySelector('.food-note').textContent = `Key takeaway: ${src.significance}`;
      sourcesGrid.append(card);
    }
  }

  if (doctrinesGrid) {
    doctrinesGrid.innerHTML = '';
    for (const doc of filteredDoctrines) {
      const card = document.createElement('article');
      card.className = 'feature-card';
      card.innerHTML = `<div class="card-num"></div><span class="card-meta"></span><h3></h3><p></p>`;
      card.querySelector('.card-num').textContent = doc.code;
      card.querySelector('.card-meta').textContent = doc.principle;
      card.querySelector('h3').textContent = doc.title;
      card.querySelector('p').textContent = doc.analysis;
      doctrinesGrid.append(card);
    }
  }

  if (dynastyBody) {
    dynastyBody.innerHTML = '';
    for (const row of filteredDynasties) {
      const tr = document.createElement('tr');
      for (const val of [row.period, row.dynasty, row.capital, row.keyRuler, row.hallmark]) {
        const td = document.createElement('td');
        td.textContent = val;
        tr.append(td);
      }
      dynastyBody.append(tr);
    }
  }
}

searchInput?.addEventListener('input', (e) => {
  renderResearch(e.target.value);
});

renderResearch('');

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
