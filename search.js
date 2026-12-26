/* Instant Offline Global Site Search across all 15 chapters of Kalinga Chronicle */

import {
  TIMELINE_EVENTS,
  EXPANDED_WARS,
  PAIKA_HEROES,
  ODISHA_FOOD_ITEMS,
  LIVING_ARTS_LIST,
  ODIA_LEGENDS,
  MONUMENTAL_WONDERS,
  GLOBAL_TRADE_MATRIX
} from './data.js';
import { UNTOLD_STORIES } from './stories-data.js';
import { LANDMARKS } from './landmarks-data.js';
import { DEEP_ORIGINS, DEEP_TIME_ADDITIONS } from './origins-data.js';
import { ANCIENT_TECH_ITEMS } from './technologies-data.js';
import { PRIMARY_SOURCES, WARFARE_DOCTRINES } from './research-data.js';
import { ODISHA_ETHOS_PILLARS, KHARAVELA_REGNAL_YEARS } from './ethos-data.js';

let indexCache = null;

function buildIndex() {
  if (indexCache) return indexCache;
  const items = [];
  const add = (title, tag, snippet, url) => items.push({ title, tag, snippet, url, q: `${title} ${tag} ${snippet}`.toLowerCase() });

  TIMELINE_EVENTS.forEach((e) => add(e.title, `Timeline · ${e.year}`, e.summary, './index.html#timeline'));
  EXPANDED_WARS.forEach((w) => add(w.title, `War · ${w.tag}`, w.excerpt, './wars.html'));
  PAIKA_HEROES.forEach((h) => add(h.name, `Paika Hero · ${h.role}`, h.summary, './paika.html'));
  ODISHA_FOOD_ITEMS.forEach((f) => add(f.name, `Food · ${f.category}`, f.description, './food-culture.html'));
  LIVING_ARTS_LIST.forEach((a) => add(a.name, `Art · ${a.category}`, a.desc, './arts-heritage.html'));
  ODIA_LEGENDS.forEach((l) => add(l.title, `Legend · ${l.role}`, l.summary, './legends.html'));
  MONUMENTAL_WONDERS.forEach((m) => add(m.name, `Architecture · ${m.period}`, m.desc, './temples.html'));
  GLOBAL_TRADE_MATRIX.forEach((t) => add(t.region, 'Global Trade', `${t.exports} — ${t.imports}`, './maritime.html'));
  UNTOLD_STORIES.forEach((s) => add(s.title, `Story · ${s.tag}`, s.summary, './stories.html'));
  LANDMARKS.forEach((l) => add(l.title, `Landmark · ${l.location}`, l.summary, './landmarks.html'));
  [...DEEP_TIME_ADDITIONS, ...DEEP_ORIGINS].forEach((o) => add(o.title, `Origins · ${o.period}`, o.summary, './origins.html'));
  ANCIENT_TECH_ITEMS.forEach((t) => add(t.title.en, `Tech · ${t.period.en}`, `${t.desc.en} ${t.title.or} ${t.title.hi}`, './technologies.html'));
  PRIMARY_SOURCES.forEach((s) => add(s.title, `Source · ${s.category}`, s.details, './research.html'));
  WARFARE_DOCTRINES.forEach((d) => add(d.title, `Doctrine · ${d.principle}`, d.analysis, './research.html'));
  ODISHA_ETHOS_PILLARS.forEach((p) => add(p.title, `Ethos · ${p.tag}`, p.text, './ethos.html'));
  KHARAVELA_REGNAL_YEARS.forEach((k) => add(`Kharavela ${k.year}: ${k.title}`, 'Hathigumpha', k.text, './ethos.html'));
  add('Rigveda (1st Veda · 10 Mandalas)', 'Four Vedas Library', 'Complete public-domain Rigveda Vol I & II PDF links and chapter overview.', './vedas.html');
  add('Samaveda (2nd Veda · Musical Liturgy)', 'Four Vedas Library', 'Complete public-domain Samaveda PDF link and connection to Indian classical music.', './vedas.html');
  add('Yajurveda (3rd Veda · 40 Adhyayas)', 'Four Vedas Library', 'Complete public-domain White Yajurveda PDF link, Sulba Sutras & Isha Upanishad.', './vedas.html');
  add('Atharvaveda (4th Veda · 20 Kandas)', 'Four Vedas Library', 'Complete public-domain Atharvaveda Vol I & II PDF links, Ayurveda & Bhumi Sukta.', './vedas.html');
  add('Classroom Presentation Slides (8-Slide Deck)', 'Schools & Teachers', 'Interactive printable presentation deck for Odisha & Kalinga history.', './slides.html');
  add('Utkala Dibasa & Odia Language Movement (1936)', 'Living Culture', 'Madhusudan Das, Gopabandhu Das, Fakir Mohan Senapati & India’s first linguistic state.', './culture.html');
  add('62 Tribal & Indigenous Communities of Odisha', 'Living Culture', 'Saora Idital, Dhokra metallurgy, Kondh, Bonda, Gadaba, Juang & Ol Chiki script.', './culture.html');
  add('Odia Women Pioneers & Freedom Fighters', 'Living Culture', 'Rama Devi, Malati Choudhury, Sarala Devi, Kuntala Kumari Sabat, Sailabala Das & Nandini Satpathy.', './culture.html');
  add('Living Crafts & Handloom Atlas', 'Living Culture', 'Sambalpuri Ikat, Pattachitra, Cuttack Tarakasi silver filigree, Pipli Appliqué & Berhampuri Patta.', './culture.html');
  add('Mishu’s Odisha Tale (Ages 2–4 PDF)', 'Kids Picture Book', 'Illustrated toddler storybook about Odisha’s temples, boats, Paikas, dance, and treats.', './book/kids/index.html');
  add('Mishu’s Odisha Activity & First Words Book', 'Kids Activity PDF', 'Printable Odia words, Konark wheel tracing, Boita coloring & mini-quiz for ages 2–5.', './book/kids/activity.html');
  add('Odisha Rivers, Shakti Peethas & Great Odia Minds', 'Geography & Science', 'Mahanadi, Chilika, Bhitarkanika, Simlipal, Maa Biraja, Tara Tarini, Samaleswari, Pathani Samanta, Jogesh Pati & Sudarshan Pattnaik.', './geography.html');
  add('Odia Poetry & Literary Heritage', 'Literature & Poets', 'Sarala Das, Jagannatha Das, Panchasakha, Upendra Bhanja, Bhima Bhoi, Fakir Mohan Senapati, Radhanath Ray, Gangadhar Meher, Kuntala Kumari Sabat, Gopinath Mohanty & Gita Govinda.', './literature.html');
  add('Panchasakha, Bhavisya Malika & Spiritual Lineages', 'Spiritual Heritage', 'Achyutananda Das, Jagannatha Das, verified Malika themes vs modern rumors, Buddhism, Jainism, Adi Shankaracharya & Chaitanya Mahaprabhu.', './malika.html');
  add('Odisha & Europe Through the Ages', 'Maritime Trade', 'Roman Rouletted Ware at Sisupalgarh, Manikapatna, Palur, Portuguese Pipli, Dutch & British Balasore trade.', './maritime.html');
  add('Kalinga Triumphs & Sovereign Honor', 'Military History', 'Emperor Kharavela, Narasimhadeva I Bengal offensive & Kapilendra Deva Ganga-to-Kaveri empire.', './wars.html');
  add('Learn Odia: Basic to Advanced', 'Language Guide', 'Swarabarna vowels, greetings, Namaskar, Jay Jagannath, numbers 1-10, SOV grammar, respect levels & proverbs.', './learn-odia.html');
  add('Forgotten Heroes of Odisha', 'Courage & Martyrs', 'Baji Rout (12), Laxman Nayak, Veer Surendra Sai (37 years jailed), Parbati Giri, Chakhi Khuntia & Biju Patnaik.', './heroes.html');
  add('Shree Jagannath Temple: Myth vs. Verified Truth', 'Sacred Heritage', 'Sabara origins, Indradyumna, Nabakalebara, flag wind physics, Meghanada Prachira acoustics & Ananda Bazar.', './jagannath.html');
  add('Cinematic Audio Showcase (Video-Style Tour)', 'Watch & Listen', '12-slide auto-playing presentation covering all of Odisha with voice narration & ambient temple music.', './showcase.html');
  add('Complete Kalinga History (500,000 BCE – 2026 CE)', 'Full Evolution', 'All 7 epochs of Odisha: triumphs, losses, 1866 famine, 1936 Utkala Dibasa, 1999 cyclone & modern 2026 resurgence.', './history.html');
  add('Original HD Monument & Heritage Gallery', 'Real Photographs', 'Searchable full-screen lightbox of 19 real Wikimedia Commons photos of Odisha monuments, forts, caves & arts.', './gallery.html');
  add('Heritage Quiz & Badges', 'Interactive Quiz', 'Test your knowledge across 10 verified Odisha history questions.', './quiz.html');

  indexCache = items;
  return items;
}

// Enhance search index asynchronously with full-site paragraph index (search-index.json)
fetch('./search-index.json')
  .then((r) => (r.ok ? r.json() : []))
  .then((rows) => {
    if (!Array.isArray(rows) || !rows.length) return;
    const base = buildIndex();
    const existingKeys = new Set(base.map((b) => `${b.url}|${b.title.toLowerCase()}|${b.snippet.slice(0, 40).toLowerCase()}`));
    for (const row of rows) {
      const key = `${row.u}|${String(row.t || '').toLowerCase()}|${String(row.s || '').slice(0, 40).toLowerCase()}`;
      if (existingKeys.has(key)) continue;
      existingKeys.add(key);
      base.push({
        title: row.t,
        tag: row.g,
        snippet: row.s,
        url: row.u,
        q: `${row.t} ${row.g} ${row.s}`.toLowerCase()
      });
    }
  })
  .catch(() => {});

function buildContextSnippet(text, query) {
  const s = String(text || '');
  if (!query) return s.length > 180 ? s.slice(0, 180) + '…' : s;
  const idx = s.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return s.length > 180 ? s.slice(0, 180) + '…' : s;
  const start = Math.max(0, idx - 80);
  const end = Math.min(s.length, idx + query.length + 100);
  return (start > 0 ? '…' : '') + s.slice(start, end) + (end < s.length ? '…' : '');
}

function buildAnchorUrl(baseUrl, query) {
  if (!query || !baseUrl) return baseUrl;
  const cleanBase = baseUrl.split('#')[0];
  return `${cleanBase}#:~:text=${encodeURIComponent(query.trim())}`;
}

function mountGlobalSearch() {
  const navInner = document.querySelector('.nav-inner');
  if (!navInner || document.getElementById('global-search-trigger')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'global-search-trigger';
  btn.className = 'search-trigger-btn';
  btn.setAttribute('aria-label', 'Search all topics in Kalinga Chronicle');
  btn.textContent = '🔍';

  const langSwitcher = navInner.querySelector('.lang-switcher');
  if (langSwitcher) {
    navInner.insertBefore(btn, langSwitcher);
  } else {
    navInner.append(btn);
  }

  const dialog = document.createElement('dialog');
  dialog.id = 'global-search-dialog';
  dialog.className = 'detail-dialog search-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-labelledby', 'global-search-title');
  dialog.innerHTML = `
    <div class="dialog-header">
      <div>
        <div class="dialog-kicker">Instant Offline Search · All 15 Chapters</div>
        <h1 id="global-search-title">Search Kalinga Chronicle</h1>
      </div>
      <form method="dialog">
        <button type="submit" class="dialog-close" aria-label="Close search">×</button>
      </form>
    </div>
    <div class="dialog-body">
      <div class="research-search-bar">
        <label for="global-search-input" class="sr-only">Search any topic</label>
        <input id="global-search-input" type="search" placeholder="Search… (e.g. Konark, Tantra, Kharavela, Paika, giraffe, Cuttack Chandi, Pakhala)" autocomplete="off" autofocus />
        <div id="global-search-count" class="search-meta"></div>
      </div>
      <div id="global-search-results" class="search-results-list"></div>
    </div>
  `;
  document.body.append(dialog);

  const input = dialog.querySelector('#global-search-input');
  const countEl = dialog.querySelector('#global-search-count');
  const resultsEl = dialog.querySelector('#global-search-results');

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e)) dialog.close(); });
  }

  function runSearch(raw) {
    const q = raw.trim().toLowerCase();
    const index = buildIndex();
    const matches = q ? index.filter((item) => item.q.includes(q)) : index.slice(0, 12);
    countEl.textContent = q
      ? `${matches.length} result${matches.length === 1 ? '' : 's'} for "${raw.trim()}"`
      : `Searching ${index.length} entries — showing featured topics`;

    resultsEl.innerHTML = '';
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.style.color = 'var(--text-subtle)';
      empty.textContent = 'No matching topics found. Try "Konark", "Paika", "Tantra", "Kharavela", "Bali", or "Pakhala".';
      resultsEl.append(empty);
      return;
    }

    for (const m of matches.slice(0, 24)) {
      const a = document.createElement('a');
      a.className = 'search-result-item';
      a.href = q ? buildAnchorUrl(m.url, raw.trim()) : m.url;
      a.innerHTML = `<span class="search-result-tag"></span><strong></strong><p></p>`;
      a.querySelector('.search-result-tag').textContent = m.tag;
      a.querySelector('strong').textContent = m.title;
      a.querySelector('p').textContent = buildContextSnippet(m.snippet, q);
      resultsEl.append(a);
    }
  }

  btn.addEventListener('click', () => {
    runSearch(input.value);
    dialog.showModal();
    input.focus();
  });

  input.addEventListener('input', () => runSearch(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      runSearch(input.value);
      if (!dialog.open) dialog.showModal();
      input.focus();
    }
  });
}

mountGlobalSearch();

function mountHeroSearch() {
  const heroInput = document.getElementById('hero-search-input');
  const heroResults = document.getElementById('hero-search-results');
  if (!heroInput || !heroResults) return;

  heroInput.addEventListener('input', () => {
    const q = heroInput.value.trim().toLowerCase();
    if (!q) {
      heroResults.hidden = true;
      heroResults.innerHTML = '';
      return;
    }
    const matches = buildIndex().filter((item) => item.q.includes(q));
    heroResults.hidden = false;
    heroResults.innerHTML = '';

    if (!matches.length) {
      const p = document.createElement('p');
      p.style.cssText = 'margin:0;padding:0.75rem 1rem;color:var(--text-subtle);font-size:0.88rem;';
      p.textContent = 'No matching topics found. Try "Konark", "Paika", "Tantra", "Kharavela", or "Pakhala".';
      heroResults.append(p);
      return;
    }

    for (const m of matches.slice(0, 8)) {
      const a = document.createElement('a');
      a.className = 'search-result-item';
      a.href = buildAnchorUrl(m.url, heroInput.value.trim());
      a.innerHTML = `<span class="search-result-tag"></span><strong></strong><p></p>`;
      a.querySelector('.search-result-tag').textContent = m.tag;
      a.querySelector('strong').textContent = m.title;
      a.querySelector('p').textContent = buildContextSnippet(m.snippet, q);
      heroResults.append(a);
    }
  });
}

mountHeroSearch();
