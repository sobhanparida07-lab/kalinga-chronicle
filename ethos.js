import { KHARAVELA_REGNAL_YEARS, ODISHA_ETHOS_PILLARS } from './ethos-data.js';

const ethosGrid = document.getElementById('ethos-grid');
if (ethosGrid) {
  for (const item of ODISHA_ETHOS_PILLARS) {
    const card = document.createElement('article');
    card.className = 'food-card';
    card.innerHTML = `<span class="food-badge"></span><h3></h3><p></p>`;
    card.querySelector('.food-badge').textContent = item.tag;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('p').textContent = item.text;
    ethosGrid.append(card);
  }
}

const kharavelaList = document.getElementById('kharavela-timeline');
if (kharavelaList) {
  for (const row of KHARAVELA_REGNAL_YEARS) {
    const article = document.createElement('article');
    article.className = 'timeline-item';
    article.style.gridTemplateColumns = 'minmax(110px, 130px) 1fr';
    article.innerHTML = `
      <div class="timeline-meta"><span class="timeline-year"></span><span class="timeline-tag">Hathigumpha</span></div>
      <div class="timeline-body"><h3></h3><p></p></div>
    `;
    article.querySelector('.timeline-year').textContent = row.year;
    article.querySelector('h3').textContent = row.title;
    article.querySelector('p').textContent = row.text;
    kharavelaList.append(article);
  }
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
