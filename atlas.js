import { ATLAS_ERAS, HISTORIOGRAPHY_DEBATES, ACADEMIC_BIBLIOGRAPHY } from './atlas-data.js';

const controls = document.getElementById('atlas-controls');
const eraPolygon = document.getElementById('atlas-era-polygon');
const routesLayer = document.getElementById('atlas-routes-layer');
const markersLayer = document.getElementById('atlas-markers-layer');

const titleEl = document.getElementById('atlas-era-title');
const extentEl = document.getElementById('atlas-era-extent');
const capitalEl = document.getElementById('atlas-era-capital');
const noteEl = document.getElementById('atlas-era-note');

function selectEra(eraId) {
  const era = ATLAS_ERAS.find((e) => e.id === eraId) || ATLAS_ERAS[0];

  if (eraPolygon) {
    eraPolygon.setAttribute('points', era.polygon);
    eraPolygon.setAttribute('fill', era.fill);
    eraPolygon.setAttribute('stroke', era.color);
  }

  if (routesLayer) {
    routesLayer.innerHTML = '';
    for (const rt of era.routes) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', rt.d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#f0c76b');
      path.setAttribute('stroke-width', '2.2');
      path.setAttribute('stroke-dasharray', '6 5');
      path.setAttribute('stroke-linecap', 'round');
      routesLayer.append(path);
    }
  }

  if (markersLayer) {
    markersLayer.innerHTML = '';
    for (const m of era.markers) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', String(m.x));
      c.setAttribute('cy', String(m.y));
      c.setAttribute('r', '5');
      c.setAttribute('fill', '#f0c76b');
      c.setAttribute('stroke', '#0e0c0a');
      c.setAttribute('stroke-width', '1.8');

      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', String(m.x + 8));
      t.setAttribute('y', String(m.y + 4));
      t.setAttribute('fill', '#f5efe4');
      t.setAttribute('font-size', '11');
      t.setAttribute('font-family', 'Plus Jakarta Sans, sans-serif');
      t.setAttribute('font-weight', '600');
      t.textContent = m.name;

      g.append(c, t);
      markersLayer.append(g);
    }
  }

  if (titleEl) titleEl.textContent = era.title;
  if (extentEl) extentEl.textContent = era.extent;
  if (capitalEl) capitalEl.textContent = era.capital;
  if (noteEl) noteEl.textContent = era.note;

  document.querySelectorAll('[data-atlas-era]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.atlasEra === era.id));
  });
}

if (controls) {
  ATLAS_ERAS.forEach((era, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.dataset.atlasEra = era.id;
    btn.setAttribute('aria-pressed', String(idx === 0));
    btn.textContent = era.label;
    btn.addEventListener('click', () => selectEra(era.id));
    controls.append(btn);
  });
}

selectEra(ATLAS_ERAS[0].id);

/* Historiography Debates */
const debatesGrid = document.getElementById('debates-grid');
if (debatesGrid) {
  for (const d of HISTORIOGRAPHY_DEBATES) {
    const card = document.createElement('article');
    card.className = 'food-card';
    card.innerHTML = `<span class="food-badge"></span><h3></h3><p></p>`;
    card.querySelector('.food-badge').textContent = d.topic;
    card.querySelector('h3').textContent = d.question;
    card.querySelector('p').textContent = d.synthesis;
    debatesGrid.append(card);
  }
}

/* Academic Bibliography */
const bibList = document.getElementById('bib-tbody');
if (bibList) {
  for (const b of ACADEMIC_BIBLIOGRAPHY) {
    const tr = document.createElement('tr');
    for (const val of [b.year, b.author, b.work, b.note]) {
      const td = document.createElement('td');
      td.textContent = val;
      tr.append(td);
    }
    bibList.append(tr);
  }
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

/* Comparative Territorial Span Bars */
const spanBars = document.getElementById('atlas-span-bars');
if (spanBars) {
  for (const era of ATLAS_ERAS) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'span-bar-row';
    row.innerHTML = `<span class="span-bar-label"></span><span class="span-bar-track"><span class="span-bar-fill"></span></span>`;
    row.querySelector('.span-bar-label').textContent = era.label;
    const fill = row.querySelector('.span-bar-fill');
    fill.style.width = `${era.spanScore}%`;
    fill.style.background = era.color;
    row.addEventListener('click', () => selectEra(era.id));
    spanBars.append(row);
  }
}
